// Capítulo 11 · Navegación con Link › NavLink: el enlace que sabe dónde estás
// src/components/Navegacion.tsx
import { NavLink } from 'react-router'
import styles from './Navegacion.module.css'

export default function Navegacion() {
  return (
    <nav>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? styles.activo : ''
        }
        end
      >
        Inicio
      </NavLink>
      <NavLink
        to="/sobre-nosotros"
        className={({ isActive }) =>
          isActive ? styles.activo : ''
        }
      >
        Sobre nosotros
      </NavLink>
      <NavLink
        to="/contacto"
        className={({ isActive }) =>
          isActive ? styles.activo : ''
        }
      >
        Contacto
      </NavLink>
    </nav>
  )
}
