import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

// ─── Image imports ──────────────────────────────────────────────────────────────
import imgChocoFlan from '../assets/chocoFlanRebanada.png';
import imgChocoFlanFruta from '../assets/rebanadaChocoflanFruta.png';
import imgChocoFlanCompleto from '../assets/chocoflanCompleto.png';
import imgFlanNapolitano from '../assets/flanNapolitanoRebanada.png';
import imgFlanNapolitanoFruta from '../assets/flanNapolitanoRebanadaFruta.png';
import imgFlanEntero from '../assets/flanNapolitanoCompleto.png';
import imgMiniDonitas from '../assets/miniDonitas.png';
import imgPapasLocas from '../assets/papasLocas.png';
import imgPayLimon from '../assets/payLimon.png';
import imgEnsaladaManzana from '../assets/ensaladaManzana.png';
import imgPayFruta from '../assets/pay.png';
import imgGelatina from '../assets/gelatinaVaso.png';

import imgUvasCrema from '../assets/uvasCrema.png';
import imgUvasNutella from '../assets/uvasNutella.png';
import imgFresasCrema from '../assets/fresasCrema.png';
import imgDuraznosCrema from '../assets/duraznosNutella.png';
import imgDuraznosNutella from '../assets/duraznosNutella.png';
import nachos from '../assets/nachos.png';
import chantilly from '../assets/postresChantilly.png';
import imgFresasNutella from '../assets/fresasNutella.png';

// ─── Types ────────────────────────────────────────────────────────────────────
interface MenuItem {
  id: number;
  name: string;
  price: string;
  desc: string;
  category: 'flan' | 'fruta' | 'antojo' | 'especial' | 'aveces';
  limited?: boolean;
  cardColor: string;
  textColor: string;
  accentColor: string;
  splashColor: string; // slightly lighter/darker for the wave
  picture: string;
}

// ─── Scroll-trigger variants (Motion example style) ───────────────────────────
const cardVariants: Variants = {
  offscreen: {
    y: 280,
    opacity: 0,
    rotate: -8,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      bounce: 0.38,
      duration: 0.9,
    },
  },
};

