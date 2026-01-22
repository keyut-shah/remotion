import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
	Sequence,
	spring,
} from 'remotion';

const COMMAND = 'npx skills add remotion-dev/remotion';
const TYPING_SPEED = 2; // frames per character
const COMMAND_START_FRAME = 30;
const COMMAND_END_FRAME = COMMAND_START_FRAME + COMMAND.length * TYPING_SPEED;

const OUTPUT_LINES = [
	'',
	'◇  Source: https://github.com/remotion-dev/skills.git',
	'',
	'◇  Found 1 skill',
	'',
	'●  Skill: remotion-best-practices',
	'│',
	'│  Best practices for Remotion - Video creation in React',
	'',
	'◇  Detected 5 agents',
	'',
	'●  Installing to: Antigravity, Claude Code, Cursor, Gemini CLI, Windsurf',
	'',
	'◇  Installation complete',
	'',
	'✓ Installed 1 skill to 5 agents',
	'',
	'└  Done!',
];

const OUTPUT_START_FRAME = COMMAND_END_FRAME + 20;
const OUTPUT_LINE_DELAY = 8; // frames between each line
const OUTPUT_DONE_FRAME = OUTPUT_START_FRAME + OUTPUT_LINES.length * OUTPUT_LINE_DELAY;

export const TerminalWindow: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	
	// Blinking cursor animation
	const cursorOpacity = interpolate(
		frame % 60,
		[0, 30, 31, 60],
		[1, 1, 0, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Typewriter effect for command
	const charsToShow = Math.max(
		0,
		Math.floor((frame - COMMAND_START_FRAME) / TYPING_SPEED)
	);
	const displayedCommand = COMMAND.slice(0, charsToShow);
	const showCursorAfterCommand = frame >= COMMAND_START_FRAME && frame < COMMAND_END_FRAME + 30;

	// Calculate how many output lines to show
	const outputFrame = frame - OUTPUT_START_FRAME;
	const linesToShow = Math.max(0, Math.floor(outputFrame / OUTPUT_LINE_DELAY));

	// Spring animation for terminal entrance
	const slideIn = spring({
		frame,
		fps,
		config: {
			damping: 200,
			stiffness: 200,
			mass: 0.5,
		},
	});

	// 3D transform animations
	const translateY = interpolate(slideIn, [0, 1], [700, 100]);
	const rotateY = interpolate(frame, [0, OUTPUT_DONE_FRAME], [10, -10]);
	const scale = interpolate(frame, [0, OUTPUT_DONE_FRAME], [0.9, 1]);

	// Flip animation when output is done
	const flipOut = spring({
		frame: Math.max(0, frame - OUTPUT_DONE_FRAME),
		fps,
		config: {
			damping: 100,
			stiffness: 100,
			mass: 0.5,
		},
	});

	const flipRotateX = frame >= OUTPUT_DONE_FRAME
		? interpolate(flipOut, [0, 1], [0, -90])
		: 0;

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#f8fafc',
				fontFamily: 'SF Mono, Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace',
			}}
		>
			<Sequence from={0} durationInFrames={300}>
				<div
					style={{
						width: '100%',
						height: '100%',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						perspective: 1000,
					}}
				>
					{/* Flip wrapper with transform origin at bottom */}
					<div
						style={{
							width: '100%',
							height: '100%',
							perspective: 1000,
						}}
					>
						<div
							style={{
								width: '100%',
								height: '100%',
								transformOrigin: 'center bottom',
								transform: `translateY(${translateY}px) rotateX(20deg) rotateY(${rotateY}deg) scale(${scale}) rotateX(${flipRotateX}deg)`,
							}}
						>
							{/* macOS Terminal Window Container */}
							<div
								style={{
									width: '100%',
									height: '100%',
									backgroundColor: '#ffffff',
									borderRadius: '8px',
									boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
									overflow: 'hidden',
									display: 'flex',
									flexDirection: 'column',
								}}
							>
								{/* Terminal Title Bar */}
								<div
									style={{
										height: '40px',
										backgroundColor: '#e5e5e5',
										borderBottom: '1px solid #d0d0d0',
										display: 'flex',
										alignItems: 'center',
										paddingLeft: '12px',
										gap: '8px',
									}}
								>
									{/* Traffic Light Buttons */}
									<div
										style={{
											width: '12px',
											height: '12px',
											borderRadius: '50%',
											backgroundColor: '#ff5f57',
											boxShadow: '0 0 0 0.5px rgba(0, 0, 0, 0.1)',
										}}
									/>
									<div
										style={{
											width: '12px',
											height: '12px',
											borderRadius: '50%',
											backgroundColor: '#ffbd2e',
											boxShadow: '0 0 0 0.5px rgba(0, 0, 0, 0.1)',
										}}
									/>
									<div
										style={{
											width: '12px',
											height: '12px',
											borderRadius: '50%',
											backgroundColor: '#28ca42',
											boxShadow: '0 0 0 0.5px rgba(0, 0, 0, 0.1)',
										}}
									/>
									{/* Terminal Title */}
									<div
										style={{
											marginLeft: '12px',
											fontSize: '13px',
											color: '#4a4a4a',
											fontWeight: 500,
										}}
									>
										Terminal
									</div>
								</div>

								{/* Terminal Content Area */}
								<div
									style={{
										flex: 1,
										backgroundColor: '#ffffff',
										padding: '20px',
										display: 'flex',
										flexDirection: 'column',
										justifyContent: 'flex-start',
										overflow: 'hidden',
									}}
								>
									{/* Terminal Prompt with Command */}
									<div
										style={{
											display: 'flex',
											alignItems: 'center',
											fontSize: '16px',
											color: '#333333',
											lineHeight: '1.8',
											marginBottom: '10px',
										}}
									>
										<span
											style={{
												color: '#4a9eff',
												fontWeight: 500,
											}}
										>
											$
										</span>
										<span
											style={{
												marginLeft: '8px',
												color: '#333333',
											}}
										>
											{displayedCommand}
										</span>
										{showCursorAfterCommand && (
											<span
												style={{
													marginLeft: '4px',
													width: '8px',
													height: '20px',
													backgroundColor: '#333333',
													display: 'inline-block',
													opacity: cursorOpacity,
												}}
											/>
										)}
									</div>

									{/* Terminal Output Lines */}
									{OUTPUT_LINES.slice(0, linesToShow).map((line, index) => {
										const lineStartFrame = OUTPUT_START_FRAME + index * OUTPUT_LINE_DELAY;
										const lineOpacity = interpolate(
											frame,
											[lineStartFrame, lineStartFrame + 5],
											[0, 1],
											{
												extrapolateLeft: 'clamp',
												extrapolateRight: 'clamp',
											}
										);

										return (
											<div
												key={index}
												style={{
													fontSize: '16px',
													color: line.startsWith('●') || line.startsWith('✓')
														? '#4a9eff'
														: line.startsWith('◇')
														? '#666666'
														: '#333333',
													lineHeight: '1.8',
													opacity: lineOpacity,
													fontWeight: line.startsWith('●') || line.startsWith('✓')
														? 500
														: 400,
												}}
											>
												{line || '\u00A0'}
											</div>
										);
									})}

									{/* Cursor after output is complete */}
									{frame >= OUTPUT_DONE_FRAME && (
										<div
											style={{
												display: 'flex',
												alignItems: 'center',
												fontSize: '16px',
												color: '#333333',
												lineHeight: '1.8',
												marginTop: '10px',
											}}
										>
											<span
												style={{
													color: '#4a9eff',
													fontWeight: 500,
												}}
											>
												$
											</span>
											<span
												style={{
													marginLeft: '8px',
													width: '8px',
													height: '20px',
													backgroundColor: '#333333',
													display: 'inline-block',
													opacity: cursorOpacity,
												}}
											/>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</Sequence>
		</AbsoluteFill>
	);
};
