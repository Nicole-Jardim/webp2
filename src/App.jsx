import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import ReadMovie from './pages/ReadMovie'
import CreateMovie from './pages/CreateMovie'
import EditMovie from './pages/EditMovie'
import DeleteMovie from './pages/DeleteMovie'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="main-nav">
          <h1>Catálogo de Filmes</h1>
          <div className="nav-links">
            <NavLink to="/" end>
              Início
            </NavLink>
            <NavLink to="/create">Criar</NavLink>
            <NavLink to="/edit">Alterar</NavLink>
            <NavLink to="/delete">Apagar</NavLink>
          </div>
        </nav>

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<ReadMovie />} />
            <Route path="/create" element={<CreateMovie />} />
            <Route path="/edit" element={<EditMovie />} />
            <Route path="/delete" element={<DeleteMovie />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