// ─── Menu Data ───────────────────────────────────────────────────────────────
const MENU_DATA: MenuItem[] = [
  // Flanes
  {
    id: 1, category: 'flan', name: 'Choco Flan', price: '$35', picture: imgChocoFlan,
    desc: 'Mitad pastel de chocolate húmedo y mitad flan napolitano bañado en caramelo.',
    cardColor: '#5C2D0A', textColor: '#FFF5E1', accentColor: '#D4A017', splashColor: '#3D1C02'
  },
  {
    id: 2, category: 'flan', name: 'Choco Flan con Fruta', price: '$45', picture: imgChocoFlanFruta,
    desc: 'Chocoflan individual decorado con fresas frescas y duraznos en almíbar.',
    cardColor: '#C0181C', textColor: '#FFF5E1', accentColor: '#F0C040', splashColor: '#8B0000'
  },
  {
    id: 3, category: 'flan', name: 'Flan Napolitano', price: '$25', picture: imgFlanNapolitano,
    desc: 'Flan clásico suave y bañado en caramelo quemado artesanal. Receta de la casa.',
    cardColor: '#D97D54', textColor: '#5C2D0A', accentColor: '#8B0000', splashColor: '#F4A261'
  },
  {
    id: 4, category: 'flan', name: 'Flan con Fruta', price: '$35', picture: imgFlanNapolitanoFruta,
    desc: 'El clásico flan napolitano acompañado de fresas y crema chantilly.',
    cardColor: '#8B0000', textColor: '#FFF5E1', accentColor: '#FF6B7A', splashColor: '#C0181C'
  },
  {
    id: 5, category: 'flan', name: 'Choco Flan Familiar', price: '$280', picture: imgChocoFlanCompleto,
    desc: 'Chocoflan entero tamaño familiar, adornado con fresas, duraznos y chocolate.',
    cardColor: '#3D1C02', textColor: '#D4A017', accentColor: '#D97D54', splashColor: '#5C2D0A'
  },
  {
    id: 6, category: 'flan', name: 'Flan Entero', price: '$190', picture: imgFlanEntero,
    desc: 'Flan napolitano familiar clásico, perfecto para compartir en reuniones.',
    cardColor: '#FFF5E1', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#F0C040'
  },
  // Con Fruta
  {
    id: 7, category: 'fruta', name: 'Pay Tortuga', price: '$30', picture: imgPayFruta,
    desc: 'Base de galleta con relleno queso crema bañado de chocolate hersheys, nuez y lechera.',
    cardColor: '#FF6B7A', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#FFD0D1'
  },
  {
    id: 8, category: 'fruta', name: 'Ensalada de Manzana', price: '$25', picture: imgEnsaladaManzana,
    desc: 'Manzana picada con crema dulce de la casa, nuez picada y pasas.',
    cardColor: '#C0181C', textColor: '#FFF5E1', accentColor: '#D4A017', splashColor: '#8B0000'
  },
  {
    id: 9, category: 'fruta', name: 'Fresas con Crema', price: '$25 / $65', picture: imgFresasCrema,
    desc: 'Fresas frescas seleccionadas ahogadas en nuestra famosa crema secreta.',
    cardColor: '#8B0000', textColor: '#F0C040', accentColor: '#FF6B7A', splashColor: '#C0181C'
  },
  {
    id: 10, category: 'fruta', name: 'Fresas con Chantilly', price: '$25 / $65', picture: chantilly,
    desc: 'Fresas jugosas con densa y suave crema chantilly batida al momento.',
    cardColor: '#FF6B7A', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#F0C040'
  },
  {
    id: 11, category: 'fruta', name: 'Fresas con Nutella', price: '$30 / $75', picture: imgFresasNutella,
    desc: 'Fresas frescas con crema y un espiral generoso de auténtica Nutella.',
    cardColor: '#3D1C02', textColor: '#D4A017', accentColor: '#D97D54', splashColor: '#5C2D0A'
  },
  {
    id: 12, category: 'fruta', name: 'Uvas con Crema', price: '$25 / $65', picture: imgUvasCrema,
    desc: 'Uvas sin semilla con nuestra crema especial o chantilly. Refrescante.',
    cardColor: '#4A1D6E', textColor: '#FFF5E1', accentColor: '#FF6B7A', splashColor: '#3A1055'
  },
  {
    id: 13, category: 'fruta', name: 'Uvas con Nutella', price: '$30 / $75', picture: imgUvasNutella,
    desc: 'Uvas frescas con crema dulce y Nutella caliente. Perfecta combinación.',
    cardColor: '#D97D54', textColor: '#5C2D0A', accentColor: '#3D1C02', splashColor: '#F4A261'
  },
  {
    id: 14, category: 'fruta', name: 'Durazno con Crema', price: '$30 / $65', picture: imgDuraznosCrema,
    desc: 'Trozos de durazno en almíbar con nuestra icónica crema. Un clásico.',
    cardColor: '#F4A261', textColor: '#5C2D0A', accentColor: '#8B0000', splashColor: '#D97D54'
  },
  {
    id: 15, category: 'fruta', name: 'Durazno con Chantilly', price: '$30 / $65', picture: chantilly,
    desc: 'Duraznos seleccionados cubiertos con chantilly batida al momento.',
    cardColor: '#8B0000', textColor: '#FFF5E1', accentColor: '#F4A261', splashColor: '#C0181C'
  },
  {
    id: 16, category: 'fruta', name: 'Durazno con Nutella', price: '$35 / $75', picture: imgDuraznosNutella,
    desc: 'Duraznos en almíbar con crema y Nutella achocolatada. Irresistible.',
    cardColor: '#5C2D0A', textColor: '#F4A261', accentColor: '#D97D54', splashColor: '#3D1C02'
  },
  // Antojos
  {
    id: 17, category: 'antojo', name: 'Papas Locas', price: '$35', picture: imgPapasLocas,
    desc: 'Papas fritas con chamoy artesanal, chile en polvo, limón y gomitas ácidas.',
    cardColor: '#C0181C', textColor: '#FFF5E1', accentColor: '#F0C040', splashColor: '#8B0000'
  },
  {
    id: 18, category: 'antojo', name: 'Pay de Limón', price: '$25', picture: imgPayLimon,
    desc: 'Postre frío clásico de limón con capas de galleta María. Refrescante.',
    cardColor: '#D4A017', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#F0C040'
  },
  {
    id: 19, category: 'antojo', name: 'Nachos', price: '$30', picture: nachos,
    desc: 'Nachos crujientes bañados con queso cheddar caliente y jalapeño fresco.',
    cardColor: '#D97D54', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#F4A261'
  },
  // Especiales
  {
    id: 20, category: 'especial', name: '10 Donitas', price: '$40', picture: imgMiniDonitas,
    desc: 'Diez mini donas calientitas recién hechas, espolvoreadas con azúcar y canela.',
    cardColor: '#C0181C', textColor: '#FFF5E1', accentColor: '#D4A017', splashColor: '#8B0000'
  },
  {
    id: 21, category: 'especial', name: '10 Donitas con Fruta', price: '$50', picture: imgMiniDonitas,
    desc: 'Diez mini donas con fresas o duraznos frescos y chocolate oscuro.',
    cardColor: '#FFF5E1', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#F0C040'
  },
  // A veces hay
  {
    id: 22, category: 'aveces', limited: true, name: 'Gelatina con Crema', price: '$25 / $65', picture: imgGelatina,
    desc: 'Gelatina de mosaico o del día servida con crema dulce especial de la casa.',
    cardColor: '#5C2D0A', textColor: '#D4A017', accentColor: '#FF6B7A', splashColor: '#3D1C02'
  },
  {
    id: 23, category: 'aveces', limited: true, name: 'Gelatina Chantilly', price: '$25 / $65', picture: imgGelatina,
    desc: 'Gelatina suave del día rematada con un copo generoso de crema chantilly.',
    cardColor: '#FF6B7A', textColor: '#5C2D0A', accentColor: '#C0181C', splashColor: '#FFD0D1'
  },
];

