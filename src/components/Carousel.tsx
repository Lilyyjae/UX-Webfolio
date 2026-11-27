import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import './Carousel.css';

export type CarouselImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

type Props = {
  images: CarouselImage[];
  label: string;
  /** Button / slide labels in the page language. */
  text: { prev: string; next: string; slide: (n: number, total: number) => string };
};

/**
 * One image at a time, moved with the arrow buttons, the keyboard arrows
 * (while the carousel has focus) or a swipe. Wraps around at the ends.
 */
export function Carousel({ images, label, text }: Props) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const go = (d: number) => setIndex((i) => (i + d + total) % total);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    }
  };

  // Swipe: a horizontal drag of 40px or more turns the page.
  const start = useRef<{ x: number; y: number } | null>(null);
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') start.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
  };

  const current = images[index];

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKey}
    >
      <div
        className="carousel__stage"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (start.current = null)}
      >
        <ul className="carousel__track" style={{ transform: `translateX(${-index * 100}%)` }}>
          {images.map((img, i) => (
            <li
              key={img.src}
              className="carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={text.slide(i + 1, total)}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              <img
                src={img.src}
                width={img.width}
                height={img.height}
                alt={img.alt}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </li>
          ))}
        </ul>

        <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={() => go(-1)} aria-label={text.prev}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" className="carousel__arrow carousel__arrow--next" onClick={() => go(1)} aria-label={text.next}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="carousel__foot">
        <p className="carousel__caption" aria-live="polite">
          {current.caption}
        </p>
        <span className="carousel__count">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
