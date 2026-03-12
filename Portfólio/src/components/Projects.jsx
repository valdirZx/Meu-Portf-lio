import React, { useState } from 'react'
import './Projects.css'

const projetos = [
    {
        id: 1,
        nome: "Calculadora de IMC",
        description: "Plataforma que calcula o IMC",
        techs: ["React"],
        link: "#",
    },
    {
        id: 2,
        nome: "Orçamento Freelancer",
        description: "Calculadora de orçamento para freelancers",
        techs: ["React", "JavaScript", "CSS"],
        link: "#",
    },
    {
        id: 3,
        nome: "Landing Page",
        description: "Plataforma completa com sistema de login e autenticação",
        techs: [".Net", "C#"],
        link: "#",
    },
]

const Projects = () => {
    const [hovered, setHovered] = useState(null)

    return (
        <section className="projects-section" id="projects">
            <div className="projects-container">

                <h2 className="projects-title">* Projetos</h2>

                <div className="projects-grid">
                    {projetos.map((projeto) => (
                        <div
                            key={projeto.id}
                            className={`project-card ${hovered === projeto.id ? 'project-card--active' : ''}`}
                            onMouseEnter={() => setHovered(projeto.id)}
                            onMouseLeave={() => setHovered(null)}
                        >

                            <div className="card-corner card-corner--tl" />
                            <div className="card-corner card-corner--tr" />
                            <div className="card-corner card-corner--bl" />
                            <div className="card-corner card-corner--br" />


                            <span className="card-number">#{String(projeto.id).padStart(2, '0')}</span>

                            <div className="card-content">
                                <div className="card-header">
                                    <span className="card-heart">❤</span>
                                    <h3 className="card-title">{projeto.nome}</h3>
                                </div>

                                <p className="card-desc">{projeto.description}</p>

                                <div className="card-tech-stack">
                                    {projeto.techs.map((tech) => (
                                        <span key={tech} className="tech-item">{tech}</span>
                                    ))}
                                </div>
                            </div>

                            <a
                                href={projeto.link}
                                className="card-btn"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Ver projeto →
                            </a>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Projects