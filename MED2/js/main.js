// Navegación principal de la aplicación
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar navegación
    initNavigation();
    
    // Cargar datos iniciales
    loadInitialData();
});

function initNavigation() {
    // Manejar clics en enlaces de navegación
    const navLinks = document.querySelectorAll('nav a[data-module]');
    const featureCards = document.querySelectorAll('.feature-card[data-module]');
    
    [...navLinks, ...featureCards].forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const moduleName = this.getAttribute('data-module');
            showModule(moduleName);
        });
    });
}

function showModule(moduleName) {
    // Ocultar todos los módulos
    const modules = document.querySelectorAll('.module');
    modules.forEach(module => {
        module.classList.remove('active');
    });
    
    // Mostrar el módulo seleccionado
    const targetModule = document.getElementById(moduleName);
    if (targetModule) {
        targetModule.classList.add('active');
        
        // Actualizar estado activo en navegación
        updateActiveNav(moduleName);
        
        // Inicializar módulo específico si es necesario
        initializeModule(moduleName);
    }
}

function updateActiveNav(moduleName) {
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.style.backgroundColor = '';
    });
    
    const activeLink = document.querySelector(`nav a[data-module="${moduleName}"]`);
    if (activeLink) {
        activeLink.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
    }
}

function initializeModule(moduleName) {
    switch(moduleName) {
        case 'casos-clinicos':
            if (typeof initCasosClinicos === 'function') {
                initCasosClinicos();
            }
            break;
        case 'contenido-medico':
            if (typeof initContenidoMedico === 'function') {
                initContenidoMedico();
            }
            break;
        case 'chatbot':
            if (typeof initChatbot === 'function') {
                initChatbot();
            }
            break;
        case 'examenes':
            if (typeof initExamenes === 'function') {
                initExamenes();
            }
            break;
    }
}

function loadInitialData() {
    // Esta función puede cargar datos iniciales si es necesario
    console.log('Aplicación cargada correctamente');
}

// Función global para mostrar temas (usada en contenido-medico.js)
function mostrarTemas() {
    document.getElementById('temas-grid').classList.remove('hidden');
    document.getElementById('tema-detalle').classList.add('hidden');
}

