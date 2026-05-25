import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getMovie } from '../services/movieApi'

export default function ReadMovie() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getMovie(id)
      .then((data) => {
        if (active) {
          setMovie(data)
          setError('')
        }
      })
      .catch(() => {
        if (active) {
          setError('Filme não encontrado.')
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [id])

  return (
    <div>
      <section className="page-header">
        <div>
          <h2>Ler filme</h2>
          <p>Dados completos do filme selecionado.</p>
        </div>
        <div className="button-row">
          <button className="button" onClick={() => navigate('/')}>Cancelar</button>
        </div>
      </section>

      {loading ? (
        <div className="card">Carregando...</div>
      ) : error ? (
        <div className="card error">{error}</div>
      ) : (
        <div className="card detail-card">
          <div>
            <strong>ID:</strong>
            <span>{movie.id}</span>
          </div>
          <div>
            <strong>Nome:</strong>
            <span>{movie.nome}</span>
          </div>
          <div>
            <strong>Gênero:</strong>
            <span>{movie.genero}</span>
          </div>
          <div>
            <strong>Ano:</strong>
            <span>{movie.ano}</span>
          </div>
        </div>
      )}
    </div>
  )
}
