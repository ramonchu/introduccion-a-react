// Capítulo 14 · Axios como cliente HTTP › Interceptores para autenticación
// src/api/cliente.ts (variante para producción)
import axios from 'axios'

const cliente = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10_000,
})

// Interceptor de petición
cliente.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Interceptor de respuesta
cliente.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado: redirigir al login
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default cliente
