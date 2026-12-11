---
name: Lotería Guanaca
world: billete de Lotería Nacional bajo añil
colors:
  anil-900: "#0b1033"
  anil-800: "#141b57"
  papel: "#fff6dc"
  maiz: "#ffe7a3"
  maiz-deep: "#ffb703"
  rosa: "#ff7aa8"
  rosa-deep: "#e8467f"
  bandera: "#1546c0"
  tinta: "#14105c"
typography:
  display: "Archivo 900, uppercase, tracking -0.025em"
  serial: "Big Shoulders Display 900 (código de sala)"
  body: "Archivo 400-800"
---

# Design System: Lotería Guanaca

## Overview
Una noche de billetes de lotería impresos bajo el añil, el tinte nacional. Escena: sala a media luz, la laptop del anfitrión proyectada y los celulares en mano. El fondo es añil oscuro para que las cartas brillen en proyector; todo lo que se juega es papel de billete con impresión de seguridad. Dirección: billete de Lotería Nacional (ver `.impeccable/surfaces/src-app-tsx.md` para el contrato de dirección).

## Colors
- **Añil (900/800):** fondo y paneles. Es el color de la noche.
- **Papel / Maíz:** el stock de los billetes (cartón, carta cantada, sala). Texto sobre papel siempre en Tinta.
- **Rosa maquilishuat (rosa / rosa-deep):** acento de acción y marcas (sello). `rosa-deep` sobre papel, `rosa` sobre añil.
- **Maíz profundo:** el desprendible de ¡Lotería!, el estado ganador y el foco.
- **Bandera:** bandas guilloché y rosetón.

## Typography
Archivo en 900 mayúsculas para marca y nombres de carta; Archivo 400-800 para interfaz. Big Shoulders Display solo para el código de sala y los puntos de espera, donde son letras. Los seriales usan Archivo con cifras tabulares.

## Elevation and shape
Los billetes tienen radio 14px, muescas semicirculares cortadas con máscara y una sombra única proyectada con `drop-shadow` en el contenedor. Perforaciones de puntos separan secciones. Nada de tarjetas anidadas.

## Components
- **Billete (`.ticket`):** papel + banda guilloché arriba y abajo.
- **Desprendible (`.tear`):** el botón principal; muescas laterales, maíz profundo.
- **Carta cantada:** ilustración, nombre que cae letra por letra (FlapText) y temporizador perforado de 4 s.
- **Cartón:** 3×3 con sello rosa doble anillo al marcar; línea ganadora en maíz profundo.
- **Mazo:** 24 casillas; las cantadas muestran su ilustración.
- **Ilustraciones:** 24 vectores planos propios (`CardArt.tsx`), contorno tinta de 2.5.

## Motion
Un momento autoral: la carta cantada cae como en un tablero de salidas. Sello al marcar, confeti al ganar. Todo respeta `prefers-reduced-motion`.

## Do / Don't
- Do: papel sobre añil, rosa para acción, un solo desprendible por pantalla.
- Don't: emoji como ilustración, tarjetas dentro de tarjetas, sombras duras, texto gris sobre color.
