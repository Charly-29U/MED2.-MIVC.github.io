/* chatbot.js
   Chatbot médico completo - responde SOLO al tema preguntado.
   Modos: 'paciente' (simple) / 'estudiante' (técnico).
   Búsqueda en internet para información actualizada.
   Voz TTS, memoria de chat, fallback con imágenes/enlaces.
   NOTA: herramienta educativa — no sustituye consejo médico.
*/

/* -----------------------
   CONFIG: voz (TTS)
   ----------------------- */
const synth = window.speechSynthesis;
let vozActiva = true;
function hablar(texto) {
  try {
    if (!vozActiva) return;
    const utt = new SpeechSynthesisUtterance(stripTags(texto));
    utt.lang = "es-ES";
    synth.cancel();
    synth.speak(utt);
  } catch (e) { console.warn("TTS no disponible", e); }
}

/* -----------------------
   UTILIDADES
   ----------------------- */
function stripTags(html) {
  return html.replace(/<[^>]*>?/gm, '');
}
function escapeHtml(s){ return s
  .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

/* -----------------------
   MEMORIA DEL CHAT
   ----------------------- */
const memoria = [];
function guardarMemoria(pregunta, respuesta) {
  memoria.push({ pregunta, respuesta, fecha: new Date().toISOString() });
  if (memoria.length > 100) memoria.shift();
}

/* -----------------------
   BÚSQUEDA EN INTERNET - MÚLTIPLES PLATAFORMAS
   ----------------------- */
async function buscarEnInternet(consulta) {
  const query = encodeURIComponent(consulta + " medicina");
  let resultados = [];
  
  // 1. Intentar Wikipedia API (gratuita, sin key)
  try {
    const wikiUrl = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(consulta)}`;
    const wikiResponse = await fetch(wikiUrl, { mode: 'cors' });
    if (wikiResponse.ok) {
      const wikiData = await wikiResponse.json();
      if (wikiData.extract) {
        resultados.push({
          fuente: "Wikipedia",
          contenido: wikiData.extract.substring(0, 500) + "..."
        });
      }
    }
  } catch (e) {
    console.log("Wikipedia no disponible");
  }
  
  // 2. Intentar DuckDuckGo Instant Answer
  try {
    const ddgUrl = `https://api.duckduckgo.com/?q=${query}&format=json&no_html=1&skip_disambig=1`;
    const ddgResponse = await fetch(ddgUrl, { mode: 'cors' });
    if (ddgResponse.ok) {
      const ddgData = await ddgResponse.json();
      if (ddgData.AbstractText) {
        resultados.push({
          fuente: "DuckDuckGo",
          contenido: ddgData.AbstractText
        });
      }
      if (ddgData.Answer) {
        resultados.push({
          fuente: "DuckDuckGo",
          contenido: ddgData.Answer
        });
      }
    }
  } catch (e) {
    console.log("DuckDuckGo no disponible");
  }
  
  // 3. Usar API de búsqueda médica (MedlinePlus - requiere proxy o CORS)
  try {
    // MedlinePlus tiene API pero requiere configuración especial
    // Por ahora usamos enlaces directos
  } catch (e) {
    console.log("MedlinePlus no disponible");
  }
  
  // Retornar el primer resultado encontrado o null
  if (resultados.length > 0) {
    return resultados.map(r => `<strong>${r.fuente}:</strong> ${r.contenido}`).join('<br><br>');
  }
  
  return null;
}

function generarEnlacesBusqueda(consulta) {
  const q = encodeURIComponent(consulta + " medicina");
  const qEsp = encodeURIComponent(consulta);
  return `
    <div style="margin-top: 15px; padding: 15px; background: linear-gradient(135deg, #f0f9ff, #e0e7ff); border-radius: 8px; border-left: 4px solid #2563eb;">
      <strong>🔍 Plataformas médicas y recursos adicionales:</strong><br><br>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-top: 10px;">
        <a target="_blank" href="https://www.google.com/search?q=${q}" style="color: #2563eb; text-decoration: none; padding: 8px; background: white; border-radius: 5px; display: block;">
          🔎 Google
        </a>
        <a target="_blank" href="https://scholar.google.com/scholar?q=${q}" style="color: #2563eb; text-decoration: none; padding: 8px; background: white; border-radius: 5px; display: block;">
          📚 Google Scholar
        </a>
        <a target="_blank" href="https://pubmed.ncbi.nlm.nih.gov/?term=${q}" style="color: #2563eb; text-decoration: none; padding: 8px; background: white; border-radius: 5px; display: block;">
          🏥 PubMed
        </a>
        <a target="_blank" href="https://medlineplus.gov/search/?query=${qEsp}" style="color: #2563eb; text-decoration: none; padding: 8px; background: white; border-radius: 5px; display: block;">
          💊 MedlinePlus
        </a>
        <a target="_blank" href="https://es.wikipedia.org/wiki/${qEsp}" style="color: #2563eb; text-decoration: none; padding: 8px; background: white; border-radius: 5px; display: block;">
          📖 Wikipedia
        </a>
        <a target="_blank" href="https://www.google.com/search?tbm=isch&q=${q}" style="color: #2563eb; text-decoration: none; padding: 8px; background: white; border-radius: 5px; display: block;">
          🖼️ Imágenes
        </a>
      </div>
    </div>
  `;
}

/* -----------------------
   BASE DE CONOCIMIENTO - TEMAS ESPECÍFICOS
   ----------------------- */
