import type { ReactNode } from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

/** Eased 0..1 progress between two frames. */
export const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.3, 0, 0.2, 1) });

/** Every scene starts and ends on the finished picture: a part clears at the start and returns at `at`. */
export const shown = (frame: number, at: number, length = 10) => (frame < at ? 1 - ease(frame, 2, 12) : ease(frame, at, at + length));

/** A bump that rises and falls around a moment; used for emphasis. */
export const pulse = (frame: number, at: number, length = 22) => Math.sin(Math.PI * interpolate(frame, [at, at + length], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

export const Returning = ({ at, children, rise = 0 }: { at: number; children: ReactNode; rise?: number }) => {
  const frame = useCurrentFrame();
  const visible = shown(frame, at);
  return <g opacity={visible} transform={`translate(0 ${frame < at ? 0 : (1 - visible) * rise})`}>{children}</g>;
};

/** A solid line that draws itself. */
export const Draw = ({ d, at, length = 16, color = '#22d3ee', width = 2, opacity = 1 }: { d: string; at: number; length?: number; color?: string; width?: number; opacity?: number }) => {
  const frame = useCurrentFrame();
  const drawing = frame >= at;
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={width} pathLength={1} strokeDasharray={drawing && frame < at + length ? 1 : undefined}
      strokeDashoffset={drawing ? 1 - ease(frame, at, at + length) : 0} opacity={opacity * (drawing ? 1 : 1 - ease(frame, 2, 12))} />
  );
};

type Point = [number, number];
/** A glowing dot that travels along a cubic curve (or a straight line given two points). */
export const Packet = ({ path, at, length = 18, color = '#22d3ee' }: { path: Point[]; at: number; length?: number; color?: string }) => {
  const frame = useCurrentFrame();
  if (frame < at || frame > at + length) return null;
  const t = ease(frame, at, at + length);
  const [a, b, c, d] = path.length === 4 ? path : [path[0], path[0], path[1], path[1]];
  const on = (i: 0 | 1) => (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t ** 2 * c[i] + t ** 3 * d[i];
  const opacity = Math.min(1, (frame - at) / 3, (at + length - frame) / 3);
  return (
    <g opacity={opacity}>
      <circle cx={on(0)} cy={on(1)} r={13} fill={color} opacity={0.22} />
      <circle cx={on(0)} cy={on(1)} r={6} fill={color} />
    </g>
  );
};

export const Stage = ({ children }: { children: ReactNode }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 800 450" width="100%" height="100%" fontFamily="'JetBrains Mono Variable', monospace" style={{ fontVariantLigatures: 'none' }}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0b1b33" /><stop offset="1" stopColor="#0a1222" /></linearGradient>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#16243d" strokeWidth="1" /></pattern>
      </defs>
      <rect width="800" height="450" fill="url(#bg)" />
      <rect width="800" height="450" fill="url(#grid)" />
      {children}
    </svg>
  </AbsoluteFill>
);

export const Panel = ({ x, y, w, h, r = 14 }: { x: number; y: number; w: number; h: number; r?: number }) => <rect x={x} y={y} width={w} height={h} rx={r} fill="#0f2240" stroke="#1e3a5f" />;
