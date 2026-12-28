// Capítulo 12 · Gestión de errores en rutas con un Error Boundary › Crear un Error Boundary
// src/components/ErrorBoundary.tsx
import { Component, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  fallback: ReactNode;
}

interface State {
  hayError: boolean;
}

export class ErrorBoundary extends
  Component<Props, State> {
  state: State = { hayError: false };

  static getDerivedStateFromError(): State {
    // Pasa a mostrar el fallback en el render
    return { hayError: true };
  }

  componentDidCatch(error: Error) {
    // Aquí lo registrarías en un servicio
    console.error('Error capturado:', error);
  }

  render() {
    if (this.state.hayError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
