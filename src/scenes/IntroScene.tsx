import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

export const IntroScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();

	// 上からのスライドイン
	const slideY = spring({
		frame,
		fps,
		config: {damping: 14, mass: 0.8},
	});

	const translateY = interpolate(slideY, [0, 1], [-height, 0]);

	// 絶え間ない背景のスケールダウン
	const bgScale = interpolate(frame, [0, 150], [1.2, 1]);

	return (
		<AbsoluteFill style={{
			backgroundColor: '#000000',
			justifyContent: 'center',
			alignItems: 'center',
			fontFamily: 'Inter, sans-serif',
			transform: `translateY(${translateY}px)`,
		}}>
			<AbsoluteFill style={{
				backgroundImage: 'linear-gradient(135deg, #1f1f1f 0%, #000000 100%)',
				transform: `scale(${bgScale})`,
				justifyContent: 'center',
				alignItems: 'center',
			}}>
				<h2 style={{
					fontSize: '60px',
					color: '#aaaaaa',
					fontWeight: '600',
					marginBottom: '20px',
				}}>
					全部まとめて管理できるのが
				</h2>
				<h1 style={{
					fontSize: '150px',
					color: '#ffffff',
					fontWeight: '900',
					margin: 0,
					letterSpacing: '-2px',
				}}>
					Notion！
				</h1>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
