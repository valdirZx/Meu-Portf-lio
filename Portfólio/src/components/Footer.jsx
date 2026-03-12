import React from 'react'
import './Footer.css'

const Footer = () => (
    <footer className="footer-section">
        <div className="footer-box">
            <div className="footer-text">
                <h2 className="footer-title">
                    * Sempre aberto para<br />
                    <span className="footer-highlight">uma conversa.</span>
                </h2>

                <p className="footer-desc">
                    Me manda um email em{' '}
                    <a className="footer-link" href="mailto:valdirjunioz4@gmail.com">
                        valdirjunioz4@gmail.com
                    </a>
                    <br />
                    ou me chama nas redes sociais.
                </p>

                <div className="footer-socials">
                    <a
                        className="footer-social-btn"
                        href="https://github.com/valdirZx"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>
                    <a
                        className="footer-social-btn"
                        href="https://linkedin.com/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn
                    </a>
                </div>
            </div>


            <div className="footer-image-area">
                <div className="footer-blob" />
            </div>
        </div>

        <div className="footer-bottom">
            <span>❤ Feito por Valdir Junior — {new Date().getFullYear()}</span>
        </div>
    </footer>
)

export default Footer