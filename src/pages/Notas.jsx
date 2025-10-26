import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Aside from '../components/Aside'
import NotasM from '../components/NotasM'
import './Notas.css'
function Notas() {
  return (

    <div className="home-container">
      <Header />

      <div className="main-area">
        <Aside />
        <NotasM />
        
      </div>

      <Footer />
    </div>
)
}

export default Notas