import { useEffect } from 'react';

/**
 * Zero-lag cursor.
 * The pixel-art cursor is the OS hardware cursor (see `cursor: url(/Cursor/pointer.png)` in index.css),
 * so it moves 1:1 with the mouse — no JS tracking, no lerp, no spring.
 * Over interactive elements it switches to the pixel hand (hand.png) via pure CSS.
 * This component only enables that styling on precise pointers (desktop); touch devices are untouched.
 */
export default function CustomCursor() {
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => document.documentElement.classList.toggle('custom-cursor', mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, []);

  return null;
}
