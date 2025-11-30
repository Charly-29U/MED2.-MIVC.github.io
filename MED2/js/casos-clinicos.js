
// ===============================
// BASE DE DATOS DE CASOS CLÍNICOS
// ===============================

const casosMedicos = {
    anatomia: {
        nombre: "Anatomía",
        niveles: {
            basico: [
                {
                    caso: "Paciente con dolor en la cadera al caminar. Sospecha de lesión en la articulación coxofemoral.",
                    preguntas: [
                        {
                            pregunta: "¿Qué huesos forman la articulación coxofemoral?",
                            estudiante: "El fémur y el acetábulo de la pelvis.",
                        }
                    ]
                }
            ],
            intermedio: [
                {
                    caso: "Paciente con limitación de la abducción del brazo. Se sospecha lesión del manguito rotador.",
                    preguntas: [
                        {
                            pregunta: "¿Qué músculo es el principal abductor del brazo?",
                            estudiante: "El músculo supraespinoso."
                        }
                    ]
                }
            ],
            avanzado: [
                {
                    caso: "Trauma torácico con fractura de múltiples costillas. Se sospecha flail chest.",
                    preguntas: [
                        {
                            pregunta: "¿Qué estructura ósea proporciona estabilidad a la caja torácica?",
                            estudiante: "Los arcos costales articulados con esternón y columna."
                        }
                    ]
                }
            ]
        }
    },

    fisiologia: {
        nombre: "Fisiología",
        niveles: {
            basico: [
                {
                    caso: "Paciente con fatiga muscular luego de ejercicio excesivo.",
                    preguntas: [
                        {
                            pregunta: "¿Qué neurotransmisor actúa en la placa neuromuscular?",
                            estudiante: "La acetilcolina."
                        }
                    ]
                }
            ],
            intermedio: [
                {
                    caso: "Paciente con temblor al realizar movimientos voluntarios. Sospecha de lesión cerebelosa.",
                    preguntas: [
                        {
                            pregunta: "¿Qué función principal tiene el cerebelo?",
                            estudiante: "Coordinar los movimientos voluntarios."
                        }
                    ]
                }
            ],
            avanzado: [
                {
                    caso: "Paciente con somnolencia extrema y ciclos sueño–vigilia alterados.",
                    preguntas: [
                        {
                            pregunta: "¿Qué estructura regula la actividad eléctrica cortical relacionada con el sueño?",
                            estudiante: "El hipotálamo y el núcleo supraquiasmático."
                        }
                    ]
                }
            ]
        }
    },

    embriologia: {
        nombre: "Embriología",
        niveles: {
            basico: [
                {
                    caso: "Feto con bajo intercambio gaseoso sospechando malformación placentaria.",
                    preguntas: [
                        {
                            pregunta: "¿Qué anexo embrionario realiza el intercambio gaseoso?",
                            estudiante: "La placenta."
                        }
                    ]
                }
            ],
            intermedio: [
                {
                    caso: "Evaluación de líquido amniótico alterado.",
                    preguntas: [
                        {
                            pregunta: "¿Qué estructura produce el líquido amniótico principalmente?",
                            estudiante: "El epitelio del amnios."
                        }
                    ]
                }
            ],
            avanzado: [
                {
                    caso: "Evaluación ecográfica de flujo placentario anómalo.",
                    preguntas: [
                        {
                            pregunta: "¿Qué parte del corion forma la placenta funcional?",
                            estudiante: "El corion frondoso."
                        }
                    ]
                }
            ]
        }
    },

    histologia: {
        nombre: "Histología",
        niveles: {
            basico: [
                {
                    caso: "Paciente con debilidad muscular generalizada.",
                    preguntas: [
                        {
                            pregunta: "¿Qué tipo de músculo permite el movimiento voluntario?",
                            estudiante: "El músculo esquelético."
                        }
                    ]
                }
            ],
            intermedio: [
                {
                    caso: "Biopsia muscular muestra fibras desorganizadas.",
                    preguntas: [
                        {
                            pregunta: "¿Qué tipo de músculo posee estriaciones?",
                            estudiante: "El músculo esquelético y cardíaco."
                        }
                    ]
                }
            ],
            avanzado: [
                {
                    caso: "Estudio molecular revela alteración de proteínas contractiles.",
                    preguntas: [
                        {
                            pregunta: "¿Qué estructura del sarcómero se afecta en la distrofia muscular?",
                            estudiante: "Las proteínas de anclaje como la distrofina."
                        }
                    ]
                }
            ]
        }
    },

    biologia_molecular: {
        nombre: "Biología molecular",
        niveles: {
            basico: [
                {
                    caso: "Estudio de ADN para identificación biológica.",
                    preguntas: [
                        {
                            pregunta: "¿Qué es la huella genética?",
                            estudiante: "Un patrón único de ADN usado para identificar personas."
                        }
                    ]
                }
            ],
            intermedio: [
                {
                    caso: "Evaluación de silenciamiento génico experimental.",
                    preguntas: [
                        {
                            pregunta: "¿Qué molécula participa en el silenciamiento genético?",
                            estudiante: "El microARN."
                        }
                    ]
                }
            ],
            avanzado: [
                {
                    caso: "Análisis clínico con edición genética para enfermedad hereditaria.",
                    preguntas: [
                        {
                            pregunta: "¿Cuál es la importancia del sistema CRISPR en medicina?",
                            estudiante: "Permite editar genes para corregir mutaciones."
                        }
                    ]
                }
            ]
        }
    }
};



