# Revisión editorial aplicada

2 de diciembre de 2026. Implementa la dirección de la auditoría de ritmo visual.

- Servicios agrupados en tres momentos, con las seis prestaciones originales y fotografía de diagnóstico lateral. En escritorio la fotografía acompaña el scroll dentro de la sección.
- Método con cuatro etapas, imagen fija dentro de su sección en escritorio e indicador que actualiza título y progreso según el paso visible. En móvil y con reducción de movimiento se usa disposición normal.
- Ejemplo con indicador visual de etapas y transición breve al seleccionar. Sin avance automático.
- Escena humana integrada dentro de «Nosotros», con presentación y valores debajo de una misma sección.
- Equipo con fotografía de aprendizaje y vacantes compactas. Se mantienen avisos de convocatoria en preparación.
- Portada con panel contextual superpuesto de entrada única, sin movimiento continuo.

`journey.css` contiene la capa de composición. `app.js` controla indicadores y transiciones. `redisenar-recorrido.mjs` conserva la transformación aplicada a la versión previa: no es parte del despliegue y no debe ejecutarse sobre la versión ya transformada.

Se mantienen el contenido estático, los formularios simulados, las rutas relativas y el workflow con selección explícita de archivos públicos. Este último incluye la hoja y las tres imágenes nuevas.

## Verificación

En navegador local: servicios y método en escritorio, activación de «Desarrollar y revisar» con progreso del 75%, actualización de las cuatro etapas del ejemplo, apertura del perfil de diseño y solicitud ficticia con confirmación. A 390 px: sin desbordamiento horizontal, menú funcional y vista del método sin fijación. Sin errores de consola observados. Sintaxis JavaScript verificada.

No se ha medido rendimiento de carga ni realizado pruebas con público objetivo. La serie PNG aumenta el peso total; comprimir y medir en conexión móvil antes de producción. No se desplegó esta revisión desde esta tarea.
