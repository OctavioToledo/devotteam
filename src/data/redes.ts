// Sección "Redes y contenido": servicio de Bianca. Sin precios: cada plan cierra con "Consultá el valor".

export type PlanRedes = {
  nombre: 'Inicial' | 'Pro' | 'Premium';
  origen: string; // se registra en el evento whatsapp_click
  destacado: boolean;
  resumen: string;
  incluye: string[];
  aclaracion?: string;
};

export const redes = {
  etiqueta: 'Redes y contenido',
  // H1 de /redes. `titulo` queda como frase destacada debajo.
  tituloPagina: 'Redes y contenido para tu negocio',
  titulo: 'Instagram atrae, tu página vende',
  serviciosTitulo: 'Servicios',
  bajada:
    'Bianca crea el contenido de tu negocio y, si querés, también maneja tu Instagram: publicaciones, historias y respuestas a mensajes. Visita tu local para generar contenido real.',

  servicios: [
    {
      titulo: 'Creación de contenido',
      texto: 'Armamos tus posteos e historias y vos los publicás.',
    },
    {
      titulo: 'Manejo de redes',
      texto: 'Creamos, publicamos y respondemos comentarios, mensajes y consultas en tu Instagram.',
    },
  ],

  planesTitulo: 'Planes mensuales',
  badgeDestacado: 'El más elegido',
  planes: [
    {
      nombre: 'Inicial',
      origen: 'redes-inicial',
      destacado: false,
      resumen: 'Contenido listo para publicar',
      incluye: [
        'Optimización del perfil',
        '4 posteos al mes (imagen, carrusel o reel)',
        '8 historias al mes',
        '1 visita al negocio por mes (2 h aprox.) para crear contenido',
      ],
      aclaracion: 'Vos aportás material y publicás. No incluye publicación ni respuesta de mensajes.',
    },
    {
      nombre: 'Pro',
      origen: 'redes-pro',
      destacado: true,
      resumen: 'Nos ocupamos de tu Instagram',
      incluye: [
        'Optimización del perfil',
        'Creación y publicación',
        '8 posteos al mes (2 por semana)',
        '12 historias al mes (3 días por semana)',
        'Respuesta de comentarios, mensajes y consultas',
        '2 visitas al mes',
      ],
    },
    {
      nombre: 'Premium',
      origen: 'redes-premium',
      destacado: false,
      resumen: 'Presencia constante',
      incluye: [
        'Todo lo del Pro',
        '12 posteos al mes (3 por semana)',
        '16 historias al mes',
        '4 visitas al mes',
      ],
    },
  ] satisfies PlanRedes[],
  nota: 'Ningún plan incluye cobertura de eventos ni la aparición de Bianca en el contenido.',

  funcionaTitulo: 'Cómo funciona',
  funciona: [
    'Contratación mensual, en uno o dos pagos.',
    'Aprobás cada contenido antes de publicarlo, con hasta dos rondas de cambios.',
    'Tus accesos y tu información se usan solo para el servicio, con confidencialidad.',
  ],

  cierre: {
    boton: 'Escribile a Bianca',
  },
};
