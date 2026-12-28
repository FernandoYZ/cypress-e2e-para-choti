# cypress-e2e-para-choti

Pruebas de extremo a extremo con **Cypress** para **para-choti**, un regalo de cumpleaños web de siete escenas. El código de la app vive en su propio repositorio y estas pruebas no lo modifican.

## Inicio rápido

Requisitos: Linux, Node.js 24 o superior, pnpm y el repositorio `para-choti` con sus dependencias instaladas (`npm ci`).

```bash
pnpm install
pnpm browser:install   # descarga Chrome for Testing en .browsers/
cp .env.example .env   # ajustar APP_DIR si para-choti está en otra carpeta
pnpm test              # levanta la app, corre toda la suite y la apaga
pnpm report            # abre el reporte HTML de la última corrida
```

| Script | Uso |
|--------|-----|
| `pnpm test` | Suite completa sin interfaz |
| `pnpm report` | Abre `cypress-report/index.html`, con las capturas de los fallos |
| `pnpm open` | Interfaz de Cypress, para escribir y depurar pruebas |
| `pnpm serve` | Solo la app, en `http://127.0.0.1:5199` |
| `pnpm cy:run --spec cypress/e2e/cake.cy.js` | Un solo spec, con `pnpm serve` en otra terminal |
| `pnpm cy:run --browser firefox` | Otro navegador instalado |
| `pnpm browser:install` | Descarga el navegador de las pruebas |

## Qué se prueba

| Spec | Casos |
|------|-------|
| `journey` | Recorrido completo, del PIN al último vale |
| `lock` | PIN correcto, incorrecto y borrado; música y silencio |
| `garden` | Días juntos, mensajes al tocar, cantidad de flores para seguir |
| `memories` | Fotos y textos, contador sin repetidos, foto faltante |
| `rose` | Florecimiento y nota; continuar sin WebGL |
| `cake` | Soplido, silencio, micrófono denegado, modelo 3D lento o que no carga |
| `letter` | Soltar antes de tiempo; abrir y leer la carta completa |
| `finale` | Historia, vales y volver a empezar |

El PIN y los textos se leen de `src/config.js` de la app: personalizar el regalo no rompe las pruebas.

## Qué no se prueba

- El aspecto de los canvas y del 3D: se verifica el resultado (textos, botones y avance), no los píxeles.
- El soplido real: el micrófono se reemplaza por un tono generado.
- La canción: se silencia; solo se prueba el botón.
- La PWA y el modo sin conexión: las pruebas corren contra el servidor de desarrollo, porque `?scene=N` no existe en producción.
- Safari y teléfonos reales.

## Decisiones

- **Un spec por escena.** Cada prueba entra directo con `?scene=N`; solo `journey` recorre todo.
- **WebGL por software.** Sin interfaz no hay GPU, así que se dibuja con SwiftShader. Sin esas opciones, la rosa y la torta muestran su pantalla de emergencia.
- **Chrome for Testing**, con versión fija en `scripts/browser.mjs`: Cypress lo recomienda y deprecó Electron. Para actualizarlo, cambiar la versión y correr `pnpm browser:install`.
