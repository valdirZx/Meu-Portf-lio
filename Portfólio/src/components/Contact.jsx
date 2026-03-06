import React from 'react'

const Contact = () => {
    return (
        <div>
            <h2>↓ Entre em contato comigo ↓</h2>
            <form className="contact-form">
                <div className="input-group">
                    <label>nome = </label>
                    <input
                        type="text"
                        placeholder="'Seu Nome'"
                    />
                </div>
                <div className="input-group">
                    <label>email = </label>
                    <input
                        type="email"
                        placeholder="'seu@email.com'"
                    />
                </div>
                <div className="input-group">
                    <label>mensagem = </label>
                    <textarea
                        rows="4"
                        placeholder="'Olá, vamos desenvolver algo?'"
                    ></textarea>
                </div>
                <button type="submit" className="submit-btn">
                    Enviar
                </button>
            </form>
        </div>
    )
}

export default Contact