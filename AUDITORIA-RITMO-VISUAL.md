# Auditoría del ritmo visual y propuesta de evolución

**Actualización:** la dirección principal fue implementada posteriormente. Consultar [revisión editorial aplicada](REVISION-EDITORIAL.md). El texto siguiente conserva el diagnóstico y las propuestas previas, incluidas opciones secundarias no implementadas.

Revisión local de la página completa, 2 de diciembre de 2026. Propuestas para la siguiente iteración; no aplicadas como parte de esta auditoría. Valoración de diseño, sin mediciones de conversión ni pruebas con usuarios.

## Diagnóstico

Las dos escenas humanas aportan expresión, pero el resto del recorrido repite bloques horizontales, márgenes parecidos, texto y tarjetas de baja diferenciación tonal. Servicios, método, nosotros, equipo, preguntas y contacto acumulan superficies claras próximas al blanco. El vidrio depende de tener elementos visibles detrás; sobre una superficie casi uniforme se percibe como otra tarjeta blanca.

En el viewport de escritorio revisado, servicios ocupa aproximadamente 1133 px y equipo 1064 px. Las secciones aportan información útil, pero su extensión y uniformidad hacen lento el recorrido. Son medidas del estado de la página y viewport revisados, no dimensiones universales.

Las imágenes actuales explican colaboración de forma general. Falta mostrar el trabajo específico: entender un proceso, diseñar una solución, probarla y acompañar su uso. La maqueta no dispone de casos reales para suplir esa necesidad; deben usarse ejemplos identificados.

Las animaciones actuales son entradas breves, hover y luz ambiental. Su discreción evita distracciones, pero no establece una secuencia visual memorable. Aumentar todas las animaciones o repetir más efectos de cristal no resolvería la composición.

## Propuesta por sección

| Sección | Cambio de composición e imagen | Movimiento propuesto |
|---|---|---|
| Portada | Mantener la escena humana, hacer más visible su encuadre y superponer un pequeño panel HTML con contexto de proceso. El panel debe relacionarse con la imagen, sin cubrir rostros. | Entrada única de imagen y panel con una pequeña diferencia temporal. Sin repetir el ciclo mientras se lee. |
| Servicios | Sustituir la cuadrícula de seis tarjetas iguales por una composición editorial: imagen grande de diagnóstico a un lado; servicios agrupados en comprender/diseñar, construir/implementar y mantener/evolucionar. Conservar las seis prestaciones. | Aparición corta de cada grupo; desplazamiento mínimo al foco o hover. |
| Ejemplo | Mostrar una interfaz de mayor presencia con estados y responsables ficticios. Construirla en HTML, para conservar legibilidad e interacción. | Transición de estado al seleccionar una etapa, sin avance automático que compita con la lectura. |
| Método | Presentar una secuencia con imagen de trabajo e indicador de etapa, con escritorio en dos columnas. | En escritorio, imagen o panel fijo dentro de la sección mientras los pasos avanzan con el scroll; indicador de progreso. En móvil, recorrido normal sin fijación. |
| Escena humana y nosotros | Integrar ambos bloques en una misma composición para reducir repetición del mensaje sobre cercanía y confianza. Alternar una zona oscura y contenido editorial claro. | Encuadre con desplazamiento muy leve solo cuando esté visible; ningún movimiento continuo en rostros. |
| Equipo | Añadir una escena de revisión y aprendizaje a un lado de las tres vacantes, más compactas. La imagen debe indicar que es ilustrativa. | Acciones con foco claro y entrada única del conjunto. |
| Preguntas | Mantener una zona tranquila de lectura, con fondo limpio. No necesita otra fotografía. | Apertura del contenido con transición corta si no altera lectura ni navegación por teclado. |
| Contacto | Fotografía de una persona explicando su operación, situada junto al mensaje; formulario sobre superficie sólida. Reducir la repetición del cristal abstracto. | Respuesta visual al completar campos y transición de confirmación; sin movimiento detrás del formulario. |

## Imágenes nuevas recomendadas

Crear primero tres imágenes distintas y reutilizar encuadres cuando resulte adecuado:

1. **Diagnóstico de una operación:** responsable de negocio y analista revisan un recorrido en un tablero físico o pantalla. Gestos atentos; contexto de empresa de servicios; luz natural y acentos aero discretos. Uso: servicios.
2. **De la idea a una pantalla:** detalle de manos, boceto de proceso y portátil con formas de interfaz sin texto generado. Vidrio óptico y reflejos azul/turquesa moderados. Uso: método y apoyo al ejemplo. Los textos de interfaz se añaden en HTML, no en la imagen.
3. **Aprendizaje y acompañamiento:** revisión de una tarea entre profesionales con distintos niveles de experiencia. Escucha y explicación, evitando posar frente a cámara. Uso: equipo; un recorte podría apoyar implementación.

Una cuarta imagen para contacto es secundaria. No añadir una fotografía por cada tarjeta. La iluminación, tratamiento del color y materiales deben pertenecer a la misma serie; alternar planos abiertos, medios y detalles.

Son escenas ficticias de ambiente. No representan al personal ni clientes, no contienen testimonios y no sustituyen evidencia comercial. Mantener identificación visible y descripción accesible.

## Lenguaje de movimiento

- Entradas: aproximadamente 450–650 ms, desplazamientos de 12–20 px, una sola vez por elemento.
- Interacciones: 150–220 ms, elevación de 2–4 px como máximo.
- Paneles superpuestos: flotación opcional de hasta 4–6 px, con control para detener movimiento continuo. Preferir una entrada única para evitar añadir ese control innecesariamente.
- Proceso: progreso ligado al desplazamiento, con estados explícitos y acceso por teclado.
- Profundidad de fotografía: movimiento muy leve y opcional en escritorio; omitirlo en móvil y con reducción de movimiento.

Estos valores son criterios iniciales, no un requisito de animar todos los elementos. Mantener contenido visible si JavaScript o una función CSS no están disponibles. Respetar `prefers-reduced-motion`; no secuestrar el scroll, ocultar información detrás de animaciones ni introducir carruseles automáticos o flashes.

## Prioridades de implementación

1. Rediseñar servicios y método para romper la repetición de tarjetas y bloques.
2. Generar las tres imágenes específicas y componerlas en distintos planos.
3. Integrar escena humana/nosotros y compactar equipo.
4. Incorporar movimiento narrativo en método y transiciones en el ejemplo.
5. Revisar lectura, teclado, reducción de movimiento, encuadres móviles y peso de imágenes.

La propuesta mantiene una web estática compatible con GitHub Pages: HTML, CSS, JavaScript y recursos locales. No requiere backend. Las simulaciones de formularios permanecen.
