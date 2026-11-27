import { useEffect, useRef } from 'react';
import './ShowreelClip.css';

type Props = {
  src: string;
  /** CSS object-position, to keep the subject in frame when the card crops. */
  focus?: string;
};

/**
 * Short looping clip from the showreel (decorative, muted). Plays only while
 * on screen; under reduced motion it stays on its first frame.
 */
export function ShowreelClip({ src, focus = '50% 50%' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let onScreen = true;

    const sync = () => {
      if (reduceMq.matches || !onScreen || document.hidden) video.pause();
      else video.play().catch(() => {});
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(video);
    document.addEventListener('visibilitychange', sync);
    reduceMq.addEventListener('change', sync);
    sync();

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduceMq.removeEventListener('change', sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="showreel-clip"
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      style={{ objectPosition: focus }}
    />
  );
}
