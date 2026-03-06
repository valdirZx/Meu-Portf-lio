import './Navbar.css'
import React from 'react'

const Navbar = () => {
    return (
        <div>
            <nav className="navbar">
                <div className="nav-logo">Porfólio</div>

                <ul className="nav-links">
                    <li>
                        <a href="#home">Início</a>
                    </li>
                    <li>
                        <a href="#projects">Projetos</a>
                    </li>

                    <li>
                        <a href="#about">Sobre</a>
                    </li>

                    <li>
                        <a href="#contato">Contato</a>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar