// sonido.js — Sonidos cortos hechos con código (sin archivos de audio).
//
// Usamos la "Web Audio API" del navegador: un oscilador produce un tono
// (como una nota de teclado) y una ganancia controla su volumen.
// Cada sonido es una lista de notas: [frecuencia en Hz, cuándo empieza, cuánto dura, frecuencia final (opcional)].
// Si hay frecuencia final, la nota se desliza de una a otra (un rugido que baja, un chillido que sube).
// (v58) Un sonido también puede llevar `ruido`: ráfagas de «ssshh» filtradas, para soplidos, golpes y chispas:
//   [cuándo empieza, cuánto dura, filtro en Hz, volumen, filtro final (opcional), tipo ("lowpass" | "highpass" | "bandpass")]
//
// Como no hay archivos, funciona sin internet y no ocupa espacio.
// En el iPhone, si el interruptor lateral está en silencio, no suena (es lo normal).

const SONIDOS = {
    completar: { onda: "triangle", volumen: 0.22, notas: [[660, 0, 0.09], [990, 0.08, 0.16]] },
    desmarcar: { onda: "triangle", volumen: 0.16, notas: [[440, 0, 0.08], [330, 0.07, 0.14]] },
    moneda:    { onda: "square",   volumen: 0.07, notas: [[1319, 0, 0.06], [1760, 0.06, 0.18]] },
    logro:     { onda: "triangle", volumen: 0.22, notas: [[523, 0, 0.1], [784, 0.1, 0.1], [1047, 0.2, 0.3]] },
    nivel:     { onda: "triangle", volumen: 0.24, notas: [[523, 0, 0.12], [659, 0.11, 0.12], [784, 0.22, 0.12], [1047, 0.33, 0.4]] },
    // Jefe derrotado: un golpe grave y luego una fanfarria.
    victoria:  { onda: "sawtooth", volumen: 0.1,  notas: [[98, 0, 0.25], [392, 0.2, 0.14], [494, 0.33, 0.14], [587, 0.46, 0.14], [784, 0.6, 0.5]] },
    // Minijuegos
    salto:     { onda: "square",   volumen: 0.05, notas: [[330, 0, 0.05], [495, 0.04, 0.08]] },
    impacto:   { onda: "sawtooth", volumen: 0.14, notas: [[160, 0, 0.07], [80, 0.05, 0.16]] },
    fallo:     { onda: "sawtooth", volumen: 0.1,  notas: [[196, 0, 0.12], [131, 0.1, 0.25]] },
    // «El cuerno»: el toque propio de Vida RPG cuando llega un aviso con la app abierta.
    aviso:     { onda: "sawtooth", volumen: 0.11, notas: [[196, 0, 0.2], [262, 0.17, 0.2], [330, 0.34, 0.2], [392, 0.51, 0.7]] },
    // El cofre del día: madera que cruje y un brillo que sube.
    cofre:     { onda: "triangle", volumen: 0.2,  notas: [[110, 0, 0.12], [123, 0.14, 0.12], [784, 0.75, 0.12], [988, 0.85, 0.12], [1319, 0.95, 0.35]] },
    // El dragón contento: un ronroneo grave.
    ronroneo:  { onda: "triangle", volumen: 0.18, notas: [[82, 0, 0.18], [87, 0.16, 0.18], [82, 0.32, 0.25]] },
    // Golpe crítico: un tajo seco y un brillo agudo.
    critico:   { onda: "sawtooth", volumen: 0.14, notas: [[220, 0, 0.06], [110, 0.05, 0.12], [1568, 0.12, 0.25]] },
    // Robo de vida: el golpe del jefe, tu vida que se escapa (notas que bajan) y su gruñido al curarse.
    robo:      { onda: "sawtooth", volumen: 0.11, notas: [[98, 0.38, 0.14], [370, 0.78, 0.12], [311, 0.9, 0.12], [262, 1.02, 0.12], [208, 1.14, 0.3], [82, 1.7, 0.45]] },
    // Desafío relámpago: un chispazo que sube.
    relampago: { onda: "square",   volumen: 0.06, notas: [[880, 0, 0.05], [1320, 0.05, 0.05], [1760, 0.1, 0.18]] },
    // (v76) El gimnasio: el golpe de una pesa al terminar una serie y la campana de fin de descanso.
    pesa:      { onda: "square",   volumen: 0.07, notas: [[220, 0, 0.05, 110], [1760, 0.03, 0.06, 1100]], ruido: [[0, 0.1, 4200, 0.2, 900, "bandpass"]] },
    descanso:  { onda: "triangle", volumen: 0.14, notas: [[784, 0, 0.12], [1046, 0.12, 0.12], [1568, 0.24, 0.3]] },
    // La Torre: el "bip" del menú y los tres hechizos (el fuego ruge grave, el hielo
    // tintinea agudo y el rayo chasquea de arriba abajo).
    cursor:    { onda: "square",   volumen: 0.05, notas: [[988, 0, 0.04], [1319, 0.035, 0.06]] },
    fuego:     { onda: "sawtooth", volumen: 0.11, notas: [[110, 0, 0.14], [147, 0.1, 0.14], [196, 0.2, 0.14], [262, 0.3, 0.28]] },
    hielo:     { onda: "triangle", volumen: 0.16, notas: [[1568, 0, 0.08], [2093, 0.07, 0.08], [1760, 0.14, 0.08], [2637, 0.21, 0.3]] },
    rayo:      { onda: "square",   volumen: 0.07, notas: [[1976, 0, 0.04], [247, 0.04, 0.12], [1568, 0.17, 0.04], [123, 0.21, 0.3]] },
    // La Mazmorra (v29): el veneno burbujea (dos notas que bajan, como un trago amargo) y la
    // coraza suena a metal que se cierra.
    veneno:    { onda: "triangle", volumen: 0.16, notas: [[523, 0, 0.07], [494, 0.08, 0.07], [311, 0.18, 0.22]] },
    coraza:    { onda: "square",   volumen: 0.06, notas: [[196, 0, 0.05], [1175, 0.04, 0.05], [988, 0.1, 0.2]] },
    // Las cinemáticas (v43): un retumbo grave que sube del suelo y una campana que resuena.
    retumbo:   { onda: "sawtooth", volumen: 0.13, notas: [[55, 0, 0.5], [49, 0.15, 0.6], [41, 0.4, 0.9]] },
    campana:   { onda: "triangle", volumen: 0.16, notas: [[392, 0, 1.0], [784, 0, 0.7], [1175, 0.02, 0.45]] },

    // ===== (v58) La Torre y la Mazmorra: tus golpes, los ataques especiales y tu mascota =====
    // Una habilidad o un don que se nota en la batalla: un destello que sube.
    habilidad: { onda: "triangle", volumen: 0.1, notas: [[1046, 0, 0.07], [1568, 0.06, 0.09], [2093, 0.12, 0.24]] },
    // Tu espada: un tajo que silba y un golpe de metal.
    tajo:      { onda: "sawtooth", volumen: 0.07, notas: [[1100, 0, 0.09, 220], [180, 0.1, 0.1, 90]], ruido: [[0, 0.14, 3200, 0.22, 900, "bandpass"]] },
    // Una poción: tres tragos que suben.
    pocion:    { onda: "triangle", volumen: 0.14, notas: [[300, 0, 0.08, 520], [360, 0.11, 0.08, 620], [430, 0.22, 0.12, 760]] },
    // Los ataques especiales de las criaturas: cada uno suena distinto, para reconocerlo con los ojos cerrados.
    drenar:    { onda: "sawtooth", volumen: 0.1,  notas: [[140, 0, 0.5, 520], [90, 0.5, 0.25, 60]], ruido: [[0, 0.5, 400, 0.18, 1800, "bandpass"]] },
    sellar:    { onda: "triangle", volumen: 0.12, notas: [[1250, 0.04, 0.05], [940, 0.14, 0.05], [1560, 0.24, 0.2, 780]], ruido: [[0, 0.06, 5000, 0.3, 5000, "highpass"], [0.1, 0.06, 5000, 0.3, 5000, "highpass"], [0.2, 0.06, 5000, 0.3, 5000, "highpass"]] },
    barrera:   { onda: "triangle", volumen: 0.12, notas: [[880, 0, 0.35, 1760], [1320, 0.06, 0.4, 2640], [660, 0.12, 0.45, 1320]] },
    carga:     { onda: "sawtooth", volumen: 0.08, notas: [[110, 0, 1.0, 440], [220, 0.25, 0.8, 880]], ruido: [[0, 1.0, 300, 0.12, 2400, "bandpass"]] },
    descarga:  { onda: "sawtooth", volumen: 0.2,  notas: [[70, 0, 0.55, 28], [2200, 0, 0.05, 110]], ruido: [[0, 0.55, 900, 0.45, 80, "lowpass"]] },
    reflejo:   { onda: "triangle", volumen: 0.12, notas: [[1568, 0, 0.1], [2093, 0.08, 0.1], [1568, 0.16, 0.25, 784]] },
    // Tu mascota, según quién sea.
    rugidito:  { onda: "sawtooth", volumen: 0.1,  notas: [[260, 0, 0.3, 110]], ruido: [[0, 0.3, 700, 0.18, 300, "lowpass"]] },
    graznido:  { onda: "square",   volumen: 0.06, notas: [[720, 0, 0.1, 520], [680, 0.13, 0.12, 440]] },
    ulular:    { onda: "triangle", volumen: 0.14, notas: [[420, 0, 0.2], [330, 0.26, 0.4]] },
    siseo:     { onda: "triangle", volumen: 0.02, notas: [[200, 0, 0.5]], ruido: [[0, 0.55, 5500, 0.28, 5500, "highpass"]] },
    chillido:  { onda: "square",   volumen: 0.06, notas: [[1900, 0, 0.3, 1000]] },
    fenix:     { onda: "triangle", volumen: 0.16, notas: [[784, 0, 0.15], [988, 0.12, 0.15], [1319, 0.24, 0.45]] },

    // ===== (v185) La Senda del Reino (el juego de plataformas) =====
    // Pisar a una criatura: un golpe sordo que rebota hacia arriba.
    pisar:     { onda: "square",   volumen: 0.07, notas: [[196, 0, 0.05, 98], [523, 0.05, 0.07]], ruido: [[0, 0.05, 900, 0.18, 300, "lowpass"]] },
    // Golpear un bloque con la cabeza (y que no pase nada).
    bloque:    { onda: "square",   volumen: 0.05, notas: [[165, 0, 0.06, 110]], ruido: [[0, 0.05, 1200, 0.12, 400, "lowpass"]] },
    // Romper un ladrillo: piedra que se parte.
    ladrillo:  { onda: "sawtooth", volumen: 0.05, notas: [[220, 0, 0.05, 80]], ruido: [[0, 0.22, 2600, 0.3, 500, "bandpass"]] },
    // Un poder sale de un bloque rúnico: notas que suben.
    poder:     { onda: "triangle", volumen: 0.12, notas: [[392, 0, 0.07], [523, 0.07, 0.07], [659, 0.14, 0.07], [784, 0.21, 0.16]] },
    // Una vida más.
    vidaExtra: { onda: "square",   volumen: 0.06, notas: [[659, 0, 0.08], [784, 0.08, 0.08], [1047, 0.16, 0.08], [1319, 0.24, 0.22]] },
    // Patear una concha.
    patada:    { onda: "square",   volumen: 0.06, notas: [[294, 0, 0.03], [587, 0.03, 0.06]] },
    // Encontrar un pasaje secreto: un brillo que sube y baja, como una llave que gira.
    secreto:   { onda: "triangle", volumen: 0.12, notas: [[659, 0, 0.08], [831, 0.08, 0.08], [988, 0.16, 0.08], [1319, 0.24, 0.3], [1245, 0.36, 0.25]] },
    // Lanzar una bola de fuego.
    // (v210) El ambiente de La Senda: el trueno, el crujido del rayo lejano, gotas de cueva, ráfagas de viento y brasas.
    trueno:    { onda: "sawtooth", volumen: 0.1,  notas: [[62, 0, 1.3, 34], [48, 0.25, 1.1, 30]], ruido: [[0, 1.5, 520, 0.3, 90, "lowpass"], [0.5, 0.9, 380, 0.18, 70, "lowpass"]] },
    crujido:   { onda: "square",   volumen: 0.05, notas: [[2400, 0, 0.04, 300]], ruido: [[0, 0.14, 7000, 0.28, 1800, "highpass"], [0.09, 0.08, 6000, 0.15, 2000, "highpass"]] },
    gota:      { onda: "sine",     volumen: 0.07, notas: [[1500, 0, 0.07, 650], [1100, 0.16, 0.06, 520]] },
    ventisca:  { onda: "sine",     volumen: 0.02, notas: [[190, 0, 1.4, 270]], ruido: [[0, 1.5, 350, 0.2, 1700, "bandpass"]] },
    brasa:     { onda: "triangle", volumen: 0.02, notas: [[90, 0, 0.5, 70]], ruido: [[0, 0.4, 1200, 0.12, 600, "lowpass"]] },   // (v211) un crepitar bajo y suave, una sola vez (antes eran 3 chasquidos agudos: sonaban a cascabel)
    bola:      { onda: "sawtooth", volumen: 0.05, notas: [[880, 0, 0.08, 330]], ruido: [[0, 0.08, 3000, 0.12, 900, "bandpass"]] },
    // (v213) El Archivo del Olvido: todo bajito y grave (suena cada pocos segundos; nada de cascabeles).
    compas:    { onda: "sine",     volumen: 0.035, notas: [[440, 0, 0.16, 432]] },                          // las runas cambian: un «tom» suave
    pagina:    { onda: "sine",     volumen: 0.01, notas: [[600, 0, 0.02]], ruido: [[0, 0.07, 3200, 0.09, 5200, "bandpass"], [0.08, 0.06, 3600, 0.06, 5600, "bandpass"]] },
    tinta:     { onda: "sine",     volumen: 0.07, notas: [[300, 0, 0.2, 90]], ruido: [[0, 0.16, 700, 0.1, 250, "lowpass"]] },   // una gota espesa que cae
    susurro:   { onda: "sine",     volumen: 0.012, notas: [[180, 0, 1.4, 160]], ruido: [[0, 1.5, 900, 0.07, 1400, "bandpass"]] },
    // (v214) El Mar de Abajo: agua grave y apagada (la brazada suena a cada rato: casi no se oye).
    brazada:   { onda: "sine",     volumen: 0.015, notas: [[150, 0, 0.12, 110]], ruido: [[0, 0.16, 500, 0.06, 260, "lowpass"]] },
    chapuzon:  { onda: "sine",     volumen: 0.05, notas: [[120, 0, 0.12, 70]], ruido: [[0, 0.3, 1400, 0.16, 500, "bandpass"], [0.05, 0.25, 700, 0.08, 300, "lowpass"]] },
    respira:   { onda: "sine",     volumen: 0.01, notas: [[260, 0, 0.18, 320]], ruido: [[0, 0.22, 1200, 0.09, 2200, "bandpass"]] },
    ahogo:     { onda: "sine",     volumen: 0.05, notas: [[230, 0, 0.09, 150], [200, 0.13, 0.09, 130]] },   // «blub, blub»: queda poco aire
    vapor:     { onda: "sine",     volumen: 0.01, notas: [[300, 0, 0.05]], ruido: [[0, 0.3, 4200, 0.1, 2600, "highpass"]] },
    marea:     { onda: "sine",     volumen: 0.03, notas: [[70, 0, 2.2, 58]], ruido: [[0, 2.4, 300, 0.1, 160, "lowpass"]] },
    burbujas:  { onda: "sine",     volumen: 0.03, notas: [[380, 0, 0.06, 520], [300, 0.09, 0.06, 430], [420, 0.17, 0.06, 560]] },
    tentaculo: { onda: "sawtooth", volumen: 0.06, notas: [[90, 0, 0.35, 45]], ruido: [[0, 0.35, 600, 0.2, 150, "lowpass"]] },
    // (v215) El Bosque Hueco y el Corazón del Abismo: madera, tierra, hongos y un latido hondo.
    seta:      { onda: "sine",     volumen: 0.07, notas: [[170, 0, 0.05, 120], [260, 0.05, 0.14, 520]] },     // la seta se aplasta y te lanza
    espora:    { onda: "sine",     volumen: 0.012, notas: [[240, 0, 0.05]], ruido: [[0, 0.32, 2200, 0.1, 900, "bandpass"]] },   // un «puf» blando
    excavar:   { onda: "sine",     volumen: 0.03, notas: [[60, 0, 0.35, 48]], ruido: [[0, 0.4, 420, 0.16, 180, "lowpass"]] },   // la tierra que se mueve
    raiz:      { onda: "sawtooth", volumen: 0.05, notas: [[110, 0, 0.25, 55]], ruido: [[0, 0.3, 1600, 0.2, 400, "bandpass"]] },  // raíces que rompen el piso
    espejo:    { onda: "sine",     volumen: 0.05, notas: [[880, 0, 0.18, 440], [660, 0.06, 0.22, 1320]] },    // cruzar un espejo negro
    vacio:     { onda: "sine",     volumen: 0.05, notas: [[220, 0, 0.4, 70]], ruido: [[0, 0.4, 900, 0.1, 200, "lowpass"]] },
    eclipse:   { onda: "sawtooth", volumen: 0.04, notas: [[55, 0, 1.4, 40], [82, 0.1, 1.2, 60]], ruido: [[0, 1.4, 260, 0.12, 120, "lowpass"]] },
    latido:    { onda: "sine",     volumen: 0.05, notas: [[58, 0, 0.12, 44], [52, 0.24, 0.14, 40]] },        // «pum-pum», muy grave
};

