# Sonix

Sonix es una aplicación de escritorio para escuchar música de manera local, con una experiencia inspirada en plataformas como Spotify. Funciona completamente offline y permite buscar canciones, ver detalles, y organizarlas desde una interfaz moderna y accesible.

## 🎵 Características principales

- Búsqueda de canciones usando la API de YouTube.
- Visualización de resultados con imágenes y títulos.
- Barra lateral fija con navegación a secciones como playlists, favoritos y biblioteca.
- Vista detallada de cada canción seleccionada.
- Totalmente funcional de forma local, sin login ni base de datos.
- Estilo oscuro moderno con rojo como color primario.

## 🛠️ Tecnologías utilizadas

- Angular 18 (con Ionic para los componentes de interfaz)
- SCSS para los estilos personalizados
- API de YouTube (solo para búsquedas)
- LocalStorage (opcional, para guardar playlists o favoritos en el futuro)

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── sidebar/           → Sidebar de navegación lateral
│   ├── home/              → Página principal con buscador
│   ├── detail/            → Página de detalles de una canción
│   └── app-routing.module.ts
├── assets/                → Recursos como imágenes o íconos
├── environments/          → Configuración local (clave API, etc.)
└── index.html
```

## ▶️ Cómo ejecutar la app localmente

1. Asegúrate de tener Node.js y Angular CLI instalados.
2. Instala las dependencias del proyecto:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   ng serve
   ```

4. Abre el navegador en `http://localhost:4200`.

## 🔐 Configuración necesaria

Abre el archivo `src/environments/environment.ts` y añade tu clave API de YouTube:

```ts
export const environment = {
  production: false,
  youtubeApiKey: 'TU_CLAVE_DE_YOUTUBE'
};
```

## 💡 Próximas funcionalidades

- Reproductor de música embebido.
- Agregar a favoritos.
- Crear y gestionar playlists.
- Alternar entre modo claro y oscuro.

---

Desarrollado por [Tu Nombre]. Proyecto Sonix © 2025