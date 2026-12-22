import React from 'react'
import './Footer.css'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const columnas = [
    {
        titulo: 'Sobre nosotros',
        links: ['Nuestra historia', 'Nuestra misión', 'Nuestra cultura inclusiva y valores', 'Nuestro café', 'Historias y novedades', 'Trabajá con nosotros', 'Comunicados oficiales'],
    },
    {
        titulo: 'Impacto social',
        links: ['Planeta', 'Personas'],
    },
    {
        titulo: 'Atención al cliente',
        links: ['Contacto', 'Medios de pago', 'Defensa de las y los consumidores'],
    },
    {
        titulo: 'Experiencia Starbucks',
        links: ['Formas de comprar', 'Delivery'],
    },
]

const legales = ['Accesibilidad web', 'Aviso de privacidad', 'Condiciones de uso', 'Mapa del sitio']

export const Footer = () => {
    return (
        <footer className='footer'>
            <div className='footer-contenido'>

                <div className='footer-superior'>
                    <div className='footer-columns'>
                        {columnas.map((columna) => (
                            <div key={columna.titulo} className='footer-column'>
                                <h3>{columna.titulo}</h3>
                                <ul>
                                    {columna.links.map((link) => (
                                        <li key={link}>
                                            <a href="#">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className='footer-qr'>QR</div>
                </div>

                <div className='footer-inferior'>
                    <div className='footer-redes'>
                        <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="#" aria-label="Instagram"><FaInstagram /></a>
                        <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                    </div>

                    <ul className='footer-legales'>
                        {legales.map((texto) => (
                            <li key={texto}><a href="#">{texto}</a></li>
                        ))}
                    </ul>

                    <p className='footer-copy'>
                        © {new Date().getFullYear()} Starbucks Cofee Company. Reservados todos los derechos.
                    </p>
                </div>

            </div>
        </footer>
    )
}