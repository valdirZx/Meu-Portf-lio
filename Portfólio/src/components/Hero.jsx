import React from 'react'
import './Hero.css'
import borderImg from '../assets/Design_sem_nome.png'
import profileImg from '../assets/profile.png'
import battleBg from '../assets/Deltarune_Battle_Background__DOWNLOAD.mp4'

const Hero = () => {
    return (
        <>
            <div className="global-video-bg">
                <video autoPlay loop muted playsInline src={battleBg} />
                <div className="video-overlay" />
            </div>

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
                    <img className="hero-border-img" src={borderImg} alt="" aria-hidden="true" />
                    <img className="hero-profile-img" src={profileImg} alt="Valdir Junior" />
                </div>
            </section>
        </>
    )
}

export default Hero