import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMovies } from '../services/movieApi'

export default function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getMovies()
      .then((data) => {
        if (active) {
          setMovies(data)
          setError('')
        }
      })
      .catch(() => {
        if (active) {
          setError('Não foi possível carregar os filmes.')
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
  }, [])

  return (
    <div>
      <section className="page-header">
        <div>
          <h2>Início</h2>
          <p>Veja a lista de filmes cadastrados. Clique em um filme para ler todos os dados.</p>
        </div>
        <div className="button-row">
          <Link to="/create" className="button primary">
            Criar filme
          </Link>
        </div>
      </section>

      {loading ? (
        <div className="card">Carregando filmes...</div>
      ) : error ? (
        <div className="card error">{error}</div>
      ) : movies.length === 0 ? (
        <div className="card">Nenhum filme cadastrado.</div>
      ) : (
        <div className="card table-card">
          <div className="table-row table-header">
            <span>ID</span>
            <span>Nome</span>
          </div>
          {movies.map((movie) => (
            <Link key={movie.id} to={`/movie/${movie.id}`} className="table-row table-link">
              <span>{movie.id}</span>
              <span>{movie.nome}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
