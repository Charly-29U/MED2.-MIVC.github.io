// ===============================================
//   MÓDULO DE EXÁMENES - LÓGICA COMPLETA
// ===============================================

// --------- SELECTORES DE ELEMENTOS ----------
const selectEspecialidad = document.getElementById("examen-especialidad");
const selectModo = document.getElementById("examen-mode");
const iniciarBtn = document.getElementById("iniciar-examen-btn");

const examenActual = document.getElementById("examen-actual");
const preguntaNum = document.getElementById("pregunta-numero");
const preguntaContainer = document.getElementById("pregunta-container");
const retroBox = document.getElementById("retroalimentacion");

const anteriorBtn = document.getElementById("anterior-btn");
const siguienteBtn = document.getElementById("siguiente-btn");
const finalizarBtn = document.getElementById("finalizar-btn");

const resultadosBox = document.getElementById("resultados-examen");
const resultadosContenido = document.getElementById("resultados-contenido");
const examenTiempo = document.getElementById("examen-tiempo");

// -------------------------------
//       BANCO DE PREGUNTAS
// -------------------------------

const preguntas = {

    // ------------------ ANATOMÍA ------------------
    sistema_oseo: [
        {
            tipo: "seleccion",
            pregunta: "¿Cuál de los siguientes huesos forma parte del esqueleto axial?",
            opciones: ["Húmero", "Vértebra lumbar", "Falange proximal", "Coxal"],
            correcta: 1,
            explicacion: "El esqueleto axial incluye cráneo, columna vertebral, costillas y esternón."
        },
        {
            tipo: "abierta",
            pregunta: "Explica la función principal de la médula ósea amarilla.",
            respuesta: "almacenamiento de grasa",
            explicacion: "La médula ósea amarilla sirve como depósito de lípidos destinados a reserva energética."
        }
    ],

    sistema_articular: [
        {
            tipo: "seleccion",
            pregunta: "¿Qué tipo de articulación es la rodilla?",
            opciones: ["Plana", "En silla de montar", "Bisagra", "Trocoide"],
            correcta: 2,
            explicacion: "La rodilla funciona como una articulación en bisagra permitiendo flexoextensión."
        }
    ],

    sistema_muscular: [
        {
            tipo: "seleccion",
            pregunta: "¿Cuál es la unidad funcional del músculo esquelético?",
            opciones: ["Sarcolema", "Sarcómero", "Retículo sarcoplásmico", "Mioglobina"],
            correcta: 1,
            explicacion: "El sarcómero es la unidad contráctil del músculo."
        }
    ],

    // ------------------ FISIOLOGÍA ------------------
    placa_neuromuscular: [
        {
            tipo: "seleccion",
            pregunta: "¿Qué neurotransmisor es liberado en la placa neuromuscular?",
            opciones: ["Dopamina", "Acetilcolina", "Serotonina", "GABA"],
            correcta: 1,
            explicacion: "La acetilcolina es el neurotransmisor fundamental en la unión neuromuscular."
        }
    ],

    sentidos: [
        {
            tipo: "abierta",
            pregunta: "¿Cuál es el receptor sensorial responsable de detectar vibraciones profundas en la piel?",
            respuesta: "corpúsculo de pacini",
            explicacion: "Los corpúsculos de Pacini detectan vibraciones de alta frecuencia."
        }
    ],

    motoneuronas: [
        {
            tipo: "seleccion",
            pregunta: "La lesión de motoneurona superior se caracteriza por:",
            opciones: ["Hipotonía", "Reflejos abolidos", "Babinski positivo", "Atrofia severa"],
            correcta: 2,
            explicacion: "El signo de Babinski positivo es típico de lesión UMN."
        }
    ],

    cerebelo: [
        {
            tipo: "seleccion",
            pregunta: "El cerebelo participa principalmente en:",
            opciones: ["Memoria verbal", "Coordinación motora", "Equilibrio electrolítico", "Producción hormonal"],
            correcta: 1,
            explicacion: "El cerebelo regula coordinación, equilibrio y precisión del movimiento."
        }
    ],

    // ------------------ EMBRIOLOGÍA ------------------
    anexos_embrionarios: [
        {
            tipo: "seleccion",
            pregunta: "¿Cuál de los siguientes NO es un anexo embrionario?",
            opciones: ["Placenta", "Vesícula vitelina", "Cordón umbilical", "Mesodermo"],
            correcta: 3,
            explicacion: "El mesodermo es una capa germinal, no un anexo."
        }
    ],

    // ------------------ HISTOLOGÍA ------------------
    tipos_musculo: [
        {
            tipo: "seleccion",
            pregunta: "¿Cuál músculo presenta estriaciones y es involuntario?",
            opciones: ["Liso", "Esquelético", "Cardíaco", "Ninguno"],
            correcta: 2,
            explicacion: "El músculo cardíaco es estriado e involuntario."
        }
    ],

    // ------------------ BIOLOGÍA MOLECULAR ------------------
    polimorfismo_adn: [
        {
            tipo: "abierta",
            pregunta: "Define polimorfismo de ADN.",
            respuesta: "variación del ADN entre individuos",
            explicacion: "Los polimorfismos son diferencias estables en la secuencia genética."
        }
    ],

    crispr: [
        {
            tipo: "seleccion",
            pregunta: "CRISPR-Cas9 se utiliza principalmente para:",
            opciones: ["Medir proteínas", "Modificar genes", "Detectar virus", "Replicar ADN"],
            correcta: 1,
            explicacion: "CRISPR permite edición genética dirigida."
        }
    ]
};

