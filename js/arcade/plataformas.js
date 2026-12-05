// plataformas.js — Las reglas de «La Senda del Reino» (v185), el juego de plataformas del arcade.
//
// Aquí solo hay reglas y datos (nada se dibuja ni se guarda):
//   - las medidas y la física (cuánto salta tu héroe, qué tan rápido corre…),
//   - qué es cada letra de los niveles (los niveles están en plataformas-niveles.js),
//   - cómo choca un cuerpo contra la cuadrícula del nivel (moverCuerpo),
//   - el progreso guardado (niveles abiertos, mejores puntos, reliquias),
//   - y una revisión de que cada nivel se puede terminar (alcanzable).
//
// El motor del juego (plataformas-motor.js) usa todo esto en cada cuadro; el dibujo está en dibujo-plataformas.js.

import { NIVELES_DATOS } from "./plataformas-niveles.js";

// ===== Medidas =====
// Todo se mide en «puntos» de pixel art: una celda del nivel mide 16 × 16 puntos.
export const CELDA = 16;
export const VISTA_FILAS = 15;          // la cámara siempre muestra 15 filas de alto (240 puntos)
export const PASO = 1 / 120;            // la física avanza en pasos fijos de 1/120 s (así salta igual en cualquier teléfono)

// La física del héroe. Velocidades en puntos por segundo; aceleraciones, en puntos por segundo al cuadrado.
export const FISICA = {
    velocidadMax: 115,       // corriendo a tope: unas 7 celdas por segundo
    aceleracion: 640,        // qué tan rápido arranca en el suelo
    aceleracionAire: 430,    // en el aire se controla un poco menos
    giro: 1300,              // frenar para darse vuelta
    friccion: 780,           // al soltar el botón, se detiene rápido
    friccionAire: 160,
    hielo: { aceleracion: 170, giro: 260, friccion: 60 },   // sobre hielo se patina
    salto: 330,              // la velocidad hacia arriba al saltar
    saltoCorriendo: 0.12,    // corriendo salta un poco más (330 + 12 % de la velocidad)
    gravedad: 1500,          // la gravedad normal (al caer o al soltar el botón de salto)
    gravedadSalto: 780,      // mientras subes con el botón apretado, la gravedad pesa menos: el salto es más alto
    caidaMax: 420,           // la velocidad máxima al caer
    coyote: 0.1,             // «tiempo de coyote»: puedes saltar hasta 0,1 s después de salir del borde
    buffer: 0.12,            // si aprietas saltar un poco antes de tocar el suelo, el salto igual sale
    rebote: 260,             // el rebote al pisar a un enemigo
    reboteAlto: 360,         // …y si mantienes saltar, rebotas más alto
    // (v214) Bajo el agua (Mundo 6): todo va más lento y se nada a brazadas (cada toque de saltar es una brazada).
    agua: {
        velocidadMax: 80,    // nadando de lado, un poco más lento que corriendo
        aceleracion: 360,
        friccion: 240,       // al soltar, el agua te frena despacio
        gravedad: 330,       // te hundes despacio…
        caidaMax: 95,        // …y nunca rápido
        brazada: 175,        // la velocidad hacia arriba de cada brazada (unas 3 celdas)
        subidaMax: 200,      // lo más rápido que se sube (con brazadas seguidas o en un respiradero)
        pausaBrazada: 0.16,  // el tiempo mínimo entre dos brazadas
        salida: 340,         // el salto para salir del agua (desde la superficie)
        rebote: 0.6,         // pisar a un enemigo bajo el agua rebota menos
    },
    // (v215) Las setas saltarinas del Bosque Hueco: al pisarlas te lanzan (sin apretar nada, unas 4 filas;
    // con saltar apretado, unas 8).
    seta: 470,
};

// (v215) Los puentes de luz del Corazón del Abismo: solo existen cerca de tu farol (a esta distancia, en puntos,
// del centro del héroe al centro de la piedra). Lejos, son un contorno apagado que no se puede pisar.
export const LUZ_PUENTE = 58;

// (v214) El aliento bajo el agua, en segundos. Con la cabeza fuera del agua (o en un respiradero) se recupera.
// Si se acaba, te ahogas: es como un golpe (pierdes la armadura o la brasa; sin nada, caes).
export const ALIENTO = { max: 10, aviso: 3.5, recupera: 6, trasAhogo: 5 };

// El héroe mide 10 × 24 puntos (su caja de choques; el dibujo es un poco más grande).
export const HEROE = { ancho: 10, alto: 24 };

