// Método de cinco etapas. Lo usan el plano del inicio (#cinco-preguntas) y /como-trabajamos.

export type Etapa = {
  nombre: string;
  pregunta: string;
  texto: string;
};

export const metodo = {
  etiqueta: 'Nuestro método',
  titulo: 'Cinco preguntas que ordenan cualquier negocio.',
  etapas: [
    { nombre: 'Atraer', pregunta: '¿Cómo te encuentran?', texto: 'Redes, Google, reseñas y recomendaciones.' },
    { nombre: 'Convertir', pregunta: '¿Qué pasa cuando alguien te pregunta?', texto: 'Respuestas rápidas, precios claros, pedidos simples.' },
    { nombre: 'Volver', pregunta: '¿Te compran de nuevo?', texto: 'Base de clientes, difusión y motivos para volver.' },
    { nombre: 'Ordenar', pregunta: '¿Cómo funciona tu negocio por dentro?', texto: 'Procesos, producción, equipo y sistemas.' },
    { nombre: 'Medir', pregunta: '¿Mejoró algo?', texto: 'Pocos números, claros, todos los meses.' },
  ] satisfies Etapa[],
  cierre: 'Atacamos primero la etapa que más te frena, no la que está de moda.',
};
