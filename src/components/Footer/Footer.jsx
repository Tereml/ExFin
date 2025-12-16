import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-column">
            <p className="footer-description">
              Jugos naturales preparados al momento con ingredientes frescos y saludables.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">FB</a>
              <a href="#" className="social-link">IG</a>
              <a href="#" className="social-link">TW</a>
              <a href="#" className="social-link">TT</a>
            </div>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Navegación</h3>
            <ul className="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#jugos">Jugos</a></li>
              <li><a href="#especiales">Especiales</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Productos</h3>
            <ul className="footer-links">
              <li><a href="#">Jugos</a></li>
              <li><a href="#">Smoothies</a></li>
              <li><a href="#">Detox</a></li>
              <li><a href="#">Promos</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="footer-title">Contacto</h3>
            <ul className="footer-contact">
              <li>📍 Av. Principal 123</li>
              <li>📞 +1 555 123 456</li>
              <li>✉️ info@juicelab.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 JuiceLab. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
