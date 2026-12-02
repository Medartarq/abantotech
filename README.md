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

- La navegación, el ejemplo de proceso y los diálogos son interactivos.
- Las solicitudes de proyecto y postulaciones son simulaciones: no envían, almacenan ni procesan datos.
- Usa información ficticia en los formularios.
- La fuente Sora se sirve localmente; su licencia está en `assets/OFL-Sora.txt`.

Antes del lanzamiento comercial deben definirse los canales reales de contacto, la política de privacidad y el tratamiento de datos.