// ===================================
// LLENAR SELECTOR DE ESPECIALIDADES
// ===================================

const selectEspecialidad = document.getElementById("especialidad-select");
const selectNivel = document.getElementById("nivel-select");
const contenedorCaso = document.getElementById("caso-actual");

document.addEventListener('DOMContentLoaded', function() {
    // Llenar especialidades
    Object.keys(casosMedicos).forEach(key => {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = casosMedicos[key].nombre;
        selectEspecialidad.appendChild(option);
    });
});


// ===================================
// EVENTOS
// ===================================

selectEspecialidad.addEventListener("change", cargarCaso);
selectNivel.addEventListener("change", cargarCaso);


// ===================================
// CARGAR CASO CLÍNICO
// ===================================

function cargarCaso() {
    const esp = selectEspecialidad.value;
    const nivel = selectNivel.value;

    if (!esp) {
        contenedorCaso.innerHTML = `<p class="placeholder">Selecciona una especialidad para comenzar</p>`;
        return;
    }

    const casos = casosMedicos[esp].niveles[nivel];

    // Elegir un caso aleatorio
    const casoAleatorio = casos[Math.floor(Math.random() * casos.length)];

    mostrarCaso(casoAleatorio);
}



// ===================================
// MOSTRAR EL CASO
// ===================================

function mostrarCaso(caso) {
    // Limpiar contenedor
    contenedorCaso.innerHTML = '';
    
    // Crear contenedor principal
    const casoDetalle = document.createElement('div');
    casoDetalle.className = 'caso-detalle';
    
    // Título del caso
    const titulo = document.createElement('h3');
    titulo.className = 'caso-titulo';
    titulo.textContent = '📋 Caso Clínico';
    casoDetalle.appendChild(titulo);
    
    // Descripción del caso
    const descripcion = document.createElement('div');
    descripcion.className = 'caso-descripcion';
    descripcion.textContent = caso.caso;
    casoDetalle.appendChild(descripcion);
    
    // Título de preguntas
    const preguntasTitulo = document.createElement('h4');
    preguntasTitulo.className = 'preguntas-titulo';
    preguntasTitulo.textContent = '❓ Preguntas';
    casoDetalle.appendChild(preguntasTitulo);
    
    // Crear cada pregunta
    caso.preguntas.forEach((p, index) => {
        const respuestaEsperada = p.estudiante || p.respuestaEsperada || '';
        const palabrasClave = respuestaEsperada.toLowerCase().split(/\s+/).filter(w => w.length > 3);
        
        // Contenedor de pregunta
        const preguntaBox = document.createElement('div');
        preguntaBox.className = 'pregunta-box';
        
        // Texto de la pregunta
        const preguntaTexto = document.createElement('p');
        preguntaTexto.className = 'pregunta-texto';
        preguntaTexto.innerHTML = `<strong>${p.pregunta}</strong>`;
        preguntaBox.appendChild(preguntaTexto);
        
        // Área de respuesta
        const respuestaArea = document.createElement('div');
        respuestaArea.className = 'respuesta-area';
        
        // Textarea
        const textarea = document.createElement('textarea');
        textarea.id = `resp_${index}`;
        textarea.className = 'respuesta-input';
        textarea.placeholder = 'Escribe tu respuesta aquí...';
        textarea.rows = 4;
        respuestaArea.appendChild(textarea);
        
        // Botón de enviar
        const boton = document.createElement('button');
        boton.className = 'boton-responder';
        boton.type = 'button';
        boton.textContent = '✅ Enviar respuesta';
        
        // Event listener para el botón
        boton.addEventListener('click', function() {
            evaluarRespuesta(index, respuestaEsperada, palabrasClave);
        });
        
        respuestaArea.appendChild(boton);
        preguntaBox.appendChild(respuestaArea);
        
        // Área de feedback
        const feedback = document.createElement('div');
        feedback.id = `feedback_${index}`;
        feedback.className = 'resultado-caso';
        feedback.style.display = 'none';
        preguntaBox.appendChild(feedback);
        
        // Event listener para Ctrl+Enter
        textarea.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                evaluarRespuesta(index, respuestaEsperada, palabrasClave);
            }
        });
        
        casoDetalle.appendChild(preguntaBox);
    });
    
    contenedorCaso.appendChild(casoDetalle);
}



// ===================================
// EVALUAR RESPUESTA CON 70% DE ACIERTO
// ===================================

