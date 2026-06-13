import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './hooks/useReducedMotion';

import SmoothScroll from './components/SmoothScroll';
import GrainOverlay from './components/GrainOverlay';
import CustomCursor from './components/CustomCursor';
import ScrollMarquee from './components/ScrollMarquee';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Especiales from './components/Especiales';
import Carta from './components/Carta';
import Testimonios from './components/Testimonios';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const hoy = new Date();
// Inicio de junio (1 de junio, 00:00:00)
const inicioJunio = new Date(hoy.getFullYear(), 5, 1); // mes 5 = junio (los meses empiezan en 0)

// Fin de junio (30 de junio, 23:59:59)
const finJunio = new Date(hoy.getFullYear(), 5, 30, 23, 59, 59);

function App() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const progressBar = progressBarRef.current;
    if (progressBar) {
      gsap.to(progressBar, {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [shouldReduceMotion]);

  return (
    <>
      {/* ── Global Visual Systems ─────────────────────────── */}
      {/* Animated grain/noise texture overlay */}
      <GrainOverlay />

      {/* Custom magnetic cursor (desktop only) */}
      <CustomCursor />

      {/* Scroll progress bar */}
      <div className="scroll-progress-container">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      {/* ── Landing Content (wrapped in Lenis smooth scroll) ── */}
      <SmoothScroll>
        <Navbar />
        <Hero />

        {/* Marquee separator between Hero and Especiales */}
        <ScrollMarquee
          text="· Dulce Locura · Postres Artesanales · Neza · Hecho con Amor · "
          speed={55}
          direction="left"
        />
        {
          (hoy >= inicioJunio && hoy <= finJunio) &&
          <Especiales />
        }
        <Carta />
        <Testimonios />

        {/* Marquee separator before Contacto */}
        <ScrollMarquee
          text="· Encuéntranos · Gelatinas · Flan · Ensalada de Manzana · Postres del Día · Frutas"
          speed={55}
          direction="left"
        />

        <Contacto />
        <Footer />
      </SmoothScroll>
    </>
  );
}

export default App;
