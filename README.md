# Sonix

Sonix es una aplicación web (y móvil, con Capacitor) para buscar y escuchar música a través de YouTube, con una interfaz oscura inspirada en las plataformas de streaming. Es un proyecto personal terminado: no tiene servidor propio, ni registro, ni base de datos.

## Características

- **Búsqueda** de canciones con la API de YouTube Data v3 (solo se muestran vídeos de la categoría música).
- **Reproductor** fijo en la parte inferior, con pausa y cierre. Sigue sonando al cambiar de sección.
- **Favoritos**, **Playlists** (crear, añadir y quitar canciones, borrar) y **Recientes** (últimas 25 reproducciones).
- Todo se guarda en el propio dispositivo (Ionic Storage), sin cuentas.
- Diseño adaptable: menú lateral en pantallas grandes y barra inferior en móvil.

## Tecnologías

- Angular 19 (componentes standalone) e Ionic 8
- Capacitor 7 (para empaquetar como app móvil)
- SCSS con variables propias (`--sonix-*`)
- API de YouTube Data v3 y reproductor embebido de YouTube
- Karma + Jasmine para las pruebas

## Requisitos

- Node.js 18 o superior
- Una clave de la API de YouTube Data v3 (gratuita, con cuota diaria)

## Puesta en marcha

```bash
cd sonix
npm install
npm start
```

Abre `http://localhost:4200`.

### Clave de YouTube

La clave **no está en el código**: la app te la pide la primera vez que buscas y la guarda solo en tu dispositivo (puedes cambiarla desde la pantalla de búsqueda con «Cambiar clave de YouTube»).

Para conseguir una:

1. Entra en [Google Cloud Console](https://console.cloud.google.com/) y crea un proyecto.
2. Activa la **YouTube Data API v3**.
3. En *Credenciales*, crea una **clave de API**. Conviene restringirla a esa API.
4. Pégala en Sonix cuando te la pida.

La cuota gratuita permite un número limitado de búsquedas al día; si se agota, la app lo indica.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm run build` | Compilación de producción en `www/` |
| `npm test` | Pruebas en Chrome (modo vigilancia) |
| `npm run test:ci` | Pruebas en Chrome sin ventana, una sola vez |
| `npm run lint` | Revisión de código |

## Estructura

```
sonix/src/app/
├── home/            Buscador y petición de la clave
├── favoritos/       Canciones favoritas
├── playlists/       Gestión de playlists
├── recientes/       Historial de reproducción
├── song-list/       Lista de canciones reutilizable (corazón, añadir a playlist)
├── audio-player/    Reproductor global
├── sidebar/         Menú lateral / barra inferior
├── services/        YouTube, reproductor, favoritos y playlists
└── models/          Tipos (Song)
```

## Limitaciones conocidas

- Necesita conexión: el audio sale del reproductor embebido de YouTube, así que no hay modo offline.
- Algunas canciones no permiten reproducción incrustada y no sonarán.
- La reproducción automática puede requerir una interacción previa en algunos navegadores móviles.
- Para generar la app Android o iOS hay que añadir la plataforma (`npx cap add android`); no está incluida en el repositorio.

## Licencia

MIT. Desarrollado por Marina Laguna ([@mlagunav22](https://github.com/mlagunav22)).
