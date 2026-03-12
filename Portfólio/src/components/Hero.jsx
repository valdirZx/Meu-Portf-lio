import React from 'react'
import './Hero.css'
// public/img contains static assets served at the root URL
// the file name has a space, so we reference it with the correct path


const profileImg = '/img/images-removebg-preview.png'
const Hero = () => {
    return (
        <section className="hero-section" id="home">
            <div className="hero-text">
                <p className="hero-greeting">* Opa, eaí!</p>
                <h1 className="hero-title">
                    Sou o <span className="name-highlight">Valdir Junior</span>
                </h1>
                <p className="hero-sub">
                    Desenvolvedor web apaixonado por criar experiências únicas.
                </p>
                <div className="hero-actions">
                    <a className="hero-btn" href="#projects"
                        onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
                        ❤ Ver Projetos
                    </a>
                    <a className="hero-btn hero-btn--outline" href="#contato"
                        onClick={(e) => { e.preventDefault(); document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' }) }}>
                        Contato
                    </a>
                </div>
            </div>

            <div className="hero-image-wrapper">

                <img className="hero-profile-img" src={profileImg} alt="Kris Dreemurr" />
            </div>
        </section>
    )
}

export default Hero