// ===== Las letras de los niveles =====
// Cada nivel es una cuadrícula de texto: cada letra es una celda.
export const LETRAS = {
    ".": "vacío",
    "#": "suelo",
    "=": "piedra",
    "B": "ladrillo (se rompe con armadura)",
    "?": "bloque rúnico con una moneda",
    "!": "bloque rúnico con un poder (poción de vigor o brasa rúnica)",
    "*": "bloque rúnico con la Bendición de la Llama",
    "$": "bloque rúnico con muchas monedas",
    "+": "bloque escondido con una vida (no se ve hasta que lo golpeas desde abajo)",
    "u": "bloque ya usado",
    "I": "hielo (resbala)",
    "-": "tabla: se pisa desde arriba y se atraviesa desde abajo",
    "^": "pinchos",
    "~": "lava (en el Mundo 5, tinta del olvido: también quema)",
    "A": "runa de compás plateada (firme al empezar; se turna con la dorada)",
    "E": "runa de compás dorada (se turna con la plateada)",
    "%": "pared falsa (se ve como pared, pero se atraviesa)",
    "_": "cuarto escondido (desde afuera se ve como pared; se descubre al cruzar su pared falsa)",
    "T": "antorcha (adorno)",
    "o": "moneda",
    "S": "inicio", "F": "meta (el Arco de la Llama)", "C": "punto de control", "R": "reliquia", "K": "cofre",
    "M": "plataforma que va y viene de lado (hasta la marca >)", ">": "fin del camino de una plataforma",
    "N": "plataforma que sube y baja (hasta la marca :)", ":": "fin del camino de una plataforma",
    "D": "plataforma que se derrumba al pisarla",
    "G": "cadena de fuego (gira alrededor de este bloque)",
    "V": "respiradero: suelta burbujas que te empujan hacia arriba y te devuelven el aliento (Mundo 6)",
    "H": "seta saltarina: al pisarla te lanza hacia arriba (con saltar apretado, más alto) (Mundo 7)",
    "L": "puente de luz: solo es firme cerca de tu farol (Mundo 8)",
    "e": "Esqueleto", "p": "Escorpión de raíz", "q": "Can del umbral", "s": "Sabueso de ceniza",
    "k": "Cangrejo acorazado", "v": "Murciélago de cripta", "w": "Arpía de los vientos", "j": "Cieno abisal",
    "t": "Gárgola", "y": "Cristal gélido", "z": "Raíz estranguladora (sale de una urna)", "l": "Ascua errante",
    "r": "Araña tejedora", "x": "Mazo de piedra", "b": "el jefe del mundo",
    "g": "Grimorio voraz", "h": "Espectro", "i": "Ojo vigía", "c": "Acólito de las Sombras",
    "a": "Aguaviva pálida", "n": "Sanguijuela gigante", "d": "Ahogado",
    "f": "Hongo carroñero", "m": "Gusano devorador", "Y": "Sacerdotisa velada",
};

// Celdas sólidas: no se atraviesan. "+" (escondido) solo es sólido al golpearlo desde abajo.
// "A" = una runa de compás que en este momento está firme (las apagadas quedan como "."; ver COMPAS).
// "H" = seta saltarina (se pisa y te lanza). "L" = puente de luz encendido (los apagados quedan como ".").
const SOLIDAS = new Set(["#", "=", "B", "?", "!", "*", "$", "u", "I", "U", "G", "A", "H", "L"]);
export const esSolida = (letra) => SOLIDAS.has(letra);
export const esTabla = (letra) => letra === "-";
export const esPeligro = (letra) => letra === "^" || letra === "~";

// ===== Las runas de compás (v213, Mundo 5) =====
// Dos grupos de runas que se turnan, como un reloj: la plateada ("A", grupo 0) y la dorada ("E", grupo 1).
// Cada grupo está firme «periodo» segundos y un poquito más («solape»): así, cuando una aparece, la otra todavía
// aguanta un instante y alcanzas a saltar de una a la otra. «aviso» = cuánto antes de apagarse empieza a parpadear.
//   grupo 0: firme de 0 a periodo + solape · grupo 1: firme de periodo a 2 × periodo + solape (y así, cada 2 × periodo).
// Cada nivel puede tener su propio ritmo (def.compas = el periodo en segundos).
export const COMPAS = { periodo: 2, solape: 0.4, aviso: 0.6 };

// Cuánto lleva el grupo en su vuelta: de 0 a 2 × periodo (firme mientras sea menor que periodo + solape).
function vueltaDeCompas(grupo, t, periodo) {
    const largo = periodo * 2;
    return (((t - grupo * periodo) % largo) + largo) % largo;
}

export function compasFirme(grupo, t, periodo = COMPAS.periodo) {
    return vueltaDeCompas(grupo, t, periodo) < periodo + COMPAS.solape;
}

// Para el dibujo: cuántos segundos faltan para que el grupo cambie (se apague si está firme, o aparezca si no).
export function compasFalta(grupo, t, periodo = COMPAS.periodo) {
    const v = vueltaDeCompas(grupo, t, periodo);
    return v < periodo + COMPAS.solape ? periodo + COMPAS.solape - v : periodo * 2 - v;
}

