// Equipo y foto del bloque "Nosotros".
import type { ImageMetadata } from 'astro';
import { contacto } from '../config/site';

// Textos de /nosotros. El hero del inicio ya los presenta con la foto; acá va la versión completa.
export const nosotros = {
  hero: {
    etiqueta: 'Nosotros',
    titulo: 'Somos *Octavio* y Bianca.',
    bajada: 'Hermanos, emprendedores y mendocinos. Hablás directo con quienes hacen el trabajo.',
  },
  equipoTitulo: 'Quiénes hacen el *trabajo*.',
  aliadosTitulo: 'Red de profesionales aliados',
  aliadosTexto: 'Cuando un proyecto lo necesita, sumamos profesionales de confianza.',
};

export type Integrante = {
  nombre: string;
  area: string; // etiqueta corta, en mayúsculas en la página
  rol: string; // para los datos de Google
  bio: string; // una o dos líneas
  link?: { texto: string; url: string };
};

export const equipo: Integrante[] = [
  {
    nombre: 'Octavio Toledo',
    area: 'Tecnología y sistemas',
    rol: 'Desarrollador de software full stack',
    bio: 'Desarrollador de software full stack. Diseña y construye sistemas, páginas y automatizaciones.',
    link: { texto: 'Ver perfil técnico', url: contacto.perfilTecnico },
  },
  {
    nombre: 'Bianca Toledo',
    area: 'Gestión, procesos y redes',
    rol: 'Gestión, procesos, redes sociales y creación de contenido',
    bio: 'Licenciada en Gestión Ambiental, con experiencia en ventas, administración, auditorías y optimización de procesos. Lleva las redes y acompaña cada proyecto.',
  },
];

// Foto grande del bloque Nosotros. Se toma sola de src/assets/phototeam (.jpg, .jpeg, .png, .webp o .avif).
// Mientras no exista, se muestra el recuadro "Foto del equipo · Próximamente".
const fotosEquipo = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/{phototeam,PhotoTeam,photoTeam}.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

export const fotoEquipo: { src: ImageMetadata | null; alt: string; pie: string } = {
  src: Object.values(fotosEquipo)[0]?.default ?? null,
  alt: 'Octavio y Bianca Toledo, hermanos y fundadores de Devott, tomados del brazo sobre un fondo blanco.',
  pie: 'Octavio y Bianca · Devott Team',
};

// Video de presentación. Mientras sea null, el espacio queda oculto.
export const videoPresentacion: { url: string; titulo: string } | null = null;

// Testimonios reales. El bloque solo se muestra si `activo` es true y hay al menos uno.
export const testimonios = {
  activo: false,
  items: [] as { texto: string; nombre: string; negocio: string }[],
};
