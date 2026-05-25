import axios from 'axios'

const api = axios.create({
  baseURL: 'https://6a01bbfc36fb6ad04de1966e.mockapi.io',
  headers: {
    'Content-Type': 'application/json',
  },
})

export function getMovies() {
  return api.get('/filmes').then((response) => response.data)
}

export function getMovie(id) {
  return api.get(`/filmes/${id}`).then((response) => response.data)
}

export function createMovie(movie) {
  return api.post('/filmes', movie).then((response) => response.data)
}

export function updateMovie(id, movie) {
  return api.put(`/filmes/${id}`, movie).then((response) => response.data)
}

export function deleteMovie(id) {
  return api.delete(`/filmes/${id}`).then((response) => response.data)
}