const KB = {

  /* ==================== ANATOMÍA ==================== */
  "sistema óseo": {
    keywords: ["sistema oseo","sistema óseo","hueso","huesos","esqueleto","óseo","tejido oseo","tejido óseo","matriz organica","matriz orgánica","matriz inorganica","matriz inorgánica","hidroxiapatita","osteoclastos","osteoblastos","remodelado oseo","remodelado óseo","medula osea","médula ósea","hematopoyesis","colageno tipo i","colágeno tipo i"],
    categoria: "Anatomía",
    paciente: `<strong>Sistema óseo</strong><br>
    Los huesos dan forma al cuerpo, lo sostienen y protegen órganos como el corazón y el cerebro. 
    También guardan minerales como el calcio y producen células de la sangre dentro de la médula ósea.`,
    estudiante: `<strong>Sistema óseo</strong><br>
    Compuesto por tejido óseo con matriz orgánica (colágeno tipo I) y matriz inorgánica (hidroxiapatita). 
    El remodelado óseo está regulado por osteoclastos (reabsorción) y osteoblastos (formación). 
    Influencia hormonal: PTH, calcitonina y vitamina D. 
    Contiene médula ósea roja (hematopoyesis) y amarilla (lípidos). 
    Clasificación morfológica: largos, cortos, planos y irregulares.`
  },

  "sistema articular": {
    keywords: ["sistema articular","articulación","articulaciones","sinovial","cartílago","articular","cartilago hialino","cartílago hialino","capsula fibrosa","cápsula fibrosa","membrana sinovial","liquido sinovial","líquido sinovial","sinartrosis","anfiartrosis","diartrosis","lubricacion","lubricación","biomecanica","biomecánica"],
    categoria: "Anatomía",
    paciente: `<strong>Sistema articular</strong><br>
    Las articulaciones unen los huesos y permiten moverse. 
    Algunas se mueven mucho (como el hombro), otras poco (como las vértebras) y otras nada (como el cráneo).`,
    estudiante: `<strong>Sistema articular</strong><br>
    Articulaciones sinoviales compuestas por: cartílago hialino, cápsula fibrosa, membrana sinovial y líquido sinovial. 
    Clasificación estructural: fibrosas, cartilaginosas y sinoviales. 
    Clasificación funcional: sinartrosis, anfiartrosis y diartrosis. 
    Biomecánica: lubricación limítrofe y por filtración del líquido sinovial.`
  },

  "sistema muscular": {
    keywords: ["sistema muscular","muscular","músculo","músculos","contracción","muscular","fasciculos","fascículos","fibras multinucleadas","reticulo sarcoplasmatico","retículo sarcoplásmico","calcio","ca2+","teoria de huxley","teoría de huxley","fibras oxidativas","fibras glucoliticas","fibras glucolíticas"],
    categoria: "Anatomía",
    paciente: `<strong>Sistema muscular</strong><br>
    Los músculos permiten moverte, respirar, mantenerte de pie y generar calor corporal.`,
    estudiante: `<strong>Sistema muscular</strong><br>
    Músculo esquelético organizado en fascículos con fibras multinucleadas. 
    El sarcómero contiene actina y miosina reguladas por Ca²⁺ liberado del retículo sarcoplásmico. 
    Mecanismo de deslizamiento: teoría de Huxley. 
    Tipos de fibras: I (oxidativas), IIa (mixtas), IIb (glucolíticas).`
  },

  "sarcómero": {
    keywords: ["sarcómero","sarcomero","sarcómeros","sarcomeros","actina","atina","miosina","proteínas contractiles","proteinas contractiles","micro aparato contractil","microaparato contractil","unidades contractiles","unidad contractil","aparato contractil","citoplasma del musculo","citoplasma del músculo","músculo esquelético","musculo esqueletico","fibras musculares","organizadas en patrones","organizadas en","patrones formando","micro aparato","llamado"],
    categoria: "Anatomía",
    paciente: `<strong>Sarcómero</strong><br>
    Es la unidad básica de contracción del músculo. Contiene las proteínas actina y miosina que se deslizan entre sí para producir el movimiento.`,
    estudiante: `<strong>Sarcómero</strong><br>
    El sarcómero es la unidad funcional y estructural básica del músculo esquelético. 
    Está delimitado por dos líneas Z y contiene filamentos de actina (finos) y miosina (gruesos). 
    Durante la contracción, los filamentos se deslizan (teoría del filamento deslizante de Huxley y Hanson). 
    El citoplasma del músculo esquelético contiene proteínas contractiles (actina y miosina) organizadas en patrones formando unidades del micro aparato contractil llamado <strong>sarcómero</strong>. 
    Estructura: banda A (miosina), banda I (actina), línea Z (anclaje de actina), banda H (zona central del sarcómero).`
  },

  "tejido conectivo muscular": {
    keywords: ["tejido conectivo muscular","tejido conectivo del musculo","tejido conectivo del músculo","capas de tejido conectivo","capas del musculo","capas del músculo","perimisio","endomisio","epimisio","fascículo","fasciculo","fascículos","fasciculos","fibra muscular","fibras musculares","estructura rodea","que rodea","rodea a","rodea un","rodea una","que estructura","estructura que","organiza y protege","organiza","protege","varias capas","compuesto por varias capas"],
    categoria: "Anatomía",
    paciente: `<strong>Tejido conectivo del músculo</strong><br>
    El músculo está envuelto en varias capas de tejido conectivo que lo organizan y protegen. 
    La capa más externa rodea todo el músculo, la del medio rodea grupos de fibras (fascículos), y la más interna rodea cada fibra individual.`,
    estudiante: `<strong>Tejido conectivo del músculo esquelético</strong><br>
    El músculo esquelético está compuesto por varias capas de tejido conectivo que lo organizan y protegen:<br><br>
    <strong>1. Epimisio:</strong> Capa más externa de tejido conectivo denso irregular que rodea todo el músculo.<br>
    <strong>2. Perimisio:</strong> Capa de tejido conectivo que rodea a un <strong>fascículo</strong> (grupo de fibras musculares). Contiene vasos sanguíneos y nervios de mayor calibre.<br>
    <strong>3. Endomisio:</strong> Capa más interna de tejido conectivo laxo que rodea cada fibra muscular individual. Contiene capilares y fibras nerviosas.<br><br>
    <strong>Respuesta a la pregunta:</strong> La estructura que rodea a un fascículo de fibra muscular esquelética es el <strong>perimisio</strong>.`
  },

  /* ==================== FISIOLOGÍA ==================== */
  "placa neuromuscular": {
    keywords: ["placa neuromuscular","union neuromuscular","unión neuromuscular","neuromuscular","placa","sinapsis neuromuscular","acetilcolina","receptores nicotinicos","receptores nicotínicos","despolarizacion","despolarización","miastenia gravis","lambert-eaton","anti-achr","motoneurona","na+","sodio"],
    categoria: "Fisiología",
    paciente: `<strong>Placa neuromuscular</strong><br>
    Es el lugar donde el nervio le da la orden al músculo para que se mueva. Es como un "botón de encendido".`,
    estudiante: `<strong>Placa neuromuscular</strong><br>
    Sinapsis especializada donde la motoneurona libera acetilcolina que se une a receptores nicotínicos. 
    Despolarización por entrada de Na⁺. 
    Patologías: miastenia gravis (anticuerpos anti-AChR), síndrome de Lambert-Eaton.`
  },

  "sentidos": {
    keywords: ["sentidos","vista","oido","oído","olfato","gusto","tacto","sentido","transduccion sensorial","transducción sensorial","fototransduccion","fototransducción","mecanotransduccion","mecanotransducción","quimiorrecepcion","quimiorrecepción","nocicepcion","nocicepción","propiocepcion","propiocepción","retina","oido interno","oído interno"],
    categoria: "Fisiología",
    paciente: `<strong>Sentidos</strong><br>
    Permiten ver, oír, oler, saborear y sentir el tacto. 
    Son como "sensores" que informan al cerebro lo que ocurre alrededor.`,
    estudiante: `<strong>Sentidos</strong><br>
    Transducción sensorial: conversión de estímulos físicos/químicos en señales eléctricas. 
    Fototransducción (retina), mecanotransducción (oído interno), quimiorrecepción (olfato y gusto), nocicepción y propiocepción.`
  },

  "motoneuronas superior inferior": {
    keywords: ["motoneurona","motoneuronas","motoneurona superior","motoneurona inferior","UMN","LMN","neurona motora","hiperreflexia","espasticidad","signo de babinski","babinski","atrofia","hipotonia","hipotonía","fasciculaciones","arreflexia","via corticoespinal","vía corticoespinal","decusacion piramidal","decusación piramidal","bulbo"],
    categoria: "Fisiología",
    paciente: `<strong>Motoneuronas</strong><br>
    Son "cables" que llevan órdenes del cerebro a los músculos. Hay dos tipos: superiores (del cerebro) e inferiores (de la médula).`,
    estudiante: `<strong>Motoneuronas superior e inferior</strong><br>
    <strong>Motoneurona superior (UMN):</strong> hiperreflexia, espasticidad, signo de Babinski, debilidad sin atrofia. 
    <strong>Motoneurona inferior (LMN):</strong> atrofia, hipotonía, fasciculaciones, arreflexia. 
    Vía corticoespinal: decusación piramidal en el bulbo.`
  },

  "cerebelo": {
    keywords: ["cerebelo","coordinacion","coordinación","ataxia","cerebelar","capa molecular","capa de purkinje","capa granulosa","purkinje","coordinacion motora","coordinación motora","control del tono","aprendizaje motor","dismetria","dismetría","disdiadococinesia","nistagmo"],
    categoria: "Fisiología",
    paciente: `<strong>Cerebelo</strong><br>
    Ayuda a coordinar movimientos y mantener el equilibrio. 
    Si falla, la persona puede caminar "como borracha".`,
    estudiante: `<strong>Cerebelo</strong><br>
    Capas: molecular, de Purkinje y granulosa. 
    Funciones: coordinación motora, control del tono y aprendizaje motor. 
    Síndromes: dismetría, ataxia, disdiadococinesia, nistagmo.`
  },

  "ganglios basales": {
    keywords: ["ganglios basales","caudado","putamen","globus pallidus","ganglio basal","via directa","vía directa","via indirecta","vía indirecta","parkinson","huntington","corea","distonia","distonía","deficit dopaminergico","déficit dopaminérgico","degeneracion del caudado","degeneración del caudado"],
    categoria: "Fisiología",
    paciente: `<strong>Ganglios basales</strong><br>
    Ayudan a iniciar y frenar movimientos.`,
    estudiante: `<strong>Ganglios basales</strong><br>
    Vía directa (facilita movimiento) e indirecta (inhibe movimiento). 
    Alteraciones: Parkinson (déficit dopaminérgico), Huntington (degeneración del caudado), corea, distonía.`
  },

  "actividad eléctrica cortical": {
    keywords: ["actividad electrica","actividad eléctrica","EEG","sueño","cortical","ondas cerebrales","electroencefalograma","ritmos eeg","ritmo alfa","ritmo beta","ritmo theta","ritmo delta","alfa 8-13 hz","beta 14-30 hz","theta 4-7 hz","delta","epilepsias","epilepsia"],
    categoria: "Fisiología",
    paciente: `<strong>Actividad eléctrica cerebral</strong><br>
    El cerebro produce ondas eléctricas que cambian cuando dormimos o estamos despiertos.`,
    estudiante: `<strong>Actividad eléctrica cortical</strong><br>
    Ritmos EEG: alfa (8-13 Hz, reposo), beta (14-30 Hz, alerta), theta (4-7 Hz, somnolencia), delta (<4 Hz, sueño profundo). 
    Trastornos: epilepsias, insomnio, parasomnias.`
  },

  "trastorno de sueño": {
    keywords: ["trastorno de sueño","sueño","insomnio","parasomnia","narcolepsia","apnea del sueño","apnea","hipersomnia","ritmo circadiano","gabaergico","GABAérgico","serotoninergico","serotoninérgico","orexinergico","orexinérgico","fisiopatologia del sueño","fisiopatología del sueño"],
    categoria: "Fisiología",
    paciente: `<strong>Trastornos del sueño</strong><br>
    Problemas para dormir o dormir demasiado pueden afectar la salud.`,
    estudiante: `<strong>Trastornos del sueño</strong><br>
    Clasificación: insomnio, hipersomnia, parasomnias, trastornos del ritmo circadiano. 
    Fisiopatología: alteraciones en sistemas GABAérgico, serotoninérgico y orexinérgico.`
  },

  "tipo de medicamento": {
    keywords: ["medicamento","medicamentos","farmaco","fármaco","farmacos","fármacos","droga","drogas","medicina","agonistas","antagonistas","inhibidores","canales ionicos","canales iónicos","receptores","neurotransmisores","mecanismo de accion","mecanismo de acción","via de administracion","vía de administración"],
    categoria: "Fisiología",
    paciente: `<strong>Tipos de medicamentos</strong><br>
    Hay muchos tipos: para el dolor, para infecciones, para el corazón, etc.`,
    estudiante: `<strong>Tipos de medicamentos</strong><br>
    Clasificación: por mecanismo de acción (agonistas, antagonistas, inhibidores), por sistema afectado, por vía de administración. 
    La mayoría actúan modulando canales iónicos, receptores y neurotransmisores.`
  },

  /* ==================== EMBRIOLOGÍA ==================== */
  "anexos embrionarios": {
    keywords: ["anexos embrionarios","placenta","cordon","cordón","amnio","corion","saco amniotico","saco amniótico","cordón umbilical","cordon umbilical","intercambio gaseoso","hcg","hpl","estrogenos","estrógenos","progesterona","liquido amniotico","líquido amniótico","vellosidades","alantoides","sistema urinario"],
    categoria: "Embriología",
    paciente: `<strong>Anexos embrionarios</strong><br>
    Son estructuras que protegen al bebé: placenta, cordón umbilical y saco amniótico.`,
    estudiante: `<strong>Anexos embrionarios</strong><br>
    Placenta: intercambio gaseoso, inmunológico y endocrino (hCG, hPL, estrógenos, progesterona). 
    Amnios: líquido amniótico, protección mecánica. 
    Corion: formación de vellosidades. 
    Alantoides: desarrollo temprano del sistema urinario.`
  },

  "ecología fetal": {
    keywords: ["ecologia fetal","ecología fetal","dohad","DOHaD","programacion fetal","programación fetal","origen fetal","developmental origins","nutricion materna","nutrición materna","estres","estrés","exposicion a toxicos","exposición a tóxicos","obesidad","diabetes","hta","hipertension","hipertensión","enfermedades cardiovasculares"],
    categoria: "Embriología",
    paciente: `<strong>Ecología fetal</strong><br>
    El ambiente dentro del útero afecta la salud futura del bebé.`,
    estudiante: `<strong>Ecología fetal</strong><br>
    Hipótesis DOHaD (Developmental Origins of Health and Disease): programación fetal vinculada con riesgo de obesidad, diabetes, HTA y enfermedades cardiovasculares en la adultez. 
    Factores: nutrición materna, estrés, exposición a tóxicos.`
  },

  /* ==================== HISTOLOGÍA ==================== */
  "tipos de músculo": {
    keywords: ["tipos de musculo","tipos de músculo","histologia muscular","histología muscular","musculo esqueletico","músculo esquelético","musculo cardiaco","músculo cardíaco","musculo liso","músculo liso","estriado","voluntario","multinucleado","discos intercalares","automatismo","calmodulina","contraccion lenta","contracción lenta","movimiento voluntario"],
    categoria: "Histología",
    paciente: `<strong>Tipos de músculo</strong><br>
    Hay músculo esquelético (movimiento voluntario), cardíaco (corazón) y liso (órganos internos).`,
    estudiante: `<strong>Tipos de músculo</strong><br>
    <strong>Esquelético:</strong> estriado, voluntario, multinucleado, controlado por motoneuronas. 
    <strong>Cardíaco:</strong> estriado, involuntario, discos intercalares, automatismo. 
    <strong>Liso:</strong> no estriado, involuntario, contracción lenta dependiente de calmodulina.`
  },

  "biología molecular histología": {
    keywords: ["biologia molecular","biología molecular","molecular","histologia molecular","histología molecular","inmunohistoquimica","inmunohistoquímica","hibridacion in situ","hibridación in situ","pcr en tejidos","marcadores celulares","expresion genica","expresión génica","alteraciones moleculares","tejidos"],
    categoria: "Histología",
    paciente: `<strong>Biología molecular</strong><br>
    Estudia cómo funciona el ADN, el ARN y las proteínas del cuerpo a nivel celular.`,
    estudiante: `<strong>Biología molecular en histología</strong><br>
    Técnicas: inmunohistoquímica, hibridación in situ, PCR en tejidos. 
    Permite identificar marcadores celulares, expresión génica y alteraciones moleculares en tejidos.`
  },

  "polimorfismo": {
    keywords: ["polimorfismo","poliformismo","snp","SNP","variacion genetica","variación genética","snps","indels","cnvs","CNVs","variantes asociadas","farmacogenomica","farmacogenómica","identificacion de variantes","identificación de variantes"],
    categoria: "Histología",
    paciente: `<strong>Polimorfismo</strong><br>
    Son diferencias en el ADN entre personas que pueden afectar cómo responden a medicamentos.`,
    estudiante: `<strong>Polimorfismo</strong><br>
    Variaciones en la secuencia de ADN: SNPs, indels, CNVs. 
    Aplicación en histología: identificación de variantes asociadas a enfermedades, farmacogenómica.`
  },

  "patología": {
    keywords: ["patologia","patología","enfermedad","alteracion patologica","alteración patológica","inflamacion","inflamación","necrosis","apoptosis","adaptaciones celulares","patologia general","patología general","patologia sistemica","patología sistémica","sistemas organicos","sistemas orgánicos"],
    categoria: "Histología",
    paciente: `<strong>Patología</strong><br>
    Estudio de las enfermedades y cómo afectan al cuerpo.`,
    estudiante: `<strong>Patología</strong><br>
    Estudio de las causas, mecanismos y efectos de las enfermedades. 
    Patología general: inflamación, necrosis, apoptosis, adaptaciones celulares. 
    Patología sistémica: enfermedades por sistemas orgánicos.`
  },

  /* ==================== BIOLOGÍA MOLECULAR ==================== */
  "polimorfismo de adn": {
    keywords: ["polimorfismo de adn","polimorfismo ADN","snp","SNP","poliformismo adn","variacion genetica","variación genética","single nucleotide polymorphisms","indels","cnvs","copy number variations","microsatelites","microsatélites","str","farmacogenomica","farmacogenómica","medicina personalizada","riesgo genetico","riesgo genético"],
    categoria: "Biología Molecular",
    paciente: `<strong>Polimorfismo de ADN</strong><br>
    Son pequeñas diferencias que tiene el ADN entre personas.`,
    estudiante: `<strong>Polimorfismo de ADN</strong><br>
    SNPs (Single Nucleotide Polymorphisms), indels, CNVs (Copy Number Variations) y microsatélites (STR). 
    Aplicación: farmacogenómica, medicina personalizada, identificación de riesgo genético.`
  },

  "huella genética": {
    keywords: ["huella genetica","huella genética","perfil genetico","perfil genético","adn forense","ADN forense","identificacion genetica","identificación genética","strs","short tandem repeats","pcr multiplex","electroforesis capilar","medicina forense","identificacion de restos","identificación de restos","pruebas de paternidad"],
    categoria: "Biología Molecular",
    paciente: `<strong>Huella genética</strong><br>
    Sirve para identificar personas usando su ADN, como en las pruebas de paternidad.`,
    estudiante: `<strong>Huella genética</strong><br>
    Uso de STRs (Short Tandem Repeats), PCR multiplex, electroforesis capilar. 
    Amplio uso en medicina forense, identificación de restos, pruebas de paternidad.`
  },

  "aplicación forense": {
    keywords: ["forense","ciencias forenses","medicina forense","aplicacion forense","aplicación forense","adn forense","ADN forense","ciencias de la salud forense","analisis de strs","análisis de STRs","mtdna","mtDNA","y-str","Y-STR","muestras biologicas","muestras biológicas","determinacion de parentesco","determinación de parentesco","identificacion de victimas","identificación de víctimas"],
    categoria: "Biología Molecular",
    paciente: `<strong>Aplicaciones forenses</strong><br>
    Se usa el ADN para resolver casos policiales y identificar personas.`,
    estudiante: `<strong>Aplicaciones en ciencias de la salud forense</strong><br>
    Identificación de individuos mediante análisis de STRs, mtDNA, Y-STR. 
    Análisis de muestras biológicas, determinación de parentesco, identificación de víctimas.`
  },

  "diagnóstico prenatal no invasivo": {
    keywords: ["dpni","DPNI","diagnostico prenatal","diagnóstico prenatal","nipt","NIPT","screening prenatal","cfdna fetal","cfDNA fetal","sangre materna","trisomias","trisomías","trisomia 21","trisomía 21","trisomia 18","trisomía 18","trisomia 13","trisomía 13","alteraciones cromosomicas","alteraciones cromosómicas","sensibilidad","especificidad","tecnicas invasivas","técnicas invasivas"],
    categoria: "Biología Molecular",
    paciente: `<strong>Diagnóstico prenatal no invasivo</strong><br>
    Es un examen de sangre de la mamá que detecta ADN del bebé sin riesgo.`,
    estudiante: `<strong>Diagnóstico prenatal no invasivo (DPNI/NIPT)</strong><br>
    Analiza cfDNA fetal en sangre materna. 
    Detecta trisomías 21, 18, 13 y alteraciones cromosómicas. 
    Alta sensibilidad y especificidad. Alternativa segura a técnicas invasivas.`
  },

  "técnicas de hibridación": {
    keywords: ["tecnicas de hibridacion","técnicas de hibridación","hibridacion","hibridación","fish","FISH","ish","ISH","hibridacion in situ","hibridación in situ","deteccion cromosomica","detección cromosómica","sondas fluorescentes","arnm","ARNm","oncologia","oncología","genetica clinica","genética clínica","enfermedades geneticas","enfermedades genéticas"],
    categoria: "Biología Molecular",
    paciente: `<strong>Técnicas de hibridación</strong><br>
    Permiten ver si un gen está presente o no en una muestra.`,
    estudiante: `<strong>Técnicas de hibridación</strong><br>
    <strong>FISH:</strong> detección de grandes alteraciones cromosómicas mediante sondas fluorescentes. 
    <strong>ISH:</strong> detección de ARNm en tejidos. 
    Aplicación: oncología, genética clínica, diagnóstico de enfermedades genéticas.`
  },

  "vacunas": {
    keywords: ["vacunas","vacuna","inmunizacion","inmunización","inactivadas","atenuadas","recombinantes","arn mensajero","ARN mensajero","vector viral","sistema inmunitario","memoria immunologica","memoria inmunológica","estimulacion inmunitaria","estimulación inmunitaria"],
    categoria: "Biología Molecular",
    paciente: `<strong>Vacunas</strong><br>
    Las vacunas enseñan al cuerpo a defenderse de enfermedades.`,
    estudiante: `<strong>Vacunas</strong><br>
    Tipos: inactivadas, atenuadas, recombinantes, ARN mensajero, vector viral. 
    Mecanismo: estimulación del sistema inmunitario para generar memoria inmunológica.`
  },

  "anticuerpos monoclonales policlonales": {
    keywords: ["anticuerpos monoclonales","anticuerpos policlonales","monoclonal","policlonal","anticuerpo","clon","especificidad","uso terapeutico","uso terapéutico","diagnostico clinico","diagnóstico clínico","elisa","ELISA","inmunohistoquimica","inmunohistoquímica","western blot","mayor diversidad","alta especificidad"],
    categoria: "Biología Molecular",
    paciente: `<strong>Anticuerpos</strong><br>
    Son proteínas que ayudan al cuerpo a combatir infecciones.`,
    estudiante: `<strong>Anticuerpos monoclonales y policlonales</strong><br>
    <strong>Monoclonales:</strong> producidos por un solo clon, alta especificidad, uso terapéutico y diagnóstico. 
    <strong>Policlonales:</strong> mezcla de anticuerpos, mayor diversidad. 
    Aplicación en diagnóstico clínico: ELISA, inmunohistoquímica, western blot.`
  },

  "inmunización pasiva": {
    keywords: ["inmunizacion pasiva","inmunización pasiva","suero","inmunoglobulina","ig","IG","anticuerpos pasivos","inmunoglobulinas","antitoxinas","inmunoglobulinas especificas","inmunoglobulinas específicas","profilaxis postexposicion","profilaxis postexposición","proteccion inmediata","protección inmediata","duracion limitada","duración limitada"],
    categoria: "Biología Molecular",
    paciente: `<strong>Inmunización pasiva</strong><br>
    Es recibir anticuerpos ya preparados. Protegen rápido pero duran poco tiempo.`,
    estudiante: `<strong>Uso de anticuerpos en inmunización pasiva</strong><br>
    Incluye inmunoglobulinas y anticuerpos monoclonales. 
    Aplicación: toxinas (antitoxinas), virus (inmunoglobulinas específicas), profilaxis postexposición. 
    Ventaja: protección inmediata. Desventaja: duración limitada.`
  },

  "phage display": {
    keywords: ["phage display","fago display","tecnica phage","técnica phage","seleccion por fagos","selección por fagos","fagos","peptidos","péptidos","panning","seleccion por afinidad","selección por afinidad","desarrollo terapeutico","desarrollo terapéutico","anticuerpos terapeuticos","anticuerpos terapéuticos","identificacion de ligandos","identificación de ligandos"],
    categoria: "Biología Molecular",
    paciente: `<strong>Phage Display</strong><br>
    Se usa para encontrar moléculas que puedan servir como medicinas.`,
    estudiante: `<strong>Técnica de Phage Display - Importancia en medicina</strong><br>
    Tecnología basada en fagos que exponen péptidos/anticuerpos en su superficie. 
    Permite selección por afinidad (panning) y desarrollo terapéutico. 
    Aplicaciones: desarrollo de anticuerpos terapéuticos, identificación de ligandos, vacunas.`
  },

  "tipos de rna": {
    keywords: ["tipos de rna","tipos de RNA","rna","ARN","mrna","mRNA","trna","tRNA","rrna","rRNA","microrna","microRNA","miRNA","sirna","siRNA","lncrna","lncRNA","mensajero","transferencia","ribosomal","ribosoma","aminoacidos","aminoácidos","regulacion genica","regulación génica","regulacion epigenetica","regulación epigenética"],
    categoria: "Biología Molecular",
    paciente: `<strong>Tipos de RNA</strong><br>
    El RNA ayuda a fabricar proteínas y regular funciones del cuerpo.`,
    estudiante: `<strong>Tipos de RNA</strong><br>
    <strong>mRNA:</strong> mensajero, lleva información del ADN al ribosoma. 
    <strong>tRNA:</strong> transferencia, transporta aminoácidos. 
    <strong>rRNA:</strong> ribosomal, componente del ribosoma. 
    <strong>miRNA/siRNA:</strong> regulación génica. 
    <strong>lncRNA:</strong> regulación epigenética.`
  },

  "silenciamiento genético": {
    keywords: ["silenciamiento genetico","silenciamiento genético","rnai","RNAi","interferencia arn","interferencia ARN","sirna","siRNA","shrna","shRNA","antisense oligos","complejo risc","complejo RISC","inhibiendo traduccion","inhibiendo traducción","degradando mrna","degradando mRNA","terapia genica","terapia génica","tratamiento de cancer","tratamiento de cáncer","enfermedades geneticas","enfermedades genéticas"],
    categoria: "Biología Molecular",
    paciente: `<strong>Silenciamiento genético</strong><br>
    Sirve para apagar un gen que está causando problemas.`,
    estudiante: `<strong>Silenciamiento genético - Alternativas de uso en medicina</strong><br>
    Incluye siRNA, shRNA y antisense oligos. 
    Actúa vía complejo RISC inhibiendo la traducción o degradando mRNA. 
    Aplicaciones: terapia génica, tratamiento de cáncer, enfermedades genéticas.`
  },

  "regulación por microrna": {
    keywords: ["microrna","microarn","miRNA","microRNA","regulacion microrna","regulación microrna","expresion postranscripcional","expresión postranscripcional","inhibicion de traduccion","inhibición de traducción","degradacion de mrna","degradación de mRNA","cancer","cáncer","inflamacion","inflamación","desarrollo embrionario","biomarcadores","terapia con mirna","diagnostico","diagnóstico"],
    categoria: "Biología Molecular",
    paciente: `<strong>Regulación por microARN</strong><br>
    Ayuda a que el cuerpo produzca solo la cantidad necesaria de proteínas.`,
    estudiante: `<strong>Regulación por microARN - Alternativas de uso en medicina</strong><br>
    Regulan expresión postranscripcional por inhibición de traducción o degradación de mRNA. 
    Implicados en cáncer, inflamación y desarrollo embrionario. 
    Aplicaciones: biomarcadores, terapia con miRNA, diagnóstico.`
  },

  "aptámeros": {
    keywords: ["aptameros","aptámeros","aptamer","selex","SELEX","systematic evolution","ligands","exponential enrichment","aplicaciones diagnosticas","aplicaciones diagnósticas","aplicaciones terapeuticas","aplicaciones terapéuticas","sensores biomoleculares","ventajas sobre anticuerpos","menor tamaño","estabilidad","produccion economica","producción económica"],
    categoria: "Biología Molecular",
    paciente: `<strong>Aptámeros</strong><br>
    Son moléculas que actúan como "llaves" que encajan en sustancias específicas.`,
    estudiante: `<strong>Aptámeros</strong><br>
    Moléculas de ADN o ARN seleccionadas por SELEX (Systematic Evolution of Ligands by EXponential enrichment). 
    Aplicaciones diagnósticas, terapéuticas y como sensores biomoleculares. 
    Ventajas sobre anticuerpos: menor tamaño, estabilidad, producción más económica.`
  },

  "crispr": {
    keywords: ["crispr","cas9","crisper","CRISPR-Cas9","crispr-cas9","edicion genetica","edición genética","sgrna","sgRNA","cortes especificos","cortes específicos","endonucleasa cas9","terapia genica","terapia génica","correccion de mutaciones","corrección de mutaciones","enfermedades geneticas","enfermedades genéticas","off-targets","eficiencia del sistema","consideraciones eticas","consideraciones éticas","mecanismo crispr","importancia crispr medicina"],
    categoria: "Biología Molecular",
    paciente: `<strong>CRISPR</strong><br>
    Es una herramienta que permite editar genes con precisión.`,
    estudiante: `<strong>CRISPR - Diferencia mecanismo e importancia en medicina</strong><br>
    <strong>Mecanismo:</strong> Sistema CRISPR-Cas9 guiado por RNA (sgRNA) para generar cortes específicos en ADN mediante endonucleasa Cas9. 
    <strong>Importancia:</strong> Terapia génica, investigación, corrección de mutaciones, tratamiento de enfermedades genéticas. 
    Limitantes: off-targets, eficiencia del sistema, consideraciones éticas.`
  }

};

