

import './Footer.css'

function Footer() {
  return (
    <footer className="custom-footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Notas — Todos los derechos reservados</p>
        <div className="footer-links">
          <a href="/about">Sobre nosotros</a>
          <a href="/contact">Contacto</a>
          <a href="/help">Ayuda</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
