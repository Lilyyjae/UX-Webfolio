import { useId } from 'react';
import './BlobBot.css';

/**
 * App-icon style character: a glowing blob peeking up from the bottom of a
 * dark grey rounded square. Its eyes do a stepped "robot" blink, then turn
 * into beating white hearts, then back. Decorative.
 */
export function BlobBot() {
  const id = useId().replace(/:/g, '');
  const u = (name: string) => `${name}-${id}`;

  const heart = 'M0 3.2C-1.9 0.4 -6 0.9 -6 -2.4C-6 -4.9 -3.3 -6.2 -1.3 -4.6L0 -3.4L1.3 -4.6C3.3 -6.2 6 -4.9 6 -2.4C6 0.9 1.9 0.4 0 3.2Z';

  return (
    <svg className="blob-bot" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <clipPath id={u('tile')}>
          <rect x="4" y="4" width="92" height="92" rx="24" />
        </clipPath>
        <linearGradient id={u('bg')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4a4e" />
          <stop offset="1" stopColor="#232326" />
        </linearGradient>
        <radialGradient id={u('blob')} cx="50%" cy="42%" r="58%">
          <stop offset="0" stopColor="#A7A519" />
          <stop offset="0.55" stopColor="#c2bf2e" />
          <stop offset="0.82" stopColor="#e3e07a" />
          <stop offset="1" stopColor="#fbfadf" />
        </radialGradient>
        <radialGradient id={u('eye')} cx="45%" cy="40%" r="65%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f0d6" />
        </radialGradient>
        <linearGradient id={u('heart')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f4f3e2" />
        </linearGradient>
        <filter id={u('glow')} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <g clipPath={`url(#${u('tile')})`}>
        <rect x="4" y="4" width="92" height="92" fill={`url(#${u('bg')})`} />
        {/* soft white halo spilling onto the dark tile */}
        <ellipse cx="50" cy="95" rx="60" ry="58" fill="#f7f5cf" opacity="0.55" filter={`url(#${u('glow')})`} />
        <ellipse cx="50" cy="95" rx="58" ry="56" fill={`url(#${u('blob')})`} />

        <g className="blob-bot__face">
          {[
            { cx: 40, cy: 64, r: -6 },
            { cx: 61, cy: 61, r: 6 },
          ].map((e, i) => (
            <g key={i} transform={`translate(${e.cx} ${e.cy})`}>
              <g className="blob-bot__eye-wrap">
                <ellipse
                  className="blob-bot__eye"
                  rx="7.6"
                  ry="10.2"
                  transform={`rotate(${e.r})`}
                  fill={`url(#${u('eye')})`}
                />
              </g>
              <g className="blob-bot__heart-wrap">
                <path className="blob-bot__heart" d={heart} transform="scale(1.3)" fill={`url(#${u('heart')})`} />
              </g>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
