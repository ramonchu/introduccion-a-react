// Capítulo 14 · Axios como cliente HTTP › Crear una instancia con baseURL
// src/api/cliente.ts
import axios from 'axios'

const cliente = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default cliente
