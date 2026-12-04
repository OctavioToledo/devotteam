// Textos del inicio (home corta). Los *asteriscos* marcan la palabra destacada de un título:
// se ve en cursiva y con el color de acento (src/components/v2/Titulo.astro). Una por título, como máximo.
// Método → metodo.ts · Servicios → servicios.ts · Casos → casos.ts · Equipo → equipo.ts

export const inicio = {
  hero: {
    etiqueta: 'Crecimiento para negocios y empresas · Mendoza',
    titulo: 'Hacemos *crecer* negocios.',
    bajada: 'Encontramos qué frena tu negocio y lo resolvemos con vos: ventas, procesos, equipo y tecnología.',
    boton: 'Pedí tu diagnóstico',
    whatsapp: 'o escribinos por WhatsApp',
    // Notas sobre la foto del equipo
    notas: [
      { nombre: 'Octavio', rol: 'Tecnología y sistemas' },
      { nombre: 'Bianca', rol: 'Gestión, procesos y redes' },
    ],
  },
  identificacion: {
    titulo: '¿En qué *momento* está tu negocio?',
    items: [
      { titulo: 'Estás arrancando', texto: 'Querés dar el salto, pero no sabés en qué invertir primero.' },
      { titulo: 'Querés crecer', texto: 'Vendés bien, pero sentís que podrías vender más.' },
      { titulo: 'Ya creciste', texto: 'Más clientes, más equipo… y más desorden.' },
    ],
    cierre: { pregunta: '¿Te reconociste?', link: 'Pedí tu diagnóstico →' },
  },
  franja: {
    titulo: 'Crecer no es solo estar en redes.',
    cierre: 'Primero entendemos tu negocio. Después elegimos la herramienta.',
  },
  // Sección del método (id #cinco-preguntas): el plano con las cinco etapas.
  metodo: {
    titulo: 'Cinco preguntas. *Un plan.*',
    link: 'Cómo trabajamos',
  },
  caso: {
    titulo: 'Casos *reales*.',
    link: 'Ver casos y ejemplos',
  },
  loQueHacemos: {
    titulo: 'Lo que *hacemos*.',
    link: 'Ver servicios',
  },
  cierre: {
    titulo: 'Contanos en qué momento está *tu negocio*.',
    botonDiagnostico: 'Pedí tu diagnóstico',
    botonWhatsapp: 'Escribinos por WhatsApp',
  },
};

// Rótulos del plano del método (PlanoMetodo.astro).
export const plano = { titulo: 'El método', eje: 'Crecimiento', cota: 'Cinco etapas' };