// Los enemigos: cómo se portan, cuál criatura de la Torre es (su dibujo) y su caja de choques.
//   pisable: si se vence saltándole encima · fuego: cuántas bolas de fuego aguanta (0 = no le hacen nada)
export const ENEMIGOS = {
    e: { id: "esqueleto",  nombre: "Esqueleto",             conducta: "caminante", velocidad: 28, pisable: true, fuego: 1, ancho: 12, alto: 18, dibujo: 22 },
    p: { id: "escorpion",  nombre: "Escorpión de raíz",     conducta: "caminante", velocidad: 32, pisable: true, fuego: 1, ancho: 16, alto: 12, dibujo: 22, cuidadoso: true },
    q: { id: "can",        nombre: "Can del umbral",        conducta: "caminante", velocidad: 52, pisable: true, fuego: 1, ancho: 16, alto: 13, dibujo: 22 },
    s: { id: "sabueso",    nombre: "Sabueso de ceniza",     conducta: "caminante", velocidad: 60, pisable: true, fuego: 2, ancho: 16, alto: 14, dibujo: 24, cuidadoso: true },
    k: { id: "cangrejo",   nombre: "Cangrejo acorazado",    conducta: "caparazon", velocidad: 24, pisable: true, fuego: 1, ancho: 16, alto: 13, dibujo: 22 },
    v: { id: "murcielago", nombre: "Murciélago de cripta",  conducta: "volador",   velocidad: 34, pisable: true, fuego: 1, ancho: 14, alto: 10, dibujo: 22 },
    w: { id: "arpia",      nombre: "Arpía de los vientos",  conducta: "picado",    velocidad: 40, pisable: true, fuego: 1, ancho: 14, alto: 16, dibujo: 24 },
    j: { id: "cieno",      nombre: "Cieno abisal",          conducta: "saltador",  velocidad: 60, pisable: true, fuego: 1, ancho: 14, alto: 11, dibujo: 22 },
    t: { id: "gargola",    nombre: "Gárgola",               conducta: "torreta",   velocidad: 0,  pisable: true, fuego: 2, ancho: 16, alto: 18, dibujo: 24, disparo: "bola" },
    y: { id: "cristal",    nombre: "Cristal gélido",        conducta: "torreta",   velocidad: 0,  pisable: true, fuego: 1, ancho: 14, alto: 18, dibujo: 24, disparo: "esquirla" },
    z: { id: "raiz",       nombre: "Raíz estranguladora",   conducta: "trampa",    velocidad: 0,  pisable: false, fuego: 2, ancho: 12, alto: 20, dibujo: 22 },
    l: { id: "ascua",      nombre: "Ascua errante",         conducta: "ascua",     velocidad: 0,  pisable: false, fuego: 0, ancho: 10, alto: 10, dibujo: 16 },
    r: { id: "arana",      nombre: "Araña tejedora",        conducta: "arana",     velocidad: 70, pisable: true, fuego: 1, ancho: 14, alto: 12, dibujo: 20 },
    x: { id: "mazo",       nombre: "Mazo de piedra",        conducta: "mazo",      velocidad: 0,  pisable: false, fuego: 0, ancho: 30, alto: 30, dibujo: 32 },
    // (v213) Las criaturas del Archivo del Olvido (las mismas de la Biblioteca prohibida de la Torre).
    g: { id: "grimorio",   nombre: "Grimorio voraz",        conducta: "saltador",  velocidad: 70, pisable: true, fuego: 1, ancho: 14, alto: 12, dibujo: 22 },
    h: { id: "espectro",   nombre: "Espectro",              conducta: "volador",   velocidad: 30, pisable: true, fuego: 1, ancho: 14, alto: 16, dibujo: 24 },
    i: { id: "ojo",        nombre: "Ojo vigía",             conducta: "torreta",   velocidad: 0,  pisable: true, fuego: 1, ancho: 14, alto: 14, dibujo: 22, disparo: "tinta" },
    c: { id: "acolito",    nombre: "Acólito de las Sombras", conducta: "caminante", velocidad: 34, pisable: true, fuego: 2, ancho: 12, alto: 18, dibujo: 24, cuidadoso: true },
    // (v214) Las criaturas del Mar de Abajo (las mismas de las Cisternas anegadas de la Mazmorra).
    // La aguaviva quema al tocarla (no se pisa: se esquiva); la sanguijuela patrulla y se lanza hacia ti si te acercas;
    // el ahogado camina por el fondo, pesado. Bajo el agua el fuego se apaga: aquí se pelea pisando.
    a: { id: "aguaviva",   nombre: "Aguaviva pálida",       conducta: "medusa",    velocidad: 0,  pisable: false, fuego: 1, ancho: 12, alto: 14, dibujo: 22 },
    n: { id: "sanguijuela", nombre: "Sanguijuela gigante",  conducta: "nadador",   velocidad: 36, pisable: true, fuego: 1, ancho: 16, alto: 9, dibujo: 22 },
    d: { id: "ahogado",    nombre: "Ahogado",               conducta: "caminante", velocidad: 20, pisable: true, fuego: 2, ancho: 12, alto: 18, dibujo: 24, cuidadoso: true },
    // (v215) Las criaturas del Bosque Hueco (las del Bosque de raíces de la Mazmorra): el hongo no camina, pero cada
    // tanto suelta una nube de esporas que sube; el gusano viaja bajo tierra y asoma de golpe donde estás.
    f: { id: "hongo",      nombre: "Hongo carroñero",       conducta: "hongo",     velocidad: 0,  pisable: true, fuego: 1, ancho: 14, alto: 14, dibujo: 22 },
    m: { id: "gusano",     nombre: "Gusano devorador",      conducta: "gusano",    velocidad: 46, pisable: true, fuego: 1, ancho: 14, alto: 22, dibujo: 26 },
    // (v215) La del Corazón del Abismo (del Santuario de las Sombras): flota hacia ti y se cubre con su velo
    // (con el velo puesto no se la puede tocar… ni te toca).
    Y: { id: "sacerdotisa", nombre: "Sacerdotisa velada",   conducta: "velada",    velocidad: 26, pisable: true, fuego: 2, ancho: 12, alto: 20, dibujo: 26 },
};

// Los jefes: uno al final de cada mundo. golpes = cuántos pisotones aguanta.
export const JEFES = {
    caballero: { id: "caballero", nombre: "Caballero sin Nombre", golpes: 3, ancho: 22, alto: 36, dibujo: 48, fuego: 0.25 },
    golem:     { id: "golem",     nombre: "Gólem de hierro",      golpes: 4, ancho: 30, alto: 40, dibujo: 52, fuego: 0.2 },
    dragon:    { id: "dragon",    nombre: "Dragón de la tormenta", golpes: 4, ancho: 40, alto: 28, dibujo: 56, fuego: 0.25, flota: true },
    demonio:   { id: "demonio",   nombre: "Señor de la Fragua",   golpes: 5, ancho: 32, alto: 42, dibujo: 56, fuego: 0.15 },
    // (v213) El Archivista: su dibujo es el guardián de la Biblioteca prohibida de la Torre (id "liche").
    archivista: { id: "liche",    nombre: "El Archivista",        golpes: 5, ancho: 24, alto: 38, dibujo: 52, fuego: 0.2, flota: true },
    // (v214) La Bestia de las Mareas: su dibujo es la Bestia de la cisterna de la Mazmorra (id "kraken"). Vive bajo el agua.
    marea:     { id: "kraken",    nombre: "La Bestia de las Mareas", golpes: 6, ancho: 40, alto: 34, dibujo: 60, fuego: 0.15, flota: true },
    // (v215) El Árbol Hueco (el guardián del Bosque de raíces, id "arbol"): no se mueve de su sitio; ataca con raíces.
    arbol:     { id: "arbol",     nombre: "El Árbol Hueco",       golpes: 6, ancho: 40, alto: 52, dibujo: 68, fuego: 0.2 },
    // (v215) El Rey Hueco (el guardián del Corazón del Abismo, id "rey-hueco"): el último jefe de la Senda.
    rey:       { id: "rey-hueco", nombre: "El Rey Hueco",         golpes: 7, ancho: 26, alto: 40, dibujo: 56, fuego: 0.15, flota: true },
};
// flota: vuela (no le pesa la gravedad) y empieza alto, en la fila 4.

