import { useReducedMotion } from '../hooks/useReducedMotion';

interface Testimonial {
  id: number;
  text: string;
  author: string;
  role: string;
  avatarInitials: string;
  stars: number;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    text: "Le encantó el chocoflan, desde la vez que lo comió dice: 'El pastel no nos gusta, pero este nos fascinó'. Gracias ❤️",
    author: "Cliente satisfecha",
    role: "Vía WhatsApp",
    avatarInitials: "CS",
    stars: 5
  },
  {
    id: 2,
    text: "Hola, buenas noches, gracias estuvo muy delicioso, se terminó 🥹",
    author: "Cliente WhatsApp",
    role: "Vía WhatsApp",
    avatarInitials: "CW",
    stars: 5
  },
  {
    id: 3,
    text: "Mil gracias por el chocoflan está muy rico",
    author: "Familiar del festejado",
    role: "Evento Especial",
    avatarInitials: "FF",
    stars: 5
  },
  {
    id: 4,
    text: "Mira si nos gustó mucho! Gracias",
    author: "Familiar del festejado",
    role: "Evento Especial",
    avatarInitials: "FF",
    stars: 5
  },
  {
    id: 5,
    text: "Las ensaladas de manzana son increíbles, frescas y con el toque perfecto de crema. ¡Siempre pido!",
    author: "Cliente WhatsApp",
    role: "Fan de los Antojos",
    avatarInitials: "MA",
    stars: 5
  },
  {
    id: 6,
    text: "El choco flan es una obra de arte. Lo pedí y quedé encantada.",
    author: "Cliente WhatsApp",
    role: "Cliente Fiel",
    avatarInitials: "DR",
    stars: 5
  }
];

export default function Testimonios() {
  const shouldReduceMotion = useReducedMotion();

  // Combine items to make loop seamless
  const marqueeItems = [...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA];

  return (
    <section
      id="opiniones"
      style={{
        position: 'relative',
        backgroundColor: 'var(--choco)',
        overflow: 'hidden',
      }}
      className="section-padding"
    >
      {/* Caramel radial glow at the bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: '100px',
          background: 'radial-gradient(ellipse at bottom, rgba(217, 125, 84, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

        {/* Section Heading */}
        <h2
          style={{
            fontFamily: 'var(--font-great)',
            letterSpacing: "3px",
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            textAlign: 'center',
            marginBottom: '60px',
            color: 'var(--cream-white)',
          }}
        >
          Lo que dicen <span style={{ color: 'var(--pink-soft)' }}>nuestros clientes</span>
        </h2>

        {/* Marquee Wrapper with side masks */}
        <div
          className="marquee-container"
          style={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden',
            padding: '20px 0',
          }}
        >
          {/* Left Mask */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '10%',
              height: '100%',
              background: 'linear-gradient(to right, var(--choco) 0%, transparent 100%)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          />

          {/* Right Mask */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '10%',
              height: '100%',
              background: 'linear-gradient(to left, var(--choco) 0%, transparent 100%)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          />

          {/* Scrolling Track */}
          <div
            className={`marquee-track ${shouldReduceMotion ? 'reduced-motion' : ''}`}
            style={{
              display: 'flex',
              gap: '24px',
              width: 'max-content',
            }}
          >
            {marqueeItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="testimonial-card"
                style={{
                  width: '320px',
                  backgroundColor: 'var(--cream-white)',
                  border: '1px solid rgba(217, 125, 84, 0.1)',
                  borderRadius: '16px',
                  padding: '30px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  position: 'relative',
                  transition: 'border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
                  cursor: 'grab',
                }}
              >
                {/* Crimson Quote Mark */}
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '4rem',
                    color: 'var(--crimson)',
                    lineHeight: '0.4',
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    pointerEvents: 'none',
                  }}
                >
                  “
                </span>

                {/* Review Text */}
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    color: 'var(--choco)',
                    fontWeight: "bold",
                    zIndex: 1,
                    minHeight: '80px',
                  }}
                >
                  {item.text}
                </p>

                {/* Stars */}
                <div style={{ display: 'flex', gap: '4px', color: 'var(--gold-light)' }}>
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <span key={i} style={{ fontSize: '1.1rem' }}>★</span>
                  ))}
                </div>

                {/* Author Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: 'auto' }}>
                  {/* Initials Avatar */}
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--red-primary)',
                      border: '1px solid var(--peach)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 700,
                      color: 'var(--cream-white)',
                      fontSize: '0.9rem',
                    }}
                  >
                    {item.avatarInitials}
                  </div>

                  {/* Name and Platform */}
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: 'var(--grey-dark)',
                      }}
                    >
                      {item.author}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.75rem',
                        color: 'var(--vanilla)',
                        opacity: 0.6,
                      }}
                    >
                      {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 12px));
          }
        }
        
        .marquee-track:not(.reduced-motion) {
          animation: marquee 35s linear infinite;
        }

        .marquee-container:hover .marquee-track:not(.reduced-motion) {
          animation-play-state: paused;
        }

        .testimonial-card:hover {
          background-color: var(--cream-white) !important;
          border-color: var(--caramel) !important;
          box-shadow: 0 10px 30px rgba(217, 125, 84, 0.15);
          transform: translateY(-16px);
        }

        .reduced-motion {
          flex-wrap: wrap !important;
          justify-content: center;
          width: 100% !important;
          animation: none !important;
        }
      `}</style>
    </section>
  );
}
