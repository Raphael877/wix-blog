import React from 'react'
import './Card.css'


const Card = ({image, textTitle}) => {
  return (
    <div className="card">
      <img src={image} className="card-image" />
      <h3 className="card-title">{textTitle}</h3>
    </div>
      
    
  )
}

export default Card
