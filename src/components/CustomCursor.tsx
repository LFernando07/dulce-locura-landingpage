import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'click'>('default');

  useEffect(() => {
    // Hide on mobile / touch devices
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (isTouchDevice || shouldReduceMotion) return;

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    // Hide native cursor
    document.body.style.cursor = 'none';

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power2' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power2' });

    const onMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      setIsVisible(true);
    };

    const onLeave = () => setIsVisible(false);
    const onEnter = () => setIsVisible(true);
    const onMouseDown = () => setCursorState('click');
    const onMouseUp = () => setCursorState('default');

    // Detect interactive elements for cursor expansion
    const handleHoverEnter = () => setCursorState('hover');
    const handleHoverLeave = () => setCursorState('default');

    const interactiveSelectors = 'a, button, [role="button"], input, textarea, label, [data-cursor="hover"]';

    const attachHoverListeners = () => {
      document.querySelectorAll<HTMLElement>(interactiveSelectors).forEach((el) => {
        el.addEventListener('mouseenter', handleHoverEnter);
        el.addEventListener('mouseleave', handleHoverLeave);
      });
    };

    // Attach immediately and re-attach on DOM changes (for dynamic content)
    attachHoverListeners();
    const observer = new MutationObserver(attachHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      observer.disconnect();
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  const ringSize = cursorState === 'hover' ? 52 : cursorState === 'click' ? 20 : 36;
  const dotSize = cursorState === 'click' ? 4 : 6;
  const ringOpacity = isVisible ? 1 : 0;

  return (
    <>
      {/* Small dot — precise position */}
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          borderRadius: '50%',
          backgroundColor: 'var(--gold)',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.2s ease, height 0.2s ease, opacity 0.3s ease',
          mixBlendMode: 'difference',
        }}
      />
      {/* Lagging ring */}
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          borderRadius: '50%',
          border: `1.5px solid ${cursorState === 'hover' ? 'var(--gold)' : 'rgba(240, 232, 160, 0.6)'}`,
          backgroundColor: cursorState === 'hover' ? 'rgba(240, 232, 160, 0.08)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: 'translate(-50%, -50%)',
          opacity: ringOpacity,
          transition: 'width 0.35s cubic-bezier(0.34,1.56,0.64,1), height 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease, border-color 0.2s ease, background-color 0.2s ease',
        }}
      />
    </>
  );
}
