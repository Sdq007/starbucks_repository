import React from 'react'
import { Button } from './Button'
import './JoinSection.css';
export const JoinSection = () => {
    return (
        <section className='joinsection'>
            <div className='joinsection-txt'>
                <h1 className='unirse'>Unirse a algo más grande</h1>
                <p className='oportunidades'>Revisa las oportunidades que tenemos para vos</p>
                <Button className="btn-outline" texto="Postular acá" />
            </div>
            <div className='joinsection-img'>
                <img src="/delantal.png" alt="Delantal" />
            </div>

        </section>
    )
}
