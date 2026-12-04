// Página /diagnostico. El único link al formulario está en esta página (site.diagnosticoUrl).
// "Sin costo" se agrega solo si site.diagnosticoSinCosto es true.

export const diagnostico = {
  etiqueta: 'Diagnóstico',
  titulo: 'Diagnóstico de crecimiento.',
  bajada:
    'El primer paso para trabajar juntos: entendemos cómo funciona tu negocio hoy y encontramos dónde está tu mayor oportunidad para crecer.',
  boton: 'Completá el formulario',
  // Se agrega a la bajada cuando diagnosticoSinCosto es true.
  sinCosto: 'Es sin costo.',

  queEs: {
    etiqueta: 'Qué es',
    titulo: 'Una mirada completa a tu negocio.',
    texto:
      'Repasamos las cinco etapas de nuestro método —atraer, convertir, volver, ordenar y medir— para ver dónde se pierde el cliente o dónde se traba el trabajo. No arrancamos por la herramienta: arrancamos por tu negocio.',
  },

  recibis: {
    etiqueta: 'Qué recibís',
    titulo: 'Tres cosas claras para empezar.',
    items: [
      { titulo: 'Tu mayor oportunidad', texto: 'La etapa que más frena a tu negocio hoy y por qué.' },
      { titulo: 'Tres acciones para los próximos 30 días', texto: 'Concretas, en orden, para empezar a moverte.' },
      { titulo: 'Qué vamos a medir', texto: 'Pocos números para saber si lo que hagamos funciona.' },
    ],
  },

  duracion: {
    etiqueta: 'Cuánto lleva',
    items: [
      { valor: '10 a 15 min', texto: 'para completar el formulario' },
      { valor: '20 min', texto: 'de charla con nosotros' },
    ],
  },

  despues: {
    etiqueta: 'Qué pasa después',
    titulo: 'Después de que completás el formulario.',
    pasos: [
      { titulo: 'Revisamos tus respuestas', texto: 'Las leemos con atención y miramos tu negocio con el método.' },
      { titulo: 'Te mandamos un informe de una página', texto: 'Con tu mayor oportunidad, tres acciones y qué vamos a medir.' },
      { titulo: 'Te proponemos una llamada de 20 minutos', texto: 'Para repasar el informe juntos y responder tus dudas.' },
    ],
  },

  confidencialidad: {
    etiqueta: 'Confidencialidad',
    texto:
      'Lo que nos contás se usa solo para armar tu diagnóstico: no lo vendemos, no lo usamos para publicidad y no lo compartimos con otros negocios. El formulario funciona con Google Forms y para preparar el informe usamos herramientas de inteligencia artificial; siempre lo revisa una persona antes de mandártelo.',
    link: { href: '/privacidad', texto: 'Política de privacidad' },
  },

  alternativa: {
    titulo: '¿Preferís contarlo por WhatsApp?',
    boton: 'Escribinos por WhatsApp',
  },
};
