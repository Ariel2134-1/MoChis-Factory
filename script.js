// Mo-Chis Factory - Funciones principales
// Autor: [Ariel Tipán]
// Descripción: JS para animaciones, scroll y efectos interactivos

// Scroll suave a secciones
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Animación fade-in al hacer scroll
function revealOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    const windowHeight = window.innerHeight;
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < windowHeight - 80) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', () => {
    revealOnScroll();
    // Efecto de entrada inicial
    setTimeout(() => {
        document.querySelector('header').classList.add('visible');
    }, 200);
});

// Efecto visual al hacer click en "Comprar"
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.comprar-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.add('clicked');
            setTimeout(() => btn.classList.remove('clicked'), 400);
            alert('¡Gracias por tu interés! Pronto podrás comprar en línea.');
        });
    });
});

// Animación para fade-in (agrega la clase visible)
const style = document.createElement('style');
style.innerHTML = `
.fade-in.visible {
    opacity: 1 !important;
    transform: none !important;
    transition: opacity 1s, transform 1s;
}
.comprar-btn.clicked {
    background: #ffe066 !important;
    color: #d16d8a !important;
    transform: scale(1.12) !important;
}
`;
document.head.appendChild(style);
