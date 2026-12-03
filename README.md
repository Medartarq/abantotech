# ABANTOTECH

Maqueta pública del sitio corporativo de ABANTOTECH: aplicaciones web a medida para organizar la operación de empresas.

El sitio es estático: HTML, CSS y JavaScript sin dependencias, backend ni proceso de compilación.

## Publicación

Cada cambio enviado a la rama `main` ejecuta el workflow de GitHub Pages y publica solo los archivos necesarios para la web. La URL de producción es:

<https://medartarq.github.io/abantotech/>

En **Settings → Pages**, el origen debe estar configurado como **GitHub Actions**.

## Desarrollo local

Abre `index.html` en un navegador o ejecuta:

```powershell
python -m http.server 4177 --bind 127.0.0.1
```

Después visita <http://127.0.0.1:4177/>.

## Estado de la maqueta

### Experiencia del cliente

El botón «Probar el portal de ejemplo» abre tres simulaciones con datos ficticios. Se puede revisar una entrega y su ticket, sustituir una tarea pendiente por otra de esfuerzo equivalente con el presupuesto y la fecha a la vista, y ensayar una acción en una copia que se puede reiniciar. El ejemplo de la aplicación de un negocio se conserva más adelante en el recorrido.

La demostración utiliza `assets/experiencia.css` y `assets/experiencia.js`. Los fondos y fotografías que consume esta versión se sirven en WebP. Ambos workflows de Pages incluyen esos archivos. [Auditoría de diseño y comprobaciones](AUDITORIA-DISENO.md).

### Corrección de tamaño de logo y caché

El HTML declara ahora un tamaño de respaldo de 265 × 61 px para el logo, en lugar de las dimensiones del maestro de 570 × 132 px. Las hojas CSS usan una versión en su URL para solicitar la revisión actual tras desplegar. Esto evita depender del CSS para limitar inicialmente el tamaño del logo. La versión publicada consultada durante el diagnóstico sí cargaba las reglas de tamaño; la caché anterior es la explicación probable de la captura con el logo ampliado, no una causa confirmada en el navegador del usuario.

### Logo y favicon

Cabecera con `assets/logo-abantotech.svg` y pie con `assets/logo-abantotech-negativo.svg`. Ambos tienen Sora convertida a contornos. Favicon en SVG, ICO y PNG; icono Apple incluido. El workflow empaqueta estos archivos. Para trasladar la web, conservar los SVG del logo, los iconos de `assets/` y `favicon.ico` en la raíz.

### Recorrido editorial actualizado

Servicios, método y equipo incorporan una serie de tres imágenes de trabajo y composiciones diferenciadas. El método usa una vista fija y progreso por scroll en escritorio, con recorrido normal en móvil; el ejemplo tiene transiciones e indicador de etapas. La escena humana y presentación se reúnen en «Nosotros». Véase [detalle y verificación](REVISION-EDITORIAL.md).

Al copiar la web, incluir `journey.css` y los archivos `assets/diagnostico.webp`, `assets/diseno-proceso.webp` y `assets/aprendizaje.webp`, además de las hojas y recursos anteriores. El workflow ya los incluye. No se necesita ejecutar los scripts de transformación para abrir o desplegar la maqueta.

- La navegación, el ejemplo de proceso y los diálogos son interactivos.
- Las solicitudes de proyecto y postulaciones son simulaciones: no envían, almacenan ni procesan datos.
- Usa información ficticia en los formularios.
- La fuente Sora se sirve localmente; su licencia está en `assets/OFL-Sora.txt`.

Antes del lanzamiento comercial deben definirse los canales reales de contacto, la política de privacidad y el tratamiento de datos.

## Escenas humanas y tecnología

`human.css` incorpora dos escenas originales identificadas como ilustraciones generadas con IA: colaboración en portada y diálogo con tecnología de vidrio antes de «Nosotros». No representan personas vinculadas a la empresa. Véase [procedencia de las escenas](assets/ESCENAS-HUMANAS.md).

El workflow incluye `human.css`, `assets/human-collaboration.webp` y `assets/human-technology.webp`. Conservarlos al copiar la web a otro destino. Las simulaciones de formularios se mantienen.
