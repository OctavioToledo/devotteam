// Casos: negocios que crecen con nosotros. Se cargan solo con permiso de cada cliente.
// - Solo se muestran los que tienen `publicado: true`. Si no hay ninguno, la sección Casos no aparece.
// - `resultado` va solo si está medido, con su fecha. Sin resultado, la tarjeta dice "En medición".
//   Nunca estimar ni redondear para arriba.
// - Si un cliente de proyectos.ts (ej. Bodega Guerrero) se publica acá, sale de "Ejemplos" (usar el mismo nombre).

export type Caso = {
  nombre: string; // igual que en proyectos.ts si también tiene página
  rubro: string;
  publicado: boolean;
  // Texto visible arriba de la tarjeta, para casos que necesitan una aclaración (ej. emprendimiento propio).
  aclaracion?: string;
  partida: string;
  // Versión de una línea para el inicio.
  partidaCorta: string;
  hicimos: string[];
  medimos: string[];
  resultado?: { texto: string; fecha: string };
  // Opcional: link público, solo si el cliente lo autoriza.
  sitio?: string;
};

export const casosTexto = {
  etiqueta: 'Casos',
  titulo: 'Casos *reales*.',
  bajada: 'Mostramos el punto de partida, qué hicimos y qué estamos midiendo. Los resultados aparecen cuando están medidos.',
  rotulos: {
    partida: 'Punto de partida',
    hicimos: 'Qué hicimos',
    medimos: 'Qué estamos midiendo',
    resultado: 'Resultado',
    enMedicion: 'En medición',
  },
  botonSitio: 'Ver la página',
};

export const casos: Caso[] = [
  {
    nombre: "Verto's",
    rubro: 'Gastronomía · Panchos a la masa',
    publicado: true,
    aclaracion: "Verto's es nuestro emprendimiento familiar: ahí probamos primero todo lo que después recomendamos.",
    partida:
      'Emprendimiento familiar de panchos a la masa en San Martín (Mendoza). Retomó en noviembre de 2026, con retiro y delivery de miércoles a domingo a la noche, y arrancó con el boca en boca.',
    partidaCorta: 'Emprendimiento familiar de panchos a la masa en San Martín (Mendoza), que retomó en noviembre de 2026.',
    hicimos: ['Página con el menú y el pedido armado por WhatsApp', 'Aviso de abierto o cerrado según el horario'],
    medimos: ['Pedidos por semana', 'Cuántos pedidos llegan por la página y cuántos por mensaje directo'],
    sitio: 'https://vertos.com.ar',
  },
];

export const casosPublicados = casos.filter((c) => c.publicado);
