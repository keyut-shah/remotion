import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
	spring,
	Sequence,
} from 'remotion';

const FPS = 30;
const DURATION = 12; // 12 seconds (extended for more animations)
const TOTAL_FRAMES = DURATION * FPS;

// Timeline constants (in frames)
const FADE_IN_END = 60; // 0-2s
const TYPEWRITER_START = 60; // 2s
const TYPEWRITER_END = 180; // 4s
const GRAPH_START = 180; // 4s
const GRAPH_END = 300; // 6s
const BRAND_START = 300; // 6s
const BRAND_END = 360; // 8s
const SUBTITLE_START = 320; // 8s

const TYPEWRITER_TEXT = 'Track your LeetCode progress';
const BRAND_TEXT = 'LeetCode Widget';
const SUBTITLE_TEXT = 'Your AC. Right on your Android home screen.';

// Contribution graph data (7 days x 24 weeks = 168 squares)
// Generate random activity levels (0-4) for a realistic look
const generateContributionData = () => {
	const data: number[][] = [];
	for (let week = 0; week < 24; week++) {
		const weekData: number[] = [];
		for (let day = 0; day < 7; day++) {
			// More activity in recent weeks
			const activity = week < 8 
				? Math.floor(Math.random() * 2) // Less activity in older weeks
				: Math.floor(Math.random() * 5); // More activity in recent weeks
			weekData.push(activity);
		}
		data.push(weekData);
	}
	return data;
};

const CONTRIBUTION_DATA = generateContributionData();

// Contribution graph colors (similar to GitHub/LeetCode)
const CONTRIBUTION_COLORS = [
	'#161b22', // No contributions
	'#0e4429', // 1-2 contributions
	'#006d32', // 3-4 contributions
	'#26a641', // 5-6 contributions
	'#39d353', // 7+ contributions
];

// Helper component for contribution graph
const ContributionGraph: React.FC<{
	frame: number;
	startFrame: number;
}> = ({frame, startFrame}) => {
	const graphProgress = interpolate(
		frame,
		[startFrame, startFrame + 60],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	const squaresToShow = Math.floor(CONTRIBUTION_DATA.length * graphProgress);
	const squareSize = 12;
	const gap = 3;
	const graphWidth = 24 * (squareSize + gap);
	const graphHeight = 7 * (squareSize + gap);

	// Animate each square with stagger
	const getSquareOpacity = (week: number, day: number) => {
		const squareIndex = week * 7 + day;
		const totalSquares = CONTRIBUTION_DATA.length * 7;
		const squareProgress = squareIndex / totalSquares;
		const squareStartFrame = startFrame + squareProgress * 60;
		
		return interpolate(
			frame,
			[squareStartFrame, squareStartFrame + 5],
			[0, 1],
			{
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
			}
		);
	};

	const getSquareScale = (week: number, day: number) => {
		const squareIndex = week * 7 + day;
		const totalSquares = CONTRIBUTION_DATA.length * 7;
		const squareProgress = squareIndex / totalSquares;
		const squareStartFrame = startFrame + squareProgress * 60;
		
		return interpolate(
			frame,
			[squareStartFrame, squareStartFrame + 5],
			[0.3, 1],
			{
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
			}
		);
	};

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '8px',
				alignItems: 'center',
			}}
		>
			<div
				style={{
					fontSize: '14px',
					color: '#ffffff',
					opacity: 0.7,
					marginBottom: '8px',
					fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
				}}
			>
				Last 6 months of activity
			</div>
			<div
				style={{
					display: 'flex',
					gap: `${gap}px`,
					flexDirection: 'row',
				}}
			>
				{/* Day labels */}
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: `${gap}px`,
						paddingRight: '8px',
						justifyContent: 'space-between',
					}}
				>
					{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
						<div
							key={day}
							style={{
								width: `${squareSize}px`,
								height: `${squareSize}px`,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: '10px',
								color: '#666',
								fontFamily: 'SF Mono, Monaco, monospace',
							}}
						>
							{idx % 2 === 0 ? day : ''}
						</div>
					))}
				</div>

				{/* Graph squares */}
				<div
					style={{
						display: 'flex',
						gap: `${gap}px`,
						flexDirection: 'row',
					}}
				>
					{CONTRIBUTION_DATA.slice(0, squaresToShow).map((week, weekIdx) => (
						<div
							key={weekIdx}
							style={{
								display: 'flex',
								flexDirection: 'column',
								gap: `${gap}px`,
							}}
						>
							{week.map((activity, dayIdx) => {
								const opacity = getSquareOpacity(weekIdx, dayIdx);
								const scale = getSquareScale(weekIdx, dayIdx);
								
								return (
									<div
										key={dayIdx}
										style={{
											width: `${squareSize}px`,
											height: `${squareSize}px`,
											backgroundColor: CONTRIBUTION_COLORS[activity] || CONTRIBUTION_COLORS[0],
											borderRadius: '2px',
											opacity,
											transform: `scale(${scale})`,
											transition: 'all 0.1s ease',
										}}
									/>
								);
							})}
						</div>
					))}
				</div>
			</div>

			{/* Legend */}
			<div
				style={{
					display: 'flex',
					gap: '4px',
					alignItems: 'center',
					marginTop: '12px',
					opacity: interpolate(
						frame,
						[startFrame + 40, startFrame + 60],
						[0, 1],
						{
							extrapolateLeft: 'clamp',
							extrapolateRight: 'clamp',
						}
					),
				}}
			>
				<span style={{fontSize: '12px', color: '#666', marginRight: '8px'}}>Less</span>
				{CONTRIBUTION_COLORS.map((color, idx) => (
					<div
						key={idx}
						style={{
							width: '10px',
							height: '10px',
							backgroundColor: color,
							borderRadius: '2px',
						}}
					/>
				))}
				<span style={{fontSize: '12px', color: '#666', marginLeft: '8px'}}>More</span>
			</div>
		</div>
	);
};

