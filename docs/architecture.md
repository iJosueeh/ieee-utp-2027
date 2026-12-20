# ADR-001: Arquitectura Scrollytelling con Astro, Tailwind CSS, GSAP ScrollTrigger y Lenis

## Status
Accepted

## Date
2026-12-19

## Context
El microsite electoral **IEEE UTP 2027** es un sitio informativo independiente de la landing institucional (`ieee-utp-landing-page.vercel.app`). Su propósito es resumir un plan de trabajo de 108 páginas en una experiencia narrativa interactiva dirigida principalmente a estudiantes que abrirán el enlace desde **WhatsApp en dispositivos móviles**.

Requisitos clave:
1. **Carga inicial mínima**: el contenido editorial debe entregarse como HTML estático pre-renderizado para evitar pantallas en blanco en redes móviles.
2. **Coreografía de scroll determinista**: cinco escenas secuenciales con `pin`, `scrub` horizontal, expansión de marco y revelado de texto palabra por palabra.
3. **Presupuesto de 8 ms por frame (120 Hz móvil)**: animar únicamente propiedades de composición (`transform`, `opacity`, `clip-path`) y adaptar distancias `pin` mediante `gsap.matchMedia()`.
4. **Cero dependencias de runtime UI**: no se requiere hidratación de React/Vue para un acordeón y un filtro de cronograma.

## Decision
Adoptar **Astro (SSG)** con **Tailwind CSS**, **GSAP (ScrollTrigger)** y **Lenis** sincronizados en un único bucle de animación:

- **Astro**: genera HTML estático cero-JS por defecto e inyecta únicamente el script de coreografía scrollytelling y los controles interactivos ligeros (acordeón y filtro Q1–Q4).
- **Tailwind CSS**: centraliza los tokens editoriales (`#050811`, `#0B1221`, `#00D4FF` y bordes `1px solid rgba(255,255,255,0.08)`) y la tipografía fluida `clamp()` sin CSS muerto en producción.
- **Lenis + GSAP ScrollTrigger**: Lenis suaviza el desplazamiento nativo y se acopla al `gsap.ticker` (`lagSmoothing(0)`) con `lenis.on('scroll', ScrollTrigger.update)` para eliminar desfasajes entre scroll y `pin`.
- **Accesibilidad**: soporte explícito para `prefers-reduced-motion: reduce`, desactivando `pin` y `scrub` para mostrar todo el contenido legible de forma estática.

## Alternatives Considered

### Next.js / React + Framer Motion
- **Pros**: ecosistema amplio para estado complejo.
- **Contras**: hidrata un runtime completo (~90 KB+ gzipped) innecesario para contenido estático y complica la sincronización de `pin` horizontal frente a `ScrollTrigger`.
- **Rechazada**: mayor peso de JavaScript en móviles de gama media.

### CSS Scroll-Driven Animations puro (`animation-timeline: scroll()`)
- **Pros**: cero JavaScript.
- **Contras**: soporte inconsistente para `pin` multi-escena complejo y pistas horizontales sincronizadas en navegadores móviles WebView (como el navegador interno de WhatsApp/iOS).
- **Rechazada**: GSAP ScrollTrigger + `matchMedia()` garantiza comportamiento uniforme.

## Consequences
- **Un único bucle RAF**: Lenis nunca debe invocar su propio `requestAnimationFrame`; toda actualización pasa por `gsap.ticker`.
- **Propiedades permitidas**: queda prohibido animar `width`, `height`, `top`, `left` o `border-radius` durante `scrub`; la expansión del marco del *Innovation Lab Digital* usa `transform: scale()` y `clip-path: inset(...)` para mantenerse en GPU.
- **Recálculo tras fuentes**: `ScrollTrigger.refresh()` se ejecuta al resolver `document.fonts.ready` y `window.load`.
