---
name: estructure-html
description: Convenciones y buenas practicas para la estructura semantica de HTML en todos los proyectos frontend
---

Cuando escribas o revises estructura HTML:

## Principios generales
- Usa HTML semantico: header y nav y main y section y article y aside y footer
- Mantener una jerarquia clara de encabezados (h1 y h2 y h3)
- Prioriza accesibilidad: atributos alt y aria y role cuando corresponda
- Estructura el DOM de forma logica y predecible

## Formularios
- Usa label asociado a cada input con for e id
- Agrupa campos relacionados con fieldset y legend
- Usa tipos de input correctos (email y tel y number y date)
- Incluye atributos de validacion HTML5 (required y pattern y minlength)

## Listas y tablas
- Usa ul y ol para listas y no div con estilos
- Usa table solo para datos tabulares y nunca para layout
- Incluye thead y tbody y th scope en tablas

## Buenas practicas
- Evita div y span cuando existe una etiqueta semantica apropiada
- No uses etiquetas obsoletas (center y font y b para negrita visual)
- Mantener el HTML limpio sin atributos style inline
- Usa button para acciones y a para navegacion
