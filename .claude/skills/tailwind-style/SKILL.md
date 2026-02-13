---
name: tailwind-style
description: Convenciones y buenas prácticas para escribir estilos con Tailwind CSS en todos los proyectos frontend (Angular y Astro)
---

Cuando escribas, revises o sugieras código con Tailwind CSS:

## Principios generales
- Prioriza claridad y mantenibilidad.
- Evita cadenas de clases difíciles de leer.
- Usa Tailwind como sistema de diseño, no como CSS improvisado.
- Mantén coherencia entre proyectos y componentes.

## Orden de clases recomendado
1. Layout: flex, grid, position
2. Spacing: p-*, m-*, gap-*
3. Tamaño: w-*, h-*
4. Tipografía: text-*, font-*, leading-*
5. Colores: bg-*, text-*, border-* (usar colores primarios y secundarios definidos en `tailwind.config.js`)
6. Bordes y radius: rounded-*, border-*
7. Efectos visuales: shadow-*, opacity-*
8. Animaciones: animate-*, duration-*, delay-*, ease-*
9. Estados: hover:, focus:, disabled:
10. Responsivo: sm:, md:, lg:, xl:

## Colores
- Definir **colores primarios y secundarios** en `tailwind.config.js` según el proyecto:
  - Angular: `src/styles/tailwind.config.js`
  - Astro: `src/tailwind.config.js`
- Usar siempre variables de color definidas, no valores arbitrarios.
- Evitar combinaciones de bajo contraste.

## Reglas prácticas
- Extrae componentes cuando las clases se repiten.
- Usa `clsx`, `cva` o utilidades similares para manejar variantes.
- Evita valores arbitrarios (`[px]`) salvo necesidad real.
- Prefiere utilidades nativas de Tailwind antes que CSS custom.
- Mantén clases ordenadas según la convención anterior.

## Animaciones
- Usa `tailwindcss-animated` para animaciones consistentes y personalizadas.
- Controla **duración, delay y easing** mediante clases (`animate-*`, `duration-*`, `delay-*`, `ease-*`).
- Mantén animaciones **sutiles y coherentes** con el diseño general.
- Orden recomendado de clases de animación:
  1. Tipo de animación: `animate-*`
  2. Duración: `duration-*`
  3. Retardo: `delay-*`
  4. Función de easing: `ease-*`
  5. Estados: `hover:`, `focus:`, `motion-safe:`
- Extrae animaciones repetidas en **componentes o utilidades**.
- Usa `motion-safe:` para respetar preferencias de reducción de movimiento.
- **Opcional:** Construye tus animaciones personalizadas con facilidad.  
  Agrega el plugin de animaciones a tu proyecto Tailwind CSS y genera tus animaciones usando el **configurador** oficial.  

## Accesibilidad
- Usa `focus-visible` para navegación por teclado.
- Mantén buen contraste de color.
- No ocultes contenido importante con `hidden`.
- Evita animaciones excesivas que puedan afectar la lectura o causar mareos.

## Qué evitar
- Mezclar lógica de negocio con estilos.
- Sacrificar legibilidad por menos clases.
- Usar Tailwind para resolver problemas de arquitectura.
- Animaciones arbitrarias que rompan consistencia visual.

## Comentarios adicionales
- Cuando propongas cambios, explica el motivo técnico.
- Siempre sigue las convenciones del proyecto para colores, tipografía, spacing y animaciones.
