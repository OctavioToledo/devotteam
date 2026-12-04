// Parte un título marcado con asteriscos ('Hacemos *crecer* negocios.') en tramos normales y destacados.
export type Tramo = { em: boolean; t: string };

export const tramos = (texto: string): Tramo[] =>
  texto
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((p) => (p.startsWith('*') && p.endsWith('*') ? { em: true, t: p.slice(1, -1) } : { em: false, t: p }));

// El mismo título sin marcas (para <title>, schema.org, etc.).
export const sinMarcas = (texto: string) => texto.replace(/\*/g, '');
