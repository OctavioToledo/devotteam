// Datos de contacto y mensajes de WhatsApp. Es el único lugar donde están.

export const site = {
  name: 'Devott',
  firma: 'Devott Team',
  bajada: 'Crecimiento para negocios y empresas',
  ciudad: 'Mendoza',
  provincia: 'Mendoza',
  pais: 'Argentina',
  // Inicio
  title: 'Devott · Hacemos crecer negocios en Mendoza',
  description:
    'Diagnóstico, implementación y medición para negocios y empresas de Mendoza: ventas, atención, procesos, equipos y sistemas. Primera charla sin costo.',
  // Formulario del diagnóstico. Solo se enlaza desde /diagnostico.
  diagnosticoUrl: 'https://forms.gle/VADrKrrNxzHmq4qWA',
  // En true, /diagnostico dice que el diagnóstico es sin costo. Activarlo solo cuando Octavio lo confirme.
  diagnosticoSinCosto: false,
  // Google Search Console, método "Etiqueta HTML": solo el valor de content="…". Vacío = no se agrega.
  googleVerification: '',
};

export const contacto = {
  // Formato wa.me: 549 + característica sin 0 + número sin 15 (+54 2634 280036, celular de Octavio).
  whatsapp: '5492634280036',
  whatsappVisible: '2634 280036',
  email: 'equipodevott@gmail.com',
  // TODO: usuario de Instagram de Devott (sin @). Vacío = no se muestra.
  instagram: '',
  perfilTecnico: 'https://octavio-toledo.vercel.app',
  // Perfil de Google Business (link de "Compartir perfil"). Se usa en los datos estructurados.
  googleBusiness: 'https://share.google/9mthU92HavHlGijLw',
};

// Contacto de Bianca, para el servicio de redes y contenido. Solo lo usa la sección Redes.
export const contactoBianca = {
  whatsapp: '5492634361693',
  whatsappVisible: '2634 361693',
  instagram: 'bian.toledd',
};

// Datos de las páginas legales (privacidad, términos, cookies).
export const legal = {
  // Responsable de los datos y prestador del servicio (Ley 25.326 y Ley 24.240).
  titular: 'Octavio Toledo',
  // TODO: CUIT del titular. Vacío = no se muestra.
  cuit: '',
  // Fecha de la última revisión de los textos.
  actualizado: '22 de octubre de 2026',
  // Nombre de la preferencia de cookies guardada en el navegador.
  claveCookies: 'devott-cookies',
};

// Título y descripción de /paginas-web: son los que tenía el inicio, para no perder el posicionamiento.
export const seoPaginasWeb = {
  title: 'Páginas web para emprendedores en Mendoza | Devott',
  description:
    'Catálogo online con carrito y pedidos que llegan armados a tu WhatsApp. Páginas a medida para emprendedores de Mendoza: sin comisiones, sin cuota mensual.',
};

export const seoRedes = {
  title: 'Redes y contenido para negocios en Mendoza | Devott',
  description:
    'Creación de contenido y manejo de Instagram para negocios de Mendoza, con visitas al local para generar contenido real. Planes mensuales.',
};

export const seoDiagnostico = {
  title: 'Diagnóstico de crecimiento para tu negocio | Devott',
  description:
    'Un formulario de 10 a 15 minutos y una charla para encontrar la mayor oportunidad de tu negocio y qué hacer en los próximos 30 días.',
};

export const seoServicios = {
  title: 'Servicios para hacer crecer tu negocio en Mendoza | Devott',
  description:
    'Redes, páginas web, atención por WhatsApp, procesos, equipos, sistemas a medida y medición para negocios de Mendoza. Empezamos por un diagnóstico.',
};

export const seoComoTrabajamos = {
  title: 'Cómo trabajamos: método en cinco etapas | Devott',
  description:
    'Diagnóstico, implementación y medición: las cinco preguntas que ordenan tu negocio, los pasos de trabajo y las preguntas frecuentes.',
};

export const seoCasos = {
  title: 'Casos y ejemplos de trabajo | Devott Mendoza',
  description:
    'Casos reales con el punto de partida, qué hicimos y qué estamos midiendo, y ejemplos de soluciones a medida para distintos rubros.',
};

export const seoNosotros = {
  title: 'Nosotros: Octavio y Bianca | Devott Mendoza',
  description:
    'Somos Octavio y Bianca: hermanos, emprendedores y mendocinos. Tecnología, gestión, procesos y redes. Hablás directo con quienes hacen el trabajo.',
};

export const mensajes = {
  general: 'Hola Devott! Tengo un negocio de ___ y quiero hacerlo crecer. ¿Hablamos?',
  // Mensaje general de /paginas-web (el que tenía el inicio).
  paginasWeb: 'Hola Devott! Tengo un emprendimiento de ___ y quiero mi catálogo online.',
  servicio: (servicio: string) => `Hola Devott! Me interesa ${servicio}. ¿Me cuentan cómo trabajan?`,
  diagnostico: 'Hola Devott! Quiero el diagnóstico de mi negocio.',
  plan: (plan: string) => `Hola Devott! Me interesa el plan ${plan}, ¿me pasan info y valor?`,
  modelo: (modelo: string) => `Hola Devott! Me gustó el modelo ${modelo} para mi negocio.`,
  arrepentimiento:
    'Hola Devott! Quiero revocar la contratación (botón de arrepentimiento). Nombre: ___. Negocio: ___. Fecha en que contraté: ___.',
  proyecto: (proyecto: string) => `Hola Devott! Vi el trabajo de ${proyecto} y quiero algo parecido para mi negocio.`,
};

// Mensajes al WhatsApp de Bianca (sección Redes).
export const mensajesRedes = {
  general: 'Hola Bianca! Me interesa el servicio de redes, ¿me pasás info?',
  plan: (plan: string) => `Hola Bianca! Me interesa el plan ${plan} de redes, ¿me pasás info y valor?`,
};

// `numero` es el de Devott salvo que se indique otro (p. ej. contactoBianca.whatsapp).
export const waLink = (texto: string = mensajes.general, numero: string = contacto.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

export const instagramLink = () =>
  contacto.instagram ? `https://instagram.com/${contacto.instagram}` : '';

export const instagramBiancaLink = () => `https://instagram.com/${contactoBianca.instagram}`;
