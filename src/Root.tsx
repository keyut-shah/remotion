import {Composition} from 'remotion';
import {TerminalWindow} from './TerminalWindow';
import {LeetCodeWidgetIntro} from './LeetCodeWidgetIntro';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="SkillsAnnouncement"
				component={TerminalWindow}
				durationInFrames={300}
				fps={30}
				width={1280}
				height={1000}
			/>
			<Composition
				id="LeetCodeWidgetIntro"
				component={LeetCodeWidgetIntro}
				durationInFrames={360}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
