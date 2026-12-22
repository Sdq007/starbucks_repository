import React from 'react'
import './Button.css'

export const Button = ({ texto }) => {
    return (
        <button className='btn-outline'>{texto}</button>
    )
}