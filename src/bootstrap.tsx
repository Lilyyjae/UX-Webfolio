import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { accentColor } from './config/eyeChart';
import './styles/global.css';

/** Shared page start-up: accent token + React root. */
export function mount(page: ReactNode) {
  document.documentElement.style.setProperty('--accent', accentColor);
  createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>);
}