// Los poderes que salen de los bloques rúnicos.
export const PODERES = {
    pocion:    { nombre: "Poción de vigor",        texto: "Te pone la armadura: aguantas un golpe y rompes ladrillos." },
    brasa:     { nombre: "Brasa rúnica",           texto: "Lanzas bolas de fuego (botón 🔥). Si te golpean, vuelves a la armadura." },
    bendicion: { nombre: "Bendición de la Llama",  texto: "Unos segundos invencible: lo que tocas, cae." },
    vida:      { nombre: "Amuleto de vida",        texto: "Una vida más." },
};

export const BENDICION_SEGUNDOS = 9;

// ===== Puntos =====
export const PUNTOS = {
    moneda: 10, pisoton: 100, fuego: 100, concha: 200, ladrillo: 20, poder: 500, reliquia: 1000, cofre: 50,
    meta: 1000, porSegundo: 10,   // al llegar a la meta: 1000 + 10 por cada segundo que te sobró
    jefe: 5000,
};
export const MONEDAS_POR_VIDA = 100;   // cada 100 monedas, una vida más
export const VIDAS = 3;

// ===== Los mundos =====
// musica: la pista de musica.js que suena en sus niveles (en los jefes suena «batalla»).
export const MUNDOS = [
    { numero: 1, id: "alba",      nombre: "Campos del Alba",        musica: "alba",
      texto: "Colinas al amanecer y las ruinas del viejo reino. Los muertos de la última guerra todavía patrullan." },
    { numero: 2, id: "minas",     nombre: "Minas de Cristal",       musica: "misterio",
      texto: "Galerías bajo la montaña donde los cristales brillan solos. Abajo, algo enorme golpea el hierro." },
    { numero: 3, id: "cumbres",   nombre: "Cumbres de la Tormenta", musica: "epica",
      texto: "Hielo, viento y precipicios. Sobre las nubes, el dragón vigila el último paso." },
    { numero: 4, id: "fortaleza", nombre: "Fortaleza de la Llama",  musica: "abismo",
      texto: "La fortaleza que custodiaba la Llama, tomada por el fuego del abismo. Su trono esconde algo más hondo." },
    { numero: 5, id: "archivo",   nombre: "El Archivo del Olvido",  musica: "nocturno",
      texto: "Bajo la fortaleza, estantes sin fin con todo lo que el reino olvidó. La tinta quema y las runas se turnan al compás." },
    { numero: 6, id: "mar",       nombre: "El Mar de Abajo",        musica: "lectura",
      texto: "Un mar quieto bajo la roca y, en su fondo, la ciudad hundida de los primeros Vigías. Aquí se nada, se cuida el aliento y se siguen las corrientes." },
    { numero: 7, id: "bosque",    nombre: "El Bosque Hueco",        musica: "misterio",
      texto: "Bajo el mar, las raíces del mundo forman un bosque al revés. Los hongos dan la única luz y las setas te lanzan hacia arriba." },
    { numero: 8, id: "corazon",   nombre: "El Corazón del Abismo",  musica: "abismo",
      texto: "El fondo de todo, donde nacen las Sombras. Solo tu farol hace firmes los puentes de luz, y los espejos negros llevan de un lado a otro." },
];

// Todos los niveles, en orden. Cada uno: { id: "1-2", mundo, numero, nombre, tiempo, jefe?, arena?, filas }.
export const NIVELES = NIVELES_DATOS;
export const POR_ID = Object.fromEntries(NIVELES.map((n) => [n.id, n]));
export const RELIQUIAS_POR_NIVEL = 3;
export const nivelesDelMundo = (numero) => NIVELES.filter((n) => n.mundo === numero);
export const mundoDe = (nivel) => MUNDOS[nivel.mundo - 1];