// ===== (v58) Las voces de las criaturas =====
// Cada criatura pertenece a una «familia» que decide cómo suena. Una familia es un sonido básico
// (onda, nota grave y el ruido que lo acompaña); de ahí salen sus cuatro momentos:
//   aparece (llega al piso) · ataque · herido (le pegas) · cae (la derrotas).
const FAMILIAS = {
    chillido:  { onda: "square",   base: 1500, vol: 0.05, ruido: [4500, 0.16, 2500, "bandpass"] },            // murciélagos, aves, voces agudas
    hueso:     { onda: "square",   base: 260,  vol: 0.07, trillo: 3, ruido: [3500, 0.2, 3500, "highpass"] },   // esqueletos y madera que cruje
    baba:      { onda: "sawtooth", base: 95,   vol: 0.1,  trillo: 2, ruido: [500, 0.25, 250, "lowpass"] },     // lo viscoso, lo húmedo
    bicho:     { onda: "square",   base: 950,  vol: 0.04, trillo: 5, ruido: [6000, 0.18, 6000, "highpass"] },  // picadas, pinzas y siseos
    espectral: { onda: "triangle", base: 520,  vol: 0.13, vibrato: true, ruido: [1800, 0.08, 900, "bandpass"] }, // fantasmas y lamentos
    bestia:    { onda: "sawtooth", base: 140,  vol: 0.1,  ruido: [900, 0.2, 350, "bandpass"] },               // gruñidos
    fuego:     { onda: "sawtooth", base: 85,   vol: 0.09, ruido: [1400, 0.4, 200, "lowpass"] },               // llamas
    metal:     { onda: "square",   base: 120,  vol: 0.07, ruido: [2500, 0.3, 600, "bandpass"], campana: 640 },   // armaduras y piedra
    cristal:   { onda: "triangle", base: 2100, vol: 0.12, campana: 2800, ruido: [7000, 0.05, 7000, "highpass"] }, // hielo y espejos
    viento:    { onda: "sine",     base: 300,  vol: 0.04, ruido: [500, 0.4, 2600, "bandpass"] },               // ráfagas
    rugido:    { onda: "sawtooth", base: 95,   vol: 0.14, ruido: [800, 0.4, 150, "lowpass"] },                 // dragones y jefes enormes
    ojo:       { onda: "sine",     base: 240,  vol: 0.14, vibrato: true },                                     // zumbidos
};

