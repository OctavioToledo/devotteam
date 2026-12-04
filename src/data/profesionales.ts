// Red de profesionales aliados. Arranca vacía.
// Un profesional se muestra solo con `consentimiento: true` (permiso por escrito para aparecer en la web).
// Mientras no haya ninguno confirmado, no se muestran ni el bloque de aliados ni el servicio "Personas y talento".

export type Profesional = {
  nombre: string;
  rol: string; // ej. 'Psicóloga laboral'
  especialidad: string; // una línea
  // Psicólogos y psicólogas: `psicologo: true` y la matrícula (ej. 'M.P. 1234'). Sin matrícula, no se muestra.
  psicologo?: boolean;
  matricula?: string;
  consentimiento: boolean;
};

export const profesionales: Profesional[] = [];

export const profesionalesConfirmados = profesionales.filter(
  (p) => p.consentimiento === true && (!p.psicologo || Boolean(p.matricula?.trim())),
);

export const hayProfesionales = profesionalesConfirmados.length > 0;