function evaluarRespuesta(index, respuestaCorrecta, respuestasValidas) {
    const respuestaInput = document.getElementById(`resp_${index}`);
    const feedback = document.getElementById(`feedback_${index}`);
    
    if (!respuestaInput || !feedback) {
        console.error('No se encontraron los elementos necesarios');
        return;
    }
    
    const respuesta = respuestaInput.value.trim();
    const respuestaLower = respuesta.toLowerCase();

    if (respuesta === "") {
        feedback.style.display = "block";
        feedback.className = "resultado-caso";
        feedback.innerHTML = `⚠️ <strong>Por favor, escribe una respuesta.</strong>`;
        feedback.style.color = "#f39c12";
        feedback.style.background = "#FFF3CD";
        feedback.style.borderLeft = "5px solid #f39c12";
        return;
    }

    // Calcular porcentaje de acierto basado en palabras clave
    let palabrasEncontradas = 0;
    let totalPalabras = respuestasValidas.length;
    
    // Si no hay palabras clave definidas, extraerlas de la respuesta correcta
    if (totalPalabras === 0 || !respuestasValidas || respuestasValidas.length === 0) {
        const respuestaCorrectaLower = respuestaCorrecta.toLowerCase();
        respuestasValidas = respuestaCorrectaLower.split(/\s+/).filter(w => w.length > 3);
        totalPalabras = respuestasValidas.length;
    }

    // Contar palabras clave encontradas en la respuesta del usuario
    if (totalPalabras > 0) {
        respuestasValidas.forEach(palabra => {
            if (palabra && palabra.length > 0) {
                const palabraLower = palabra.toLowerCase().trim();
                // Buscar la palabra completa (no como substring de otra palabra)
                const regex = new RegExp(`\\b${palabraLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
                if (regex.test(respuestaLower)) {
                    palabrasEncontradas++;
                }
            }
        });
    }

    // Calcular porcentaje de acierto
    let porcentajeAcierto = totalPalabras > 0 ? (palabrasEncontradas / totalPalabras) * 100 : 0;
    
    // También verificar similitud directa con la respuesta esperada completa
    const respuestaCorrectaLower = respuestaCorrecta.toLowerCase();
    const palabrasCorrectas = respuestaCorrectaLower.split(/\s+/).filter(w => w.length > 2);
    let coincidenciasDirectas = 0;
    
    if (palabrasCorrectas.length > 0) {
        palabrasCorrectas.forEach(palabra => {
            const palabraLower = palabra.toLowerCase().trim();
            if (respuestaLower.includes(palabraLower)) {
                coincidenciasDirectas++;
            }
        });
    }
    
    const porcentajeDirecto = palabrasCorrectas.length > 0 ? (coincidenciasDirectas / palabrasCorrectas.length) * 100 : 0;
    
    // Usar el mayor porcentaje entre palabras clave y similitud directa
    porcentajeAcierto = Math.max(porcentajeAcierto, porcentajeDirecto);
    
    // Aplicar el umbral del 70% - LA RESPUESTA ES VÁLIDA SOLO SI >= 70%
    const esValida = porcentajeAcierto >= 70;

    feedback.style.display = "block";

    if (esValida) {
        // RESPUESTA CORRECTA (>= 70%)
        feedback.className = "resultado-caso correcto";
        feedback.innerHTML = `
            ✅ <strong>¡Correcto! Respuesta válida</strong><br>
            Porcentaje de acierto: <strong>${porcentajeAcierto.toFixed(1)}%</strong> (≥ 70%)<br>
            Palabras clave encontradas: ${palabrasEncontradas} de ${totalPalabras}<br>
            <span style="font-size: 0.9em; color: #27ae60; margin-top: 0.5rem; display: block;">
                Excelente, has comprendido el concepto correctamente.
            </span>
        `;
    } else {
        // RESPUESTA INCORRECTA (< 70%)
        feedback.className = "resultado-caso incorrecto";
        const palabrasClaveTexto = respuestasValidas.length > 0 ? respuestasValidas.slice(0, 5).join(', ') : 'conceptos relacionados';
        const faltante = (70 - porcentajeAcierto).toFixed(1);
        feedback.innerHTML = `
            ❌ <strong>Respuesta no válida</strong><br>
            Porcentaje de acierto: <strong>${porcentajeAcierto.toFixed(1)}%</strong> (requiere ≥ 70%)<br>
            Te faltan <strong>${faltante}%</strong> para que la respuesta sea válida<br>
            Palabras clave encontradas: ${palabrasEncontradas} de ${totalPalabras}<br><br>
            <strong>Tu respuesta:</strong> "${respuesta}"<br>
            <strong>Respuesta esperada:</strong> "${respuestaCorrecta}"<br><br>
            <span style="font-size: 0.9em; color: #e74c3c;">
                💡 Intenta incluir más conceptos clave como: ${palabrasClaveTexto}
            </span>
        `;
    }
    
    // Scroll suave al feedback
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
