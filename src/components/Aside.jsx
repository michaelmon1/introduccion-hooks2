

import './Aside.css'
import { Link } from 'react-router-dom'

function Aside() {
  return (
    <aside className="custom-aside">
      <div className="aside-header">
        <h2>📖 Menú</h2>
      </div>

      <nav className="aside-nav">
        <Link to="/Home" className="aside-link">Home</Link>
        <Link to="/notas" className="aside-link">Mis Notas</Link>
        <Link to="/Materias" className="aside-link">Mis Materias</Link>
        <Link to="/perfil" className="aside-link">Perfil</Link>

      </nav>
    </aside>
  )
}

export default Aside