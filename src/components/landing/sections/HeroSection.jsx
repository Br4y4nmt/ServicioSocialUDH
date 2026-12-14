import React, { useEffect, useState } from 'react';
import ArrowLeftIcon from '../../../hooks/componentes/Icons/ArrowLeftIcon';
import AnimatedSection from '../AnimatedSection';

const slides = [
  { src: '/images/servicio-social-salud-bienestar.jpg', title: 'Salud y bienestar' },
  { src: '/images/servicio-social-alfabetizacion-adultos.jpg', title: 'Alfabetización en adultos' },
  { src: '/images/servicio-social-regularizacion-escolar.jpg', title: 'Clases de regularización escolar' },
  { src: '/images/servicio-social-salud-sexual-reproductiva.jpg', title: 'Charlas sobre salud sexual y reproductiva' },
  { src: '/images/servicio-social-alfabetizacion-digital.jpg', title: 'Programas de alfabetización digital' },
  { src: '/images/servicio-social-udh.jpg', title: 'Orientación nutricional' },
  { src: '/images/servicio-social-huerto.jpg', title: 'Huerto comunitario' },
  { src: '/images/servicio-social-adultos-mayores.jpg', title: 'Inclusión digital de adultos mayores' },
];

function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const timer = window.setTimeout(() => {
      setActive((active + 1) % slides.length);
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [active]);

  return (
    <AnimatedSection>
      <section
        className="landing-hero"
        id="inicio-principal"
        style={{
          position: 'relative',
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          minHeight: '100vh',
          marginTop: '0px',
          overflow: 'hidden',
        }}
      >
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            className="landing-hero-slide"
            src={slide.src}
            fetchpriority={index === 0 ? 'high' : 'low'}
            alt=""
            style={{ opacity: active === index ? 1 : 0 }}
          />
        ))}

        <div
            style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(15, 47, 84, 0.30)',
                zIndex: 1,
            }}
        />

        <div className="landing-hero-grid" style={{ position: 'relative', zIndex: 2, paddingLeft: '6rem' }}>
          <div className="landing-hero-copy">
            <div className="landing-hero-badge">Universidad de Huánuco</div>

            <h1
              className="landing-hero-title"
              style={{
                color: '#ffffff',
                fontSize: '75px',
                textShadow: '0 1px 8px rgba(0, 0, 0, 0.7), 0 2px 16px rgba(0, 0, 0, 0.4)',
              }}
            >
              Servicio Social
              <br />
              Universitario
            </h1>

            <p className="landing-hero-description" style={{ color: 'rgba(255, 255, 255, 0.78)', textShadow: '0 1px 8px rgba(0, 0, 0, 0.7), 0 2px 16px rgba(0, 0, 0, 0.4)' }}>
              Infórmate, participa y accede al Servicio Social Universitario desde un espacio claro y orientado a estudiantes,
              supervisores y comunidad universitaria
            </p>

            <div className="landing-hero-actions">
              <a href="#programa" className="landing-button">
                Conocer el programa
                <span style={{ marginLeft: '0rem', display: 'inline-flex', alignItems: 'center' }}>
                  <ArrowLeftIcon size={18} color="#ffffff" strokeWidth={2.6} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true" />
                </span>
              </a>
            </div>

          </div>
        </div>
        {slides.length > 1 && (
          <div className="landing-hero-dots" role="group" aria-label="Imágenes de portada">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={slide.title}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        )}
      </section>
    </AnimatedSection>
  );
}

export default HeroSection;
