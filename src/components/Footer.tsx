import logo from '../assets/logo.png'
export default function Footer() {
  const links = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Especiales', href: '#especiales' },
    { name: 'Carta', href: '#carta' },
    { name: 'Opiniones', href: '#opiniones' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer
      style={{
        backgroundColor: 'var(--pink-baby)',
        borderTop: '1px solid rgba(217, 125, 84, 0.2)',
        padding: '60px 24px 40px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>

        {/* Brand Logo */}
        <a href="#inicio" style={{ textDecoration: 'none', display: 'inline-block' }}>
          <span
            style={{
              fontFamily: 'var(--font-great)',
              fontSize: '2.8rem',
              color: 'var(--gold-light)',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            {/* Dulce Locura */}
            <img src={logo} alt="" style={{ width: "50%", height: "50%" }} />
          </span>
        </a>

        {/* Slogan */}
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1.1rem',
            fontWeight: "bold",
            textTransform: 'uppercase',
            letterSpacing: '4px',
            color: 'var(--choco)',
            // opacity: 0.35,
          }}
        >
          SABOR A LOCURA · AMOR A DULZURA
        </span>

        {/* Footer Navigation Links */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '24px',
            marginTop: '10px',
          }}
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: "bold",
                fontSize: '0.95rem',
                color: 'var(--brown-mid)',
                textDecoration: 'none',
                transition: 'opacity 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.color = 'var(--gray-dark)';
                e.currentTarget.style.fontWeight = "bold"
                e.currentTarget.style.scale = "1.3"

              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.fontWeight = "bold"
                e.currentTarget.style.scale = "1"
                e.currentTarget.style.color = 'var(--brown-mid)';
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Small Separator Line */}
        <div
          style={{
            width: '60px',
            height: '2px',
            backgroundColor: 'var(--red-primary)',
            margin: '20px 0 10px 0',
          }}
        />

        {/* Copyright */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            color: 'var(--red-primary)',
            // opacity: 0.25,
            lineHeight: '1.6',
          }}
        >
          © 2026 Dulce Locura · Todos los derechos reservados <br />
          Hecho con ❤️ en México
        </p>

      </div>
    </footer>
  );
}
