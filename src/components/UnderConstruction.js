import React from "react";
import "./UnderConstruction.css";

const UnderConstruction = () => {
  return (
    <div className="under-construction">
      <div className="construction-container">
        {/* Header con logo */}
        <header className="header">
          <div className="logo">
            <div className="logo-icon">🔨</div>
            <h1 className="company-name">Multiservicios El Emanuel</h1>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="main-content">
          <div className="construction-icon">
            <div className="cone">🚧</div>
            <div className="tools">
              <span className="tool">⚒️</span>
              <span className="tool">🔧</span>
              <span className="tool">📐</span>
            </div>
          </div>

          <h2 className="main-title">Sitio en Construcción</h2>

          <p className="description">
            Estamos trabajando arduamente para ofrecerte la mejor experiencia.
            <br />
            Nuestro nuevo sitio web estará disponible muy pronto.
          </p>

          {/* Imagen destacada con crédito */}
          <div className="featured-image-section">
            <div className="image-container">
              <img
                src="/renovations-certified-6dnuVViEiR8-unsplash.jpg"
                alt="Trabajador profesional lijando madera - trabajo de calidad en reformas"
                className="featured-image"
              />
              <div className="image-overlay">
                <span className="overlay-text">Calidad Profesional</span>
              </div>
            </div>
            <div className="image-credit">
              <p>
                Foto de{" "}
                <a
                  href="https://unsplash.com/es/@renovationscertified?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credit-link"
                >
                  Renovations Certified
                </a>{" "}
                en{" "}
                <a
                  href="https://unsplash.com/es/fotos/un-hombre-lijando-una-tabla-de-madera-con-una-lijadora-6dnuVViEiR8?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="credit-link"
                >
                  Unsplash
                </a>
              </p>
            </div>
          </div>

          <div className="services-preview">
            <h3>Nuestros Servicios</h3>
            <div className="services-carousel-container">
              <div className="services-carousel">
                {/* Primera serie */}
                <div className="service-item">
                  <span className="service-icon">🏠</span>
                  <span>Reformas Integrales</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🛁</span>
                  <span>Baños</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">👨‍🍳</span>
                  <span>Cocinas</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🎨</span>
                  <span>Pintura</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">⚡</span>
                  <span>Electricidad</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🚿</span>
                  <span>Fontanería</span>
                </div>
                {/* Segunda serie - para bucle fluido */}
                <div className="service-item">
                  <span className="service-icon">🏠</span>
                  <span>Reformas Integrales</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🛁</span>
                  <span>Baños</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">👨‍🍳</span>
                  <span>Cocinas</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🎨</span>
                  <span>Pintura</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">⚡</span>
                  <span>Electricidad</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🚿</span>
                  <span>Fontanería</span>
                </div>
                {/* Tercera serie - para asegurar continuidad */}
                <div className="service-item">
                  <span className="service-icon">🏠</span>
                  <span>Reformas Integrales</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">🛁</span>
                  <span>Baños</span>
                </div>
                <div className="service-item">
                  <span className="service-icon">👨‍🍳</span>
                  <span>Cocinas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Información de contacto */}
          <div className="contact-info">
            <h3>Contacta con nosotros</h3>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <a href="tel:+34603150991">+34 603 15 09 91</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">✉️</span>
                <a href="mailto:info@elemanuel.es">info@elemanuel.es</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💬</span>
                <a
                  href="https://wa.me/34603150991?text=Hola,%20me%20gustaría%20solicitar%20información%20sobre%20sus%20servicios%20de%20reformas"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>
            &copy; 2025 Multiservicios El Emanuel. Todos los derechos
            reservados.
          </p>
        </footer>
      </div>

      {/* Elementos decorativos de fondo */}
      <div className="background-elements">
        <div className="floating-tool tool-1">🔨</div>
        <div className="floating-tool tool-2">🔧</div>
        <div className="floating-tool tool-3">📐</div>
        <div className="floating-tool tool-4">⚒️</div>
      </div>
    </div>
  );
};

export default UnderConstruction;