const CATEGORIES = [
  { id: 'todo', label: 'Todo' },
  { id: 'flan', label: 'Flanes' },
  { id: 'fruta', label: 'Con Fruta' },
  { id: 'antojo', label: 'Antojos' },
  { id: 'especial', label: 'Especiales' },
  { id: 'aveces', label: 'Por pedido' },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const toTitleCase = (str: string) =>
  str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

const isDualPrice = (price: string) => price.includes(' / ');

// ─── Individual Card ──────────────────────────────────────────────────────────────
function MenuCard({ item, disabled }: { item: MenuItem; disabled: boolean }) {
  return (
    // Outer container: overflow hidden so the splash is clipped
    <motion.div
      initial={disabled ? 'onscreen' : 'offscreen'}
      whileInView="onscreen"
      viewport={{ amount: 0.2 }}
      style={{
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'stretch',   // stretch so inner card fills full grid-cell height
        position: 'relative',
        paddingTop: 24,
        height: '100%',          // inherit full grid row height
      }}
    >
      {/* Splash wave — stays still while card springs up */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(306deg, ${item.cardColor}, ${item.splashColor})`,
          clipPath: 'polygon(0 55%, 100% 38%, 100% 100%, 0 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* The card — this is what animates with the spring */}
      <motion.div
        variants={cardVariants}
        data-cursor="hover"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',          // fill outer wrapper
          borderRadius: 20,
          backgroundColor: item.cardColor,
          boxShadow:
            '0 0 1px hsl(0deg 0% 0% / 0.1), 0 0 4px hsl(0deg 0% 0% / 0.1), 0 0 12px hsl(0deg 0% 0% / 0.1), 0 24px 48px hsl(0deg 0% 0% / 0.28)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          transformOrigin: '10% 60%',
        }}
      >
        {/* Noise texture */}
        <svg
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04, pointerEvents: 'none', zIndex: 1 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id={`n-c-${item.id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#n-c-${item.id})`} />
        </svg>

        {/* ── Top: name + accent line ───────────────────────────── */}
        <div style={{ padding: '22px 22px 0', zIndex: 5 }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)',
            fontWeight: 700,
            color: item.textColor,
            lineHeight: 1.15,
            textShadow: '0 2px 10px rgba(0,0,0,0.2)',
          }}>
            {toTitleCase(item.name)}
          </h3>
          <div style={{
            marginTop: 8, height: 2, width: 36,
            backgroundColor: item.accentColor,
            borderRadius: 2,
          }} />
        </div>

        {/* ── Middle: product image ─────────────────────────────── */}
        <div
          style={{
            width: '100%',
            height: '200px',
            overflow: 'hidden',
            position: 'relative',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={item.picture}
            alt={item.name}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              display: 'block',
              padding: '8px',
              transition: disabled ? 'none' : 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)',
              willChange: 'transform',
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
            }}
            onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(1.06)'; }}
            onMouseLeave={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(1)'; }}
          />
        </div>

        {/* ── Bottom: desc + price + CTA ──────────────────────────── */}
        <div style={{
          position: 'relative', zIndex: 6,
          padding: '14px 20px 20px',
          backgroundColor: `${item.cardColor}d8`,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderTop: `1px solid ${item.accentColor}22`,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flexGrow: 1,
        }}>

          {/* Badge — shown inline above desc when item is limited */}
          {item.limited && (
            <span style={{
              alignSelf: 'flex-start',
              backgroundColor: `${item.accentColor}22`,
              color: item.accentColor,
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '2px',
              padding: '4px 10px', borderRadius: 6,
              border: `1px solid ${item.accentColor}50`,
            }}>
              ⏳ Solo por pedido
            </span>
          )}

          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.84rem',
            color: item.textColor,
            opacity: 0.82,
            lineHeight: 1.6,
            margin: 0,
          }}>
            {item.desc}
          </p>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10, marginTop: 4 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                color: item.accentColor,
                fontWeight: 700,
                textShadow: `0 0 18px ${item.accentColor}45`,
                lineHeight: 1,
              }}>
                {item.price}
              </span>
              {isDualPrice(item.price) && (
                <span style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: "bold",
                  fontSize: '0.62rem',
                  paddingTop: 6,
                  color: item.textColor,
                  letterSpacing: '1px',
                }}>
                  chico / 1/2 kilo
                </span>
              )}
            </div>

            <a
              href={`https://wa.me/5217770000000?text=Hola!%20Quiero%20pedir:%20${encodeURIComponent(item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              style={{
                fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.8rem',
                letterSpacing: '0.5px',
                color: item.cardColor,
                backgroundColor: item.accentColor,
                padding: '10px 18px', borderRadius: 12,
                textDecoration: 'none', whiteSpace: 'nowrap',
                display: 'inline-flex', alignItems: 'center', gap: 5,
                boxShadow: `0 5px 16px ${item.accentColor}38`,
                transition: disabled ? 'none' : 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 10px 24px ${item.accentColor}60`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = `0 6px 20px ${item.accentColor}40`;
              }}
            >
              Pedir →
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function Carta() {
  const [activeCategory, setActiveCategory] = useState<string>('todo');
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    activeCategory === 'todo'
      ? MENU_DATA
      : MENU_DATA.filter((item) => item.category === activeCategory);

  return (
    <section
      id="carta"
      style={{
        position: 'relative',
        backgroundColor: 'var(--peach)',
        overflow: 'hidden',
      }}
      className="section-padding"
    >
      {/* Decorative blobs */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: -100, right: -100,
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(217,125,84,0.07) 0%, transparent 70%)',
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1020, margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Section heading */}
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: '0.85rem',
            fontWeight: 700, color: 'var(--choco)',
            textTransform: 'uppercase', letterSpacing: '3px',
          }}>
            ✦ Menú completo ✦
          </span>
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
          fontWeight: "bold",
          textAlign: 'center', marginBottom: 48,
          color: 'var(--black)', lineHeight: 1.1,
        }}>
          Nuestra <span style={{ color: 'var(--red-primary)' }}>Carta de Postres</span>
        </h2>

        {/* Category filters */}
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'center', gap: 10, marginBottom: 72,
        }}>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                data-cursor="hover"
                style={{
                  position: 'relative',
                  border: isActive ? 'none' : '1.5px solid rgba(170,36,34,0.2)',
                  background: 'var(--cream-white)', padding: '10px 22px', borderRadius: 9999,
                  cursor: 'pointer', fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem', fontWeight: 600,
                  color: isActive ? 'var(--cream-white)' : 'var(--brown-mid)',
                  transition: 'color 0.25s ease', outline: 'none', zIndex: 0,
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterCarta"
                    style={{
                      position: 'absolute', inset: 0,
                      backgroundColor: 'var(--red-primary)',
                      borderRadius: 9999, zIndex: -1,
                      boxShadow: '0 6px 20px rgba(170,36,34,0.35)',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ── Cards Grid — responsive 3/2/1 columns ───────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="carta-grid"
          >
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} disabled={shouldReduceMotion} />
            ))}
          </motion.div>
        </AnimatePresence>

        <style>{`
          .carta-grid {
            display: grid;
            gap: 24px;
            grid-template-columns: 1fr;
          }
          /* Tablet: 2 columns */
          @media (min-width: 640px) {
            .carta-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }
          /* Laptop / Desktop: 3 columns */
          @media (min-width: 1024px) {
            .carta-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
        `}</style>

        {/* Hint */}
        <p style={{
          textAlign: 'center', fontFamily: 'var(--font-sans)',
          fontSize: '0.88rem', color: 'var(--brown-mid)',
          marginTop: 16, letterSpacing: '0.5px',
        }}>
          ¡Pide el tuyo antes de que se acaben!
        </p>
      </div>
    </section>
  );
}
