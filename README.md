# Portafolio — Jose A. Galviz

Sitio personal construido con Next.js que presenta mi trabajo como desarrollador full stack, enfocado en integraciones ERP, sincronización de datos entre sistemas heterogéneos y automatización de negocio.

**Demo:** _agregar URL de producción aquí_

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Estilos:** TailwindCSS 4
- **Fuentes:** IBM Plex Sans / IBM Plex Mono (`next/font`)

## Estructura

```
src/
  app/            # layout y página principal (App Router)
  components/     # Nav, Hero, About, Skills, Experience, Projects, Contact, Footer
  data/projects.ts # contenido de la sección de proyectos
```

Secciones del sitio: **Hero → Sobre mí → Skills → Experiencia → Proyectos → Contacto**.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run start   # servir build
npm run lint    # eslint
```

## Contenido

El listado de proyectos se edita en [`src/data/projects.ts`](src/data/projects.ts) — cada entrada incluye nombre, descripción, stack, highlights y (opcionalmente) link a repo.

## Deploy

Optimizado para desplegar en [Vercel](https://vercel.com/new).
