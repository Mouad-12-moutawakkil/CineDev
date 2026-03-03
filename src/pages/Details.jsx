import React from "react"
import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import Movies from "../Movies"

const Details = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const movie = Movies.find(m => m.id === parseInt(id))

  if (!movie) {
    return <h2>Film introuvable</h2>
  }

  return (
    <>
        <div className="movie-details">
            <img src={movie.image} alt={movie.title} className="details-img" />

            <div className="details-content">
                <h1>{movie.title}</h1>
                <h3>Année : {movie.year}</h3>

                <p className="description">{movie.description}</p>

                <div className="team">
                <h2>Équipe</h2>
                <p><strong>Réalisateur :</strong> {movie.team.director}</p>
                <p><strong>Acteurs :</strong></p>
                <ul>
                    {movie.team.actors.map((actor, index) => (
                    <li key={index}>{actor}</li>
                    ))}
                </ul>
                </div>
            </div>
        </div>
        <button onClick={() => navigate('/')}>Retour</button>
    </>
  )
}

export default Details