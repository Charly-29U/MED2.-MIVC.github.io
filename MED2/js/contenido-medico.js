// Módulo de Contenido Médico
document.addEventListener('DOMContentLoaded', function() {
    initContenidoMedico();
});

function initContenidoMedico() {
    const temasCardsGrid = document.getElementById('temas-cards-grid');
    
    // Lista de temas médicos con contenido completo
    const temas = [
        {
            id: 'anatomia',
            nombre: 'Anatomía',
            icono: '🫀',
            descripcion: 'Estructura del cuerpo humano',
            imagen: getSVGAnatomia(),
            teoria: `
                <h3>Anatomía Humana</h3>
                <p>La anatomía es la ciencia que estudia la estructura del cuerpo humano y las relaciones entre sus partes.</p>
                <h4>Principales sistemas:</h4>
                <ul>
                    <li><strong>Sistema óseo:</strong> Proporciona soporte y protección</li>
                    <li><strong>Sistema muscular:</strong> Permite el movimiento</li>
                    <li><strong>Sistema nervioso:</strong> Controla las funciones corporales</li>
                    <li><strong>Sistema circulatorio:</strong> Transporta nutrientes y oxígeno</li>
                </ul>
            `
        },
        {
            id: 'fisiologia',
            nombre: 'Fisiología',
            icono: '🧠',
            descripcion: 'Funcionamiento de los sistemas',
            imagen: getSVGFisiologia(),
            teoria: `
                <h3>Fisiología Humana</h3>
                <p>La fisiología estudia las funciones de los órganos y sistemas del cuerpo humano.</p>
                <h4>Áreas principales:</h4>
                <ul>
                    <li><strong>Fisiología cardiovascular:</strong> Funcionamiento del corazón y vasos</li>
                    <li><strong>Fisiología respiratoria:</strong> Intercambio de gases</li>
                    <li><strong>Fisiología digestiva:</strong> Procesamiento de nutrientes</li>
                    <li><strong>Fisiología endocrina:</strong> Regulación hormonal</li>
                </ul>
            `
        },
        {
            id: 'embriologia',
            nombre: 'Embriología',
            icono: '👶',
            descripcion: 'Desarrollo embrionario',
            imagen: getSVGEmbriologia(),
            teoria: `
                <h3>Embriología</h3>
                <p>La embriología estudia el desarrollo del embrión desde la fecundación hasta el nacimiento.</p>
                <h4>Etapas principales:</h4>
                <ul>
                    <li><strong>Fecundación:</strong> Unión del óvulo y espermatozoide</li>
                    <li><strong>Segmentación:</strong> División celular inicial</li>
                    <li><strong>Gastrulación:</strong> Formación de las capas germinales</li>
                    <li><strong>Organogénesis:</strong> Formación de órganos</li>
                </ul>
            `
        },
        {
            id: 'histologia',
            nombre: 'Histología',
            icono: '🔬',
            descripcion: 'Tejidos y células',
            imagen: getSVGHistologia(),
            teoria: `
                <h3>Histología</h3>
                <p>La histología estudia la estructura microscópica de los tejidos y células.</p>
                <h4>Tipos de tejidos:</h4>
                <ul>
                    <li><strong>Tejido epitelial:</strong> Revestimiento y protección</li>
                    <li><strong>Tejido conectivo:</strong> Soporte y conexión</li>
                    <li><strong>Tejido muscular:</strong> Contracción y movimiento</li>
                    <li><strong>Tejido nervioso:</strong> Transmisión de impulsos</li>
                </ul>
            `
        },
        {
            id: 'biologia-molecular',
            nombre: 'Biología Molecular',
            icono: '🧬',
            descripcion: 'Genética y biología celular',
            imagen: getSVGBiologiaMolecular(),
            teoria: `
                <h3>Biología Molecular</h3>
                <p>La biología molecular estudia los procesos celulares a nivel molecular.</p>
                <h4>Temas principales:</h4>
                <ul>
                    <li><strong>ADN y ARN:</strong> Ácidos nucleicos y su función</li>
                    <li><strong>Replicación:</strong> Duplicación del ADN</li>
                    <li><strong>Transcripción:</strong> Síntesis de ARN</li>
                    <li><strong>Traducción:</strong> Síntesis de proteínas</li>
                </ul>
            `
        },
        {
            id: 'patologia',
            nombre: 'Patología',
            icono: '🩺',
            descripcion: 'Enfermedades y alteraciones',
            imagen: getSVGPatologia(),
            teoria: `
                <h3>Patología</h3>
                <p>La patología estudia las causas, mecanismos y efectos de las enfermedades.</p>
                <h4>Áreas de estudio:</h4>
                <ul>
                    <li><strong>Patología general:</strong> Mecanismos de enfermedad</li>
                    <li><strong>Patología sistémica:</strong> Enfermedades por sistemas</li>
                    <li><strong>Anatomía patológica:</strong> Cambios estructurales</li>
                    <li><strong>Patología clínica:</strong> Diagnóstico de laboratorio</li>
                </ul>
            `
        }
    ];

    // Renderizar tarjetas con imágenes y teoría
    if (temasCardsGrid) {
        temasCardsGrid.innerHTML = temas.map(tema => `
            <div class="card-medica">
                <div class="card-imagen">
                    ${tema.imagen}
                </div>
                <div class="card-contenido">
                    <h3>${tema.nombre}</h3>
                    <p class="card-descripcion">${tema.descripcion}</p>
                    <button class="btn-leer-mas" onclick="mostrarTeoriaCompleta('${tema.id}')">Leer más</button>
                </div>
                <div class="card-teoria hidden" id="teoria-${tema.id}">
                    ${tema.teoria}
                    <button class="btn-cerrar" onclick="cerrarTeoria('${tema.id}')">✕</button>
                </div>
            </div>
        `).join('');
    }
}

