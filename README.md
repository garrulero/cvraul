# Raúl Rojo Valle — Currículum Web Interactivo

Currículum web personal de **Raúl Rojo Valle** (Data Scientist & Analista BI), construido en HTML, CSS y JavaScript puro (ES Modules + Three.js) con diseño editorial suizo y paleta azul alineada al CV original.

## Estructura del proyecto

- `index.html` — Estructura de 6 secciones numeradas (`01 Experiencia`, `02 Proyectos`, `03 Stack`, `04 Formación`, `05 Consultar`, `06 Contacto`) unidas por una línea vertical interactiva al hacer scroll.
- `js/cv-data.js` — Archivo central con todos los datos del currículum (edita únicamente este archivo para actualizar la web).
- `css/style.css` — Sistema de diseño responsive (modo claro `#E6E4DF`, modo oscuro `#272625` y acento azul `#0D7490` / `#2BB3D6`).
- `js/scenes3d.js` — Escenas 3D interactivas con Three.js y fallback 2D isométrico.
- `js/main.js` — Hidratación desde `cv-data.js`, rastreador de sección activa, iluminación progresiva al scroll y consulta rápida del CV.
- `assets/CV-Raul-Rojo-Valle.pdf` — CV original descargable en PDF.
- `assets/raul-rojo-cutout.png` — Retrato recortado transparente.

## Vista previa local

```powershell
python -m http.server 8765
```

Abrir en `http://localhost:8765`.

## Publicación en GitHub Pages

En **Settings → Pages** de este repositorio, selecciona **Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**.