// Qué familia es cada criatura de la Torre y de la Mazmorra (una prueba revisa que no falte ninguna).
export const FAMILIA_DE_CRIATURA = {
    murcielago: "chillido", esqueleto: "hueso", cieno: "baba", arana: "bicho", caballero: "metal",
    ojo: "ojo", grimorio: "espectral", espectro: "espectral", gargola: "bestia", liche: "espectral",
    ascua: "fuego", "cieno-magma": "baba", golem: "metal", mimico: "bestia", demonio: "fuego",
    cristal: "cristal", "ala-trueno": "chillido", sierpe: "bicho", centinela: "metal", dragon: "rugido",
    arpia: "chillido", nubarron: "viento", esfinge: "bestia", "espiritu-viento": "viento", "coloso-nubes": "metal",
    "vigia-caido": "hueso", "llama-negra": "fuego", espejo: "cristal", "ojo-corona": "ojo", apagador: "metal",
    sanguijuela: "baba", ahogado: "espectral", aguaviva: "baba", cangrejo: "bicho", kraken: "rugido",
    hongo: "baba", escorpion: "bicho", gusano: "baba", raiz: "hueso", arbol: "rugido",
    acolito: "espectral", can: "bestia", sacerdotisa: "espectral", sabueso: "bestia", reflejo: "espectral",
    "heraldo-cuerpo": "rugido", "heraldo-mente": "ojo", "heraldo-voz": "chillido", "heraldo-tesoro": "metal", "rey-hueco": "rugido",
    // (v64) Las Minas de la Codicia y el Laberinto de los Ecos.
    "mi-murcielago": "chillido", "mi-minero": "hueso", "mi-cieno": "baba", "mi-arana": "bicho", "mi-capataz": "metal",
    "mi-cristal": "cristal", "mi-golem": "metal", "mi-ascua": "fuego", "mi-mimico": "bestia", "mi-dragon": "rugido",
    "mi-recaudador": "espectral", "mi-gargola": "bestia", "mi-libro": "espectral", "mi-centinela": "metal", "mi-rey": "rugido",
    "la-espejo": "cristal", "la-sombra": "espectral", "la-murcielago": "chillido", "la-arana": "bicho", "la-gemelo": "metal",
    "la-ojo": "ojo", "la-hongo": "baba", "la-aguaviva": "baba", "la-acolito": "espectral", "la-coro": "espectral",
    // (v73) La Fragua Profunda.
    "fa-murcielago": "chillido", "fa-aprendiz": "hueso", "fa-escoria": "baba", "fa-escorpion": "bicho", "fa-capataz": "metal",
    "fa-chispa": "fuego", "fa-molde": "metal", "fa-gargola": "bestia", "fa-brasa": "fuego", "fa-coloso": "metal",
    "fa-sombra": "espectral", "fa-acero": "cristal", "fa-cofre": "bestia", "fa-dragon": "rugido", "fa-brann": "rugido",
    "la-mudo": "espectral", "la-can": "bestia", "la-sacerdotisa": "espectral", "la-gusano": "baba", "la-silencio": "rugido",
};