// =============================
// VARIABLES DE CONTROL
// =============================
let preguntasSeleccionadas = [];
let preguntasUsadas = new Set(); // Para evitar repeticiones
let preguntasDisponibles = []; // Pool de preguntas disponibles
let indiceActual = 0;
let respuestasUsuario = [];
let modoActual = "practica";
let tiempoRestante = 0;
let timer = null;
let nivelActual = 1; // Nivel inicial (1 = básico, 2 = intermedio, 3 = avanzado)
let aciertosConsecutivos = 0; // Contador de aciertos seguidos

// Mapeo de temas a términos de búsqueda de imágenes y URLs directas
const terminosImagenes = {
    sistema_oseo: "human skeleton bones anatomy",
    sistema_articular: "joint articulation anatomy",
    sistema_muscular: "human muscles anatomy",
    placa_neuromuscular: "neuromuscular junction synapse",
    sentidos: "sensory receptors anatomy",
    motoneuronas: "motor neurons nervous system",
    cerebelo: "cerebellum brain anatomy",
    anexos_embrionarios: "embryonic development placenta",
    tipos_musculo: "muscle tissue types histology",
    polimorfismo_adn: "DNA polymorphism genetics",
    crispr: "CRISPR gene editing"
};

// URLs de imágenes médicas de dominio público como fallback
const imagenesFallback = {
    sistema_oseo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
    sistema_articular: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop",
    sistema_muscular: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=500&h=300&fit=crop",
    placa_neuromuscular: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
    sentidos: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
    motoneuronas: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
    cerebelo: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
    anexos_embrionarios: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
    tipos_musculo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
    polimorfismo_adn: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
    crispr: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop"
};

// =============================
// FUNCIÓN: INICIAR EXAMEN
// =============================
iniciarBtn.addEventListener("click", async () => {
    const tema = selectEspecialidad.value;
    modoActual = selectModo.value;

    if (tema === "") {
        alert("Selecciona una especialidad");
        return;
    }

    // Reiniciar variables
    nivelActual = 1;
    aciertosConsecutivos = 0;
    preguntasUsadas.clear();
    indiceActual = 0;
    respuestasUsuario = [];
    
    // Cargar preguntas locales y de internet
    await cargarPreguntas(tema);
    
    // Seleccionar preguntas únicas sin repetición
    seleccionarPreguntasUnicas();

    mostrarExamen();
    mostrarPregunta();
});

// Función para cargar preguntas (locales + internet)
async function cargarPreguntas(tema) {
    // Preguntas locales
    const preguntasLocales = preguntas[tema] || [];
    
    // Intentar obtener preguntas de internet
    let preguntasInternet = [];
    try {
        preguntasInternet = await obtenerPreguntasDeInternet(tema, nivelActual);
    } catch (error) {
        console.warn("No se pudieron cargar preguntas de internet:", error);
    }
    
    // Combinar preguntas locales e internet
    preguntasDisponibles = [...preguntasLocales, ...preguntasInternet];
    
    // Mezclar todas las preguntas
    preguntasDisponibles = mezclarArray(preguntasDisponibles);
}

