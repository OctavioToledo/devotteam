// Grupos de servicios visibles hoy: "Personas y talento" solo aparece si hay profesionales confirmados.
import { servicios } from '../data/servicios';
import { hayProfesionales } from '../data/profesionales';

export const gruposVisibles = () =>
  servicios.grupos
    .map((g) => ({ ...g, servicios: g.servicios.filter((s) => !s.requiereProfesionales || hayProfesionales) }))
    .filter((g) => g.servicios.length > 0);
