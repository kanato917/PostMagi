import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const Card: React.FC<{title: string, start: number, align: 'left' | 'right'}> = ({title, start, align}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const anim = spring({
		frame: frame - start,
		fps,
		config: {damping: 14, mass: 0.8},
	});

	const slideX = interpolate(anim, [0, 1], [align === 'left' ? -200 : 200, 0]);
    const rotate = interpolate(frame, [start, start + 210], [align === 'left' ? -5 : 5, align === 'left' ? 5 : -5]);

	return (
		<div style={{
			position: 'absolute',
			left: align === 'left' ? '15%' : 'unset',
			right: align === 'right' ? '15%' : 'unset',
			top: `${15 + (start / 4)}%`,
			transform: `translateX(${slideX}px) rotate(${rotate}deg)`,
			opacity: anim,
			backgroundColor: '#fff',
			padding: '40px 60px',
			borderRadius: '20px',
			boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
			fontSize: '60px',
			fontWeight: '700',
			color: '#222',
            borderTop: '8px solid #333'
		}}>
			{title}
		</div>
	);
}

export const UseCaseScene: React.FC = () => {
    const frame = useCurrentFrame();
    
    // 全体が少しずつズームイン
    const zoom = interpolate(frame, [0, 210], [1, 1.1]);

	return (
		<AbsoluteFill style={{
			backgroundColor: '#e9ecef',
			fontFamily: 'Inter, sans-serif',
            transform: `scale(${zoom})`,
		}}>
			<Card title="📚 勉強管理" start={10} align="left" />
			<Card title="📔 日記" start={60} align="right" />
			<Card title="💼 仕事管理" start={110} align="left" />
			<Card title="🤖 AI情報整理" start={160} align="right" />
		</AbsoluteFill>
	);
};
