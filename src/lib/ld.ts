// Datos estructurados (schema.org) para Google. Sin precios.
// La empresa vive en el inicio (/#organizacion); las demás páginas la referencian por @id.
import { site, contacto, instagramLink, waLink } from '../config/site';
import { equipo } from '../data/equipo';
import { servicios } from '../data/servicios';
import { hayProfesionales } from '../data/profesionales';
import { inicio } from '../data/home';
import { sinMarcas } from './titulo';

type Nodo = Record<string, unknown>;

export const idInicio = (base: URL, frag: string) => `${new URL('/', base).href}#${frag}`;

const areaServed = [
  { '@type': 'City', name: site.ciudad },
  { '@type': 'State', name: site.provincia },
];

// Servicios visibles hoy (respeta "Personas y talento" según profesionales.ts).
export const serviciosVisibles = () =>
  servicios.grupos.flatMap((g) => g.servicios.filter((s) => !s.requiereProfesionales || hayProfesionales));

export const organizacion = (base: URL, ogImage: string): Nodo => {
  const org = idInicio(base, 'organizacion');
  const pagina = (s: { cta: { tipo: string; href?: string } }) =>
    s.cta.tipo === 'pagina' && s.cta.href ? new URL(s.cta.href, base).href : undefined;
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': org,
    name: site.name,
    alternateName: site.firma,
    description: site.description,
    slogan: sinMarcas(inicio.hero.titulo),
    url: new URL('/', base).href,
    logo: { '@type': 'ImageObject', url: new URL('/apple-touch-icon.png', base).href, width: 180, height: 180 },
    image: ogImage,
    email: contacto.email,
    telephone: `+${contacto.whatsapp}`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${contacto.whatsapp}`,
      email: contacto.email,
      url: waLink(),
      availableLanguage: 'es',
      areaServed: 'AR',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.ciudad,
      addressRegion: site.provincia,
      addressCountry: 'AR',
    },
    areaServed: [...areaServed, { '@type': 'Country', name: site.pais }],
    founder: { '@type': 'Person', name: equipo[0].nombre, url: contacto.perfilTecnico },
    employee: equipo.map((p) => ({ '@type': 'Person', name: p.nombre, jobTitle: p.rol, description: p.bio })),
    knowsAbout: [
      'Crecimiento de negocios',
      'Diagnóstico de negocios',
      'Procesos y producción',
      'Organización de equipos',
      'Metodologías ágiles',
      'Sistemas de gestión a medida',
      'Automatizaciones',
      'Páginas web con catálogo y pedidos por WhatsApp',
      'Gestión de redes sociales',
      'Creación de contenido para Instagram',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios de Devott',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: servicios.diagnostico.nombre,
            description: servicios.diagnostico.texto,
            url: new URL('/diagnostico', base).href,
            provider: { '@id': org },
          },
        },
        ...serviciosVisibles().map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.nombre,
            description: `${s.vinetas.join('. ')}.`,
            ...(pagina(s) ? { url: pagina(s) } : {}),
            provider: { '@id': org },
          },
        })),
      ],
    },
    sameAs: [contacto.googleBusiness, contacto.perfilTecnico, instagramLink()].filter(Boolean),
  };
};

export const sitioWeb = (base: URL): Nodo => ({
  '@type': 'WebSite',
  '@id': idInicio(base, 'sitio'),
  url: new URL('/', base).href,
  name: site.name,
  inLanguage: 'es-AR',
  publisher: { '@id': idInicio(base, 'organizacion') },
});

export const servicio = (
  base: URL,
  url: URL,
  datos: { name: string; serviceType: string; description: string; ofertas?: { name: string; description: string }[]; catalogo?: string },
): Nodo => ({
  '@type': 'Service',
  '@id': `${url.href}#servicio`,
  name: datos.name,
  serviceType: datos.serviceType,
  description: datos.description,
  provider: { '@id': idInicio(base, 'organizacion') },
  areaServed,
  url: url.href,
  ...(datos.ofertas?.length
    ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: datos.catalogo ?? datos.name,
          itemListElement: datos.ofertas.map((o) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: o.name, description: o.description },
          })),
        },
      }
    : {}),
});

export const faqPage = (url: URL, items: { pregunta: string; respuesta: string }[]): Nodo | null =>
  items.length === 0
    ? null
    : {
        '@type': 'FAQPage',
        '@id': `${url.href}#preguntas`,
        mainEntity: items.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
        })),
      };

// Lista de servicios de una página (/servicios), enlazados a la empresa del inicio.
export const listaServicios = (base: URL, url: URL, items: { nombre: string; descripcion: string; url?: string }[]): Nodo => ({
  '@type': 'ItemList',
  '@id': `${url.href}#servicios`,
  itemListElement: items.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.nombre,
      description: s.descripcion,
      provider: { '@id': idInicio(base, 'organizacion') },
      areaServed,
      ...(s.url ? { url: s.url } : {}),
    },
  })),
});

// Personas del equipo (/nosotros), enlazadas a la empresa del inicio.
export const personas = (base: URL): Nodo[] =>
  equipo.map((p) => ({
    '@type': 'Person',
    name: p.nombre,
    jobTitle: p.rol,
    description: p.bio,
    worksFor: { '@id': idInicio(base, 'organizacion') },
    ...(p.link ? { url: p.link.url } : {}),
  }));
