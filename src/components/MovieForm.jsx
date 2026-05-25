import { useEffect, useState } from 'react'

export default function MovieForm({ initialValue = { nome: '', genero: '', ano: '' }, onSubmit, submitLabel, onCancel }) {
  const [movie, setMovie] = useState(initialValue)

  useEffect(() => {
    setMovie(initialValue)
  }, [initialValue])

  const handleChange = (event) => {
    const { name, value } = event.target
    setMovie((previous) => ({ ...previous, [name]: value }))
  }

  return (
    <form className="card form-card" onSubmit={(event) => { event.preventDefault(); onSubmit(movie) }}>
      <label>
        Nome
        <input name="nome" value={movie.nome} onChange={handleChange} required />
      </label>
      <label>
        Gênero
        <input name="genero" value={movie.genero} onChange={handleChange} required />
      </label>
      <label>
        Ano
        <input name="ano" value={movie.ano} onChange={handleChange} required />
      </label>
      <div className="button-row">
        <button type="submit" className="button primary">
          {submitLabel}
        </button>
        <button type="button" className="button" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