// Función para obtener preguntas de internet
async function obtenerPreguntasDeInternet(tema, nivel) {
    const termino = terminosImagenes[tema] || tema.replace(/_/g, " ");
    const niveles = ["básico", "intermedio", "avanzado"];
    const nivelTexto = niveles[nivel - 1] || "básico";
    
    // Generar preguntas dinámicamente basadas en el tema
    const preguntasGeneradas = generarPreguntasDinamicas(tema, nivelTexto);
    
    return preguntasGeneradas;
}

// Función para generar preguntas dinámicamente basadas en el tema
function generarPreguntasDinamicas(tema, nivel) {
    const preguntas = [];
    const termino = terminosImagenes[tema] || tema.replace(/_/g, " ");
    const nivelNum = nivel === "básico" ? 1 : nivel === "intermedio" ? 2 : 3;
    
    // Templates de preguntas según tema y nivel
    const templates = {
        sistema_oseo: {
            basico: [
                {
                    tipo: "seleccion",
                    pregunta: `¿Cuál es la función principal del sistema óseo?`,
                    opciones: ["Soporte estructural", "Producción de energía", "Filtración de sangre", "Digestión"],
                    correcta: 0,
                    explicacion: "El sistema óseo proporciona soporte estructural al cuerpo.",
                    nivel: nivelNum
                }
            ],
            intermedio: [
                {
                    tipo: "seleccion",
                    pregunta: `¿Qué células son responsables de la formación ósea?`,
                    opciones: ["Osteoclastos", "Osteoblastos", "Osteocitos", "Condrocitos"],
                    correcta: 1,
                    explicacion: "Los osteoblastos son células formadoras de hueso.",
                    nivel: nivelNum
                }
            ],
            avanzado: [
                {
                    tipo: "abierta",
                    pregunta: `Explica el proceso de remodelado óseo.`,
                    respuesta: "remodelado óseo osteoclastos osteoblastos",
                    explicacion: "El remodelado óseo involucra la reabsorción por osteoclastos y formación por osteoblastos.",
                    nivel: nivelNum
                }
            ]
        },
        sistema_articular: {
            basico: [
                {
                    tipo: "seleccion",
                    pregunta: `¿Qué tipo de movimiento permite una articulación sinovial?`,
                    opciones: ["Flexión y extensión", "Sin movimiento", "Solo rotación", "Ninguno"],
                    correcta: 0,
                    explicacion: "Las articulaciones sinoviales permiten movimientos amplios como flexión y extensión.",
                    nivel: nivelNum
                }
            ],
            intermedio: [
                {
                    tipo: "seleccion",
                    pregunta: `¿Qué componente del líquido sinovial reduce la fricción?`,
                    opciones: ["Ácido hialurónico", "Colágeno", "Elastina", "Queratina"],
                    correcta: 0,
                    explicacion: "El ácido hialurónico en el líquido sinovial actúa como lubricante.",
                    nivel: nivelNum
                }
            ],
            avanzado: [
                {
                    tipo: "abierta",
                    pregunta: `Describe la biomecánica de una articulación en bisagra.`,
                    respuesta: "movimiento uniaxial flexión extensión",
                    explicacion: "Las articulaciones en bisagra permiten movimiento en un solo plano (flexión-extensión).",
                    nivel: nivelNum
                }
            ]
        },
        sistema_muscular: {
            basico: [
                {
                    tipo: "seleccion",
                    pregunta: `¿Cuál es el componente principal del músculo esquelético?`,
                    opciones: ["Fibras musculares", "Células nerviosas", "Tejido adiposo", "Cartílago"],
                    correcta: 0,
                    explicacion: "El músculo esquelético está compuesto principalmente por fibras musculares.",
                    nivel: nivelNum
                }
            ],
            intermedio: [
                {
                    tipo: "seleccion",
                    pregunta: `¿Qué iones son esenciales para la contracción muscular?`,
                    opciones: ["Sodio y potasio", "Calcio y magnesio", "Calcio", "Hierro"],
                    correcta: 2,
                    explicacion: "El calcio es esencial para la contracción muscular al unirse a la troponina.",
                    nivel: nivelNum
                }
            ],
            avanzado: [
                {
                    tipo: "abierta",
                    pregunta: `Explica el mecanismo de deslizamiento de filamentos en la contracción muscular.`,
                    respuesta: "actina miosina deslizamiento sarcómero",
                    explicacion: "La contracción ocurre por deslizamiento de filamentos de actina sobre miosina en el sarcómero.",
                    nivel: nivelNum
                }
            ]
        }
    };
    
    // Retornar preguntas según tema y nivel
    if (templates[tema] && templates[tema][nivel]) {
        return templates[tema][nivel];
    }
    
    // Preguntas genéricas para cualquier tema
    const preguntasGenericas = {
        basico: [
            {
                tipo: "seleccion",
                pregunta: `¿Cuál es un aspecto importante del ${termino}?`,
                opciones: ["Su estructura", "Su función", "Su ubicación", "Todas las anteriores"],
                correcta: 3,
                explicacion: `El ${termino} tiene múltiples aspectos importantes.`,
                nivel: nivelNum
            }
        ],
        intermedio: [
            {
                tipo: "seleccion",
                pregunta: `¿Qué característica distingue al ${termino}?`,
                opciones: ["Su complejidad", "Su función específica", "Su localización", "Todas las anteriores"],
                correcta: 3,
                explicacion: `El ${termino} se caracteriza por múltiples aspectos.`,
                nivel: nivelNum
            }
        ],
        avanzado: [
            {
                tipo: "abierta",
                pregunta: `Explica la importancia clínica del ${termino}.`,
                respuesta: "importante clínico",
                explicacion: `El ${termino} tiene relevancia clínica significativa.`,
                nivel: nivelNum
            }
        ]
    };
    
    return preguntasGenericas[nivel] || preguntasGenericas.basico;
}

