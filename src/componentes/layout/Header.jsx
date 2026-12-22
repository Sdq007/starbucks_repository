import React from 'react'
import './Header.css';

export const Header = () => {
    return (

        <header className='header'>
            <div className='header-contenido contenedor'>
                <div className="logo">
                    <a href="#inicio" className='logotipos'>
                        <img src="/logo-starbucks.webp" alt="logo-imagen" />
                    </a>
                </div>

                <nav className='navbar'>
                    <a href="#menu">Menú</a>
                    <a href="#cafe">Café</a>
                    <a href="#experiencia-starbucks">Experiencia Starbucks</a>
                </nav>


                <a href="#localizar-tienda" className='localizar'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                    </svg>
                    Localizar tienda</a>
            </div>
        </header>

    )
}
