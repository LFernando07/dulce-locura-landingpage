import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import flanImg from '../assets/flan.png';

gsap.registerPlugin(ScrollTrigger);

// Pure function to generate particle data
function generateParticles() {
  return Array.from({ length: 22 }).map(() => ({
    left: Math.random() * 100,
    size: Math.random() * 7 + 3,
    delay: Math.random() * 12,
    duration: Math.random() * 9 + 7,
    color: (['var(--crimson)', 'var(--gold)', 'var(--caramel)'] as const)[
      Math.floor(Math.random() * 3)
    ],
  }));
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRevealRef = useRef<HTMLSpanElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const sloganRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const [overlayDone, setOverlayDone] = useState(false);
  const [particleData] = useState(generateParticles());

  useEffect(() => {
    if (shouldReduceMotion) {
      // Use layout effect timing to avoid setState warning
      const timer = setTimeout(() => setOverlayDone(true), 0);
      return () => clearTimeout(timer);
    }

    const overlay = overlayRef.current;
    const logoReveal = logoRevealRef.current;
    const curtainLeft = curtainLeftRef.current;
    const curtainRight = curtainRightRef.current;
    const img = imageRef.current;
    const badge = badgeRef.current;
    const t1 = title1Ref.current;
    const t2 = title2Ref.current;
    const slogan = sloganRef.current;
    const btns = buttonsRef.current;
    const hint = scrollHintRef.current;

    if (!overlay || !curtainLeft || !curtainRight) return;

    // ─── MASTER TIMELINE ────────────────────────────────────────────────────
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Page overlay sweeps down (diagonal clip-path reveal)
    tl.set(overlay, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' })
      .to(logoReveal, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
      })
      .to(
        overlay,
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
          duration: 1.1,
          ease: 'power4.inOut',
          onComplete: () => {
            // Use microtask to defer state update
            Promise.resolve().then(() => setOverlayDone(true));
          },
        },
        '+=0.5'
      )

      // 2. Curtains open
      .to(
        [curtainLeft, curtainRight],
        {
          scaleX: 0,
          duration: 1.05,
          ease: 'expo.inOut',
          stagger: 0,
        },
        '-=0.3'
      )

      // 3. Image zoom-in
      .fromTo(
        img,
        { scale: 1.12 },
        { scale: 1, duration: 1.6, ease: 'power2.out' },
        '-=1.1'
      )

      // 4. Content reveal — staggered
      .fromTo(
        badge,
        { y: 24, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.7 },
        '-=0.4'
      );

    // Title letters — split character by character
    if (t1 && t2) {
      const chars1 = t1.querySelectorAll<HTMLSpanElement>('.char');
      const chars2 = t2.querySelectorAll<HTMLSpanElement>('.char');

      tl.fromTo(
        chars1,
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.65, stagger: 0.04, ease: 'power3.out' },
        '-=0.3'
      ).fromTo(
        chars2,
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.65, stagger: 0.04, ease: 'power3.out' },
        '-=0.55'
      );
    }

    tl.fromTo(
      slogan,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      '-=0.3'
    )
      .fromTo(
        btns,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(
        hint,
        { opacity: 0 },
        { opacity: 0.7, duration: 0.5 },
        '-=0.1'
      );

    // ─── PARALLAX SCROLL ─────────────────────────────────────────────────────
    const section = sectionRef.current;
    if (section && img) {
      gsap.to(img, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text moves at slightly different speed
      const content = contentRef.current;
      if (content) {
        gsap.to(content, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }

    // Bouncing scroll hint
    if (hint) {
      gsap.to(hint.querySelector('.bounce-arrow'), {
        y: 10,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 3.5,
      });
    }

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [shouldReduceMotion]);

  // Build character spans for clip-path reveals
  const buildChars = (text: string) =>
    text.split('').map((char, i) => (
      <span
        key={i}
        className="char"
        style={{ display: 'inline-block', willChange: 'transform, opacity' }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <section
      id="inicio"
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: 'var(--choco)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
      }}
    >
      {/* ── PAGE LOAD OVERLAY (diagonal sweep) ─────────────────────────── */}
      {!shouldReduceMotion && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#0a0400',
            zIndex: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: overlayDone ? 'none' : 'all',
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
          }}
        >
          <span
            ref={logoRevealRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5.2rem)',
              color: 'var(--gold)',
              opacity: 0,
              transform: 'translateY(20px)',
              textShadow: '0 0 40px rgba(240,232,160,0.4)',
              letterSpacing: '2px',
            }}
          >
            Dulce Locura
          </span>
        </div>
      )}

      {/* ── BACKGROUND IMAGE ───────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        <img
          ref={imageRef}
          src={flanImg}
          alt="Flan Napolitano artesanal de Dulce Locura"
          loading="eager"
          style={{
            width: '100%',
            height: '115%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.5,
            filter: 'brightness(1.05) contrast(1.15) saturate(1.75)',
            willChange: 'transform',
          }}
        />
        {/* Cinematic vignette overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at center, transparent 30%, rgba(10,4,0,0.7) 100%),
              linear-gradient(to bottom, rgba(10,4,0,0.75) 0%, rgba(10,4,0,0.15) 40%, rgba(10,4,0,0.85) 100%)
            `,
          }}
        />
      </div>

      {/* ── FLOATING PARTICLES ─────────────────────────────────────────── */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, zIndex: 2, overflow: 'hidden' }}
        >
          {particleData.map((p, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
                filter: 'blur(0.5px)',
                opacity: 0.4,
              }}
            />
          ))}
        </div>
      )}

      {/* ── CURTAIN PANELS ─────────────────────────────────────────────── */}
      {!shouldReduceMotion && (
        <>
          <div
            ref={curtainLeftRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '50%',
              height: '100%',
              backgroundColor: '#0a0400',
              zIndex: 20,
              transformOrigin: 'left center',
            }}
          />
          <div
            ref={curtainRightRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '50%',
              height: '100%',
              backgroundColor: '#0a0400',
              zIndex: 20,
              transformOrigin: 'right center',
            }}
          />
        </>
      )}

      {/* ── HERO CONTENT ───────────────────────────────────────────────── */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 30,
          textAlign: 'center',
          maxWidth: '930px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '22px',
          willChange: 'transform',
        }}
      >
        {/* Badge Pill */}
        <div
          ref={badgeRef}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '3px',
            color: 'var(--gold-light)',
            backgroundColor: 'rgba(170, 36, 34, 0.2)',
            border: '1px solid rgba(240, 232, 160, 0.35)',
            padding: '8px 22px',
            borderRadius: '9999px',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            opacity: shouldReduceMotion ? 1 : 0,
            willChange: 'transform, opacity',
          }}
        >
          ✦ Postres artesanales · Neza ✦
        </div>

        {/* Title H1 — chars split for clip-path reveal */}
        <h1
          style={{
            fontFamily: 'var(--font-great)',
            fontSize: 'clamp(6.2rem, 9vw, 7rem)',
            color: 'var(--cream-white)',
            display: 'flex',
            letterSpacing: "2px",
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 5px',
            marginTop: '8px',
            overflow: 'hidden',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          {/* "Dulce" */}
          <span
            ref={title1Ref}
            style={{ display: 'flex', overflow: 'hidden' }}
          >
            {buildChars('Dulce ')}
          </span>
          {/* "Locura" italic gold */}
          <span
            ref={title2Ref}
            style={{
              display: 'flex',
              overflow: 'hidden',
              color: 'var(--cream-white)',
              fontStyle: 'normal',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            {buildChars(' Locura ')}
          </span>
        </h1>

        {/* Slogan */}
        <p
          ref={sloganRef}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1.8rem, 3.8vw, 1.1rem)',
            fontWeight: "bold",
            color: 'var(--pink-baby)',
            letterSpacing: "1.2px",
            textShadow: '0 2px 12px rgba(0,0,0,0.7)',
            marginInline: '0px',
            marginBottom: '8px',
            opacity: shouldReduceMotion ? 1 : 0,
            willChange: 'transform, opacity',
          }}
        >
          {"· Sabor a Locura, Amor a Dulzura ·".toUpperCase()}
        </p>

        {/* CTA Buttons */}
        <div
          ref={buttonsRef}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px',
            marginTop: '8px',
            opacity: shouldReduceMotion ? 1 : 0,
            willChange: 'transform, opacity',
          }}
        >
          <a
            href="#carta"
            data-cursor="hover"
            className="btn-primary-hero"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '1rem',
              color: 'var(--cream-white)',
              backgroundColor: 'var(--crimson)',
              padding: '15px 36px',
              borderRadius: '9999px',
              textDecoration: 'none',
              letterSpacing: '0.5px',
              boxShadow: '0 6px 24px rgba(200,35,51,0.45), inset 0 1px 0 rgba(255,255,255,0.1)',
              transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, background-color 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(200,35,51,0.6), 0 0 20px rgba(240,232,160,0.2)';
              e.currentTarget.style.backgroundColor = 'var(--red-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 6px 24px rgba(200,35,51,0.45), inset 0 1px 0 rgba(255,255,255,0.1)';
              e.currentTarget.style.backgroundColor = 'var(--crimson)';
            }}
          >
            Ver la Carta
          </a>

          <a
            href="https://wa.me/5217770000000"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '1rem',
              color: 'var(--gold-light)',
              backgroundColor: 'transparent',
              border: '1.5px solid rgba(240,232,160,0.6)',
              padding: '13px 34px',
              borderRadius: '9999px',
              textDecoration: 'none',
              letterSpacing: '0.5px',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
              e.currentTarget.style.backgroundColor = 'var(--gold)';
              e.currentTarget.style.color = 'var(--choco)';
              e.currentTarget.style.borderColor = 'var(--gold)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--gold-light)';
              e.currentTarget.style.borderColor = 'rgba(240,232,160,0.6)';
            }}
          >
            Hacer un Pedido
          </a>
        </div>
      </div>

      {/* ── SCROLL HINT ─────────────────────────────────────────────────── */}
      <div
        ref={scrollHintRef}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          color: 'var(--vanilla)',
          opacity: shouldReduceMotion ? 0.6 : 0,
        }}
      >
        {/* Animated line */}
        <div
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'var(--gold)',
            opacity: 0.4,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="scroll-line-inner"
            style={{
              position: 'absolute',
              top: '-100%',
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'var(--gold)',
              animation: 'scrollLineAnim 1.8s ease-in-out infinite',
            }}
          />
        </div>
        <span
          className="bounce-arrow"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            opacity: 0.5,
          }}
        >
          Scroll
        </span>
      </div>

      <style>{`
        @keyframes scrollLineAnim {
          0% { top: -100%; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  );
}
