import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import gelatinaImg from '../assets/gelatina_cerveza.png';
import paquete1 from '../assets/cerveza-paquete1.png';
import paquete2 from '../assets/cerveza-paquete2.png';
import paquete3 from '../assets/cerveza-paquete3.png';

gsap.registerPlugin(ScrollTrigger);

// ─── Tilt 3D Hook ────────────────────────────────────────────────────────────
function useTilt(ref: React.RefObject<HTMLDivElement | null>, disabled: boolean) {
  useEffect(() => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      gsap.to(el, {
        rotateY: dx * 10,
        rotateX: -dy * 10,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out',
      });

      // Dynamic sheen highlight
      const sheenEl = el.querySelector<HTMLDivElement>('.card-sheen');
      if (sheenEl) {
        sheenEl.style.background = `radial-gradient(circle at ${((dx + 1) / 2) * 100}% ${((dy + 1) / 2) * 100}%, rgba(240,232,160,0.15) 0%, transparent 70%)`;
      }
    };

    const handleLeave = () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.5)',
      });
      const sheenEl = el.querySelector<HTMLDivElement>('.card-sheen');
      if (sheenEl) sheenEl.style.background = 'transparent';
    };

    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', handleLeave);
    };
  }, [ref, disabled]);
}

// ─── Individual Tilt Card ─────────────────────────────────────────────────────
interface SpecialItem {
  id: number;
  badge: string;
  name: string;
  desc: string;
  price: string;
  tag: string;
  image: string;
}

