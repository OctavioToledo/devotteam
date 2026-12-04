import { inject, track } from '@vercel/analytics';
import { legal } from '../config/site';

// Analítica liviana de Vercel, sin cookies.
inject({ mode: import.meta.env.PROD ? 'production' : 'development' });

// GA4 solo con las cookies aceptadas (el modo de consentimiento ya está en el <head>).
const consentimiento = () => {
  try {
    return localStorage.getItem(legal.claveCookies) === 'aceptadas';
  } catch {
    return false;
  }
};

const evento = (nombre: string, props: Record<string, string>) => {
  track(nombre, props);
  const gtag = (window as any).gtag as ((...args: unknown[]) => void) | undefined;
  if (gtag && consentimiento()) gtag('event', nombre, props);
};

// Clics en botones de WhatsApp, separados por origen (hero, plan, modelo, flotante, cta-final…).
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-wa]');
  if (!link) return;
  const props: Record<string, string> = { origen: link.dataset.wa ?? 'desconocido' };
  if (link.dataset.waDetalle) props.detalle = link.dataset.waDetalle;
  evento('whatsapp_click', props);
});

// Clics hacia el diagnóstico: botones a /diagnostico (hero, servicios, cierre…) y el link al formulario (origen "formulario").
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-diag]');
  if (link) evento('diagnostico_click', { origen: link.dataset.diag ?? 'desconocido' });
});

// Demos abiertas desde Trabajos o Modelos.
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-demo]');
  if (link) track('demo_click', { proyecto: link.dataset.demo ?? '' });
});

// Animaciones de entrada.
const reveals = document.querySelectorAll('.reveal, .entra, .dibuja');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}
