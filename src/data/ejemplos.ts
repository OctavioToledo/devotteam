// Soluciones a medida: ejemplos. Toma capturas y links de proyectos.ts (por nombre).
// Bodega Guerrero va acá salvo que casos.ts la tenga publicada como cliente.
import { proyectos, type Proyecto } from './proyectos';
import { casosPublicados } from './casos';

const descripciones: { proyecto: string; texto: string }[] = [
  { proyecto: 'BurgerLand', texto: 'Menú con opciones y extras para gastronomía.' },
  { proyecto: 'Milca Jewelry', texto: 'Catálogo con variantes y guía de talles para salir de Tiendanube.' },
  { proyecto: 'Gerardo Tello Inmobiliaria', texto: 'Portal inmobiliario con filtros y mapa.' },
  { proyecto: 'Bodega Guerrero', texto: 'Venta por caja, cajas mixtas y aviso de mayoría de edad para una bodega.' },
  { proyecto: 'Marketplace de vehículos', texto: 'Plataforma con perfiles de vendedor para concesionarias chicas y particulares.' },
];

export const ejemplosTexto = {
  etiqueta: 'Soluciones a medida',
  titulo: 'Ejemplos de lo que podemos construir para tu negocio.',
  bajada: 'Cada uno resuelve un problema real de un rubro. El tuyo se diseña a partir del diagnóstico.',
  rotulo: 'Ejemplo',
  enDesarrollo: 'En desarrollo',
};

const enCasos = new Set(casosPublicados.map((c) => c.nombre));

export type Ejemplo = { texto: string; proyecto: Proyecto };

export const ejemplos: Ejemplo[] = descripciones
  .filter((d) => !enCasos.has(d.proyecto))
  .map((d) => {
    const proyecto = proyectos.find((p) => p.nombre === d.proyecto);
    if (!proyecto) throw new Error(`ejemplos.ts: no existe el proyecto "${d.proyecto}" en proyectos.ts`);
    return { texto: d.texto, proyecto };
  });
