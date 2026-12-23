# Invitación de Boda Interactiva (Demo)

Invitación digital animada con estética de acuarela y papel algodón, lista para personalizar y compartir como demo.

## Secuencia de apertura
1. **Sobre animado con sello de cera (`N&N`)**: al tocar el sello, la solapa se abre en 3D y deja ver el jardín.
2. **Cisnes sobre el estanque + reja dorada**: dos cisnes en acuarela se deslizan lentamente con balanceo suave hasta formar un corazón frente a la iglesia.
3. **Apertura de la reja en 3D + novios frente a la iglesia**: las glicinas se apartan, la reja dorada se abre y aparecen la novia y el novio tomados de la mano frente a la entrada de la iglesia.
4. **Transición automática a la invitación completa**:
   - Portada editorial con lazo y aves
   - Corona botánica y bendición de padres
   - Cuenta regresiva en vivo + descarga de evento (`.ics`)
   - Ceremonia y recepción con enlaces a mapas y copiar dirección
   - Itinerario vertical del día
   - Código de vestimenta con paleta de colores interactiva
   - Mesa de regalos / transferencia (datos genéricos de ejemplo)
   - Confirmación de asistencia (RSVP) con guardado local (`localStorage`)
   - Música suave opcional (Web Audio API) y pétalos flotantes

## Cómo personalizar
- Edita los textos, nombres, direcciones y datos bancarios de ejemplo en `index.html`.
- Ajusta la fecha de la cuenta regresiva y los datos del archivo `.ics` en `script.js` (`WEDDING_DATE_ISO`, `WEDDING_TITLE`, `WEDDING_LOCATION`, `BANK_CLABE`).
- Ajusta colores, tipografías o tiempos de animación en `styles.css`.

## Despliegue en Vercel
1. Entra a [vercel.com/new](https://vercel.com/new).
2. Importa este repositorio (`invitacion-boda-demo`).
3. Haz clic en **Deploy** (es un sitio estático puro, no requiere configuración de build).