function TiltCard({
  item,
  disabled,
}: {
  item: SpecialItem;
  disabled: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  useTilt(cardRef, disabled);

  return (
    <div
      ref={cardRef}
      className="special-card"
      data-cursor="hover"
      style={{
        backgroundColor: 'var(--red-primary)',
        border: '1px solid rgba(255,245,225,0.25)',
        borderRadius: '20px',
        padding: '0',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(192,24,28,0.35)',
        cursor: 'pointer',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.borderColor = 'rgba(255,245,225,0.5)';
          e.currentTarget.style.boxShadow = '0 30px 60px rgba(192,24,28,0.5), 0 0 30px rgba(212,160,23,0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.borderColor = 'rgba(255,245,225,0.25)';
          e.currentTarget.style.boxShadow = '0 20px 50px rgba(192,24,28,0.35)';
        }
      }}
    >
      {/* Dynamic sheen layer */}
      <div
        className="card-sheen"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
          borderRadius: '20px',
          transition: 'background 0.1s ease',
        }}
      />

      {/* Product Badge */}
      <span
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          backgroundColor: 'var(--gray-dark)',
          color: '#ffffff',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.65rem',
          fontWeight: 700,
          padding: '5px 12px',
          borderRadius: '6px',
          letterSpacing: '1.5px',
          zIndex: 11,
          textTransform: 'uppercase',
          boxShadow: '0 4px 12px rgba(200,35,51,0.4)',
        }}
      >
        {item.badge}
      </span>

      {/* Image — always fully visible */}
      <div
        className="card-img-wrapper"
        style={{
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          backgroundColor: 'var(--red-dark)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 16px 8px',
          minHeight: '220px',
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          style={{
            width: '100%',
            height: 'auto',
            maxHeight: '260px',
            objectFit: 'contain',
            objectPosition: 'center',
            display: 'block',
            transition: disabled ? 'none' : 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
            willChange: 'transform',
            filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.5))',
          }}
          onMouseEnter={(e) => {
            if (!disabled) e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            if (!disabled) e.currentTarget.style.transform = 'scale(1)';
          }}
        />
        {/* Subtle bottom fade into card content */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '40px',
            background: 'linear-gradient(to top, rgba(13,5,0,0.9) 0%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Card Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1 }}>
        {/* Flavor tag */}
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: 'var(--gold-light)',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          {item.tag}
        </span>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            color: '#FFF5E1',
            lineHeight: 1.2,
          }}
        >
          {item.name}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.88rem',
            color: '#FFF5E1',
            lineHeight: 1.65,
            flexGrow: 1,
          }}
        >
          {item.desc}
        </p>

        {/* Price + CTA */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '8px',
            borderTop: '1px solid rgba(240,232,160,0.1)',
            paddingTop: '16px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: '#FFF5E1',
              textShadow: '0 0 20px rgba(255,245,225,0.3)',
            }}
          >
            {item.price}
          </span>

          <a
            href={`https://wa.me/5217770000000?text=Hola,%20quiero%20pedir:%20${encodeURIComponent(item.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: 'var(--red-primary)',
              backgroundColor: '#FFF5E1',
              padding: '10px 20px',
              borderRadius: '12px',
              textDecoration: 'none',
              transition: disabled ? 'none' : 'transform 0.2s ease, box-shadow 0.2s ease',
              boxShadow: '0 4px 14px rgba(240,232,160,0.25)',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              if (!disabled) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(240,232,160,0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (!disabled) {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(240,232,160,0.25)';
              }
            }}
          >
            Pedir ahora →
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Featured Card (single item — full width horizontal) ─────────────────────
function FeaturedCard({ item, disabled }: { item: SpecialItem; disabled: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  useTilt(cardRef, disabled);

  return (
    <>
      <div
        ref={cardRef}
        className="special-card featured-card"
        data-cursor="hover"
        style={{
          backgroundColor: 'var(--red-primary)',
          border: '1px solid rgba(255,245,225,0.25)',
          borderRadius: '24px',
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
          cursor: 'pointer',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          minHeight: '420px',
        }}
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.borderColor = 'rgba(240,232,160,0.5)';
            e.currentTarget.style.boxShadow = '0 36px 80px rgba(0,0,0,0.7), 0 0 40px rgba(240,232,160,0.08)';
          }
        }}
        onMouseLeave={(e) => {
          if (!disabled) {
            e.currentTarget.style.borderColor = 'rgba(217, 125, 84, 0.35)';
            e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.6)';
          }
        }}
      >
        {/* Dynamic sheen */}
        <div className="card-sheen" aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 10,
          pointerEvents: 'none', borderRadius: '24px',
          transition: 'background 0.1s ease',
        }} />

        {/* Badge */}
        <span style={{
          position: 'absolute', top: '20px', right: '20px',
          backgroundColor: 'var(--crimson)', color: '#fff',
          fontFamily: 'var(--font-sans)', fontSize: '0.65rem', fontWeight: 700,
          padding: '6px 14px', borderRadius: '6px', letterSpacing: '1.5px',
          zIndex: 11, textTransform: 'uppercase',
          boxShadow: '0 4px 12px rgba(200,35,51,0.4)',
        }}>
          {item.badge}
        </span>

        {/* Left: full image */}
        <div style={{
          position: 'relative', backgroundColor: 'var(--red-dark)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '32px', overflow: 'hidden',
        }}>
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(circle at 50% 60%, rgba(240,232,160,0.07) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <img
            src={gelatinaImg}
            alt={item.name}
            style={{
              width: '100%', height: '100%',
              objectFit: 'contain', objectPosition: 'center',
              maxHeight: '360px', display: 'block',
              filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.6))',
              transition: disabled ? 'none' : 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
              willChange: 'transform', position: 'relative', zIndex: 2,
            }}
            onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(1.04)'; }}
            onMouseLeave={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(1)'; }}
          />
          {/* Right edge fade */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: 0, right: 0,
            width: '80px', height: '100%',
            background: 'linear-gradient(to right, transparent 0%, rgba(26,10,0,0.85) 100%)',
            pointerEvents: 'none', zIndex: 3,
          }} />
        </div>

        {/* Right: content */}
        <div style={{
          padding: '40px 40px 36px 32px',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', gap: '16px',
          zIndex: 2, position: 'relative',
        }}>
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 700,
            color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '3px',
          }}>
            {item.tag}
          </span>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            color: '#FFF5E1', lineHeight: 1.05,
            letterSpacing: '1px',
          }}>
            {item.name}
          </h3>
          <div style={{ height: 2, width: 48, backgroundColor: 'var(--caramel)', borderRadius: 2 }} />
          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.95rem',
            color: '#FFF5E1', lineHeight: 1.75, maxWidth: '380px',
          }}>
            {item.desc}
          </p>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '20px',
            marginTop: '8px', paddingTop: '20px',
            borderTop: '1px solid rgba(240,232,160,0.1)',
          }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: '2.4rem',
              color: '#FFF5E1', textShadow: '0 0 24px rgba(255,245,225,0.35)', lineHeight: 1,
            }}>
              {item.price}
            </span>
            <a
              href={`https://wa.me/5217770000000?text=Hola,%20quiero%20pedir:%20${encodeURIComponent(item.name)}`}
              target="_blank" rel="noopener noreferrer" data-cursor="hover"
              style={{
                fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.9rem',
                color: 'var(--red-primary)', backgroundColor: 'var(--cream-white)',
                padding: '13px 28px', borderRadius: '14px', textDecoration: 'none',
                transition: disabled ? 'none' : 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease',
                boxShadow: '0 6px 20px rgba(240,232,160,0.3)',
                display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (!disabled) {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(240,232,160,0.45)';
                }
              }}
              onMouseLeave={(e) => {
                if (!disabled) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(240,232,160,0.3)';
                }
              }}
            >
              Pedir ahora →
            </a>
          </div>
        </div>
      </div >

      {/* Responsive: stack vertically on mobile */}
      < style > {`
        @media (max-width: 700px) {
          .featured-card {
            grid-template-columns: 1fr !important;
            min-height: unset !important;
          }
        }
      `}</style >
    </>
  );
}

