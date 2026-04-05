import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const FeatureItem: React.FC<{title: string, startFrame: number}> = ({title, startFrame}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const anim = spring({
		frame: frame - startFrame,
		fps,
		config: {damping: 12, mass: 0.5},
	});

	// スライドインとフェードアウトの制御
	const opacity = interpolate(frame - startFrame, [0, 10, 30, 40], [0, 1, 1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	
	const scale = interpolate(anim, [0, 1], [0.8, 1]);

	return (
		<div style={{
			position: 'absolute',
			width: '100%',
			height: '100%',
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			opacity,
			transform: `scale(${scale})`,
		}}>
			<div style={{
				backgroundColor: '#ffffff',
				padding: '60px 100px',
				borderRadius: '30px',
				boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
				fontSize: '80px',
				fontWeight: 'bold',
				color: '#333',
			}}>
				{title}
			</div>
		</div>
	);
}

export const FeaturesScene: React.FC = () => {
    const frame = useCurrentFrame();
	const bgX = interpolate(frame, [0, 150], [0, -100]);

	return (
		<AbsoluteFill style={{
			backgroundColor: '#f0f0f0',
			backgroundImage: 'radial-gradient(#ddd 2px, transparent 2px)',
			backgroundSize: '40px 40px',
			backgroundPosition: `${bgX}px ${bgX}px`, // 動きを止めない背景
			fontFamily: 'Inter, sans-serif',
		}}>
			{/* 1秒(30F) ごとに切り替え */}
			<FeatureItem title="📝 タスク管理" startFrame={0} />
			<FeatureItem title="📄 メモ" startFrame={35} />
			<FeatureItem title="🗄 データベース" startFrame={70} />
			<FeatureItem title="🌐 Webサイト作成" startFrame={105} />
		</AbsoluteFill>
	);
};
