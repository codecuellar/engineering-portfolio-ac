# Agustín Cuéllar — Portafolio

Portafolio profesional de **Agustín Cuéllar**: estudiante avanzado de Ingeniería Electrónica,
técnico en diagnóstico y reparación de hardware, y desarrollador web.

Sitio estático (HTML5 + CSS3 + JavaScript vanilla, sin frameworks ni build step), pensado para
desplegarse directamente en **GitHub Pages**.

## Estructura

```
engineering-portfolio-ac/
├── index.html          # estructura de la página (hero, proyectos, sobre mí, stack, contacto)
├── css/
│   └── style.css       # tema oscuro, bento grid, lightbox, responsive
├── js/
│   └── main.js         # data de proyectos + render, filtros por categoría, lightbox, nav móvil
└── assets/
    └── img/            # fotografías reales de cada reparación / proyecto, por carpeta
        ├── fotocelda/
        ├── asus/
        ├── netbook/
        └── joyas/
```

Los proyectos se definen como datos en `js/main.js` (arreglo `PROJECTS`) y las tarjetas del
bento grid se generan dinámicamente desde ahí — para agregar un proyecto nuevo alcanza con sumar
un objeto al arreglo (no hace falta tocar el HTML).

## Desarrollo local

No requiere instalación ni dependencias. Para verlo con rutas relativas funcionando correctamente,
servirlo con cualquier servidor estático simple, por ejemplo:

```bash
python -m http.server 8080
```

y abrir `http://localhost:8080` en el navegador.

## Despliegue en GitHub Pages

1. Crear el repositorio en GitHub (o usar uno existente).
2. `git remote add origin <URL-del-repo>`
3. `git push -u origin main`
4. En GitHub: **Settings → Pages → Source → Deploy from a branch → main / (root)**.
5. El sitio queda disponible en `https://<usuario>.github.io/<nombre-repo>/`.

## Créditos de contenido

Cada proyecto mostrado está documentado con informes técnicos propios (síntoma, diagnóstico,
evidencia fotográfica y solución aplicada), elaborados durante el trabajo real de reparación,
diagnóstico o desarrollo.
