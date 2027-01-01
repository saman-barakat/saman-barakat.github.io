import { useEffect, useRef, useState } from 'react';
import type { Project } from '../types';
import { cn } from '../lib/utils';

interface Props {
  project: Project;
  alt?: string;
  className?: string;
  /** Load the picture straight away, for covers at the top of a page. */
  eager?: boolean;
}

/**
 * Project illustration. When the project has an animation it plays once as the cover scrolls into view,
 * ends on the same picture, and replays when the card is hovered. Visitors who ask for reduced motion or
 * data saving only get the still picture, and the video is never downloaded.
 */
export default function ProjectCover({ project, alt = '', className, eager = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [animate, setAnimate] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!project.animation) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => setAnimate(!reduced.matches && !saveData);
    update();
    reduced.addEventListener('change', update);
    return () => reduced.removeEventListener('change', update);
  }, [project.animation]);

  useEffect(() => {
    const el = box.current;
    if (!animate || !el) return;
    const play = () => {
      // Autoplay can be blocked (e.g. iOS Low Power Mode); the still picture stays in that case.
      video.current?.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play();
    }, { threshold: 0.6 });
    observer.observe(el);
    const card = el.closest('article') ?? el;
    const replay = () => { if (video.current?.ended) play(); };
    card.addEventListener('mouseenter', replay);
    return () => {
      observer.disconnect();
      card.removeEventListener('mouseenter', replay);
    };
  }, [animate]);

  return (
    <div ref={box} className={cn('relative overflow-hidden', className)}>
      <img src={project.image} alt={alt} width={800} height={450} loading={eager ? 'eager' : 'lazy'} decoding="async" className="size-full object-cover" />
      {animate && (
        <video
          ref={video}
          src={project.animation}
          muted
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => setStarted(true)}
          className={cn('pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-200', started ? 'opacity-100' : 'opacity-0')}
        />
      )}
    </div>
  );
}
