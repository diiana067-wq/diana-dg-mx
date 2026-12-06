# Diana · Diseño gráfico y consultoría

Landing page de Diana García Serrano: diseño gráfico digital, diseño para medios
impresos y consultoría en diseño gráfico.

**Publicada**: https://diana-dg-mx.lovable.app

## Desarrollo

```sh
bun install
bun run dev      # http://localhost:8080
bun run test     # pruebas
bun run lint     # revisión de código
```

## Publicar en GitHub Pages

GitHub Pages sirve archivos estáticos, así que el sitio se genera con una
compilación propia:

```sh
bun run build:pages    # escribe el sitio completo en dist/pages/client
```

Ese comando deja la página renderizada en HTML, con las imágenes apuntando a su
dirección pública y con el formulario guardando solicitudes directamente desde
el navegador.

El despliegue automático vive en `.github/workflows/deploy-pages.yml`: cada
push a `main` compila el sitio y lo publica.

Antes de que funcione hacen falta dos cosas, ambas desde GitHub:

1. **Subir el código.** En Lovable: *Project settings → Git* y conectar la
   cuenta de GitHub. Lovable crea el repositorio y sincroniza la rama `main`.
2. **Activar Pages.** En el repositorio: *Settings → Pages → Source: GitHub
   Actions*. A partir de ahí, cada push publica solo.

### Dónde se ve el sitio

- Repositorio normal (proyecto): `https://<usuario>.github.io/<repo>/`. Es el
  valor por defecto y no hay que tocar nada.
- Sitio de usuario (`https://<usuario>.github.io`) o dominio propio: crea la
  variable `PAGES_BASE` con valor `/` en *Settings → Secrets and variables →
  Actions → Variables*.

### Opciones

| Variable | Para qué sirve | Por defecto |
| --- | --- | --- |
| `PAGES_BASE` | Ruta bajo la que se sirve el sitio | `/<repo>/` |
| `PAGES_ASSET_ORIGIN` | Dirección que sirve las imágenes subidas | `https://diana-dg-mx.lovable.app` |

Las imágenes subidas a Lovable se referencian con una ruta relativa, así que en
otro hosting necesitan una dirección absoluta. `PAGES_ASSET_ORIGIN` hace esa
traducción en la compilación; si algún día las imágenes se copian al
repositorio, esa variable deja de ser necesaria.

## Aviso sobre el formulario

Sin servidor, la solicitud se guarda desde el navegador. La tabla de solicitudes
acepta **solo añadir**: quien visita la página no puede leer, cambiar ni borrar
lo guardado, y el envío se rechaza si los datos no cumplen las mismas reglas que
el formulario.
