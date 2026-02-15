
/*function scrollGallery(direction) {
    const gallery = document.getElementById("gallery");
    gallery.scrollBy({
        left: direction * 320,
        behavior: "smooth"
    });
}*/

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Scroll de galería
function scrollGallery(direction) {
    const gallery = document.getElementById("gallery");
    gallery.scrollBy({
        left: direction * 320,
        behavior: "smooth"
    });
}

// Scroll suave a secciones
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// ================= LIGHTBOX =================
const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex'; // aquí se activa
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    });
});

function closeLightbox(event) {
    if (event.target === lightbox) { // solo si clic fuera de la imagen
        lightbox.style.display = 'none';
    }
}

// ================= SCROLL HEADER =================
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#f5f5f5';
        header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'white';
        header.style.boxShadow = 'none';
    }
});

window.addEventListener('DOMContentLoaded', () => {
    lightbox.style.display = 'none';
});