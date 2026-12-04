// Preguntas frecuentes del inicio. Solo se muestran (y van a Google) las que tienen `publicar: true`.
// `link`: opcional, un enlace interno al final de la respuesta.

export type Pregunta = {
  pregunta: string;
  respuesta: string;
  publicar: boolean;
  link?: { href: string; texto: string };
};

export const faqHome: Pregunta[] = [
  {
    pregunta: '¿Qué es el diagnóstico?',
    respuesta:
      'Un formulario de 10 a 15 minutos más una charla. Te devolvemos tu mayor oportunidad para crecer y qué haríamos primero.',
    publicar: true,
    link: { href: '/diagnostico', texto: 'Cómo es el diagnóstico' },
  },
  {
    pregunta: '¿Trabajan solo con negocios chicos?',
    respuesta: 'No: desde emprendimientos que arrancan hasta empresas con equipos. El método es el mismo; cambia la escala.',
    publicar: true,
  },
  {
    pregunta: '¿Hacen solo cosas digitales?',
    respuesta:
      'Lo digital es donde más fuertes somos, pero también ordenamos procesos, producción y equipos. Hacemos lo que tu negocio necesite para crecer.',
    publicar: true,
  },
  {
    pregunta: 'Ya tengo un community manager, ¿igual me sirven?',
    respuesta:
      'Sí. Muchas veces el contenido funciona y el problema está después: en cómo se responde, en cómo se vende o en si el cliente vuelve.',
    publicar: true,
  },
  {
    pregunta: '¿Siguen haciendo páginas web?',
    respuesta:
      'Sí, con catálogo y pedidos por WhatsApp. Ahora son una de las herramientas que usamos cuando el diagnóstico lo indica.',
    publicar: true,
    link: { href: '/paginas-web', texto: 'Ver páginas web' },
  },
  {
    pregunta: '¿Cuánto cuesta?',
    respuesta:
      'Depende de lo que haga falta. La primera charla es sin costo y cada etapa tiene presupuesto cerrado antes de empezar.',
    publicar: true,
  },
  {
    pregunta: '¿Cuándo se ven resultados?',
    respuesta:
      'Depende del negocio y de lo que se trabaje. No prometemos cifras: definimos desde el principio qué vamos a medir y lo revisamos juntos.',
    publicar: true,
  },
  {
    // Pendiente: Octavio confirma la respuesta. No publicar hasta entonces.
    pregunta: '¿Trabajan fuera de Mendoza?',
    respuesta: '',
    publicar: false,
  },
];

export const faqHomePublicadas = faqHome.filter((f) => f.publicar && f.respuesta.trim() !== '');