/* -----------------------
   MAPEO DE TEMAS
   ----------------------- */
const temaKeys = Object.keys(KB);

/* -----------------------
   DETECTAR TEMA
   ----------------------- */
function detectarTema(texto) {
  const t = texto.toLowerCase();
  
  // Buscar coincidencia exacta primero
  for (const tema of temaKeys) {
    if (t.includes(tema.toLowerCase())) return tema;
  }
  
  // Buscar por keywords (con mayor peso)
  let mejorMatch = null;
  let maxMatches = 0;
  
  for (const tema of temaKeys) {
    let matches = 0;
    for (const kw of KB[tema].keywords) {
      if (t.includes(kw.toLowerCase())) {
        matches++;
      }
    }
    if (matches > maxMatches) {
      maxMatches = matches;
      mejorMatch = tema;
    }
  }
  
  if (mejorMatch && maxMatches > 0) {
    return mejorMatch;
  }
  
  // Detectar preguntas del tipo "llamado", "llamada", "se llama", "denominado"
  const patronesPregunta = [
    /llamado\s+(\w+)/i,
    /llamada\s+(\w+)/i,
    /se llama\s+(\w+)/i,
    /denominado\s+(\w+)/i,
    /denominada\s+(\w+)/i,
    /conocido como\s+(\w+)/i,
    /conocida como\s+(\w+)/i
  ];
  
  // Si la pregunta contiene palabras clave de un tema, priorizar ese tema
  for (const tema of temaKeys) {
    const keywordsTema = KB[tema].keywords;
    const palabrasEnTexto = t.split(/\s+/);
    const coincidencias = palabrasEnTexto.filter(palabra => 
      keywordsTema.some(kw => kw.toLowerCase().includes(palabra) || palabra.includes(kw.toLowerCase()))
    );
    if (coincidencias.length >= 2) {
      return tema;
    }
  }
  
  // Detección especial para preguntas sobre estructuras que rodean
  // Si contiene "fascículo" y "rodea" o "estructura", buscar tema de tejido conectivo
  if ((t.includes("fascículo") || t.includes("fasciculo")) && (t.includes("rodea") || t.includes("estructura"))) {
    if (KB["tejido conectivo muscular"]) {
      return "tejido conectivo muscular";
    }
  }
  
  // Si contiene "fibra muscular" y "rodea" o "estructura", también buscar tejido conectivo
  if ((t.includes("fibra muscular") || t.includes("fibras musculares")) && (t.includes("rodea") || t.includes("estructura"))) {
    if (KB["tejido conectivo muscular"]) {
      return "tejido conectivo muscular";
    }
  }
  
  return null;
}