// Funciones para mostrar/cerrar teoría completa
function mostrarTeoriaCompleta(temaId) {
    const teoriaDiv = document.getElementById(`teoria-${temaId}`);
    if (teoriaDiv) {
        teoriaDiv.classList.remove('hidden');
        teoriaDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function cerrarTeoria(temaId) {
    const teoriaDiv = document.getElementById(`teoria-${temaId}`);
    if (teoriaDiv) {
        teoriaDiv.classList.add('hidden');
    }
}

// Funciones para generar SVGs de cada tema
function getSVGAnatomia() {
    return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <!-- Cabeza -->
            <circle cx="100" cy="40" r="20" fill="#ff6b6b" stroke="#333" stroke-width="2"/>
            <!-- Cuerpo -->
            <rect x="85" y="65" width="30" height="40" fill="#ffa94d" stroke="#333" stroke-width="2"/>
            <!-- Brazos -->
            <line x1="85" y1="75" x2="50" y2="85" stroke="#ff8787" stroke-width="6" stroke-linecap="round"/>
            <line x1="115" y1="75" x2="150" y2="85" stroke="#ff8787" stroke-width="6" stroke-linecap="round"/>
            <!-- Piernas -->
            <line x1="90" y1="105" x2="80" y2="160" stroke="#ff8787" stroke-width="6" stroke-linecap="round"/>
            <line x1="110" y1="105" x2="120" y2="160" stroke="#ff8787" stroke-width="6" stroke-linecap="round"/>
            <!-- Detalles: órganos principales -->
            <circle cx="100" cy="75" r="4" fill="#e74c3c"/>
            <circle cx="100" cy="90" r="5" fill="#c0392b"/>
        </svg>
    `;
}

function getSVGFisiologia() {
    return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <!-- Corazón -->
            <path d="M100 80 C100 80 85 65 75 75 C65 85 75 95 100 115 C125 95 135 85 125 75 C115 65 100 80 100 80" 
                  fill="#e74c3c" stroke="#333" stroke-width="2"/>
            <!-- Pulmones -->
            <ellipse cx="70" cy="100" rx="12" ry="20" fill="#3498db" stroke="#333" stroke-width="2" opacity="0.7"/>
            <ellipse cx="130" cy="100" rx="12" ry="20" fill="#3498db" stroke="#333" stroke-width="2" opacity="0.7"/>
            <!-- Estómago -->
            <path d="M100 130 Q85 140 85 155 Q85 165 100 165 Q115 165 115 155 Q115 140 100 130" 
                  fill="#f39c12" stroke="#333" stroke-width="2"/>
            <!-- Líneas de flujo -->
            <line x1="100" y1="50" x2="100" y2="190" stroke="#95a5a6" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
        </svg>
    `;
}

function getSVGEmbriologia() {
    return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#2c3e50"/>
                </marker>
            </defs>
            <!-- Etapas del desarrollo -->
            <!-- Óvulo -->
            <circle cx="30" cy="50" r="15" fill="#9b59b6" stroke="#333" stroke-width="2" opacity="0.8"/>
            <circle cx="30" cy="50" r="8" fill="#8e44ad" opacity="0.6"/>
            
            <!-- Cigoto (2 células) -->
            <circle cx="100" cy="50" r="12" fill="#8e44ad" stroke="#333" stroke-width="2" opacity="0.7"/>
            <circle cx="112" cy="50" r="12" fill="#8e44ad" stroke="#333" stroke-width="2" opacity="0.7"/>
            
            <!-- Mórula -->
            <g>
                <circle cx="170" cy="40" r="8" fill="#c39bd3" stroke="#333" stroke-width="1"/>
                <circle cx="180" cy="50" r="8" fill="#c39bd3" stroke="#333" stroke-width="1"/>
                <circle cx="170" cy="60" r="8" fill="#c39bd3" stroke="#333" stroke-width="1"/>
                <circle cx="160" cy="50" r="8" fill="#c39bd3" stroke="#333" stroke-width="1"/>
            </g>
            
            <!-- Blastocisto -->
            <circle cx="100" cy="130" r="20" fill="none" stroke="#3498db" stroke-width="2"/>
            <circle cx="100" cy="130" r="12" fill="#5dade2" opacity="0.5"/>
            
            <!-- Flechas de progresión -->
            <path d="M50 50 L85 50" stroke="#2c3e50" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
            <path d="M120 50 L150 50" stroke="#2c3e50" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
            <path d="M100 75 L100 110" stroke="#2c3e50" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
        </svg>
    `;
}

function getSVGHistologia() {
    return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <!-- Microscopio -->
            <rect x="70" y="20" width="60" height="80" fill="none" stroke="#2c3e50" stroke-width="2" rx="5"/>
            <circle cx="100" cy="35" r="15" fill="none" stroke="#34495e" stroke-width="2"/>
            <rect x="95" y="60" width="10" height="30" fill="#34495e"/>
            
            <!-- Tejidos bajo microscopio -->
            <g opacity="0.7">
                <!-- Tejido epitelial -->
                <rect x="50" y="120" width="40" height="30" fill="#e74c3c" stroke="#333" stroke-width="1"/>
                <circle cx="60" cy="130" r="3" fill="#fff"/>
                <circle cx="70" cy="135" r="3" fill="#fff"/>
                <circle cx="80" cy="130" r="3" fill="#fff"/>
                
                <!-- Tejido conectivo -->
                <rect x="110" y="120" width="40" height="30" fill="#3498db" stroke="#333" stroke-width="1"/>
                <line x1="120" y1="125" x2="140" y2="145" stroke="#fff" stroke-width="1"/>
                <line x1="130" y1="120" x2="140" y2="150" stroke="#fff" stroke-width="1"/>
                
                <!-- Células -->
                <circle cx="100" cy="160" r="4" fill="#2ecc71" stroke="#333" stroke-width="1"/>
                <circle cx="110" cy="165" r="4" fill="#2ecc71" stroke="#333" stroke-width="1"/>
            </g>
        </svg>
    `;
}

function getSVGBiologiaMolecular() {
    return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <!-- Molécula de ADN -->
            <!-- Hélice izquierda -->
            <path d="M60 50 Q70 70 60 90 Q50 110 60 130" 
                  fill="none" stroke="#e74c3c" stroke-width="3"/>
            <!-- Hélice derecha -->
            <path d="M140 50 Q130 70 140 90 Q150 110 140 130" 
                  fill="none" stroke="#e74c3c" stroke-width="3"/>
            
            <!-- Conexiones (bases nitrogenadas) -->
            <line x1="60" y1="70" x2="140" y2="70" stroke="#3498db" stroke-width="2"/>
            <line x1="60" y1="90" x2="140" y2="90" stroke="#3498db" stroke-width="2"/>
            <line x1="60" y1="110" x2="140" y2="110" stroke="#3498db" stroke-width="2"/>
            <line x1="60" y1="130" x2="140" y2="130" stroke="#3498db" stroke-width="2"/>
            
            <!-- Nucleótidos -->
            <circle cx="60" cy="70" r="4" fill="#2ecc71" stroke="#333" stroke-width="1"/>
            <circle cx="140" cy="70" r="4" fill="#2ecc71" stroke="#333" stroke-width="1"/>
            <circle cx="60" cy="110" r="4" fill="#f39c12" stroke="#333" stroke-width="1"/>
            <circle cx="140" cy="110" r="4" fill="#f39c12" stroke="#333" stroke-width="1"/>
            
            <!-- Texto -->
            <text x="100" y="170" text-anchor="middle" font-size="12" fill="#2c3e50">Doble hélice de ADN</text>
        </svg>
    `;
}

function getSVGPatologia() {
    return `
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="arrowhead-pat" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="#95a5a6"/>
                </marker>
            </defs>
            <!-- Célula normal -->
            <circle cx="60" cy="80" r="25" fill="#2ecc71" stroke="#27ae60" stroke-width="2" opacity="0.7"/>
            <circle cx="60" cy="80" r="10" fill="#27ae60" opacity="0.8"/>
            <text x="60" y="85" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">Normal</text>
            
            <!-- Célula enferma -->
            <circle cx="140" cy="80" r="25" fill="#e74c3c" stroke="#c0392b" stroke-width="2" opacity="0.7"/>
            <circle cx="140" cy="80" r="15" fill="#c0392b" opacity="0.8"/>
            <text x="140" y="85" text-anchor="middle" font-size="10" fill="#fff" font-weight="bold">Patología</text>
            
            <!-- Flecha de transformación -->
            <path d="M90 80 L110 80" stroke="#95a5a6" stroke-width="2" fill="none" marker-end="url(#arrowhead-pat)"/>
            
            <!-- Microscopio -->
            <rect x="50" y="140" width="100" height="30" fill="#ecf0f1" stroke="#95a5a6" stroke-width="1" rx="3"/>
            <text x="100" y="160" text-anchor="middle" font-size="11" fill="#2c3e50">Diagnóstico histopatológico</text>
        </svg>
    `;
}



