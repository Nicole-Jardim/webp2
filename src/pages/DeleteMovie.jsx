import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteMovie, getMovie } from '../services/movieApi'

export default function DeleteMovie() {
  const navigate = useNavigate()
  const [searchId, setSearchId] = useState('')
  const [movie, setMovie] = useState(null)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleSearch = async () => {
    if (!searchId.trim()) {
      setMessage('Digite um ID antes de procurar.')
      return
    }

    setStatus('loading')
    setMessage('')

    try {
      const result = await getMovie(searchId.trim())
      setMovie(result)
      setStatus('found')
    } catch {
      setMovie(null)
      setStatus('not-found')
      setMessage('Filme não encontrado.')
    }
  }

  const handleDelete = async () => {
    await deleteMovie(movie.id)
    navigate('/')
  }

  return (
    <div>
      <section className="page-header">
        <div>
          <h2>Apagar filme</h2>
          <p>Digite o ID para encontrar o filme e excluí-lo.</p>
        </div>
        <div className="button-row">
          <button className="button" onClick={() => navigate('/')}>Cancelar</button>
        </div>
      </section>

      <div className="card">
        <label>
          ID do filme
          <input value={searchId} onChange={(event) => setSearchId(event.target.value)} />
        </label>
        <div className="button-row">
          <button className="button primary" type="button" onClick={handleSearch}>
            Procurar
          </button>
          <button className="button" type="button" onClick={() => navigate('/')}>Cancelar</button>
        </div>
      </div>

      {status === 'loading' && <div className="card">Buscando filme...</div>}
      {status === 'not-found' && (
        <div className="card error">
          <p>{message}</p>
          <button className="button" onClick={() => navigate('/')}>Voltar ao início</button>
        </div>
      )}

      {status === 'found' && movie && (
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
          <div className="button-row">
            <button className="button danger" onClick={handleDelete}>
              Apagar
            </button>
            <button className="button" onClick={() => navigate('/')}>Cancelar</button>
          </div>
        </div>
      )}
    </div>
  )
}