function construirRespuestaTema(tema, modo) {
  if (!KB[tema]) return null;
  const respuesta = modo === "paciente"
    ? KB[tema].paciente
    : KB[tema].estudiante || KB[tema].paciente;
  
  return respuesta;
}

/* -----------------------
   DETECTAR Y RESPONDER PREGUNTAS DIRECTAS
   ----------------------- */
function responderPreguntaDirecta(texto) {
  const t = texto.toLowerCase();
  
  // Detectar preguntas del tipo "llamado?", "llamado", "llamada", "se llama", etc.
  // También detectar preguntas que terminan con "llamado?" o contienen "llamado" al final
  const esPreguntaNombre = /llamado\??\s*$|llamada\??\s*$|se llama\??\s*$|denominado\??\s*$|denominada\??\s*$|conocido como\??\s*$|conocida como\??\s*$|micro aparato contractil llamado|que es|qué es|que son|qué son|como se llama|¿cómo se llama/i.test(texto);
  
  // Detectar preguntas sobre estructuras que rodean: "qué estructura rodea", "qué rodea", "rodea a", etc.
  const esPreguntaEstructura = /que estructura|qué estructura|que rodea|qué rodea|rodea a|rodea un|rodea una|estructura que rodea|estructura rodea|que compone|qué compone|que contiene|qué contiene|que forma|qué forma/i.test(texto);
  
  // Detectar preguntas generales: "qué", "cuál", "cómo", "dónde", etc.
  const esPreguntaGeneral = /^que |^qué |^cual |^cuál |^como |^cómo |^donde |^dónde |^por que|^por qué|^para que|^para qué/i.test(texto.trim());
  
  if (esPreguntaNombre || esPreguntaEstructura || esPreguntaGeneral) {
    // Buscar el tema que mejor coincida con el contexto de la pregunta
    const tema = detectarTema(texto);
    if (tema && KB[tema]) {
      // Extraer la respuesta y destacar el nombre del concepto
      const respuesta = modo === "estudiante" ? KB[tema].estudiante : KB[tema].paciente;
      
      // Si es pregunta sobre estructura que rodea, buscar la respuesta específica en el texto
      if (esPreguntaEstructura) {
        // Buscar términos específicos en la respuesta que indiquen la estructura correcta
        const respuestaTexto = respuesta.toLowerCase();
        
        // Si pregunta sobre fascículo, la respuesta es perimisio
        if (t.includes("fascículo") || t.includes("fasciculo")) {
          if (respuestaTexto.includes("perimisio")) {
            return `<div style="padding: 15px; background: #e0f2fe; border-left: 4px solid #0284c7; margin: 10px 0; border-radius: 5px;">
              <strong style="color: #0284c7; font-size: 1.1em;">Respuesta: Perimisio</strong>
            </div>
            ${respuesta}`;
          }
        }
        // Si pregunta sobre fibra individual, la respuesta es endomisio
        if ((t.includes("fibra individual") || t.includes("cada fibra") || (t.includes("fibra") && !t.includes("fascículo") && !t.includes("fasciculo"))) && respuestaTexto.includes("endomisio")) {
          return `<div style="padding: 15px; background: #e0f2fe; border-left: 4px solid #0284c7; margin: 10px 0; border-radius: 5px;">
            <strong style="color: #0284c7; font-size: 1.1em;">Respuesta: Endomisio</strong>
          </div>
          ${respuesta}`;
        }
        // Si pregunta sobre todo el músculo, la respuesta es epimisio
        if ((t.includes("todo el músculo") || t.includes("todo el musculo") || t.includes("músculo completo") || t.includes("musculo completo")) && respuestaTexto.includes("epimisio")) {
          return `<div style="padding: 15px; background: #e0f2fe; border-left: 4px solid #0284c7; margin: 10px 0; border-radius: 5px;">
            <strong style="color: #0284c7; font-size: 1.1em;">Respuesta: Epimisio</strong>
          </div>
          ${respuesta}`;
        }
        // Si la respuesta contiene información sobre las tres estructuras, extraer la relevante según el contexto
        if (respuestaTexto.includes("perimisio") && (t.includes("fascículo") || t.includes("fasciculo"))) {
          // Buscar la línea que menciona perimisio y fascículo juntos
          const lineas = respuesta.split(/<br>|<br\/>/);
          const lineaRelevante = lineas.find(linea => 
            linea.toLowerCase().includes("perimisio") && 
            (linea.toLowerCase().includes("fascículo") || linea.toLowerCase().includes("fasciculo"))
          );
          // También buscar la línea que dice "Respuesta a la pregunta"
          const lineaRespuesta = lineas.find(linea => 
            linea.toLowerCase().includes("respuesta a la pregunta") || 
            linea.toLowerCase().includes("estructura que rodea a un fascículo")
          );
          
          if (lineaRespuesta) {
            return `<div style="padding: 15px; background: #e0f2fe; border-left: 4px solid #0284c7; margin: 10px 0; border-radius: 5px;">
              <strong style="color: #0284c7; font-size: 1.1em;">Respuesta: Perimisio</strong>
            </div>
            ${lineaRespuesta}<br><br>${respuesta}`;
          } else if (lineaRelevante) {
            return `<div style="padding: 15px; background: #e0f2fe; border-left: 4px solid #0284c7; margin: 10px 0; border-radius: 5px;">
              <strong style="color: #0284c7; font-size: 1.1em;">Respuesta: Perimisio</strong>
            </div>
            ${lineaRelevante}<br><br>${respuesta}`;
          }
        }
      }
      
      // Formatear como respuesta directa destacando el nombre
      return `<div style="padding: 15px; background: #e0f2fe; border-left: 4px solid #0284c7; margin: 10px 0; border-radius: 5px;">
        <strong style="color: #0284c7; font-size: 1.1em;">Respuesta: ${tema}</strong>
      </div>
      ${respuesta}`;
    }
  }
  
  return null;
}