export const LeetCodeWidgetIntro: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	// Background fade in (0-2s)
	const bgOpacity = interpolate(
		frame,
		[0, FADE_IN_END],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	// Grid animation with more movement
	const gridOffset = frame * 0.5;
	const gridPulse = interpolate(
		frame % 120,
		[0, 60, 120],
		[0.05, 0.15, 0.05],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Cursor blink animation
	const cursorOpacity = interpolate(
		frame % 60,
		[0, 30, 31, 60],
		[1, 1, 0, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Typewriter effect (2-4s)
	const typewriterChars = Math.max(
		0,
		Math.floor((frame - TYPEWRITER_START) / 2)
	);
	const displayedText = TYPEWRITER_TEXT.slice(0, typewriterChars);
	const showTypewriterCursor = frame >= TYPEWRITER_START && frame < TYPEWRITER_END + 20;

	// Graph animation (4-6s)
	const graphSlideIn = spring({
		frame: Math.max(0, frame - GRAPH_START),
		fps,
		config: {
			damping: 200,
			stiffness: 200,
			mass: 0.5,
		},
	});

	const graphY = interpolate(graphSlideIn, [0, 1], [100, 0]);
	const graphOpacity = interpolate(
		frame,
		[GRAPH_START, GRAPH_START + 20],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	// Zoom effect during graph transition
	const zoomScale = interpolate(
		frame,
		[GRAPH_START, GRAPH_END],
		[1, 1.05],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	// Brand text animation (6-8s) with character-by-character reveal
	const brandSpring = spring({
		frame: Math.max(0, frame - BRAND_START),
		fps,
		config: {
			damping: 200,
			stiffness: 200,
			mass: 0.5,
		},
	});

	const brandScale = interpolate(brandSpring, [0, 1], [0.8, 1]);
	const brandOpacity = interpolate(
		frame,
		[BRAND_START, BRAND_START + 20],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	// Character-by-character animation for brand text
	const getCharAnimation = (charIndex: number) => {
		const charStartFrame = BRAND_START + charIndex * 3;
		return {
			opacity: interpolate(
				frame,
				[charStartFrame, charStartFrame + 10],
				[0, 1],
				{
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				}
			),
			scale: interpolate(
				frame,
				[charStartFrame, charStartFrame + 10],
				[0.5, 1],
				{
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				}
			),
		};
	};

	// Underline glow effect with pulse
	const underlineGlow = interpolate(
		frame,
		[BRAND_START + 20, BRAND_START + 40, BRAND_START + 60],
		[0, 1, 0.3],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	const underlinePulse = interpolate(
		(frame - BRAND_START) % 60,
		[0, 30, 60],
		[0.8, 1, 0.8],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Subtitle animation (8-10s)
	const subtitleOpacity = interpolate(
		frame,
		[SUBTITLE_START, SUBTITLE_START + 30],
		[0, 1],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	const subtitleY = interpolate(
		frame,
		[SUBTITLE_START, SUBTITLE_START + 30],
		[20, 0],
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
		}
	);

	// Floating particles animation
	const particleCount = 20;
	const particles = Array.from({length: particleCount}, (_, i) => {
		const baseX = (i * 37) % 100;
		const baseY = (i * 73) % 100;
		const speed = 0.1 + (i % 3) * 0.05;
		const x = (baseX + frame * speed) % 100;
		const y = (baseY + frame * speed * 0.7) % 100;
		const opacity = 0.1 + (i % 2) * 0.05;
		return {x, y, opacity};
	});

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#0f0f0f',
				opacity: bgOpacity,
			}}
		>
			{/* Floating particles */}
			<AbsoluteFill
				style={{
					opacity: 0.3,
				}}
			>
				{particles.map((particle, i) => (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: `${particle.x}%`,
							top: `${particle.y}%`,
							width: '4px',
							height: '4px',
							backgroundColor: '#ffa116',
							borderRadius: '50%',
							opacity: particle.opacity,
							boxShadow: '0 0 8px #ffa116',
						}}
					/>
				))}
			</AbsoluteFill>

			{/* Animated grid background with pulse */}
			<AbsoluteFill
				style={{
					opacity: 0.1 + gridPulse,
				}}
			>
				<svg
					width="100%"
					height="100%"
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
					}}
				>
					<defs>
						<pattern
							id="grid"
							width="40"
							height="40"
							patternUnits="userSpaceOnUse"
						>
							<path
								d="M 40 0 L 0 0 0 40"
								fill="none"
								stroke="#ffa116"
								strokeWidth="0.5"
								opacity="0.3"
							/>
						</pattern>
					</defs>
					<rect
						width="100%"
						height="100%"
						fill="url(#grid)"
						style={{
							transform: `translate(${gridOffset % 40}px, ${gridOffset % 40}px)`,
						}}
					/>
				</svg>
			</AbsoluteFill>

			{/* Main content container with zoom */}
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					transform: `scale(${zoomScale})`,
					transformOrigin: 'center center',
				}}
			>
				{/* Phase 1: Cursor (0-2s) */}
				{frame < TYPEWRITER_START && (
					<div
						style={{
							fontSize: '48px',
							color: '#ffa116',
							fontFamily: 'SF Mono, Monaco, "Cascadia Code", "Roboto Mono", Consolas, monospace',
						}}
					>
						<span
							style={{
								display: 'inline-block',
								width: '4px',
								height: '48px',
								backgroundColor: '#ffa116',
								opacity: cursorOpacity,
							}}
						/>
					</div>
				)}

				{/* Phase 2: Typewriter (2-4s) */}
				{frame >= TYPEWRITER_START && frame < GRAPH_START && (
					<div
						style={{
							fontSize: '48px',
							color: '#ffffff',
							fontFamily: 'SF Mono, Monaco, "Cascadia Code", "Roboto Mono", Consolas, monospace',
							textAlign: 'center',
							lineHeight: '1.2',
						}}
					>
						{displayedText}
						{showTypewriterCursor && (
							<span
								style={{
									display: 'inline-block',
									width: '4px',
									height: '48px',
									backgroundColor: '#ffa116',
									marginLeft: '8px',
									opacity: cursorOpacity,
								}}
							/>
						)}
					</div>
				)}

				{/* Phase 3: Contribution graph (4-6s) */}
				{frame >= GRAPH_START && frame < BRAND_START && (
					<div
						style={{
							opacity: graphOpacity,
							transform: `translateY(${graphY}px)`,
							backgroundColor: '#1a1a1a',
							padding: '32px',
							borderRadius: '12px',
							boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
						}}
					>
						<ContributionGraph frame={frame} startFrame={GRAPH_START} />
					</div>
				)}

				{/* Phase 4: Brand text (6-8s) with yellow L and W */}
				{frame >= BRAND_START && (
					<div
						style={{
							position: 'absolute',
							top: '50%',
							left: '50%',
							transform: `translate(-50%, -50%) scale(${brandScale})`,
							opacity: brandOpacity,
							textAlign: 'center',
						}}
					>
						<div
							style={{
								fontSize: '64px',
								fontWeight: 'bold',
								fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
								letterSpacing: '-0.02em',
								marginBottom: '8px',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								gap: '0',
							}}
						>
							{BRAND_TEXT.split('').map((char, index) => {
								const isL = char === 'L';
								const isW = char === 'W';
								const charAnim = getCharAnimation(index);
								
								return (
									<span
										key={index}
										style={{
											color: isL || isW ? '#ffa116' : '#ffffff',
											display: 'inline-block',
											opacity: charAnim.opacity,
											transform: `scale(${charAnim.scale})`,
										}}
									>
										{char === ' ' ? '\u00A0' : char}
									</span>
								);
							})}
						</div>
						<div
							style={{
								height: '4px',
								width: '100%',
								background: `linear-gradient(90deg, transparent, #ffa116, transparent)`,
								opacity: underlineGlow * underlinePulse,
								boxShadow: `0 0 ${20 * underlinePulse}px #ffa116`,
								marginTop: '12px',
							}}
						/>
					</div>
				)}

				{/* Phase 5: Subtitle (8-10s) */}
				{frame >= SUBTITLE_START && (
					<div
						style={{
							position: 'absolute',
							bottom: '120px',
							left: '50%',
							transform: `translate(-50%, ${subtitleY}px)`,
							opacity: subtitleOpacity,
							textAlign: 'center',
						}}
					>
						<div
							style={{
								fontSize: '24px',
								color: '#ffffff',
								opacity: 0.7,
								fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',
								letterSpacing: '0.01em',
							}}
						>
							{SUBTITLE_TEXT}
						</div>
					</div>
				)}
			</div>
		</AbsoluteFill>
	);
};