export const MOMENTOS_DE_VOZ = ["aparece", "ataque", "herido", "cae"];

// El sonido de una familia en ese momento (un objeto como los de SONIDOS).
export function sonidoDeVoz(familia, momento) {
    const f = FAMILIAS[familia];
    if (!f || !MOMENTOS_DE_VOZ.includes(momento)) return null;
    const b = f.base;
    // [nota inicial, nota final, duración] de cada momento.
    const [desde, hasta, dur] = {
        aparece: [b * 0.55, b * 1.05, 0.5],
        ataque: [b * 1.3, b * 0.7, 0.24],
        herido: [b * 0.9, b * 1.6, 0.15],
        cae: [b, b * 0.3, 0.8],
    }[momento];
    const notas = [];
    if (f.trillo) {
        // Una serie de golpecitos (huesos, patas, pinzas) en vez de un solo tono.
        const golpes = momento === "cae" ? f.trillo + 2 : f.trillo;
        for (let i = 0; i < golpes; i++) notas.push([b * (i % 2 ? 0.8 : 1.2), i * 0.055, 0.04, b * (i % 2 ? 0.6 : 1)]);
    } else if (f.vibrato) {
        // Una nota que tiembla: dos tonos casi iguales que se mezclan.
        notas.push([desde, 0, dur, hasta], [desde * 1.03, 0, dur, hasta * 1.03]);
    } else {
        notas.push([desde, 0, dur, hasta]);
    }
    if (f.campana) notas.push([f.campana, 0.01, momento === "cae" ? 0.9 : 0.3]);
    const ruido = f.ruido ? [[0, dur, f.ruido[0], f.ruido[1], f.ruido[2], f.ruido[3]]] : [];
    return { onda: f.onda, volumen: f.vol * (momento === "cae" ? 1.15 : momento === "herido" ? 0.9 : 1), notas, ruido };
}