/* -----------------------
   PROCESAR CONSULTA CON BÚSQUEDA WEB
   ----------------------- */
async function procesarConsultaConBusqueda(rawText) {
  const text = rawText.trim();
  if (!text) return;

  appendUserMessage(text);

  // Primero intentar responder preguntas directas del tipo "llamado?"
  const respuestaDirecta = responderPreguntaDirecta(text);
  if (respuestaDirecta) {
    appendBotMessage(respuestaDirecta);
    guardarMemoria(text, respuestaDirecta);
    hablar(respuestaDirecta);
    return;
  }

  const tema = detectarTema(text);
  
  if (tema) {
    // Mostrar respuesta base
    const respuestaBase = construirRespuestaTema(tema, modo);
    let respuestaCompleta = respuestaBase;
    
    // Intentar buscar información adicional en internet
    appendBotMessage(`<div class="loading">🔍 Buscando información actualizada sobre "${tema}"...</div>`);
    
    try {
      const infoWeb = await buscarEnInternet(tema);
      if (infoWeb) {
        respuestaCompleta += `<br><br><strong>Información adicional de internet:</strong><br>${infoWeb}`;
      }
    } catch (error) {
      console.warn("Error en búsqueda:", error);
    }
    
    // Agregar enlaces de búsqueda
    respuestaCompleta += generarEnlacesBusqueda(tema);
    respuestaCompleta += `<p style="font-size:0.9em;color:#666;margin-top:10px;">*Categoría: ${KB[tema].categoria}*</p>`;
    
    // Remover mensaje de carga
    const loadingMsg = chatWindow.querySelector('.loading');
    if (loadingMsg) loadingMsg.remove();
    
    appendBotMessage(respuestaCompleta);
    guardarMemoria(text, respuestaCompleta);
    hablar(respuestaBase);
    return;
  }

  // Si no se detecta tema específico, buscar directamente en internet
  appendBotMessage(`<div class="loading">🔍 Buscando información sobre "${text}"...</div>`);
  
  try {
    const infoWeb = await buscarEnInternet(text);
    let respuesta = '';
    
    if (infoWeb) {
      respuesta = `<strong>Información encontrada:</strong><br>${infoWeb}`;
    } else {
      respuesta = `No encontré información específica sobre "${escapeHtml(text)}". Te proporciono enlaces para buscar más información:`;
    }
    
    respuesta += generarEnlacesBusqueda(text);
    
    // Remover mensaje de carga
    const loadingMsg = chatWindow.querySelector('.loading');
    if (loadingMsg) loadingMsg.remove();
    
    appendBotMessage(respuesta);
    guardarMemoria(text, respuesta);
    hablar(respuesta);
  } catch (error) {
    const loadingMsg = chatWindow.querySelector('.loading');
    if (loadingMsg) loadingMsg.remove();
    
    const fallback = generarFallbackVisual(text);
    appendBotMessage(fallback);
    guardarMemoria(text, fallback);
    hablar("Te muestro opciones de búsqueda.");
  }
}