// ===== Leer un nivel =====
// Convierte la cuadrícula de texto en datos: las celdas (solo el terreno) y las cosas que se mueven o se recogen.
export function prepararNivel(def) {
    const filas = def.filas;
    const alto = filas.length;
    const ancho = filas[0].length;
    const celdas = [];
    const n = {
        id: def.id, mundo: def.mundo, ancho, alto, celdas, inicio: null, meta: null,
        controles: [], reliquias: [], cofres: [], enemigos: [], plataformas: [], derrumbes: [], cadenas: [], jefe: null,
        escondites: [], escondite: {},   // los cuartos escondidos: [["c,f", …]] y, para cada celda, de qué escondite es
        compases: [], compas: {},        // las runas de compás: [{ c, f, grupo }] y, para cada celda "c,f", su grupo
        agua: new Uint8Array(ancho * alto), aguas: [],   // (v214) 1 = esa celda está bajo el agua · las zonas, para el dibujo
        respiraderos: [], corrientes: [],
        luces: [], espejos: [],          // (v215) los puentes de luz [{ c, f }] y los pares de espejos [{ a: {c, f}, b: {c, f} }]
    };
    filas.forEach((fila, f) => {
        if (fila.length !== ancho) throw new Error(`El nivel ${def.id} tiene la fila ${f} de otro largo (${fila.length} en vez de ${ancho}).`);
        [...fila].forEach((letra, c) => {
            let queda = letra;   // lo que queda en la cuadrícula (el terreno)
            if (letra === "S") { n.inicio = { c, f }; queda = "."; }
            else if (letra === "F") { n.meta = { c, f }; queda = "."; }
            else if (letra === "C") { n.controles.push({ c, f }); queda = "."; }
            else if (letra === "R") { n.reliquias.push({ c, f, i: n.reliquias.length }); queda = "."; }
            else if (letra === "K") { n.cofres.push({ c, f }); queda = "."; }
            else if (letra === "M" || letra === "N") { n.plataformas.push({ tipo: letra === "M" ? "lado" : "alto", c, f }); queda = "."; }
            else if (letra === "D") {
                const anterior = n.derrumbes[n.derrumbes.length - 1];
                if (anterior && anterior.f === f && anterior.c + anterior.ancho === c) anterior.ancho += 1;   // varias D seguidas: una sola plataforma
                else n.derrumbes.push({ c, f, ancho: 1 });
                queda = ".";
            }
            else if (letra === ">" || letra === ":" || letra === " ") queda = ".";
            else if (letra === "G") n.cadenas.push({ c, f });
            else if (letra === "V") { n.respiraderos.push({ c, f }); queda = "."; }
            else if (letra === "L") n.luces.push({ c, f });   // (empieza firme; el motor la apaga si tu farol está lejos)
            else if (letra === "A" || letra === "E") {
                // Las dos empiezan firmes (al empezar, la dorada todavía está en su «solape»); el motor las turna.
                const grupo = letra === "A" ? 0 : 1;
                n.compases.push({ c, f, grupo });
                n.compas[`${c},${f}`] = grupo;
                queda = "A";
            }
            else if (letra === "z") { n.enemigos.push({ letra, c, f }); queda = "U"; }   // la raíz vive en una urna
            else if (letra === "b") { n.jefe = { c, f }; queda = "."; }
            else if (ENEMIGOS[letra]) { n.enemigos.push({ letra, c, f }); queda = "."; }
            else if (!LETRAS[letra]) throw new Error(`Letra desconocida «${letra}» en el nivel ${def.id} (columna ${c}, fila ${f}).`);
            celdas.push(queda);
        });
    });
    // Los escondites: desde cada «_», todas las celdas del cuarto (también las que tienen monedas, reliquias o cofres)
    // y las paredes falsas «%» que lo tocan. Hasta que el héroe entra, todo eso se dibuja como pared.
    const adentro = (c, f) => "_oRK".includes(filas[f]?.[c] ?? "#");
    for (let f = 0; f < alto; f++) {
        for (let c = 0; c < ancho; c++) {
            if (filas[f][c] !== "_" || `${c},${f}` in n.escondite) continue;
            const numero = n.escondites.length;
            const celdasDelCuarto = [];
            const pendientes = [[c, f]];
            const marcar = (x, y) => { n.escondite[`${x},${y}`] = numero; celdasDelCuarto.push(`${x},${y}`); };
            marcar(c, f);
            while (pendientes.length) {
                const [x, y] = pendientes.pop();
                for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const [x2, y2] = [x + dx, y + dy];
                    if (`${x2},${y2}` in n.escondite) continue;
                    if (adentro(x2, y2)) { marcar(x2, y2); pendientes.push([x2, y2]); }
                    else if (filas[y2]?.[x2] === "%") marcar(x2, y2);
                }
            }
            n.escondites.push(celdasDelCuarto);
        }
    }
    // (v214) El agua: cada zona [c0, c1, f] = de la columna c0 a la c1, desde la fila f (la superficie) hasta el fondo.
    for (const [c0, c1, f0] of def.agua || []) {
        n.aguas.push({ c0, c1, f: f0 });
        for (let f = f0; f < alto; f++) for (let c = Math.max(0, c0); c <= Math.min(ancho - 1, c1); c++) n.agua[f * ancho + c] = 1;
    }
    // Las corrientes: [c0, c1, f0, f1, vx, vy] = un rectángulo de celdas (bajo el agua) que te empuja a esa velocidad.
    n.corrientes = (def.corrientes || []).map(([c0, c1, f0, f1, vx, vy]) => ({
        c0, c1, f0, f1, vx, vy, x0: c0 * CELDA, x1: (c1 + 1) * CELDA, y0: f0 * CELDA, y1: (f1 + 1) * CELDA,
    }));
    // (v215) Los espejos negros: [c1, f1, c2, f2] = dos «puertas» (la celda donde quedan los pies y la de arriba).
    // Al entrar en una, sales por la otra.
    n.espejos = (def.espejos || []).map(([c1, f1, c2, f2]) => ({ a: { c: c1, f: f1 }, b: { c: c2, f: f2 } }));
    // Cada respiradero sopla hacia arriba hasta la superficie (o hasta chocar con algo sólido).
    for (const r of n.respiraderos) {
        let f = r.f;
        while (f > 0 && n.agua[(f - 1) * ancho + r.c] && !esSolida(celdas[(f - 1) * ancho + r.c])) f--;
        r.arriba = f;
    }
    // Dónde termina el camino de cada plataforma móvil: la marca > a su derecha, o : en su columna.
    for (const p of n.plataformas) {
        if (p.tipo === "lado") {
            const hasta = filas[p.f].indexOf(">", p.c);
            p.hasta = hasta >= 0 ? hasta : p.c;
        } else {
            let hasta = p.f;
            for (let f = 0; f < alto; f++) if (filas[f][p.c] === ":") hasta = f;
            p.hasta = hasta;
        }
    }
    return n;
}

