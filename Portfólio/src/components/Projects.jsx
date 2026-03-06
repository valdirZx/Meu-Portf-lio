import React from 'react'

const Projects = () => {
    const projetos = [
        {
            id: 1,
            nome: "Calculadora de IMC",
            description: "Plataforma que calcula o IMC",
            techs: ["React"],
        },

        {
            id: 2,
            nome: "Orçamento freelancer",
            description: "Calculadora de orçamento para freelancers",
            techs: ["React", "javascript", "CSS"],
        },

        {
            id: 3,
            nome: "Landing Page",
            description: "Plataforma completa com sistema de login e Autenticação",
            techs: [".Net", "C#"],
        },

    ];

    return (
        <div>
            <section className="grid-container">
                {projetos.map((projeto) => (
                    <section key={projeto.id} className="grid-section">
                        <h3>{projeto.nome}</h3>
                        <p>{projeto.description}</p>
                        <div className="card-tech-stack">
                            {projeto.techs.map((tech) => (
                                <span key={tech} className="tech-item">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>
                ))}
            </section>
        </div>
    )
}

export default Projects