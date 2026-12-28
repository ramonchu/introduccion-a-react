// Capítulo 2 · Índices de tipos (index signatures) › Record como alternativa más legible
type Idioma = 'es' | 'en' | 'fr'
type NombresApp = Record<Idioma, string>

const nombres: NombresApp = {
  es: 'Mi aplicación',
  en: 'My application',
  fr: 'Mon application',
}

console.log(nombres.es)
