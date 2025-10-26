import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Aside from '../components/Aside'
import './Perfil.css'


import InformacionPerfil from '../components/InformacionPerfil'
function Perfil() {
  return (
    <div className="home-container">
      <Header />

      <div className="main-area">
        <Aside />
        <InformacionPerfil />
      </div>

      <Footer />
    </div>
  )
}

export default Perfil