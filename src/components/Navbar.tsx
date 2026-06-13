import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import logo from '../assets/cake.png'


export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Especiales', href: '#especiales' },
    { name: 'Carta', href: '#carta' },
    { name: 'Opiniones', href: '#opiniones' },
  ];

  // Animation variants
  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: 'easeOut' as const,
      },
    },
  };

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    exit: {
      x: '100%',
      transition: { ease: 'easeInOut' as const, duration: 0.3 },
    },
  };

  const mobileLinkVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  return (
    <>
      <motion.nav
        initial="hidden"
        animate="visible"
        variants={navbarVariants}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 24px',
          backgroundColor: isScrolled ? 'var(--pink-soft)' : 'var(--pink-soft)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.4)' : 'none',
          transition: shouldReduceMotion ? 'none' : 'background-color 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease',
        }}
        className={isScrolled ? 'nav-scrolled' : ''}
      >
        {/* Logo */}
        <a href="#inicio" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', minWidth: 0 }}>
          <img src={logo} alt='Logo dulce locura' style={{ width: 52, height: 52, flexShrink: 0 }} />
          <span
            style={{
              background: 'var(--cream-white)',
              paddingTop: 4,
              borderRadius: "24px",
              paddingInline: 12,
              fontWeight: "600",
              fontFamily: 'var(--font-pacifico)',
              /* ── Solo este valor cambió: clamp para ser responsivo ── */
              fontSize: 'clamp(1rem, 3.5vw, 1.7rem)',
              color: 'var(--red-primary)',
              whiteSpace: 'nowrap',
            }}
          >
            Dulce Locura
          </span>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'none', alignItems: 'center', gap: '28px' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              data-cursor="hover"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: "bold",
                fontSize: '1.1rem',
                color: 'var(--vanilla)',
                textDecoration: 'none',
                position: 'relative',
                padding: '6px 8px',
                overflow: 'hidden',
                display: 'inline-flex',
                flexDirection: 'column',
                height: '1.5em',
              }}
              className="nav-link-item"
            >
              {/* Top text — slides up on hover */}
              <span className="nav-text-top" style={{
                display: 'block',
                transition: shouldReduceMotion ? 'none' : 'transform 0.3s cubic-bezier(0.76,0,0.24,1)',
              }}>{link.name}</span>
              {/* Bottom text — slides in from below */}
              <span className="nav-text-bottom" aria-hidden="true" style={{
                display: 'block',
                padding: "1px 8px",
                borderRadius: "16px",
                position: 'absolute',
                background: isScrolled ? 'var(--red-primary)' : "white",
                top: '100%',
                left: 0,
                color: isScrolled ? 'var(--white)' : 'var(--black)',
                fontWeight: 600,
                transition: shouldReduceMotion ? 'none' : 'transform 0.3s cubic-bezier(0.76,0,0.24,1)',
              }}>{link.name}</span>
            </a>
          ))}
          <a
            href="#contacto"
            data-cursor="hover"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '0.95rem',
              color: 'var(--cream-white)',
              backgroundColor: 'var(--crimson)',
              padding: '10px 22px',
              borderRadius: '9999px',
              textDecoration: 'none',
              boxShadow: '0 4px 14px rgba(200, 35, 51, 0.4)',
              transition: shouldReduceMotion ? 'none' : 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease, background-color 0.2s ease',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.04)';
              e.currentTarget.style.backgroundColor = 'var(--red-primary)';
              e.currentTarget.style.boxShadow = '0 10px 24px rgba(200,35,51,0.55), 0 0 0 3px rgba(200,35,51,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.backgroundColor = 'var(--crimson)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(200, 35, 51, 0.4)';
            }}
          >
            Contáctame
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileOpen(true)}
          aria-label="Abrir menú de navegación"
          style={{
            display: 'block',
            background: 'none',
            border: 'none',
            color: 'var(--grey-dark)',
            cursor: 'pointer',
            padding: '4px',
          }}
          className="mobile-nav-toggle"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={drawerVariants}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '280px',
              height: '100vh',
              backgroundColor: 'var(--choco)',
              zIndex: 2000,
              boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              padding: '40px 32px',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsMobileOpen(false)}
              aria-label="Cerrar menú de navegación"
              style={{
                alignSelf: 'flex-end',
                background: 'none',
                border: 'none',
                color: 'var(--gold-light)',
                cursor: 'pointer',
                marginBottom: '40px',
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Vertical Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  variants={mobileLinkVariants}
                  onClick={() => setIsMobileOpen(false)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                    fontSize: '1.25rem',
                    color: 'var(--vanilla)',
                    textDecoration: 'none',
                  }}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#contacto"
                variants={mobileLinkVariants}
                onClick={() => setIsMobileOpen(false)}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: 'var(--cream-white)',
                  backgroundColor: 'var(--crimson)',
                  padding: '12px 20px',
                  borderRadius: '9999px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  marginTop: '16px',
                }}
              >
                Contáctame
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS overrides for desktop/mobile responsive logic */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-nav-toggle {
            display: none !important;
          }
        }
        .nav-link-item:hover .nav-text-top {
          transform: translateY(-100%);
        }
        .nav-link-item:hover .nav-text-bottom {
          transform: translateY(-100%);
        }
      `}</style>
    </>
  );
}
