import React from 'react'
import Card from '../components/Card'
import Movies from '../Movies'
import { useNavigate } from 'react-router-dom'

const HomePage = () => {
    const navigate = useNavigate()
  return (
   <>
    <div className="cards-container">
      {Movies.map((m) => (
        <Card
          key={m.id}
          id={m.id}
          title={m.title}
          image={m.image}
        />
      ))}
      
    </div>
    <button className="add-contact-btn" onClick={() => navigate('/Contact')}>Add Your Contact</button>
    </>
  )
}

export default HomePage
