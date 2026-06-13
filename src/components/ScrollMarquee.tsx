import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollMarqueeProps {
  text?: string;
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
}

export default function ScrollMarquee({
  text = 'Dulce Locura · Postres Artesanales · Neza · Hecho con Amor ·',
  speed = 60,
  direction = 'left',
  className = '',
}: ScrollMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const track = trackRef.current;
    if (!track) return;

    // Calculate width of one set of items for seamless loop
    const totalWidth = track.scrollWidth / 2;
    const duration = totalWidth / speed;
    const dir = direction === 'left' ? -1 : 1;

    const tween = gsap.to(track, {
      x: dir * totalWidth,
      duration,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: number) => {
          const mod = parseFloat(String(x)) % totalWidth;
          return String(mod);
        }),
      },
    });

    // React to scroll velocity — speed up on scroll, slow down at rest
    let velocityTimeout: ReturnType<typeof setTimeout>;
    const handleScroll = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity());
        const factor = Math.min(1 + velocity / 600, 4); // cap at 4x speed
        tween.timeScale(factor);
        clearTimeout(velocityTimeout);
        velocityTimeout = setTimeout(() => {
          gsap.to(tween, { timeScale: 1, duration: 0.8, ease: 'power2.out' });
        }, 200);
      },
    });

    return () => {
      tween.kill();
      handleScroll.kill();
      clearTimeout(velocityTimeout);
    };
  }, [shouldReduceMotion, speed, direction]);

  // Repeat text enough times to fill viewport
  const items = Array(8).fill(text);

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{
        overflow: 'hidden',
        padding: '20px 0',
        position: 'relative',
        borderTop: '1px solid rgba(240, 232, 160, 0.08)',
        borderBottom: '1px solid rgba(240, 232, 160, 0.08)',
        backgroundColor: 'var(--red-primary)',
      }}
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '120px',
          height: '100%',
          background: 'linear-gradient(to right, var(--choco) 0%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '120px',
          height: '100%',
          background: 'linear-gradient(to left, var(--choco) 0%, transparent 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      <div
        ref={trackRef}
        style={{
          display: 'flex',
          gap: '0',
          whiteSpace: 'nowrap',
          willChange: 'transform',
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)',
              fontWeight: "bold",
              fontStyle: 'normal',
              color: 'var(--vanilla)',
              padding: '0 32px',
              letterSpacing: '5px',
            }}
          >
            {(item as string).toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  );
}
