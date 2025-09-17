// Funcionalidades para la página de Aviso Legal
document.addEventListener('DOMContentLoaded', function () {
    // Cargar componentes
    loadComponents();
});

// Cargar componentes (header, navbar, footer)
function loadComponents() {
    // Cargar header
    fetch('./header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error cargando header: ' + response.status);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById('header').innerHTML = data;
        })
        .catch(error => console.error('Error cargando header:', error));

    // Cargar navbar
    fetch('./navbar.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error cargando navbar: ' + response.status);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById('navbar').innerHTML = data;
            // Inicializar el menú desplegable de Bootstrap después de cargar el navbar
            initBootstrapDropdowns();

            // Marcar como activo el enlace de aviso legal en el footer
            markLegalLinkAsActive();
        })
        .catch(error => console.error('Error cargando navbar:', error));

    // Cargar footer
    fetch('./footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error cargando footer: ' + response.status);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById('footer').innerHTML = data;
            // Marcar como activo el enlace de aviso legal en el footer
            markLegalLinkAsActive();
        })
        .catch(error => console.error('Error cargando footer:', error));
}

// Inicializar dropdowns de Bootstrap
function initBootstrapDropdowns() {
    const dropdownElementList = [].slice.call(document.querySelectorAll('.dropdown-toggle'));
    const dropdownList = dropdownElementList.map(function (dropdownToggleEl) {
        return new bootstrap.Dropdown(dropdownToggleEl);
    });
}

// Marcar como activo el enlace de aviso legal en el footer
function markLegalLinkAsActive() {
    const legalLinks = document.querySelectorAll('a[href="avisoLegal.html"]');
    legalLinks.forEach(link => {
        link.classList.add('active');
        link.style.fontWeight = 'bold';
    });
}

// Smooth scrolling para anclas dentro de la página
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

// Función para resaltar secciones al hacer scroll
function initSectionHighlighting() {
    const sections = document.querySelectorAll('h3');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-highlight');
                setTimeout(() => {
                    entry.target.classList.remove('section-highlight');
                }, 2000);
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Inicializar funcionalidades cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
    loadComponents();
    initSmoothScrolling();
    initSectionHighlighting();
});