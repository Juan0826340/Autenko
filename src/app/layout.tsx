// src/app/layout.tsx
import Image from 'next/image'

export const metadata = {
  title: 'Autenko Motors',
  description: 'Automotive Solutions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <style>{`
          * { margin: 0; padding: 0; box-sizing: border-box; }
          a { text-decoration: none; transition: all 0.3s ease; }
          body { font-family: system-ui, sans-serif; }
          .nav-button {
            background: linear-gradient(135deg, #E65100, #C62828);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(230, 81, 0, 0.25);
            transform: translateY(0) scale(1);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            position: relative;
            overflow: hidden;
          }
          /* Efecto shimmer centrado para todos los botones */
          .nav-button::before {
            content: '';
            position: absolute;
            top: 0;
            left: 50%;
            width: 0%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            transition: all 0.5s ease;
            transform: translateX(-50%);
          }
          .nav-button:hover::before {
            width: 100%;
          }
          .nav-button:hover {
            background: linear-gradient(135deg, #BF360C, #B71C1C);
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 8px 20px rgba(191, 54, 12, 0.4);
          }
          .nav-button:active {
            transform: translateY(-1px) scale(1.02);
            transition: all 0.1s ease;
          }
        `}</style>
      </head>
      <body>
        <header style={{
          backgroundColor: '#b5adad',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          padding: '16px 24px',
          borderBottom: '1px solid #a09999'
        }}>
          <div style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <Image
                src="/Logo.jpg"
                alt="Autenko Logo"
                width={150}
                height={70}
                style={{ height: 'auto' }}
              />
              <span style={{
                fontSize: '12px',
                color: '#4a4a4a',
                fontStyle: 'italic',
                marginTop: '4px'
              }}>
                by mena alvarez automotive engine
              </span>
            </div>
            <nav style={{
              display: 'flex', 
              gap: '24px',
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)'
            }}>
              <a href="#productos" className="nav-button" style={{
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Productos
              </a>
              <a href="#sobre-nosotros" className="nav-button" style={{
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Sobre Nosotros
              </a>
              <a href="#contactanos" className="nav-button" style={{
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Contáctanos
              </a>
            </nav>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              minWidth: '150px',
              justifyContent: 'flex-end'
            }}>
              <span style={{ color: '#4a4a4a', fontSize: '14px' }}>
                Login | Carrito
              </span>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}