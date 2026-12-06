<div align="center">

<img src="docs/img/logo.svg" alt="Logo de Sonix" width="96" height="96" />

# Sonix

**Busca música en YouTube y guárdala en tu propia biblioteca. Sin cuentas, sin servidor.**

![Angular](https://img.shields.io/badge/Angular-19-dd0031?logo=angular&logoColor=white)
![Ionic](https://img.shields.io/badge/Ionic-8-3880ff?logo=ionic&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-7-119eff?logo=capacitor&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)
![Tests](https://img.shields.io/badge/tests-15%20passing-22c55e)
![Licencia](https://img.shields.io/badge/licencia-MIT-7c4dff)

<img src="docs/img/hero.png" alt="Sonix en escritorio y en móvil" width="860" />

</div>

---

## ✨ Qué hace

| | |
| --- | --- |
| 🔎 **Búsqueda** | Canciones de YouTube con la API de YouTube Data v3 (solo vídeos de la categoría música). |
| ▶️ **Reproductor global** | Barra fija con pausa y cierre. La música sigue sonando mientras navegas. |
| ♥ **Favoritos** | Un toque en el corazón y la canción queda guardada. |
| 🎧 **Playlists** | Crea listas, añade y quita canciones desde cualquier pantalla. |
| 🕘 **Recientes** | Tus últimas 25 reproducciones. |
| 📱 **Adaptable** | Menú lateral en pantallas grandes y barra inferior en el móvil. |
| 🔒 **Privado** | Todo se guarda en tu dispositivo (Ionic Storage). No hay registro ni backend. |

## 🖼️ Capturas

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/img/playlists.png" alt="Playlists" /><br /><sub><b>Playlists</b></sub></td>
    <td align="center" width="50%"><img src="docs/img/favoritos.png" alt="Favoritos" /><br /><sub><b>Favoritos</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/recientes.png" alt="Recientes" /><br /><sub><b>Recientes</b></sub></td>
    <td align="center"><img src="docs/img/clave.png" alt="Pantalla para pegar la clave de YouTube" /><br /><sub><b>Primer uso: pegas tu clave de YouTube</b></sub></td>
  </tr>
</table>

<p align="center"><img src="docs/img/movil.png" alt="Sonix en el móvil" width="260" /></p>

<sub>Las capturas usan datos de ejemplo, no canciones reales.</sub>

## 🚀 Puesta en marcha

Necesitas **Node.js 18 o superior**.

```bash
git clone https://github.com/mlagunav22/Sonix.git
cd Sonix/sonix
npm install
npm start
```

Abre <http://localhost:4200>.

### 🔑 Clave de YouTube

La clave **no está en el código**. La primera vez que buscas, Sonix te la pide y la guarda solo en tu dispositivo. Puedes cambiarla después con «Cambiar clave de YouTube» en la pantalla de búsqueda.

1. Entra en [Google Cloud Console](https://console.cloud.google.com/) y crea un proyecto.
2. Activa la **YouTube Data API v3**.
3. En *Credenciales*, crea una **clave de API** y restríngela a esa API.
4. Pégala en Sonix.

La cuota gratuita es limitada; si se agota, la app te avisa.

## 🧰 Scripts

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo |
| `npm run build` | Compilación de producción en `www/` |
| `npm test` | Pruebas en Chrome (modo vigilancia) |
| `npm run test:ci` | Pruebas sin ventana, una sola vez |
| `npm run lint` | Revisión de código |

## 🗂️ Estructura

```
sonix/src/app/
├── home/            Buscador y petición de la clave
├── favoritos/       Canciones favoritas
├── playlists/       Gestión de playlists
├── recientes/       Historial de reproducción
├── song-list/       Lista de canciones reutilizable
├── audio-player/    Reproductor global
├── sidebar/         Menú lateral y barra inferior
├── services/        YouTube, reproductor, favoritos y playlists
└── models/          Tipos (Song)
```

## 🎨 Diseño

Tema oscuro con un degradado cian → violeta como seña de identidad, tipografía [Manrope](https://fonts.google.com/specimen/Manrope) y variables CSS propias (`--sonix-*`) en `src/global.scss`. El logo es una «S» dibujada con una onda de sonido ([`docs/img/logo.svg`](docs/img/logo.svg)).

## ⚠️ Limitaciones

- Necesita conexión: el audio sale del reproductor embebido de YouTube, así que no hay modo offline.
- Algunas canciones no permiten reproducción incrustada y no sonarán.
- En algunos navegadores móviles la reproducción necesita un toque previo.
- La app Android o iOS no está incluida: se genera con `npx cap add android` o `npx cap add ios`.

## 📄 Licencia

MIT. Hecho por Marina Laguna ([@mlagunav22](https://github.com/mlagunav22)).
