// Funcionalidades completas para la página About
document.addEventListener('DOMContentLoaded', function () {
    // Cargar componentes primero
    loadComponents().then(() => {
        // Una vez cargados los componentes, inicializar el resto de funcionalidades
        initAllFunctionalities();
    });
});

// Cargar componentes (header, navbar, footer)
async function loadComponents() {
    try {
        // Cargar header
        const headerResponse = await fetch('./header.html');
        if (!headerResponse.ok) throw new Error('Error cargando header: ' + headerResponse.status);
        document.getElementById('header').innerHTML = await headerResponse.text();

        // Cargar navbar
        const navbarResponse = await fetch('./navbar.html');
        if (!navbarResponse.ok) throw new Error('Error cargando navbar: ' + navbarResponse.status);
        document.getElementById('navbar').innerHTML = await navbarResponse.text();

        // Inicializar dropdowns de Bootstrap después de cargar el navbar
        initBootstrapDropdowns();

        // Inicializar funcionalidad de navbar
        initNavbarFunctionality();

        // Cargar footer
        const footerResponse = await fetch('./footer.html');
        if (!footerResponse.ok) throw new Error('Error cargando footer: ' + footerResponse.status);
        document.getElementById('footer').innerHTML = await footerResponse.text();

    } catch (error) {
        console.error('Error cargando componentes:', error);
    }
}

// Inicializar todas las funcionalidades
function initAllFunctionalities() {
    // Inicializar tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Efecto de escritura para el título
    typeWriterEffect();

    // Animación de habilidades al hacer scroll
    initSkillAnimation();

    // Navegación suave
    initSmoothScrolling();

    // Lazy loading de imágenes
    initLazyLoading();
}

// Inicializar dropdowns de Bootstrap
function initBootstrapDropdowns() {
    const dropdownElementList = [].slice.call(document.querySelectorAll('.dropdown-toggle'));
    const dropdownList = dropdownElementList.map(function (dropdownToggleEl) {
        return new bootstrap.Dropdown(dropdownToggleEl);
    });
}

// Inicializar funcionalidad del navbar
function initNavbarFunctionality() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        // Ocultar/mostrar navbar al hacer scroll
        if (window.scrollY > lastScrollY && window.scrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = window.scrollY;
    });
}

// Efecto de máquina de escribir para el título
function typeWriterEffect() {
    const titleElement = document.querySelector('.hero-section h1');
    if (!titleElement) return;

    const originalText = titleElement.textContent;
    titleElement.textContent = '';
    let i = 0;
    let speed = 100;

    function typeWriter() {
        if (i < originalText.length) {
            titleElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }

    // Solo ejecutar el efecto si el viewport es lo suficientemente ancho
    if (window.innerWidth > 768) {
        setTimeout(typeWriter, 500);
    } else {
        titleElement.textContent = originalText;
    }
}

// Animación de habilidades al hacer scroll
function initSkillAnimation() {
    const skillItems = document.querySelectorAll('.skill-item');
    if (!skillItems.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(item);
    });
}

// Navegación suave
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Cargar imágenes con lazy loading
function initLazyLoading() {
    const images = document.querySelectorAll('img');

    if ('loading' in HTMLImageElement.prototype) {
        // El navegador soporta lazy loading nativo
        images.forEach(img => {
            if (!img.getAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
    } else {
        // Cargar polyfill para lazy loading si es necesario
        // import('loading-attribute-polyfill');
    }
}