/* -----------------------
   FALLBACK VISUAL
   ----------------------- */
function generarFallbackVisual(query) {
  const q = encodeURIComponent(query);
  return `
    <div style="padding: 15px; background: #f0f9ff; border-left: 4px solid #2563eb; margin: 10px 0;">
      <strong>No encontré un tema exacto en mi base de datos.</strong><br>
      Te proporciono recursos para buscar información sobre "<strong>${escapeHtml(query)}</strong>":
    </div>
    ${generarEnlacesBusqueda(query)}
  `;
}

/* -----------------------
   DOM
   ----------------------- */
const chatWindow = document.getElementById("chat-window");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");
const modeButtons = document.querySelectorAll(".mode-btn");

let modo = "estudiante";

// Botón de voz (TTS)
const toggleVoiceBtn = document.createElement("button");
toggleVoiceBtn.textContent = "Voz: ON";
toggleVoiceBtn.className = "btn-voice";
toggleVoiceBtn.style.cssText = "margin: 10px; padding: 8px 15px; background: #2563eb; color: white; border: none; border-radius: 5px; cursor: pointer;";
if (document.querySelector(".chatbot-container")) {
  document.querySelector(".chatbot-container").appendChild(toggleVoiceBtn);
}

// ==================== GRABACIÓN DE AUDIO ====================
let mediaRecorder = null;
let audioChunks = [];
let isRecording = false;
const audioBtn = document.getElementById("audio-btn");
const audioStatus = document.getElementById("audio-status");

