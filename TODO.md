# Lo que falta que provea Octavio

## Datos
- [x] Bianca Toledo, área comercial.
- [x] WhatsApp: +54 2634 280036 (`5492634280036` en formato wa.me).
- [x] Correo: equipodevott@gmail.com.
- [ ] Usuario de Instagram de Devott → `src/config/site.ts` (`instagram`). Mientras esté vacío, no aparece.
- [x] Dominio: https://devott.com.ar (NIC.ar, delegado a Vercel; `SITE_URL` cargada).

## Fotos
- [x] Foto del equipo (Octavio y Bianca) → `src/assets/phototeam.jpeg`.
- [x] Captura real de un pedido en WhatsApp (Verto's) → `src/assets/pedido-whatsapp.png`.
- [ ] Rehacer esa captura: el emoji del primer renglón llega roto (`�`). Revisar la codificación del mensaje en Verto's.
- [ ] Capturas del marketplace de vehículos cuando haya una versión para mostrar.

## Links de demo
- [x] Verto's: https://vertos.com.ar (sitio en línea, dominio propio)
- [x] BurgerLand: https://burguer-land.octatoledo7.workers.dev
- [x] Bodega Guerrero: https://bodega-guerrero.octatoledo7.workers.dev

## Textos a confirmar
- [ ] Verto's, "Qué necesitaba": está redactado de forma genérica; confirmarlo con el cliente.
- [ ] Bodega Guerrero y BurgerLand: revisar que "qué necesitaba / qué hicimos" describa bien cada caso.

## Legales
- [ ] Inscribirse en ARCA (monotributo) antes de cobrar. Después: CUIT → `src/config/site.ts` (`legal.cuit`) y QR de Data Fiscal en el pie. Mientras esté vacío, no aparece.
- [ ] Confirmar que el titular de los datos y del servicio es Octavio (`legal.titular`), o poner a quien facture.
- [ ] Revisar con un abogado o contador: privacidad, términos (arrepentimiento, garantía, responsabilidad) y cookies.
- [ ] Registrar la base de datos de clientes en la AAIP (Registro Nacional de Bases de Datos).
- [x] Permiso de cada cliente para mostrar su página en Trabajos.
- [x] Botón de arrepentimiento (`/arrepentimiento`). Si llega un pedido: responder dentro de las 24 h con un código de identificación.

## Más adelante
- [x] Google Search Console: propiedad de dominio `devott.com.ar` (registro TXT en Vercel DNS).
- [x] Perfil de Google Business creado.
- [x] Link del perfil de Google Business en los datos estructurados (`contacto.googleBusiness`).
- [ ] Testimonios reales con foto y números de antes y después (cinta en movimiento). Pedidos a 3+ clientes de redes el 2026-12-02; armar cuando respondan.
- [ ] Video de presentación (el espacio está listo y oculto).
- [ ] Reemplazar `public/og.png` si se hace una pieza con fotos reales (1200 × 630).
