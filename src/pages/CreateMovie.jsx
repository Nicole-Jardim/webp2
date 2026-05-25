import { useNavigate } from 'react-router-dom'
import { createMovie } from '../services/movieApi'
import MovieForm from '../components/MovieForm'

export default function CreateMovie() {
  const navigate = useNavigate()

  const handleSubmit = async (movie) => {
    await createMovie(movie)
    navigate('/')
  }

  return (
    <div>
      <section className="page-header">
        <div>
          <h2>Criar filme</h2>
          <p>Preencha o formulário e crie um novo filme.</p>
        </div>
      </section>
      <MovieForm
        initialValue={{ nome: '', genero: '', ano: '' }}
        onSubmit={handleSubmit}
        submitLabel="Criar"
        onCancel={() => navigate('/')}
      />
    </div>
  )
}
