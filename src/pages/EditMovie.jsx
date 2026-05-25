import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMovie, updateMovie } from '../services/movieApi'
import MovieForm from '../components/MovieForm'

export default function EditMovie() {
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
    } catch (error) {
      setMovie(null)
      setStatus('not-found')
      setMessage('Filme não encontrado.')
    }
  }

  const handleUpdate = async (updatedMovie) => {
    await updateMovie(movie.id, updatedMovie)
    navigate('/')
  }

  return (
    <div>
      <section className="page-header">
        <div>
          <h2>Alterar filme</h2>
          <p>Digite o ID e altere os dados do filme encontrado.</p>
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
        <MovieForm
          initialValue={movie}
          onSubmit={handleUpdate}
          submitLabel="Alterar"
          onCancel={() => navigate('/')}
        />
      )}
    </div>
  )
}
