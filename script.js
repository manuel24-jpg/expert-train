// Array de fotos de ejemplo (actualizar con tus propias fotos)
const fotos = [
    {
        titulo: "Atardecer en la Montaña",
        descripcion: "Un hermoso atardecer capturado en las alturas",
        imagen: "https://via.placeholder.com/400x300?text=Foto+1"
    },
    {
        titulo: "Retrato Natural",
        descripcion: "Retrato con luz natural",
        imagen: "https://via.placeholder.com/400x300?text=Foto+2"
    },
    {
        titulo: "Paisaje Urbano",
        descripcion: "La belleza de la ciudad al anochecer",
        imagen: "https://via.placeholder.com/400x300?text=Foto+3"
    },
    {
        titulo: "Naturaleza Salvaje",
        descripcion: "Fauna en su hábitat natural",
        imagen: "https://via.placeholder.com/400x300?text=Foto+4"
    },
    {
        titulo: "Agua y Reflexiones",
        descripcion: "Fotografía de agua reflectante",
        imagen: "https://via.placeholder.com/400x300?text=Foto+5"
    },
    {
        titulo: "Flores en Primavera",
        descripcion: "Los colores de la naturaleza en primavera",
        imagen: "https://via.placeholder.com/400x300?text=Foto+6"
    }
];

// Cargar fotos en la galería
function cargarGaleria() {
    const galeriaGrid = document.getElementById('galeriaGrid');
    galeriaGrid.innerHTML = '';
    
    fotos.forEach(foto => {
        const item = document.createElement('div');
        item.className = 'galeria-item';
        item.innerHTML = `
            <img src="${foto.imagen}" alt="${foto.titulo}">
            <div class="galeria-info">
                <h3>${foto.titulo}</h3>
                <p>${foto.descripcion}</p>
            </div>
        `;
        galeriaGrid.appendChild(item);
    });
}

// Smooth scroll para los links de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cargar galería cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', cargarGaleria);