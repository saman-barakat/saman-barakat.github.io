import { motion, useReducedMotion } from 'framer-motion';

/** Decorative background for the hero: grid, two slow-drifting glows and a faint node network. */
export default function HeroBackground() {
  const reduce = useReducedMotion();
  const drift = (x: number, y: number, d: number) =>
    reduce ? {} : { animate: { x: [0, x, 0], y: [0, y, 0] }, transition: { duration: d, repeat: Infinity, ease: 'easeInOut' as const } };

  const nodes = [
    [8, 22], [18, 64], [30, 38], [44, 80], [57, 18], [70, 56], [83, 30], [92, 74], [64, 88], [38, 12],
  ];
  const edges = [
    [0, 2], [2, 4], [4, 6], [6, 5], [5, 7], [1, 2], [2, 3], [3, 8], [8, 5], [9, 4], [9, 0],
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <motion.div
        {...drift(40, 30, 18)}
        className="absolute -left-24 top-10 size-[26rem] rounded-full opacity-30 blur-3xl dark:opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 65%)' }}
      />
      <motion.div
        {...drift(-30, 40, 22)}
        className="absolute -right-20 bottom-0 size-[30rem] rounded-full opacity-30 blur-3xl dark:opacity-20"
        style={{ background: 'radial-gradient(circle, var(--accent-2), transparent 65%)' }}
      />
      <svg className="absolute inset-0 size-full opacity-[0.35] dark:opacity-25" viewBox="0 0 100 100" preserveAspectRatio="none">
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="var(--subtle)" strokeWidth="0.08" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {nodes.map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute size-1.5 rounded-full bg-accent-2/60"
          style={{ left: `${x}%`, top: `${y}%` }}
          {...(reduce ? {} : { animate: { opacity: [0.25, 0.9, 0.25] }, transition: { duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.4 } })}
        />
      ))}
    </div>
  );
}
