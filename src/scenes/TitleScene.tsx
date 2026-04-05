import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

export const TitleScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	// ポップインアニメーション
	const scale = spring({
		frame,
		fps,
		config: {damping: 12, mass: 0.5, stiffness: 150},
	});

	// 継続的なズームイン（動きを止めない）
	const zoom = interpolate(frame, [0, 90], [1, 1.1], {
		extrapolateRight: 'clamp',
	});

	// 軽い回転（スイング）
	const rotate = interpolate(frame, [0, 45, 90], [0, 3, -1], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{
			backgroundColor: '#ffffff',
			justifyContent: 'center',
			alignItems: 'center',
			fontFamily: 'Inter, sans-serif',
		}}>
			<div style={{
				transform: `scale(${scale * zoom}) rotate(${rotate}deg)`,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
			}}>
				<h1 style={{
					fontSize: '100px',
					fontWeight: '900',
					color: '#111111',
					margin: 0,
					textShadow: '0 10px 30px rgba(0,0,0,0.1)',
				}}>
					だいたい30秒でわかる
				</h1>
				<h1 style={{
					fontSize: '140px',
					fontWeight: '900',
					color: '#000000',
					margin: 0,
					background: 'linear-gradient(90deg, #111 0%, #444 100%)',
					WebkitBackgroundClip: 'text',
					WebkitTextFillColor: 'transparent',
				}}>
					Notion！
				</h1>
			</div>
		</AbsoluteFill>
	);
};