// Suena la voz de una criatura (por su id) en ese momento. Una criatura sin familia no suena.
export function sonarVoz(criatura, momento) {
    const sonido = sonidoDeVoz(FAMILIA_DE_CRIATURA[criatura], momento);
    if (sonido) reproducirSonido(sonido);
}

// ¿Existe un sonido con ese nombre? (las cinemáticas piden los suyos por nombre y hay una prueba que lo comprueba)
export const existeSonido = (nombre) => Object.hasOwn(SONIDOS, nombre);

let contexto = null;   // el "motor" de audio; se crea la primera vez que hace falta

// El navegador solo deja sonar después de que tocas la pantalla.
// app.js llama a despertar() en cada toque: crea el motor (la primera vez)
// y lo reanuda si el teléfono lo había dormido.
export function despertar() {
    const motor = motorDeAudio();
    if (motor && motor.state !== "running") return motor.resume().catch(() => {});
    return Promise.resolve();
}

// El motor de audio (lo comparte la música de fondo: ver musica.js). null si no hay audio.
export function motorDeAudio() {
    try {
        const Motor = window.AudioContext || window.webkitAudioContext;
        if (!contexto) contexto = new Motor();
        return contexto;
    } catch {
        return null;   // si el navegador no deja usar audio, la app sigue igual, sin sonido
    }
}

