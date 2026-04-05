import {AbsoluteFill, Sequence, Audio, staticFile} from 'remotion';
import {TitleScene} from './scenes/TitleScene';
import {ProblemScene} from './scenes/ProblemScene';
import {IntroScene} from './scenes/IntroScene';
import {FeaturesScene} from './scenes/FeaturesScene';
import {UseCaseScene} from './scenes/UseCaseScene';
import {EndScene} from './scenes/EndScene';

export const Main = () => {
	return (
		<AbsoluteFill style={{backgroundColor: 'white'}}>
			<Sequence from={0} durationInFrames={90}>
				<TitleScene />
			</Sequence>
			<Sequence from={90} durationInFrames={150}>
				<ProblemScene />
			</Sequence>
			<Sequence from={240} durationInFrames={150}>
				<IntroScene />
			</Sequence>
			<Sequence from={390} durationInFrames={150}>
				<FeaturesScene />
			</Sequence>
			<Sequence from={540} durationInFrames={210}>
				<UseCaseScene />
			</Sequence>
			<Sequence from={750} durationInFrames={150}>
				<EndScene />
			</Sequence>
		</AbsoluteFill>
	);
};
