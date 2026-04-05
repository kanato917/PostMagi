import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const AppCard: React.FC<{title: string, delay: number, left: string, top: string, rotation: number}> = ({title, delay, left, top, rotation}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const anim = spring({
		frame: frame - delay,
		fps,
		config: {damping: 15},
	});

	const moveY = interpolate(frame, [0, 150], [0, -50]);

	return (
		<div style={{
			position: 'absolute',
			left,
			top,
			transform: `scale(${anim}) rotate(${rotation}deg) translateY(${moveY}px)`,
			opacity: anim,
			backgroundColor: 'white',
			padding: '30px 50px',
			borderRadius: '20px',
			boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
			border: '1px solid #eee',
			fontSize: '40px',
			fontWeight: 'bold',
			color: '#555',
		}}>
			{title}
		</div>
	);
}

export const ProblemScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	const fade = interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'});
	
	return (
		<AbsoluteFill style={{
			backgroundColor: '#fafafa',
			justifyContent: 'center',
			alignItems: 'center',
			fontFamily: 'Inter, sans-serif',
			opacity: fade,
		}}>
			<AppCard title="📝 メモアプリ" delay={15} left="20%" top="25%" rotation={-10} />
			<AppCard title="✅ TODOアプリ" delay={45} left="60%" top="20%" rotation={12} />
			<AppCard title="📅 カレンダー" delay={75} left="40%" top="55%" rotation={-5} />

			<div style={{
				position: 'absolute',
				bottom: '100px',
				textAlign: 'center',
				width: '100%',
			}}>
				<h2 style={{
					fontSize: '70px',
					color: '#ff4d4f',
					fontWeight: '800',
					margin: 0,
					textShadow: '0 5px 15px rgba(255, 77, 79, 0.2)'
				}}>
					タスク管理バラバラじゃない？
				</h2>
			</div>
		</AbsoluteFill>
	);
};