// La letra de una celda. Fuera del nivel: a los lados hay muro; arriba, aire; abajo, el vacío.
export function celda(nivel, c, f) {
    if (c < 0 || c >= nivel.ancho) return "#";
    if (f < 0 || f >= nivel.alto) return ".";
    return nivel.celdas[f * nivel.ancho + c];
}

// (v214) ¿Esa celda está bajo el agua? ¿Y ese punto (en puntos del nivel)?
export function mojada(nivel, c, f) {
    if (c < 0 || c >= nivel.ancho || f < 0 || f >= nivel.alto) return false;
    return nivel.agua[f * nivel.ancho + c] === 1;
}
export const enAgua = (nivel, x, y) => mojada(nivel, Math.floor(x / CELDA), Math.floor(y / CELDA));

export function ponerCelda(nivel, c, f, letra) {
    if (c < 0 || c >= nivel.ancho || f < 0 || f >= nivel.alto) return;
    nivel.celdas[f * nivel.ancho + c] = letra;
}


// ===== Los choques contra la cuadrícula =====
// cuerpo = { x, y, ancho, alto, vx, vy } (x, y = la esquina de arriba a la izquierda, en puntos).
// Se mueve primero de lado y después de arriba abajo, en pasitos de 6 puntos como máximo (así nunca atraviesa
// una pared aunque vaya muy rápido). Devuelve lo que pasó:
//   { arriba: [{ c, f }] celdas que golpeó con la cabeza, pared: -1 | 0 | 1, suelo: la letra que pisa o null }
// opciones.tablas = false: atraviesa las tablas (los enemigos que vuelan, por ejemplo).
export function moverCuerpo(cuerpo, nivel, dt, opciones = {}) {
    const res = { arriba: [], pared: 0, suelo: null };
    const dx = cuerpo.vx * dt;
    const dy = cuerpo.vy * dt;
    const pasos = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 6));
    let chocoEnY = false;
    for (let i = 0; i < pasos; i++) {
        if (!res.pared) moverEnX(cuerpo, nivel, dx / pasos, res);    // si ya chocó contra una pared, deja de moverse de lado
        if (!chocoEnY) chocoEnY = moverEnY(cuerpo, nivel, dy / pasos, res, opciones);
    }
    res.suelo = res.suelo || sueloBajo(cuerpo, nivel, opciones);
    return res;
}

// Las celdas (columnas o filas) que ocupa un tramo [desde, hasta) en puntos.
const primera = (p) => Math.floor(p / CELDA);
const ultima = (p) => Math.floor((p - 0.001) / CELDA);

function moverEnX(c, nivel, d, res) {
    if (!d) return;
    c.x += d;
    const f0 = primera(c.y);
    const f1 = ultima(c.y + c.alto);
    const col = d > 0 ? ultima(c.x + c.ancho) : primera(c.x);
    for (let f = f0; f <= f1; f++) {
        if (!esSolida(celda(nivel, col, f))) continue;
        if (d > 0) c.x = col * CELDA - c.ancho;
        else c.x = (col + 1) * CELDA;
        c.vx = 0;
        res.pared = d > 0 ? 1 : -1;
        return;
    }
}

// Devuelve true si chocó (contra el suelo o el techo).
function moverEnY(c, nivel, d, res, opciones) {
    if (!d) return false;
    const abajoAntes = c.y + c.alto;
    c.y += d;
    const c0 = primera(c.x);
    const c1 = ultima(c.x + c.ancho);
    if (d > 0) {
        const fila = ultima(c.y + c.alto);
        for (let col = c0; col <= c1; col++) {
            const letra = celda(nivel, col, fila);
            const tabla = esTabla(letra) && opciones.tablas !== false && abajoAntes <= fila * CELDA + 0.01;
            if (esSolida(letra) || tabla) {
                c.y = fila * CELDA - c.alto;
                c.vy = 0;
                res.suelo = letra;
                return true;
            }
        }
        return false;
    } else {
        const fila = primera(c.y);
        let choco = false;
        for (let col = c0; col <= c1; col++) {
            const letra = celda(nivel, col, fila);
            // El bloque escondido solo es sólido si lo golpeas desde abajo (y solo lo puede descubrir el héroe).
            if (esSolida(letra) || (letra === "+" && opciones.esconditos)) {
                choco = true;
                res.arriba.push({ c: col, f: fila });
            }
        }
        if (choco) {
            c.y = (fila + 1) * CELDA;
            c.vy = 0;
        }
        return choco;
    }
}

// ¿Qué hay justo debajo de los pies? (la letra, o null si es aire)
export function sueloBajo(c, nivel, opciones = {}) {
    const fila = primera(c.y + c.alto + 0.5);
    if (Math.abs(c.y + c.alto - fila * CELDA) > 0.6) return null;
    for (let col = primera(c.x); col <= ultima(c.x + c.ancho); col++) {
        const letra = celda(nivel, col, fila);
        if (esSolida(letra) || (esTabla(letra) && opciones.tablas !== false)) return letra;
    }
    return null;
}

// ¿Toca el cuerpo alguna celda con esa condición? Devuelve las celdas que toca.
export function celdasQueToca(c, nivel, condicion) {
    const lista = [];
    for (let f = primera(c.y); f <= ultima(c.y + c.alto); f++) {
        for (let col = primera(c.x); col <= ultima(c.x + c.ancho); col++) {
            const letra = celda(nivel, col, f);
            if (condicion(letra)) lista.push({ c: col, f, letra });
        }
    }
    return lista;
}

// ¿Se tocan dos cajas? { x, y, ancho, alto }
export function seTocan(a, b) {
    return a.x < b.x + b.ancho && a.x + a.ancho > b.x && a.y < b.y + b.alto && a.y + a.alto > b.y;
}