// Función para seleccionar preguntas únicas sin repetición
function seleccionarPreguntasUnicas() {
    const maxPreguntas = 15;
    preguntasSeleccionadas = [];
    
    // Crear un mapa de preguntas únicas por texto
    const preguntasUnicas = new Map();
    preguntasDisponibles.forEach((p, index) => {
        const preguntaTexto = p.pregunta.trim().toLowerCase();
        if (!preguntasUnicas.has(preguntaTexto)) {
            preguntasUnicas.set(preguntaTexto, p);
        }
    });
    
    // Convertir a array y filtrar las ya usadas
    const disponibles = Array.from(preguntasUnicas.values()).filter((p) => {
        const preguntaId = p.pregunta.trim().toLowerCase();
        return !preguntasUsadas.has(preguntaId);
    });
    
    // Si no hay suficientes preguntas nuevas, reiniciar el set
    if (disponibles.length < maxPreguntas) {
        preguntasUsadas.clear();
        disponibles.push(...Array.from(preguntasUnicas.values()));
    }
    
    // Mezclar y seleccionar preguntas únicas
    const mezcladas = mezclarArray(disponibles);
    
    for (let i = 0; i < Math.min(maxPreguntas, mezcladas.length); i++) {
        const pregunta = mezcladas[i];
        const preguntaId = pregunta.pregunta.trim().toLowerCase();
        
        // Verificar que no esté ya en las seleccionadas
        const yaSeleccionada = preguntasSeleccionadas.some(p => 
            p.pregunta.trim().toLowerCase() === preguntaId
        );
        
        if (!yaSeleccionada) {
            preguntasSeleccionadas.push(pregunta);
            preguntasUsadas.add(preguntaId);
        }
    }
    
    // Mezclar las preguntas seleccionadas una vez más
    preguntasSeleccionadas = mezclarArray(preguntasSeleccionadas);
}