// ─── Section ────────────────────────────────────────────────────────────────
export default function Especiales() {


  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    // ── Title reveal (whole element — never mutate innerHTML) ──────────────
    const titleEl = titleRef.current;
    if (titleEl) {
      gsap.fromTo(
        titleEl,
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleEl,
            start: 'top 88%',
          },
        }
      );
    }

    // ── Subtitle fade ──────────────────────────────────────────────────────
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: subtitleRef.current,
          start: 'top 90%',
        },
      }
    );

    // ── Cards: stagger + clip-path reveal ─────────────────────────────────
    const cardsContainer = cardsRef.current;
    if (cardsContainer) {
      const cards = cardsContainer.querySelectorAll('.special-card');
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 60,
          clipPath: 'inset(0 0 100% 0 round 20px)',
        },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0 round 20px)',
          stagger: 0.18,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsContainer,
            start: 'top 82%',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [shouldReduceMotion]);

  const specialItems: SpecialItem[] = [
    {
      id: 1,
      badge: '¡Tiempo limitado!',
      name: 'Gelatina de Cerveza',
      desc: 'Tarro personalizado de gelatina artesanal de piña que simula ser cerveza con capa de espuma.',
      price: '$140',
      tag: 'Paquete 1',
      image: paquete1
    },
    {
      id: 2,
      badge: '¡Tiempo limitado!',
      name: 'Gelatina de Cerveza',
      desc: 'Tarro personalizado + 1 cerveza, de gelatina artesanal de piña que simulan ser de cerveza con capa de espuma.',
      price: '$160',
      tag: 'Paquete 2',
      image: paquete2
    },
    {
      id: 3,
      badge: '¡Tiempo limitado!',
      name: 'Gelatina de Cerveza',
      desc: '3 vasos tequileros de gelatina que simulan ser de cerveza con capa de espuma celestial.',
      price: '$180',
      tag: 'Paquete 3',
      image: paquete3
    },
  ];

  return (
    <section
      id="especiales"
      // ref={containerRef}
      style={{
        position: 'relative',
        background: 'var(--cream-white)',
        color: 'var(--choco)',
        overflow: 'hidden',
      }}
      className="section-padding"
    >
      {/* SVG Noise texture */}
      <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <filter id="noiseFilterEsp">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilterEsp)" />
      </svg>

      {/* Decorative blobs */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-80px', right: '-80px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(170,36,34,0.15) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '-60px', left: '-60px',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(26,10,0,0.08) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Top badge */}
        <div ref={subtitleRef} style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px', opacity: shouldReduceMotion ? 1 : 0 }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.70rem',
              fontWeight: 700,
              color: 'var(--red-dark)',
              border: '1px solid rgba(133,20,20,0.4)',
              padding: '7px 18px',
              borderRadius: '9999px',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              backgroundColor: 'rgba(255,255,255,0.35)',
              backdropFilter: 'blur(10px)',
            }}
          >
            ✦ Edición limitada · Junio 2026 ✦
          </span>
        </div>

        {/* Title */}
        <h2
          ref={titleRef}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
            fontWeight: "bold",
            textAlign: 'center',
            marginBottom: '40px',
            color: 'var(--choco)',
            lineHeight: 1.2,
          }}
        >
          Especiales del Mes del Papá
        </h2>

        {/* ── Conditional layout: 1 item = featured, >1 = grid ── */}
        {specialItems.length === 1 ? (
          <FeaturedCard item={specialItems[0]} disabled={shouldReduceMotion} />
        ) : (
          <div
            ref={cardsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px',
            }}
          >
            {specialItems.map((item) => (
              <TiltCard key={item.id} item={item} disabled={shouldReduceMotion} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