// Verificar soporte de Web Speech API
let recognition = null;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'es-ES';
  recognition.continuous = false;
  recognition.interimResults = false;
  
  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    chatInput.value = transcript;
    procesarConsulta(transcript);
  };
  
  recognition.onerror = function(event) {
    console.error('Error en reconocimiento de voz:', event.error);
    audioStatus.textContent = '❌ Error al reconocer el audio. Intenta de nuevo.';
    audioStatus.style.color = '#e74c3c';
    setTimeout(() => {
      audioStatus.style.display = 'none';
    }, 3000);
  };
  
  recognition.onend = function() {
    isRecording = false;
    if (audioBtn) {
      audioBtn.textContent = '🎤';
      audioBtn.style.background = '#2563eb';
    }
  };
}

// Función para iniciar/detener grabación de audio
function toggleAudioRecording() {
  if (!recognition) {
    alert('Tu navegador no soporta reconocimiento de voz. Por favor, usa Chrome o Edge.');
    return;
  }
  
  if (!isRecording) {
    try {
      recognition.start();
      isRecording = true;
      audioBtn.textContent = '⏹️';
      audioBtn.style.background = '#e74c3c';
      audioStatus.style.display = 'block';
      audioStatus.textContent = '🎤 Escuchando... Habla ahora';
      audioStatus.style.color = '#2563eb';
    } catch (error) {
      console.error('Error al iniciar grabación:', error);
      audioStatus.textContent = '❌ Error al iniciar la grabación';
      audioStatus.style.color = '#e74c3c';
    }
  } else {
    recognition.stop();
    isRecording = false;
    audioBtn.textContent = '🎤';
    audioBtn.style.background = '#2563eb';
    audioStatus.style.display = 'none';
  }
}

