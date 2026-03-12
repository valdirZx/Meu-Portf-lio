import React from 'react'
import './About.css'

// ── Edite as porcentagens aqui ──
const skills = [
    { name: 'HTML', percent: 90 },
    { name: 'CSS', percent: 80 },
    { name: 'JavaScript', percent: 40 },
    { name: 'React', percent: 10 },
    { name: 'C#', percent: 5 },
]

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                {/* ── Texto ── */}
                <div className="about-text">
                    <h2 className="about-title">
                        * Por que eu, <span className="title-highlight">sou qualificado</span> para
                        seu projeto?
                    </h2>
                    <p className="about-description">
                        Transformo ideias em código bem estruturado.
                        Meu objetivo é garantir que sua aplicação não seja apenas
                        funcional, mas também escalável e organizada, com qualidade
                        tanto no que o usuário vê quanto no que está por trás do sistema.
                    </p>
                </div>

                {/* ── Barras de habilidades ── */}
                <div className="about-skills">
                    <h3 className="skills-title">Conhecimentos</h3>
                    {skills.map((skill) => (
                        <div className="skill-item" key={skill.name}>
                            <div className="skill-header">
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-percent">{skill.percent}%</span>
                            </div>
                            <div className="skill-bar-bg">
                                <div
                                    className="skill-bar-fill"
                                    style={{ width: `${skill.percent}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default About