export function sonar(nombre) {
    const sonido = SONIDOS[nombre];
    if (sonido) reproducirSonido(sonido);
}

function reproducirSonido(sonido) {
    const pedido = performance.now();
    Promise.resolve(despertar()).then(() => {
        // Si el motor tardó en despertar, el momento ya pasó: mejor no sonar tarde.
        if (!contexto || contexto.state !== "running" || performance.now() - pedido > 300) return;
        tocarNotas(sonido);
    }).catch(() => {});
}

// Un segundo de «ssshh» (ruido blanco), que se reutiliza para todos los soplidos y golpes.
let ruidoBlanco = null;
function bufferDeRuido() {
    if (!ruidoBlanco) {
        ruidoBlanco = contexto.createBuffer(1, contexto.sampleRate, contexto.sampleRate);
        const datos = ruidoBlanco.getChannelData(0);
        for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;
    }
    return ruidoBlanco;
}

function tocarNotas(sonido) {
    const ahora = contexto.currentTime;
    for (const [frecuencia, inicio, duracion, final] of sonido.notas) {
        const oscilador = contexto.createOscillator();
        const ganancia = contexto.createGain();
        oscilador.type = sonido.onda;
        oscilador.frequency.setValueAtTime(frecuencia, ahora + inicio);
        // Con frecuencia final, la nota se desliza hasta ella.
        if (final) oscilador.frequency.exponentialRampToValueAtTime(Math.max(20, final), ahora + inicio + duracion);
        // El volumen sube de golpe y baja suave, para que no suene a "clic".
        ganancia.gain.setValueAtTime(0.0001, ahora + inicio);
        ganancia.gain.linearRampToValueAtTime(sonido.volumen, ahora + inicio + 0.01);
        ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + inicio + duracion);
        oscilador.connect(ganancia);
        ganancia.connect(contexto.destination);
        oscilador.start(ahora + inicio);
        oscilador.stop(ahora + inicio + duracion + 0.02);
    }
    for (const [inicio, duracion, filtro, volumen, filtroFinal, tipo = "bandpass"] of sonido.ruido || []) {
        const fuente = contexto.createBufferSource();
        const pasa = contexto.createBiquadFilter();
        const ganancia = contexto.createGain();
        fuente.buffer = bufferDeRuido();
        fuente.loop = true;
        pasa.type = tipo;
        pasa.frequency.setValueAtTime(filtro, ahora + inicio);
        if (filtroFinal && filtroFinal !== filtro) pasa.frequency.exponentialRampToValueAtTime(Math.max(20, filtroFinal), ahora + inicio + duracion);
        ganancia.gain.setValueAtTime(0.0001, ahora + inicio);
        ganancia.gain.linearRampToValueAtTime(volumen, ahora + inicio + 0.012);
        ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + inicio + duracion);
        fuente.connect(pasa);
        pasa.connect(ganancia);
        ganancia.connect(contexto.destination);
        fuente.start(ahora + inicio);
        fuente.stop(ahora + inicio + duracion + 0.02);
    }
}
