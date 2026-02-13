---
name: components-style
description: Buenas practicas para crear y organizar layouts y componentes y paginas en Angular y Astro con Tailwind CSS
---

Cuando escribas o revises codigo en Angular o Astro:

## Principios generales
- Prioriza claridad y legibilidad y reutilizacion
- Separa logica y plantilla y estilos mediante clases de Tailwind
- Usa nombres descriptivos y consistentes para archivos y carpetas
- Mantener independencia entre layouts y componentes y paginas

## Convenciones de nombres
- Angular: kebab-case (main-layout.component.ts)
- Astro: PascalCase (MainLayout.astro)
- Nombres claros que reflejen la funcion del componente

## Inputs y Props
- Define claramente inputs y props que recibe el componente
- Prefiere tipado estricto en TypeScript
- Evita exponer datos innecesarios o logica interna

## Outputs y Eventos
- Angular: usar Output con EventEmitter
- Astro: definir props y eventos claros para comunicacion
- Documenta los eventos emitidos y cuando se activan

## Reutilizacion y composicion
- Extrae componentes cuando veas patrones repetidos
- Combina componentes dentro de layouts para construir paginas
- Mantener layouts y componentes y paginas lo mas independientes posible

## Estilos
- Usa Tailwind CSS exclusivamente sin crear .scss ni estilos inline
- Prefiere clases utilitarias y componentes estilizados
- Mantener consistencia y legibilidad de clases

## Accesibilidad
- Todos los elementos interactivos deben ser accesibles por teclado
- Usa roles y aria y etiquetas adecuadas
- Mantener contraste suficiente y etiquetas descriptivas