// Event listener para botón de audio
if (audioBtn) {
  audioBtn.addEventListener('click', toggleAudioRecording);
}

/* -----------------------
   EVENTOS
   ----------------------- */
modeButtons.forEach(b => {
  b.addEventListener("click", () => {
    modeButtons.forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    modo = b.dataset.mode || "estudiante";
    appendBotMessage(`<em>Modo cambiado a: ${modo === "paciente" ? "Paciente (explicaciones simples)" : "Estudiante (explicaciones técnicas)"}</em>`);
  });
});

toggleVoiceBtn.addEventListener("click", () => {
  vozActiva = !vozActiva;
  toggleVoiceBtn.textContent = vozActiva ? "Voz: ON" : "Voz: OFF";
  toggleVoiceBtn.style.background = vozActiva ? "#2563eb" : "#9ca3af";
});

/* -----------------------
   MENSAJES
   ----------------------- */
function appendUserMessage(text) {
  const d = document.createElement("div");
  d.className = "chat-message user-message";
  d.innerHTML = `<p>${escapeHtml(text)}</p>`;
  chatWindow.appendChild(d);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function appendBotMessage(html) {
  const d = document.createElement("div");
  d.className = "chat-message bot-message";
  d.innerHTML = html;
  chatWindow.appendChild(d);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

/* -----------------------
   BOTÓN ENVIAR
   ----------------------- */
if (sendBtn) {
  sendBtn.addEventListener("click", () => {
    procesarConsulta(chatInput.value);
    chatInput.value = "";
  });
}

if (chatInput) {
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      procesarConsulta(chatInput.value);
      chatInput.value = "";
    }
  });
}

// Función para listar temas disponibles
function listarTemas() {
  const categorias = {};
  temaKeys.forEach(tema => {
    const cat = KB[tema].categoria;
    if (!categorias[cat]) categorias[cat] = [];
    categorias[cat].push(tema);
  });
  
  let lista = "<strong>Temas disponibles por categoría:</strong><br><br>";
  Object.keys(categorias).forEach(cat => {
    lista += `<strong>${cat}:</strong><br>`;
    categorias[cat].forEach(tema => {
      lista += `• ${tema}<br>`;
    });
    lista += "<br>";
  });
  
  return lista;
}

// Función principal de procesamiento que incluye lista de temas
async function procesarConsulta(rawText) {
  const text = rawText.trim();
  if (!text) return;
  
  if (/listar temas|temas disponibles|qué temas|que temas|ayuda/i.test(text)) {
    appendUserMessage(text);
    const lista = listarTemas();
    appendBotMessage(lista);
    guardarMemoria(text, lista);
    hablar("Aquí tienes la lista de temas disponibles.");
    return;
  }
  
  return procesarConsultaConBusqueda(rawText);
}