// ===== El progreso guardado =====
// estado.arcade.plataformas = { niveles: { "1-1": { mejor, reliquias: [0, 2], tiempo, ganadoEn, veces } } }
//   mejor = los mejores puntos al terminar ese nivel · reliquias = cuáles encontraste (0, 1 y 2)
//   tiempo = lo más rápido que lo terminaste (segundos) · ganadoEn = la primera vez que lo terminaste
// Qué niveles están abiertos NO se guarda: se calcula (el primero siempre; los demás, si terminaste el anterior).
export function progresoInicial() {
    return { niveles: {} };
}

export function nivelGanado(progreso, id) {
    return Boolean(progreso?.niveles?.[id]?.ganadoEn);
}

export function nivelAbierto(progreso, id) {
    const i = NIVELES.findIndex((n) => n.id === id);
    if (i < 0) return false;
    const def = NIVELES[i];
    if (def.requiere?.reliquias && totalReliquias(progreso) < def.requiere.reliquias) return false;
    return i === 0 || nivelGanado(progreso, NIVELES[i - 1].id) || nivelGanado(progreso, id);
}

export function mundoAbierto(progreso, numero) {
    const primero = nivelesDelMundo(numero)[0];
    return Boolean(primero) && nivelAbierto(progreso, primero.id);
}

export function reliquiasDe(progreso, id) {
    return progreso?.niveles?.[id]?.reliquias || [];
}

export function totalReliquias(progreso) {
    return Object.values(progreso?.niveles || {}).reduce((suma, n) => suma + (n.reliquias || []).length, 0);
}

export const RELIQUIAS_TOTALES = NIVELES.filter((n) => !n.jefe).length * RELIQUIAS_POR_NIVEL;

// El siguiente nivel en el orden (o null si era el último).
export function siguienteNivel(id) {
    const i = NIVELES.findIndex((n) => n.id === id);
    return i >= 0 && i + 1 < NIVELES.length ? NIVELES[i + 1].id : null;
}

// Anota un nivel terminado. resultado = { gano, puntos, reliquias: [índices], tiempo (segundos usados) }.
// Si no llegaste a la meta, no se anota nada (las reliquias solo cuentan si terminas el nivel).
// Devuelve qué cambió: { primeraVez, nuevas (reliquias nuevas), mejor (si mejoraste tus puntos), abre (el nivel que se abrió) }.
export function registrarNivel(progreso, id, resultado, fecha) {
    if (!resultado.gano || !POR_ID[id]) return { primeraVez: false, nuevas: [], mejor: false, abre: null };
    const antes = progreso.niveles[id] || { mejor: 0, reliquias: [], tiempo: null, ganadoEn: null, veces: 0 };
    const abiertosAntes = NIVELES.filter((n) => nivelAbierto(progreso, n.id)).map((n) => n.id);
    const validas = [...new Set(resultado.reliquias || [])].filter((i) => Number.isInteger(i) && i >= 0 && i < RELIQUIAS_POR_NIVEL);
    const nuevas = validas.filter((i) => !antes.reliquias.includes(i));
    const puntos = Math.max(0, Math.floor(resultado.puntos || 0));
    const tiempo = Math.max(0, Math.round(resultado.tiempo || 0));
    progreso.niveles[id] = {
        mejor: Math.max(antes.mejor, puntos),
        reliquias: [...antes.reliquias, ...nuevas].sort((a, b) => a - b),
        tiempo: antes.tiempo === null ? tiempo : Math.min(antes.tiempo, tiempo),
        ganadoEn: antes.ganadoEn || fecha,
        veces: (antes.veces || 0) + 1,
    };
    const abre = NIVELES.map((n) => n.id).find((otro) => !abiertosAntes.includes(otro) && nivelAbierto(progreso, otro)) || null;
    return { primeraVez: !antes.ganadoEn, nuevas, mejor: puntos > antes.mejor, abre };
}


