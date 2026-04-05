import urllib.parse
import urllib.request
import json
import os
import sys
import wave
import struct

VOICEVOX_URL = "http://127.0.0.1:50021"
OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public")
os.makedirs(OUTPUT_DIR, exist_ok=True)

SPEAKER_ID = 3

audio_data = {
    "title.wav": ("だいたい30秒でわかる、ノーション！", 3),
    "problem.wav": ("タスク管理やメモ、バラバラになっていませんか？", 5),
    "intro.wav": ("それを全部まとめて管理できるのが、ノーションです。", 5),
    "features.wav": ("タスク管理、メモ、データベース、さらにウェブサイトも作れます。", 5),
    "usecase.wav": ("勉強管理や日記、仕事の管理など、使い方は無限大です。", 7),
    "summary.wav": ("迷ったら、とりあえずノーションを使ってみましょう。", 5)
}

def create_silent_wav(filename, duration_sec):
    out_path = os.path.join(OUTPUT_DIR, filename)
    num_samples = int(48000 * duration_sec)
    with wave.open(out_path, 'w') as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2) # 16-bit
        wav.setframerate(48000)
        # Create silent frames (all zeros)
        # using a small chunk to save memory
        zero_data = struct.pack('<h', 0) * num_samples
        wav.writeframes(zero_data)
    print(f"Generated dummy silent wav: {filename} ({duration_sec}s)")

def generate_audio_voicevox(text, filename, speaker_id=SPEAKER_ID, speed=0.95):
    try:
        query_url = f"{VOICEVOX_URL}/audio_query?text={urllib.parse.quote(text)}&speaker={speaker_id}"
        req_query = urllib.request.Request(query_url, method="POST")
        with urllib.request.urlopen(req_query, timeout=5) as res_query:
            query_json = json.loads(res_query.read())

        query_json["speedScale"] = speed
        synthesis_url = f"{VOICEVOX_URL}/synthesis?speaker={speaker_id}"
        req_synthesis = urllib.request.Request(
            synthesis_url, 
            data=json.dumps(query_json).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST"
        )
        with urllib.request.urlopen(req_synthesis, timeout=10) as res_synthesis:
            audio_bytes = res_synthesis.read()

        out_path = os.path.join(OUTPUT_DIR, filename)
        with open(out_path, "wb") as f:
            f.write(audio_bytes)
        print(f"VOICEVOX Generated: {filename} ({text})")
        return True
    except Exception as e:
        print(f"VOICEVOX API Failed for {filename}: {e}", file=sys.stderr)
        return False

def main():
    use_voicevox = True
    print("Checking VOICEVOX Engine...")
    try:
        with urllib.request.urlopen(f"{VOICEVOX_URL}/version", timeout=3) as res:
            version = res.read().decode("utf-8")
            print(f"VOICEVOX Engine version: {version}")
    except Exception as e:
        print("VOICEVOX URL not reachable. Falling back to dummy audio generation.", file=sys.stderr)
        use_voicevox = False

    print(f"Generating audio files to {OUTPUT_DIR}...")
    for filename, (text, duration) in audio_data.items():
        if use_voicevox:
            success = generate_audio_voicevox(text, filename)
            if not success:
               create_silent_wav(filename, duration) 
        else:
            create_silent_wav(filename, duration)

if __name__ == "__main__":
    main()
