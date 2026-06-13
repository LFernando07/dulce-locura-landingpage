import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SocialCard {
  name: string;
  handle: string;
  status?: string;
  href: string;
  color: string;
  icon: React.ReactNode;
  active: boolean;
}

export default function Contacto() {
  const shouldReduceMotion = useReducedMotion();

  const socialData: SocialCard[] = [
    {
      name: 'Instagram',
      handle: '@dulce.locura.neza',
      href: 'https://www.instagram.com/dulce.locura.neza',
      color: '#E1306C', // Instagram pink/red
      active: true,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    {
      name: 'WhatsApp',
      handle: '+52 1 55 4004 1797',
      href: 'https://wa.me/5215540041797',
      color: '#25D366', // WhatsApp Green
      active: true,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      )
    },
    {
      name: 'Teléfono',
      handle: '+52 1 55 4004 1797',
      href: 'tel:+5215540041797',
      color: 'var(--brown-mid)', // Custom brown
      active: true,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      handle: 'Próximamente',
      href: '#',
      color: '#1877F2', // Facebook Blue
      active: false,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    }
  ];

  // Motion variants
  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 120,
        damping: 15,
      }
    }
  };

  return (
    <section
      id="contacto"
      style={{
        background: 'linear-gradient(to bottom, var(--cream-white) 0%, var(--vanilla) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="section-padding"
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Section Heading */}
        <h2
          style={{
            fontFamily: 'var(--font-great)',
            letterSpacing: "3px",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            textAlign: 'center',
            marginBottom: '16px',
            color: 'var(--black)',
          }}
        >
          ¿Hacemos un <span style={{ color: 'var(--red-primary)' }}>Pedido?</span>
        </h2>

        {/* Tagline Centrado */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
            textAlign: 'center',
            color: 'var(--brown-mid)',
            marginBottom: '60px',
            fontWeight: "bold",
          }}
        >
          ¿Se te antojó algo? 🍮 Escríbenos y hacemos tu pedido con amor 💛
        </p>

        {/* Grid of Social Cards */}
        <motion.div
          variants={gridVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            marginBottom: '60px',
          }}
        >
          {socialData.map((social) => {
            const Component = shouldReduceMotion ? 'div' : motion.div;
            return (
              <Component
                key={social.name}
                variants={cardVariants}
                style={{ position: 'relative' }}
              >
                <a
                  href={social.active ? social.href : undefined}
                  target={social.active ? "_blank" : undefined}
                  rel={social.active ? "noopener noreferrer" : undefined}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '32px 24px',
                    backgroundColor: 'var(--cream-white)',
                    border: '1px solid rgba(180, 76, 49, 0.15)',
                    borderRadius: '20px',
                    textDecoration: 'none',
                    color: 'var(--black)',
                    cursor: social.active ? 'pointer' : 'default',
                    boxShadow: '0 4px 20px rgba(180, 76, 49, 0.05)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  }}
                  className="social-card"
                  onMouseEnter={(e) => {
                    if (social.active) {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.borderColor = social.color;
                      e.currentTarget.style.boxShadow = `0 12px 24px rgba(0, 0, 0, 0.08), 0 0 15px ${social.color}20`;
                      const overlay = e.currentTarget.querySelector('.social-overlay') as HTMLElement;
                      if (overlay) overlay.style.opacity = '0.05';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (social.active) {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(180, 76, 49, 0.15)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(180, 76, 49, 0.05)';
                      const overlay = e.currentTarget.querySelector('.social-overlay') as HTMLElement;
                      if (overlay) overlay.style.opacity = '0';
                    }
                  }}
                >
                  {/* Brand Color 5% Hover Overlay */}
                  <div
                    className="social-overlay"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      borderRadius: '20px',
                      backgroundColor: social.color,
                      opacity: 0,
                      pointerEvents: 'none',
                      transition: 'opacity 0.3s ease',
                    }}
                  />

                  {/* Icon with colored container */}
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '16px',
                      backgroundColor: `${social.color}15`,
                      color: social.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px',
                      border: `1px solid ${social.color}30`,
                    }}
                  >
                    {social.icon}
                  </div>

                  {/* Network Name */}
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.25rem',
                      fontWeight: 'bold',
                      color: 'var(--black)',
                      marginBottom: '6px',
                    }}
                  >
                    {social.name}
                  </span>

                  {/* Handle or Status */}
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      color: social.active ? 'var(--red-primary)' : '#888888',
                      fontWeight: social.active ? 600 : 400,
                    }}
                  >
                    {social.handle}
                  </span>
                </a>
              </Component>
            );
          })}
        </motion.div>

        {/* Note at the bottom */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9rem',
            textAlign: 'center',
            color: 'var(--brown-mid)',
            opacity: 0.8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          📍 Atendemos pedidos con anticipación · México
        </p>

      </div>
    </section>
  );
}