// ===== ¿Se puede terminar el nivel? =====
// Una revisión aproximada (y un poco desconfiada) para las pruebas: busca, desde el inicio, todas las celdas donde
// el héroe puede pararse, con saltos que el héroe de verdad puede hacer (con margen). Si la meta queda fuera,
// el nivel está mal hecho. No cuenta a los enemigos (se pueden pisar o esquivar) ni los poderes.
//
// «Pararse en (c, f)» = los pies en la celda f: (c, f) y (c, f − 1) libres, y algo que pisar en (c, f + 1).
// Saltos (dc = celdas de lado, sube = filas hacia arriba): sube 4 → hasta 3 de lado; sube 2–3 → hasta 4; sube 0–1 → hasta 5;
// bajando d filas → hasta 5 + d/2 (máx. 8). El héroe real llega más lejos (≈ 4,4 filas y 5,4 celdas).
export function alcanzable(nivel) {
    const libre = (c, f) => {
        if (c < 0 || c >= nivel.ancho) return false;
        if (f < 0) return true;
        if (f >= nivel.alto) return false;
        if (`${c},${f}` in nivel.compas) return true;   // una runa de compás: a ratos se apaga y se puede cruzar
        const letra = celda(nivel, c, f);
        return !esSolida(letra) && !esPeligro(letra);
    };
    // Lo que se puede pisar, además del terreno: las plataformas móviles (todo su camino) y las que se derrumban.
    const apoyos = new Set();
    for (const p of nivel.plataformas) {
        if (p.tipo === "lado") {
            for (let c = Math.min(p.c, p.hasta); c <= Math.max(p.c, p.hasta) + 2; c++) apoyos.add(`${c},${p.f}`);
        } else {
            for (let f = Math.min(p.f, p.hasta); f <= Math.max(p.f, p.hasta); f++) for (let c = p.c; c < p.c + 3; c++) apoyos.add(`${c},${f}`);
        }
    }
    for (const d of nivel.derrumbes) for (let c = d.c; c < d.c + d.ancho; c++) apoyos.add(`${c},${d.f}`);
    for (const k of nivel.compases) apoyos.add(`${k.c},${k.f}`);   // …y las runas de compás (a ratos están firmes)
    const pisable = (c, f) => {
        if (!libre(c, f) || !libre(c, f - 1) || f + 1 >= nivel.alto) return false;
        if (mojada(nivel, c, f)) return true;   // (v214) bajo el agua se puede flotar en cualquier lado
        const abajo = celda(nivel, c, f + 1);
        return esSolida(abajo) || esTabla(abajo) || apoyos.has(`${c},${f + 1}`);
    };
    const rectanguloLibre = (cA, cB, fA, fB) => {
        for (let c = Math.min(cA, cB); c <= Math.max(cA, cB); c++) {
            for (let f = Math.min(fA, fB); f <= Math.max(fA, fB); f++) if (!libre(c, f)) return false;
        }
        return true;
    };
    // (v215) Parado sobre una seta saltarina: el rebote sube hasta 8 filas (con saltar apretado), un poco menos de lado.
    const rebote = (c, f, c2, f2) => {
        const dc = Math.abs(c2 - c);
        const sube = f - f2;
        if (sube > 8 || dc > (sube >= 6 ? 3 : sube >= 3 ? 4 : 5)) return false;
        const pies = f - Math.max(sube + 1, 4);
        return rectanguloLibre(c, c, pies - 1, f) && rectanguloLibre(c, c2, pies - 1, pies) && rectanguloLibre(c2, c2, pies - 1, f2);
    };
    const puedeSaltar = (c, f, c2, f2) => {
        const dc = Math.abs(c2 - c);
        const sube = f - f2;   // > 0 = hacia arriba
        if (celda(nivel, c, f + 1) === "H" && rebote(c, f, c2, f2)) return true;
        if (sube > 4) return false;
        const maxLado = sube >= 4 ? 3 : sube >= 2 ? 4 : sube >= 0 ? 5 : Math.min(8, 5 + Math.floor(-sube / 2));
        if (dc > maxLado) return false;
        if (dc <= 1 && sube <= 0) {
            // Bajar de un borde: basta con que el camino esté libre.
            return rectanguloLibre(c, c2, f - 1, f) && rectanguloLibre(c2, c2, f - 1, f2);
        }
        // ¿Cuánto sube el arco? Lo que haga falta para llegar, y para saltos largos, un poco más.
        let arco = Math.max(sube > 0 ? sube + 1 : 0, dc <= 3 ? 2 : 3);
        if (sube < 0) arco = Math.max(sube > 0 ? sube + 1 : 0, arco - Math.floor(-sube / 2));
        const pies = f - arco;   // la fila de los pies en lo más alto del salto
        return rectanguloLibre(c, c, pies - 1, f) && rectanguloLibre(c, c2, pies - 1, pies) && rectanguloLibre(c2, c2, pies - 1, f2);
    };

    const visto = new Set();
    const cola = [];
    if (nivel.inicio && pisable(nivel.inicio.c, nivel.inicio.f)) {
        visto.add(`${nivel.inicio.c},${nivel.inicio.f}`);
        cola.push(nivel.inicio);
    }
    while (cola.length) {
        const { c, f } = cola.shift();
        // (v215) Parado en un espejo negro: sales por el otro.
        for (const { a, b } of nivel.espejos) {
            for (const [desde, hacia] of [[a, b], [b, a]]) {
                const clave = `${hacia.c},${hacia.f}`;
                if (desde.c === c && desde.f === f && !visto.has(clave) && pisable(hacia.c, hacia.f)) { visto.add(clave); cola.push(hacia); }
            }
        }
        const alto = celda(nivel, c, f + 1) === "H" ? 8 : 4;
        for (let c2 = c - 8; c2 <= c + 8; c2++) {
            for (let f2 = f - alto; f2 <= nivel.alto - 2; f2++) {
                const clave = `${c2},${f2}`;
                if (visto.has(clave) || !pisable(c2, f2)) continue;
                const caminando = f2 === f && Math.abs(c2 - c) === 1;
                // (v214) Nadando: de una celda con agua a otra cercana (o a un piso cercano), si el camino está libre.
                const nadando = mojada(nivel, c, f) && Math.abs(c2 - c) <= 2 && Math.abs(f2 - f) <= 2 &&
                    rectanguloLibre(c, c2, Math.min(f, f2) - 1, Math.max(f, f2));
                if (!caminando && !nadando && !puedeSaltar(c, f, c2, f2)) continue;
                visto.add(clave);
                cola.push({ c: c2, f: f2 });
            }
        }
    }
    const llega = (c, f, alcance) => {
        for (let dc = -1; dc <= 1; dc++) {
            for (let df = 0; df <= alcance; df++) {
                if (!visto.has(`${c + dc},${f + df}`)) continue;
                // la columna entre los pies y la cosa tiene que estar libre (para alcanzarla de un salto)
                if (rectanguloLibre(c, c, f, f + df)) return true;
            }
        }
        return false;
    };
    return {
        celdas: visto.size,
        visitadas: visto,   // las celdas "c,f" donde el héroe puede pararse (sirve para ver dónde se corta un nivel)
        meta: Boolean(nivel.meta) && llega(nivel.meta.c, nivel.meta.f, 1),
        reliquias: nivel.reliquias.map((r) => llega(r.c, r.f, 4)),
        controles: nivel.controles.map((k) => llega(k.c, k.f, 1)),
    };
}
