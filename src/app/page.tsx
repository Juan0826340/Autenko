// src/app/page.tsx
'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <main>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .hover-lift {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(230, 81, 0, 0.15);
        }
        .gradient-text {
          background: linear-gradient(135deg, #E65100, #C62828, #BF360C);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .shimmer-effect {
          position: relative;
          overflow: hidden;
        }
        .shimmer-effect::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.8s;
        }
        .shimmer-effect:hover::before {
          left: 100%;
        }
      `}</style>

      {/* HERO SECTION CON MENSAJE MOTIVADOR */}
      <section 
        ref={addToRefs}
        style={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
          color: 'white',
          padding: '120px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          opacity: 0,
          transform: 'translateY(30px)'
        }}
      >
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            marginBottom: '32px',
            lineHeight: '1.2'
          }}>
            <span className="gradient-text">Innovación en Movimiento,</span>
            <br />
            <span style={{ color: 'white' }}>Calidad que Perdura</span>
          </h1>
          <p style={{
            fontSize: '1.3rem',
            marginBottom: '8px',
            opacity: 0.9,
            lineHeight: '1.6'
          }}>
            En el mundo automotriz, cada detalle cuenta y cada kilómetro importa.
          </p>
          <p style={{
            fontSize: '1.3rem',
            marginBottom: '8px',
            opacity: 0.9,
            lineHeight: '1.6'
          }}>
            En <strong>Autenko</strong>, no solo vendemos repuestos, 
            <strong> construimos confianza sobre ruedas</strong>.
          </p>
          <p style={{
            fontSize: '1.3rem',
            opacity: 0.9,
            lineHeight: '1.6',
            fontStyle: 'italic'
          }}>
            Tu vehículo merece lo mejor, y nosotros te lo entregamos.
          </p>
        </div>
        
        {/* Elementos decorativos */}
        <div style={{
          position: 'absolute',
          top: '50%',
          right: '10%',
          width: '100px',
          height: '100px',
          border: '2px solid #E65100',
          borderRadius: '50%',
          opacity: 0.1,
          transform: 'translateY(-50%)'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: '60px',
          height: '60px',
          border: '2px solid #C62828',
          borderRadius: '50%',
          opacity: 0.1
        }}></div>
      </section>

      {/* SECCIÓN ¿POR QUÉ ELEGIR AUTENKO? - CON FONDO GRIS */}
      <section 
        ref={addToRefs}
        style={{
          padding: '100px 24px',
          backgroundColor: '#b5adad', // Mismo gris del header
          opacity: 0,
          transform: 'translateY(30px)'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.8rem',
            marginBottom: '60px',
            color: '#333'
          }}>
            ¿Por qué elegir <span className="gradient-text">Autenko</span>?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px'
          }}>
            {[
              { 
                title: 'Calidad Premium Certificada', 
                desc: 'Todos nuestros productos pasan por rigurosos controles de calidad y cuentan con certificaciones internacionales que garantizan su durabilidad y rendimiento.' 
              },
              { 
                title: 'Entrega Inmediata', 
                desc: 'Sabemos que el tiempo es crucial. Contamos con stock permanente para entregas inmediatas y soluciones rápidas para tu vehículo.' 
              },
              { 
                title: 'Expertos con Pasión Automotriz', 
                desc: 'Más de una década de experiencia nos respalda. Nuestro equipo vive y respira automoción, ofreciendo asesoramiento especializado.' 
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="hover-lift shimmer-effect"
                style={{
                  textAlign: 'center',
                  padding: '48px 32px',
                  backgroundColor: 'white',
                  borderRadius: '16px',
                  boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(230, 81, 0, 0.1)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #E65100, #C62828)',
                  borderRadius: '50%',
                  margin: '0 auto 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '1.5rem'
                }}>
                  {index + 1}
                </div>
                <h3 style={{ 
                  color: '#E65100', 
                  marginBottom: '20px',
                  fontSize: '1.5rem',
                  fontWeight: 'bold'
                }}>
                  {item.title}
                </h3>
                <p style={{ 
                  color: '#666', 
                  lineHeight: '1.7',
                  fontSize: '1.1rem'
                }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPACIO PARA CARRUSEL DE PRODUCTOS - CON FONDO GRIS */}
      <section 
        ref={addToRefs}
        id="productos"
        style={{
          padding: '100px 24px',
          backgroundColor: '#b5adad', // Mismo gris del header
          opacity: 0,
          transform: 'translateY(30px)'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.8rem',
            marginBottom: '60px',
            color: '#333'
          }}>
            Productos <span className="gradient-text">Destacados</span>
          </h2>
          <div style={{
            textAlign: 'center',
            padding: '80px 40px',
            border: '3px dashed #e0e0e0',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #fafafa, #f0f0f0)'
          }}>
            <div style={{
              fontSize: '4rem',
              marginBottom: '20px',
              opacity: 0.3
            }}>
              🚗
            </div>
            <p style={{ 
              color: '#666', 
              fontSize: '1.4rem',
              fontWeight: '500'
            }}>
              Carrusel de productos en desarrollo...
            </p>
            <p style={{ 
              color: '#999', 
              fontSize: '1.1rem',
              marginTop: '12px'
            }}>
              Próximamente los mejores productos automotrices
            </p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION FINAL MEJORADO */}
      <section 
        ref={addToRefs}
        id="contactanos"
        style={{
          background: 'linear-gradient(135deg, #E65100 0%, #C62828 50%, #BF360C 100%)',
          color: 'white',
          padding: '100px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          opacity: 0,
          transform: 'translateY(30px)'
        }}
      >
        <div style={{ 
          maxWidth: '700px', 
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}>
          <h2 style={{ 
            fontSize: '3rem', 
            marginBottom: '24px',
            fontWeight: 'bold'
          }}>
            ¿Listo para llevar tu vehículo al siguiente nivel?
          </h2>
          <p style={{ 
            fontSize: '1.4rem', 
            marginBottom: '40px', 
            opacity: 0.95,
            lineHeight: '1.6'
          }}>
            En Autenko combinamos la mejor calidad con servicio excepcional. 
            Tu satisfacción es nuestro motor.
          </p>
          <button 
            className="shimmer-effect"
            style={{
              background: 'white',
              color: '#E65100',
              padding: '20px 50px',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1.3rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              boxShadow: '0 8px 30px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.2)';
            }}
          >
            ¡Contáctanos por WhatsApp!
          </button>
        </div>
        
        {/* Elementos decorativos del CTA */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '200px',
          height: '200px',
          border: '3px solid rgba(255,255,255,0.1)',
          borderRadius: '50%'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-30px',
          left: '-30px',
          width: '150px',
          height: '150px',
          border: '3px solid rgba(255,255,255,0.1)',
          borderRadius: '50%'
        }}></div>
      </section>
    </main>
  );
}