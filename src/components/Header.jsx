import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className='custom-header'>
      <div className="header-content">
        <h1 className="header-title">📚 BrainNote</h1>
        <p className="header-subtitle">Organiza tus ideas y aprende mejor</p>
      </div>

        <Link to="/" className="login-btn">Login</Link>

    </header>
  )
}

export default Header
