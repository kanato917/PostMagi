import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

export const EndScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const logoScale = spring({
		frame: frame - 15,
		fps,
		config: {damping: 12, mass: 1, stiffness: 120},
	});

	const textOpacity = interpolate(frame, [45, 60], [0, 1], {
		extrapolateRight: 'clamp',
	});

    const textTranslateY = interpolate(frame, [45, 60], [30, 0], {
		extrapolateRight: 'clamp',
        extrapolateLeft: 'clamp',
	});

    // 背景のわずかなパン
    const bgX = interpolate(frame, [0, 150], [0, 50]);

	return (
		<AbsoluteFill style={{
			backgroundColor: '#ffffff',
			justifyContent: 'center',
			alignItems: 'center',
			fontFamily: 'Inter, sans-serif',
            backgroundPosition: `${bgX}px 0`,
		}}>
            {/* シンプルな四角形のNotion風ロゴモック */}
            <div style={{
                width: '180px',
                height: '180px',
                backgroundColor: '#000',
                borderRadius: '40px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                transform: `scale(${logoScale})`,
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                marginBottom: '40px',
            }}>
                <div style={{
                    color: 'white',
                    fontSize: '120px',
                    fontWeight: '900',
                    fontFamily: 'serif',
                }}>
                    N
                </div>
            </div>

			<h1 style={{
				fontSize: '80px',
				fontWeight: '800',
				color: '#111',
				margin: 0,
				opacity: textOpacity,
                transform: `translateY(${textTranslateY}px)`,
                letterSpacing: '-1px',
			}}>
				迷ったらとりあえずNotion！
			</h1>
		</AbsoluteFill>
	);
};
