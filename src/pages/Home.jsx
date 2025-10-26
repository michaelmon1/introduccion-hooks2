import './Home.css'
import Header from "/src/components/Header.jsx"
import Footer from "../components/Footer"
import Aside from '../components/Aside'
import Descripcion from '../components/Descripcion'

function Home() {
  return (
    <div className="home-container">
      <Header />

      <div className="main-area">
        <Aside />
        <Descripcion />
      </div>

      <Footer />
    </div>
  )
}

export default Home
