import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {
    const [focused, setFocused] = useState(null)

    return (
        <section className="contact-section" id="contato">
            <div className="contact-box">

                {/* Cantos decorativos estilo battle box */}
                <div className="box-corner box-corner--tl" />
                <div className="box-corner box-corner--tr" />
                <div className="box-corner box-corner--bl" />
                <div className="box-corner box-corner--br" />

                <div className="contact-inner">
                    <h2 className="contact-title">↓ Entre em contato comigo ↓</h2>

                    <form className="contact-form">
                        <div className={`input-group ${focused === 'nome' ? 'input-group--active' : ''}`}>
                            <label className="input-label">
                                <span className="heart">❤</span> nome:
                            </label>
                            <input
                                type="text"
                                className="contact-input"
                                placeholder="'Seu Nome'"
                                onFocus={() => setFocused('nome')}
                                onBlur={() => setFocused(null)}
                            />
                        </div>

                        <div className={`input-group ${focused === 'email' ? 'input-group--active' : ''}`}>
                            <label className="input-label">
                                <span className="heart">❤</span> email:
                            </label>
                            <input
                                type="email"
                                className="contact-input"
                                placeholder="'seu@email.com'"
                                onFocus={() => setFocused('email')}
                                onBlur={() => setFocused(null)}
                            />
                        </div>

                        <div className={`input-group ${focused === 'msg' ? 'input-group--active' : ''}`}>
                            <label className="input-label">
                                <span className="heart">❤</span> mensagem:
                            </label>
                            <textarea
                                className="contact-input contact-textarea"
                                rows="4"
                                placeholder="'Olá, vamos desenvolver algo?'"
                                onFocus={() => setFocused('msg')}
                                onBlur={() => setFocused(null)}
                            />
                        </div>

                        <div className="submit-row">
                            <button type="submit" className="submit-btn">
                                ❤ Enviar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact