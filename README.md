# Portafolio Fotográfico

¡Bienvenido a mi portafolio fotográfico en línea!

## 📸 Características

- Galería de fotos responsiva
- Diseño moderno y limpio
- Navegación suave
- Optimizado para todos los dispositivos

## 🚀 Cómo usar

### 1. Clonar el repositorio
```bash
git clone https://github.com/manuel24-jpg/expert-train.git
cd expert-train
```

### 2. Agregar tus fotos

#### Opción A: Usar URLs externas
Edita el archivo `script.js` y modifica el array `fotos` con tus propias imágenes:

```javascript
const fotos = [
    {
        titulo: "Tu Título",
        descripcion: "Tu Descripción",
        imagen: "URL_DE_TU_IMAGEN"
    },
    // Más fotos aquí...
];
```

#### Opción B: Usar fotos locales
1. Crea una carpeta `images/` en el repositorio
2. Sube tus fotos a esa carpeta
3. Actualiza las rutas en `script.js`:

```javascript
imagen: "images/mi-foto.jpg"
```

### 3. Personalizar

- **index.html**: Modifica el contenido, título y secciones
- **styles.css**: Personaliza los colores y estilos
- **script.js**: Agrega más funcionalidades

### 4. Publicar con GitHub Pages

1. Ve a **Settings** → **Pages**
2. Selecciona la rama **main** como fuente
3. Tu sitio estará disponible en: `https://manuel24-jpg.github.io/expert-train/`

## 📝 Estructura del Proyecto

```
expert-train/
├── index.html      # Página principal
├── styles.css      # Estilos
├── script.js       # JavaScript
├── images/         # Carpeta para tus fotos (crear)
└── README.md       # Este archivo
```

## 🎨 Personalización de Colores

En `styles.css` puedes cambiar los colores principales:

- **Azul primario**: `#667eea` → Cambiar en `.hero`
- **Morado**: `#764ba2` → Cambiar en `.hero`
- **Gris oscuro**: `#2c3e50` → Cambiar en múltiples secciones
- **Azul claro**: `#3498db` → Cambiar en botones

## 💡 Tips

- Usa fotos de alta calidad
- Optimiza el tamaño de las imágenes para carga rápida
- Mantén consistencia en la proporción de las fotos (ejemplo: todas 4:3 o 16:9)
- Usa descripciones atractivas para cada foto

## 🤝 Contribuir

Si tienes mejoras, puedes hacer un fork y enviar un pull request.

## 📄 Licencia

Este proyecto es de código abierto y disponible bajo la licencia MIT.

---

**¡Disfruta tu portafolio fotográfico!** 📸✨