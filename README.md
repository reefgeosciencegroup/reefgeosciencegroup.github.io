# Reef Geoscience Group — sitio web

Sitio del Reef Geoscience Group (RGG, ICML-UNAM), publicado con GitHub Pages en
**https://reefgeosciencegroup.github.io**. Migrado desde Google Sites en diciembre de 2026.

## Cómo editar (sin programar)

1. Entra a **https://app.pagescms.org** con tu cuenta de GitHub (miembros de la organización `reefgeosciencegroup`).
2. Elige el repositorio `reefgeosciencegroup.github.io`.
3. En el menú izquierdo aparecen las páginas, las tarjetas de Datos, el Blog y el Menú.
   Cada página tiene dos campos de texto: **español** e **inglés**.
4. Pulsa **Save**: se guarda como un commit y el sitio se actualiza en ~1 minuto.

Las imágenes se suben desde el propio CMS (carpeta `assets/img`).

## Estructura

| Ruta | Contenido |
|---|---|
| `index.md`, `scientists/`, `projects/`, `students.md`, `papers.md`, `data/`, `classes.md`, `outreach.md`, `blog/` | Páginas (front matter: `title`, `title_es`, `hero`, `body_es`; cuerpo = inglés) |
| `_posts/` | Entradas del blog |
| `_data/nav.yml` | Menú (ES/EN, submenús) |
| `_data/sites.yml` | Tarjetas de la página Datos (estado `published` / `ongoing` / `wip`) |
| `geoportal/` | Geoportal de núcleos y edades (HTML estático, independiente de Jekyll) |
| `_layouts/`, `_includes/`, `assets/` | Plantilla, estilos, selector de idioma y banderas |
| `.pages.yml` | Configuración del editor Pages CMS |

## Idioma

Español por defecto (bandera de México); inglés como alternativa (bandera del Reino Unido).
La elección se guarda en el navegador (`localStorage`, clave `gp_lang`) y es la misma para el sitio y el geoportal.
También se puede forzar con `?lang=es` o `?lang=en` en la URL.

## Notas

- Los PDF de artículos y documentos siguen alojados en Google Drive; las tarjetas enlazan a cada archivo.
  Para que se vean las miniaturas, los archivos deben estar compartidos como "Cualquiera con el enlace".
- Los videos se insertan desde YouTube (`youtube-nocookie.com`).
