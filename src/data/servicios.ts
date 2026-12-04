// Servicios del inicio. Sin precios: cada servicio cierra con su botón.
// cta.tipo:
//   'pagina'   → link a una página del sitio (href)
//   'whatsapp' → WhatsApp con el mensaje "Me interesa [servicio]" (site.ts → mensajes.servicio)
// `requiereProfesionales: true` → solo se muestra si profesionales.ts tiene al menos uno confirmado.

export type Servicio = {
  id: string; // se usa como origen en la analítica
  nombre: string;
  // Cómo se nombra en el mensaje de WhatsApp: "Me interesa [mensaje]".
  mensaje: string;
  vinetas: string[];
  cta: { tipo: 'pagina'; href: string; texto: string } | { tipo: 'whatsapp'; texto: string };
  requiereProfesionales?: boolean;
};

export type GrupoServicios = {
  nombre: string;
  // Ancla en /servicios (#vender-mas…) y una línea para el resumen del inicio.
  ancla: string;
  resumen: string;
  servicios: Servicio[];
};

export const servicios = {
  etiqueta: 'Servicios',
  titulo: 'Lo que hacemos, según lo que tu negocio *necesita*.',
  bajada: 'Todo empieza por un diagnóstico. Después elegimos, con vos, qué hacer primero.',

  // Link interno a /paginas-web con el texto de posicionamiento.
  linkPaginasWeb: {
    antes: '¿Buscás solo tu catálogo? Mirá nuestras ',
    texto: 'páginas web para emprendedores en Mendoza',
    despues: '.',
  },

  // Tarjeta destacada, antes de los grupos: la puerta de entrada.
  diagnostico: {
    etiqueta: 'El primer paso',
    nombre: 'Diagnóstico de crecimiento',
    texto: 'Antes de recomendarte nada, miramos tu negocio entero y te decimos cuál es tu mayor oportunidad y qué haríamos primero.',
    boton: 'Pedí tu diagnóstico',
  },

  grupos: [
    {
      nombre: 'Vender más',
      ancla: 'vender-mas',
      resumen: 'Que te encuentren, que te consulten y que te compren.',
      servicios: [
        {
          id: 'redes',
          nombre: 'Redes y contenido',
          mensaje: 'el servicio de redes y contenido',
          vinetas: [
            'Creación de contenido para Instagram',
            'Manejo de tu cuenta: publicaciones, historias y mensajes',
            'Visitas al negocio para generar contenido real',
          ],
          cta: { tipo: 'pagina', href: '/redes', texto: 'Ver redes y contenido' },
        },
        {
          id: 'paginas-web',
          nombre: 'Páginas web y catálogos online',
          mensaje: 'una página web con catálogo',
          vinetas: [
            'Catálogo con tus productos, fotos y precios',
            'Pedidos que llegan armados a tu WhatsApp',
            'Panel para editarlo vos',
          ],
          cta: { tipo: 'pagina', href: '/paginas-web', texto: 'Ver páginas web' },
        },
        {
          id: 'whatsapp',
          nombre: 'Atención y ventas por WhatsApp',
          mensaje: 'ordenar la atención y las ventas por WhatsApp',
          vinetas: [
            'WhatsApp Business configurado, con catálogo',
            'Respuestas rápidas para las consultas de siempre',
            'Asistentes con IA cuando hacen falta',
          ],
          cta: { tipo: 'whatsapp', texto: 'Contanos tu caso' },
        },
      ],
    },
    {
      nombre: 'Funcionar mejor',
      ancla: 'funcionar-mejor',
      resumen: 'Que el negocio por dentro acompañe lo que vendés.',
      servicios: [
        {
          id: 'procesos',
          nombre: 'Procesos y producción',
          mensaje: 'ordenar los procesos y la producción de mi negocio',
          vinetas: [
            'Relevamos cómo trabajás hoy',
            'Detectamos los cuellos de botella',
            'Armamos procedimientos simples',
          ],
          cta: { tipo: 'whatsapp', texto: 'Contanos tu caso' },
        },
        {
          id: 'equipos',
          nombre: 'Equipos y metodologías',
          mensaje: 'organizar el trabajo de mi equipo',
          vinetas: [
            'Organización del trabajo, roles y seguimiento',
            'Metodologías ágiles (Scrum, Kanban)',
            'Adaptadas al tamaño de tu negocio',
          ],
          cta: { tipo: 'whatsapp', texto: 'Contanos tu caso' },
        },
        {
          id: 'personas',
          nombre: 'Personas y talento',
          mensaje: 'el servicio de selección de personal y armado de equipos',
          vinetas: ['Selección de personal', 'Armado de equipos', 'Con profesionales aliados'],
          cta: { tipo: 'whatsapp', texto: 'Contanos tu caso' },
          requiereProfesionales: true,
        },
      ],
    },
    {
      nombre: 'Decidir con información',
      ancla: 'decidir',
      resumen: 'Sistemas y números para saber qué funciona.',
      servicios: [
        {
          id: 'sistemas',
          nombre: 'Sistemas a medida y automatizaciones',
          mensaje: 'un sistema a medida para mi negocio',
          vinetas: [
            'Paneles de gestión: stock, pedidos y turnos',
            'Integraciones con Mercado Pago y WhatsApp',
            'IA aplicada a tareas repetitivas',
          ],
          cta: { tipo: 'whatsapp', texto: 'Contanos tu caso' },
        },
        {
          id: 'medicion',
          nombre: 'Números y medición',
          mensaje: 'medir los números de mi negocio',
          vinetas: ['Un tablero mensual', 'Pocos números, claros', 'Para saber qué funciona'],
          cta: { tipo: 'whatsapp', texto: 'Contanos tu caso' },
        },
      ],
    },
  ] as GrupoServicios[],
};