// Función para mezclar array (algoritmo Fisher-Yates)
function mezclarArray(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// =============================
// MOSTRAR ÁREA DE EXAMEN
// =============================
function mostrarExamen() {
    examenActual.classList.remove("hidden");
    resultadosBox.classList.add("hidden");

    if (modoActual === "examen") {
        tiempoRestante = 90; // 90 segundos por ejemplo
        examenTiempo.classList.remove("hidden");
        iniciarTimer();
    } else {
        examenTiempo.classList.add("hidden");
    }
}

// =============================
// TIMER PARA MODO EXAMEN
// =============================
function iniciarTimer() {
    timer = setInterval(() => {
        examenTiempo.textContent = `Tiempo: ${tiempoRestante}s`;
        tiempoRestante--;

        if (tiempoRestante < 0) {
            clearInterval(timer);
            finalizarExamen();
        }
    }, 1000);
}

// =============================
// MOSTRAR PREGUNTA
// =============================
async function mostrarPregunta() {
    retroBox.classList.add("hidden");
    retroBox.textContent = "";

    const p = preguntasSeleccionadas[indiceActual];
    preguntaNum.textContent = `Pregunta ${indiceActual + 1} de ${preguntasSeleccionadas.length} | Nivel: ${nivelActual === 1 ? 'Básico' : nivelActual === 2 ? 'Intermedio' : 'Avanzado'}`;

    let html = `<h3 class="pregunta-text">${p.pregunta}</h3>`;

    // Agregar imagen en modo visual (práctica) - SIEMPRE mostrar imagen
    if (modoActual === "practica") {
        let imagenUrl = null;
        const tema = selectEspecialidad.value;
        const termino = terminosImagenes[tema] || tema.replace(/_/g, " ");
        
        if (p.imagen) {
            imagenUrl = p.imagen;
        } else {
            // Buscar imagen relacionada al tema
            imagenUrl = obtenerImagenInternet(termino, tema);
        }
        
        // Siempre mostrar una imagen en modo visual
        const preguntaCorta = p.pregunta.substring(0, 25).replace(/[^a-zA-Z0-9\s]/g, '');
        const placeholderUrl = `https://via.placeholder.com/500x300/2563eb/ffffff?text=${encodeURIComponent(preguntaCorta)}`;
        
        html += `<div style="text-align: center; margin: 1.5rem 0;">
            <img src="${imagenUrl}" 
                 alt="Imagen relacionada: ${termino}" 
                 class="pregunta-imagen" 
                 onerror="this.onerror=null; this.src='${placeholderUrl}'; this.alt='Imagen placeholder';"
                 loading="lazy"
                 style="max-width: 100%; height: auto; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); cursor: pointer;"
                 onclick="window.open('https://www.google.com/search?tbm=isch&q=${encodeURIComponent(termino + ' medical')}', '_blank')"
                 title="Haz clic para buscar más imágenes">
            <p style="margin-top: 0.5rem; color: #666; font-size: 0.9rem;">
                💡 Haz clic en la imagen para buscar más recursos visuales
            </p>
        </div>`;
    }

    if (p.tipo === "seleccion") {
        html += `<ul class="opciones-list">`;
        p.opciones.forEach((op, i) => {
            html += `
                <li class="opcion-item" onclick="seleccionarOpcion(${i})">
                    <label style="cursor: pointer; display: flex; align-items: center; gap: 0.5rem;">
                        <input type="radio" name="respuesta" value="${i}">
                        ${op}
                    </label>
                </li>
            `;
        });
        html += `</ul>`;
    }

    if (p.tipo === "abierta") {
        html += `
            <textarea id="respuesta-abierta" placeholder="Escribe tu respuesta..." rows="4" class="respuesta-input"></textarea>
        `;
    }

    preguntaContainer.innerHTML = html;

    actualizarBotones();
}

// Función para obtener imagen de internet
function obtenerImagenInternet(termino, tema) {
    try {
        // Primero intentar con imagen fallback específica del tema
        if (tema && imagenesFallback[tema]) {
            return imagenesFallback[tema];
        }
        
        const query = encodeURIComponent(termino + " medical anatomy");
        
        // Usar Unsplash Source API con timestamp para evitar caché
        const timestamp = Date.now();
        return `https://source.unsplash.com/featured/500x300/?${query}&sig=${timestamp}`;
    } catch (error) {
        console.warn("Error obteniendo imagen:", error);
        // Retornar placeholder como último recurso
        return `https://via.placeholder.com/500x300/2563eb/ffffff?text=${encodeURIComponent(termino.substring(0, 20))}`;
    }
}

// Función para seleccionar opción
function seleccionarOpcion(index) {
    const radios = document.querySelectorAll('input[name="respuesta"]');
    radios[index].checked = true;
    
    // Actualizar estilo visual
    document.querySelectorAll('.opcion-item').forEach((item, i) => {
        item.classList.toggle('selected', i === index);
    });
}

// =============================
// NAVEGACIÓN ENTRE PREGUNTAS
// =============================
siguienteBtn.addEventListener("click", async () => {
    await evaluarPregunta();
    if (indiceActual < preguntasSeleccionadas.length - 1) {
        indiceActual++;
        await mostrarPregunta();
    } else {
        finalizarBtn.style.display = "block";
        siguienteBtn.style.display = "none";
    }
});

anteriorBtn.addEventListener("click", () => {
    if (indiceActual > 0) {
        indiceActual--;
        mostrarPregunta();
    }
});

finalizarBtn.addEventListener("click", finalizarExamen);

// =============================
// EVALUAR PREGUNTA
// =============================
async function evaluarPregunta() {
    const p = preguntasSeleccionadas[indiceActual];
    let correcta = false;

    if (p.tipo === "seleccion") {
        const seleccionada = document.querySelector("input[name='respuesta']:checked");
        if (!seleccionada) {
            alert("Selecciona una respuesta");
            return;
        }

        correcta = parseInt(seleccionada.value) === p.correcta;
    }

    if (p.tipo === "abierta") {
        let texto = document.getElementById("respuesta-abierta").value.trim().toLowerCase();
        correcta = texto.includes(p.respuesta);
    }

    respuestasUsuario[indiceActual] = correcta;

    retroBox.classList.remove("hidden");
    retroBox.classList.remove("correcto", "incorrecto");

    if (correcta) {
        aciertosConsecutivos++;
        
        // Subir de nivel cada 2 aciertos consecutivos
        if (aciertosConsecutivos >= 2 && nivelActual < 3) {
            nivelActual++;
            aciertosConsecutivos = 0; // Reiniciar contador
            
            // Cargar nuevas preguntas del nivel superior
            const tema = selectEspecialidad.value;
            const nuevasPreguntas = await obtenerPreguntasDeInternet(tema, nivelActual);
            preguntasDisponibles.push(...nuevasPreguntas);
            preguntasDisponibles = mezclarArray(preguntasDisponibles);
            
            retroBox.innerHTML = `✔ <strong>¡Correcto!</strong> ${p.explicacion}<br>
                <span style="color: #27ae60; font-weight: 600; margin-top: 0.5rem; display: block;">
                    🎉 ¡Subiste al nivel ${nivelActual === 2 ? 'Intermedio' : nivelActual === 3 ? 'Avanzado' : 'Básico'}!
                </span>`;
        } else {
            retroBox.textContent = "✔ Correcto. " + p.explicacion;
        }
        
        retroBox.classList.add("correcto");
    } else {
        // Reiniciar contador de aciertos si falla
        aciertosConsecutivos = 0;
        
        // Si falla mucho, bajar de nivel (opcional)
        if (nivelActual > 1 && respuestasUsuario.filter(r => r === false).length > 3) {
            nivelActual = Math.max(1, nivelActual - 1);
            retroBox.innerHTML = `✘ Incorrecto. ${p.explicacion}<br>
                <span style="color: #e74c3c; font-size: 0.9em; margin-top: 0.5rem; display: block;">
                    Nivel ajustado a: ${nivelActual === 1 ? 'Básico' : nivelActual === 2 ? 'Intermedio' : 'Avanzado'}
                </span>`;
        } else {
            retroBox.textContent = "✘ Incorrecto. " + p.explicacion;
        }
        
        retroBox.classList.add("incorrecto");
    }
    
    // Mostrar nivel actual
    preguntaNum.textContent = `Pregunta ${indiceActual + 1} de ${preguntasSeleccionadas.length} | Nivel: ${nivelActual === 1 ? 'Básico' : nivelActual === 2 ? 'Intermedio' : 'Avanzado'}`;
}

// =============================
// FINALIZAR EXAMEN
// =============================
function finalizarExamen() {
    clearInterval(timer);

    examenActual.classList.add("hidden");
    resultadosBox.classList.remove("hidden");

    let correctas = respuestasUsuario.filter(r => r).length;
    let total = preguntasSeleccionadas.length;
    let porcentaje = Math.round((correctas / total) * 100);

    resultadosContenido.innerHTML = `
        <p><strong>Aciertos:</strong> ${correctas} / ${total}</p>
        <p><strong>Porcentaje:</strong> ${porcentaje}%</p>
        <p>${porcentaje >= 70 ? "✔ ¡Aprobado!" : "✘ Reprobado"}</p>
    `;
}

// =============================
// CONTROL DE BOTONES
// =============================
function actualizarBotones() {
    anteriorBtn.style.display = indiceActual === 0 ? "none" : "inline-block";
    siguienteBtn.style.display = "inline-block";
    finalizarBtn.style.display = "none";
}
