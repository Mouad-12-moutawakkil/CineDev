import React from 'react'
import { useNavigate } from 'react-router-dom'

const Card = ({ id, title, image }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/movies/${id}`)
  }

  return (
    <div className="card" onClick={handleClick}>
      <img src={image} alt={title} className="card-img" />
      <h3 className="card-title">{title}</h3>
    </div>
  )
}

export default Card