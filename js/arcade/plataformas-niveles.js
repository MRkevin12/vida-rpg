// plataformas-niveles.js — Los niveles de «La Senda del Reino» (v185). Solo datos.
//
// Cada nivel es una cuadrícula de 15 filas (fila 0 = arriba, fila 14 = abajo). Las letras están en plataformas.js › LETRAS.
// Para no escribir cada fila a mano (¡son casi 200 letras!), cada nivel se arma como una receta con nivel({...}):
//   1. se llena el suelo (filas 13 y 14) con «suelo» (por defecto "#"; "." = sin suelo, todo vacío),
//   2. se abren los huecos (pozos o lava): [columna, cuántas celdas, con qué se llenan ("." o "~")],
//   3. se ponen las piezas (escaleras, columnas, bloques…),
//   4. y al final lo de cada fila: filas: { 9: { 12: "?" } } = en la fila 9, columna 12, un bloque rúnico.
// Así se lee dónde está cada cosa. Los pies del héroe, parado en el suelo, quedan en la fila 12.
//
// Las pruebas revisan que todos los niveles midan bien, tengan inicio y meta, y que la meta y las reliquias se
// puedan alcanzar con los saltos del héroe (plataformas.js › alcanzable). Si cambias un nivel, corre las pruebas.

const ALTO = 15;
const SUELO = 13;   // la primera fila del suelo

function nivel(datos) {
    const { id, ancho } = datos;
    const g = Array.from({ length: ALTO }, () => Array(ancho).fill("."));
    const poner = (c, f, texto) => {
        [...texto].forEach((letra, i) => {
            if (f < 0 || f >= ALTO || c + i < 0 || c + i >= ancho) {
                throw new Error(`Nivel ${id}: «${texto}» se sale del nivel (columna ${c}, fila ${f}).`);
            }
            g[f][c + i] = letra;
        });
    };
    const suelo = datos.suelo ?? "#";
    for (let f = SUELO; f < ALTO; f++) g[f].fill(suelo);
    for (const [c, largo, relleno = "."] of datos.huecos || []) {
        for (let f = SUELO; f < ALTO; f++) poner(c, f, relleno.repeat(largo));
    }
    for (const pieza of datos.piezas || []) pieza(poner);
    for (const [f, cosas] of Object.entries(datos.filas || {})) {
        for (const [c, texto] of Object.entries(cosas)) poner(Number(c), Number(f), texto);
    }
    const { piezas, huecos, filas, suelo: _, ...resto } = datos;
    return { ...resto, filas: g.map((fila) => fila.join("")) };
}

// ===== Piezas =====
// Una escalera de «alto» escalones que sube hacia la derecha (o baja, con baja = true), apoyada en el suelo.
const escalera = (c, alto, baja = false, letra = "=") => (poner) => {
    for (let i = 0; i < alto; i++) {
        const h = baja ? alto - i : i + 1;
        for (let k = 0; k < h; k++) poner(c + i, SUELO - 1 - k, letra);
    }
};
// Un rectángulo de una letra: desde (c, f), «ancho» celdas de ancho y «alto» de alto.
const bloque = (c, f, ancho, alto, letra = "=") => (poner) => {
    for (let k = 0; k < alto; k++) poner(c, f + k, letra.repeat(ancho));
};
// Una columna que sale del fondo (fila 14) y llega hasta la fila «arriba» (para pilares en medio de un pozo o de la lava).
const columna = (c, arriba, ancho = 2, letra = "=") => bloque(c, arriba, ancho, ALTO - arriba, letra);
// Un techo de roca (o de castillo) de «alto» filas, desde la columna c, «ancho» celdas.
const techo = (c, ancho, alto = 2, letra = "#") => bloque(c, 0, ancho, alto, letra);
// Un hueco en el techo bajo, para que un mazo tenga de dónde caer.
const nicho = (c, desde, hasta) => bloque(c, desde, 2, hasta - desde + 1, ".");
// Un escondite: un cuarto de «_» (desde afuera se ve como pared) y su pared falsa «%» en la columna «puerta»
// (las dos filas de abajo). Al cruzar la pared falsa, el cuarto se descubre.
const escondite = (c, f, ancho, alto, puerta) => (poner) => {
    for (let k = 0; k < alto; k++) poner(c, f + k, "_".repeat(ancho));
    for (const k of [alto - 2, alto - 1]) poner(puerta, f + k, "%");
};


// ===================== Mundo 1: Campos del Alba =====================
// Esqueletos, cangrejos, cienos, raíces y murciélagos. Aprendes a saltar, a romper bloques y a buscar secretos.

const N1_1 = nivel({
    id: "1-1", mundo: 1, numero: 1, nombre: "El camino del alba", tiempo: 300, ancho: 180,
    huecos: [[38, 3], [70, 3], [108, 3], [113, 3], [118, 3]],
    piezas: [
        bloque(30, 11, 2, 2), bloque(34, 10, 2, 3),                     // dos pilares para aprender a saltar
        escalera(58, 4), bloque(62, 9, 2, 4), escalera(64, 4, true),    // una pirámide de piedra
        bloque(61, 6, 3, 1),                                            // una repisa sobre la pirámide
        bloque(111, 11, 2, 2), bloque(116, 10, 2, 3),                   // islas entre los pozos
        bloque(124, 10, 10, 3, "#"),                                    // una colina…
        escondite(130, 11, 3, 2, 133),                                  // …con una cueva escondida tras una pared falsa
        escalera(154, 4), bloque(158, 9, 4, 4),                         // la escalera final
        bloque(163, 5, 2, 1),                                           // la repisa alta
    ],
    filas: {
        2: { 165: "R" },
        3: { 62: "R" },
        5: { 19: "?" },
        6: { 97: "oooo", 126: "?$?" },
        7: { 97: "----" },
        8: { 17: "ooooo", 116: "oo" },
        9: { 6: "?", 12: "?", 17: "B!B?B", 46: "B?B", 52: "?", 80: "?", 103: "+", 111: "oo", 128: "e", 144: "*" },        10: { 8: "ooo", 38: "ooo", 70: "ooo", 92: "----" },   // (v186) monedas a la vista desde el primer paso
        11: { 41: "oooo", 130: "o", 132: "o", 166: "ooooo" },
        12: { 3: "S", 10: "e", 26: "e", 32: "e", 50: "e", 53: "e", 78: "k", 84: "e", 86: "T", 88: "C", 90: "T", 99: "j",
              131: "R", 140: "z", 147: "e", 149: "e", 151: "k", 172: "F" },
    },
});

const N1_2 = nivel({
    id: "1-2", mundo: 1, numero: 2, nombre: "Ruinas del viejo puente", tiempo: 300, ancho: 186,
    huecos: [[24, 15], [57, 21], [91, 13], [164, 3]],
    piezas: [
        bloque(47, 5, 3, 1),                                           // una repisa alta (reliquia)
        columna(93, 11), columna(97, 9), columna(101, 10),             // pilares del puente caído
        bloque(116, 6, 12, 7),                                         // la muralla en ruinas…
        escondite(117, 11, 3, 2, 116),                                 // …con un cuarto escondido
        escalera(156, 4), bloque(160, 9, 3, 4),
    ],
    filas: {
        3: { 48: "R" },
        4: { 98: "R", 118: "oooo" },
        5: { 122: "e" },
        6: { 31: "v", 96: "v", 112: ":" },   // «:» = hasta dónde sube la plataforma N de la fila 12
        7: { 62: "oooooooo" },
        8: { 29: "ooo" },
        9: { 8: "?", 19: "B!B", 44: "?B?", 132: "?B?B", 146: "+" },
        10: { 24: "----..---..----", 58: "M", 72: ">" },
        11: { 10: "ooo", 150: "ooo" },
        12: { 2: "S", 18: "e", 52: "t", 80: "T", 82: "C", 84: "T", 88: "k", 106: "e", 109: "e", 112: "N",
              118: "R", 136: "j", 140: "t", 150: "e", 153: "e", 178: "F" },
    },
});

const N1_3 = nivel({
    id: "1-3", mundo: 1, numero: 3, nombre: "Bosque de los susurros", tiempo: 300, ancho: 188,
    huecos: [[54, 4], [62, 4], [163, 4]],
    piezas: [
        bloque(100, 3, 6, 10, "#"),                                    // el tronco hueco (se pasa por arriba)…
        escondite(101, 9, 4, 4, 105),                                  // …y adentro, un escondite
        escalera(152, 3), bloque(155, 10, 8, 3, "#"),
    ],
    filas: {
        1: { 101: "oooo" },
        2: { 45: "R", 103: "e" },
        4: { 42: "-----", 158: "R" },
        6: { 123: "v", 157: "---" },
        7: { 36: "-----", 115: "v", 97: "---" },
        8: { 39: "r" },
        9: { 7: "?", 55: "oo", 63: "oo", 70: "B!B", 112: "?B$B?", 128: "*", 133: "o", 139: "o", 145: "o" },
        10: { 30: "-----", 96: "---" },
        11: { 16: "ooooo", 103: "oo" },
        12: { 2: "S", 14: "z", 18: "e", 22: "z", 44: "k", 76: "e", 79: "e", 84: "j", 90: "T", 92: "C", 94: "T", 102: "R",
              120: "k", 126: "e", 134: "z", 140: "z", 146: "z", 172: "e", 180: "F" },
    },
});

const N1_J = nivel({
    id: "1-J", mundo: 1, numero: 4, nombre: "El Caballero sin Nombre", tiempo: 240, ancho: 58,
    jefe: "caballero", arena: [30, 57],   // arena = [la columna de la puerta, la última columna]
    // En las arenas, las repisas son tablas: se atraviesan desde abajo y así nunca tapan la cabeza del jefe.
    piezas: [bloque(10, 9, 3, 1, "B")],
    filas: {
        8: { 11: "o" },
        9: { 11: "!", 36: "---", 50: "---" },
        11: { 4: "ooo", 16: "ooo" },
        12: { 3: "S", 22: "T", 24: "C", 28: "T", 49: "b", 55: "F" },
    },
});


// ===================== Mundo 2: Minas de Cristal =====================
// Bajo techo y a oscuras: escorpiones, arañas que bajan del techo, mazos de piedra, plataformas que se derrumban.

const N2_1 = nivel({
    id: "2-1", mundo: 2, numero: 1, nombre: "La boca de la mina", tiempo: 300, ancho: 186,
    huecos: [[50, 4], [82, 14]],
    piezas: [
        techo(8, 168),
        bloque(24, 2, 10, 6, "#"),                                     // un techo bajo
        bloque(100, 2, 2, 7, "#"), bloque(106, 2, 2, 8, "#"),          // estalactitas grandes
        bloque(110, 10, 4, 3),                                         // un bloque con una reliquia encima
        bloque(140, 7, 10, 6, "#"),                                    // una pared alta…
        escondite(145, 10, 4, 3, 149),                                 // …con un hueco escondido
        bloque(168, 10, 2, 3),
    ],
    filas: {
        3: { 171: "R" },
        5: { 112: "R", 143: "oooo" },
        7: { 85: "ooooo" },
        6: { 56: "v", 126: "v", 170: "---" },
        9: { 14: "?B?", 60: "B!B", 118: "$", 124: "*" },
        10: { 83: "M", 91: ">", 136: "---" },
        11: { 25: "oooooooo" },
        12: { 2: "S", 6: "T", 12: "T", 20: "p", 66: "k", 70: "p", 74: "T", 76: "C", 104: "j", 128: "p", 131: "k",
              146: "R", 166: "p", 180: "F" },
        2: { 38: "x", 44: "x", 88: "r", 156: "x", 162: "x" },
    },
});

const N2_2 = nivel({
    id: "2-2", mundo: 2, numero: 2, nombre: "Galerías de cristal", tiempo: 300, ancho: 184,
    huecos: [[22, 22], [102, 4]],
    piezas: [
        techo(0, 184),
        escalera(77, 2), bloque(80, 8, 18, 1),                         // una galería de dos pisos
        bloque(154, 6, 10, 7, "#"),                                    // la repisa del final…
        escondite(155, 11, 3, 2, 154),                                 // …con un hueco escondido
    ],
    filas: {
        2: { 60: "x", 64: "x", 68: "x", 108: "r", 160: "x" },
        4: { 95: "R", 88: "v", 163: "R" },
        5: { 33: "v", 150: ":" },
        6: { 83: "oooooo" },
        9: { 9: "?!?", 30: "DD", 112: "$", 116: "+" },
        10: { 24: "DDD", 35: "DDD", 40: "DD", 123: "-------", 134: "DD", 138: "DD" },
        11: { 59: "oooooooooo" },
        12: { 2: "S", 5: "T", 50: "p", 56: "p", 72: "T", 74: "C", 76: "T", 86: "j", 92: "k", 124: "^^^^^", 134: "^^^^^^",
              150: "N", 156: "R", 145: "p", 170: "p", 176: "F" },
    },
});

const N2_3 = nivel({
    id: "2-3", mundo: 2, numero: 3, nombre: "El pozo sin fondo", tiempo: 320, ancho: 186,
    huecos: [[8, 20], [46, 28], [106, 20]],
    piezas: [
        techo(0, 186),
        columna(11, 10), columna(16, 8), columna(21, 9), columna(25, 11),
        bloque(80, 2, 24, 7, "#"), nicho(86, 2, 8), nicho(96, 2, 8),   // un pasillo bajo con dos mazos en el techo
        escalera(152, 4), bloque(156, 9, 3, 4),
    ],
    filas: {
        2: { 63: "r", 86: "x", 96: "x" },
        3: { 60: "R", 166: "R" },
        4: { 58: "ooooo" },
        5: { 14: "v", 23: "v", 114: "R", 164: "---" },
        6: { 59: ":", 116: "v", 138: "v", 160: "---" },
        7: { 65: "M", 69: ">" },
        9: { 36: "?!?", 130: "*", 144: "$" },
        10: { 47: "M", 53: ">", 108: "DD", 113: "DD", 118: "DD", 122: "DD" },
        11: { 59: "N" },
        12: { 2: "S", 34: "p", 42: "k", 76: "T", 78: "C", 90: "j", 99: "p", 134: "p", 137: "k", 140: "p", 180: "F" },
    },
});

const N2_J = nivel({
    id: "2-J", mundo: 2, numero: 4, nombre: "El Gólem de hierro", tiempo: 240, ancho: 58,
    jefe: "golem", arena: [30, 57],
    piezas: [techo(0, 58)],
    filas: {
        9: { 12: "B!B", 35: "---", 50: "---" },
        11: { 4: "ooo", 17: "ooo" },
        12: { 3: "S", 8: "T", 22: "T", 24: "C", 28: "T", 47: "b", 55: "F" },
    },
});


// ===================== Mundo 3: Cumbres de la Tormenta =====================
// Hielo que resbala, arpías que se lanzan en picado, cristales que disparan esquirlas y canes rápidos.

const N3_1 = nivel({
    id: "3-1", mundo: 3, numero: 1, nombre: "Sendero helado", tiempo: 300, ancho: 188,
    huecos: [[41, 4], [86, 16], [128, 14]],
    piezas: [
        bloque(22, 13, 17, 2, "I"),                                    // el primer tramo de hielo
        escalera(62, 3), bloque(65, 10, 6, 3, "#"), escalera(71, 3, true), bloque(66, 6, 3, 1, "I"),
        bloque(104, 13, 18, 2, "I"),
        columna(131, 10), columna(135, 8), columna(139, 9),
        bloque(166, 9, 6, 4, "#"), escondite(167, 11, 4, 2, 166),
    ],
    filas: {
        2: { 138: "w" },
        3: { 67: "R", 136: "R" },
        4: { 72: "w", 94: "w" },
        7: { 89: "oooooo" },
        9: { 8: "?", 50: "B!B", 107: "*", 112: "$", 150: "+" },
        10: { 87: "M", 96: ">" },
        11: { 24: "oooo" },
        12: { 2: "S", 16: "q", 30: "q", 56: "y", 80: "T", 82: "C", 110: "q", 116: "q", 120: "y", 158: "y", 162: "q",
              169: "R", 182: "F" },
    },
});

const N3_2 = nivel({
    id: "3-2", mundo: 3, numero: 2, nombre: "Puentes del viento", tiempo: 320, ancho: 192, suelo: ".",
    piezas: [
        bloque(0, 13, 12, 2, "#"),                                     // cada isla de piedra en el cielo
        bloque(23, 11, 6, 4, "#"),
        bloque(41, 10, 8, 5, "#"),
        bloque(63, 11, 10, 4, "#"),
        bloque(80, 6, 8, 2, "#"),
        bloque(100, 12, 12, 3, "#"),
        bloque(121, 12, 2, 1, "#"),
        bloque(130, 11, 6, 4, "#"),
        bloque(151, 13, 41, 2, "#"),
        bloque(172, 10, 2, 3), bloque(174, 7, 2, 6, "#"),
    ],
    filas: {
        3: { 86: "R", 118: "w", 124: "w", 175: "R" },
        4: { 82: "oooo" },
        5: { 55: "w", 75: ":", 84: "q" },
        6: { 43: "B!B" },
        8: { 104: "$" },
        9: { 47: "y", 89: "----", 114: "---", 120: "---", 126: "---", 156: "*" },
        10: { 26: "q", 32: "DD", 37: "DD", 50: "M", 58: ">", 63: "T", 66: "C", 95: "DDD", 134: "y", 137: "M", 146: ">" },
        11: { 12: "---------", 105: "k", 108: "q", 121: "R" },
        12: { 2: "S", 75: "N", 162: "q", 166: "k", 170: "q", 186: "F" },
    },
});

const N3_3 = nivel({
    id: "3-3", mundo: 3, numero: 3, nombre: "La cumbre partida", tiempo: 320, ancho: 196,
    huecos: [[31, 4], [61, 6], [112, 26]],
    piezas: [
        bloque(8, 13, 20, 2, "I"),
        escalera(52, 5, false, "I"), bloque(57, 8, 4, 5, "I"), bloque(67, 9, 4, 4, "#"),
        bloque(140, 13, 22, 2, "I"),
        escalera(170, 4, false, "I"), bloque(174, 9, 6, 4, "#"), escondite(176, 11, 3, 2, 179),
    ],
    filas: {
        2: { 100: "R", 122: "w", 126: "R" },
        3: { 64: "w", 134: "w" },
        5: { 98: "---", 125: ":" },
        8: { 63: "DD", 131: "DD" },
        9: { 36: "B!B", 84: "----", 92: "----", 142: "*" },
        10: { 113: "M", 119: ">" },
        11: { 125: "N" },
        12: { 2: "S", 16: "^^", 20: "q", 24: "^^", 44: "y", 48: "q", 74: "T", 76: "C", 86: "y", 90: "q", 96: "y", 100: "k",
              146: "^^^", 150: "q", 154: "^^^", 158: "q", 160: "k", 177: "R", 190: "F" },
    },
});

const N3_J = nivel({
    id: "3-J", mundo: 3, numero: 4, nombre: "El Dragón de la tormenta", tiempo: 240, ancho: 58,
    jefe: "dragon", arena: [30, 57],
    piezas: [bloque(9, 9, 3, 1, "B")],
    filas: {
        8: { 10: "o" },
        9: { 10: "!", 36: "----", 49: "----" },
        11: { 4: "ooo", 16: "ooo" },
        12: { 3: "S", 22: "T", 24: "C", 28: "T", 47: "b", 55: "F" },
    },
});


// ===================== Mundo 4: Fortaleza de la Llama =====================
// Lava, ascuas que saltan, cadenas de fuego, mazos, sabuesos de ceniza y gárgolas.

const N4_1 = nivel({
    id: "4-1", mundo: 4, numero: 1, nombre: "Las murallas", tiempo: 300, ancho: 188,
    huecos: [[27, 4, "~"], [35, 3, "~"], [84, 20, "~"]],
    piezas: [
        escalera(39, 3), bloque(42, 8, 16, 5),                         // la muralla…
        escondite(53, 11, 4, 2, 57),                                   // …con un cuarto escondido (se entra por la derecha)
        columna(87, 10), columna(92, 9), columna(97, 10), columna(101, 11),   // pilares en la lava
        techo(106, 24, 3, "="),
        escalera(164, 4), bloque(168, 9, 4, 4), bloque(172, 5, 2, 1),
    ],
    filas: {
        2: { 173: "R" },
        3: { 110: "x", 116: "x", 122: "x" },
        4: { 93: "R" },
        7: { 43: "=", 46: "=", 48: "t", 50: "=", 53: "=", 55: "e", 114: "v" },   // las almenas de la muralla
        9: { 9: "?B?", 64: "G", 70: "!", 133: "*", 158: "G" },
        11: { 59: "ooo", 107: "oooooooooo" },
        12: { 2: "S", 4: "T", 10: "T", 16: "e", 22: "s", 55: "R", 68: "e", 74: "s", 76: "T", 78: "C", 80: "T", 127: "t",
              138: "s", 141: "e", 145: "s", 182: "F" },
        13: { 28: "l", 90: "l", 95: "l", 99: "l" },
    },
});

const N4_2 = nivel({
    id: "4-2", mundo: 4, numero: 2, nombre: "Ríos de lava", tiempo: 320, ancho: 198,
    huecos: [[12, 26, "~"], [57, 3, "~"], [64, 3, "~"], [71, 3, "~"], [90, 26, "~"], [152, 24, "~"]],
    piezas: [
        techo(88, 30, 3, "="),
        bloque(181, 9, 2, 1), bloque(185, 5, 2, 1),
    ],
    filas: {
        3: { 98: "x", 186: "R" },
        5: { 112: "R", 160: "R" },
        6: { 105: "v" },
        8: { 28: "DD", 68: "G" },
        9: { 46: "B!B", 61: "G", 97: "----", 130: "$", 138: "+" },
        10: { 13: "M", 22: ">", 32: "M", 35: ">", 110: "------", 154: "DD", 159: "DD", 164: "DD", 169: "DD" },
        11: { 90: "-----", 103: "-----" },
        12: { 2: "S", 6: "T", 44: "s", 53: "t", 82: "T", 84: "C", 86: "T", 126: "s", 129: "e", 132: "s", 146: "t", 178: "G", 192: "F" },
        13: { 18: "l", 26: "l", 34: "l", 58: "l", 65: "l", 72: "l", 95: "l", 101: "l", 109: "l", 157: "l", 162: "l", 167: "l", 172: "l" },
    },
});

const N4_3 = nivel({
    id: "4-3", mundo: 4, numero: 3, nombre: "El corazón de la fortaleza", tiempo: 340, ancho: 208,
    huecos: [[27, 16, "~"], [80, 24, "~"], [152, 18, "~"]],
    piezas: [
        techo(0, 208, 2, "="),
        columna(30, 10), columna(35, 9), columna(40, 10),
        bloque(44, 2, 26, 5), nicho(50, 2, 6), nicho(58, 2, 6), nicho(64, 2, 6),   // el pasillo de los mazos
        bloque(138, 5, 10, 8), escondite(139, 11, 4, 2, 138),
        escalera(190, 4), bloque(194, 9, 4, 4), bloque(199, 5, 2, 1),
    ],
    filas: {
        2: { 50: "x", 58: "x", 64: "x" },
        3: { 200: "R" },
        4: { 35: "G", 98: "R", 142: "e" },
        5: { 90: "v", 133: ":" },
        6: { 161: "G" },
        8: { 96: "M", 99: ">", 121: "G" },
        9: { 12: "G", 20: "?B?", 56: "!", 112: "*", 180: "$" },
        10: { 81: "M", 90: ">", 154: "DD", 159: "DD", 164: "DD" },
        11: { 140: "oo" },
        12: { 2: "S", 18: "e", 54: "s", 61: "e", 72: "T", 74: "C", 76: "T", 110: "t", 115: "s", 119: "s", 124: "t", 133: "N",
              141: "R", 176: "s", 179: "e", 182: "s", 186: "k", 204: "F" },
        13: { 33: "l", 38: "l", 86: "l", 94: "l", 100: "l", 157: "l", 162: "l", 167: "l" },
    },
});

const N4_J = nivel({
    id: "4-J", mundo: 4, numero: 4, nombre: "El Señor de la Fragua", tiempo: 260, ancho: 60,
    jefe: "demonio", arena: [30, 59],
    huecos: [[37, 3, "~"], [49, 3, "~"]],
    piezas: [techo(0, 60, 2, "=")],
    filas: {
        9: { 11: "B!B", 42: "---", 52: "---" },
        11: { 4: "ooo", 17: "ooo" },
        12: { 3: "S", 8: "T", 22: "T", 24: "C", 28: "T", 55: "b", 57: "F" },
        13: { 38: "l", 50: "l" },
    },
});


// ===================== Mundo 5: El Archivo del Olvido (v213) =====================
// Bajo la fortaleza: estantes de libros, tinta que quema («~») y las runas de compás, que se turnan como un reloj:
// "A" (plateada, firme al empezar) y "E" (dorada). compas = cada cuántos segundos cambian (más chico = más rápido).
// Grimorios que saltan, espectros, ojos vigía que escupen tinta y acólitos.

const N5_1 = nivel({
    id: "5-1", mundo: 5, numero: 1, nombre: "La escalera de tinta", tiempo: 300, ancho: 192, compas: 2,
    consejo: "Las runas de compás se turnan: plateadas y doradas. La que parpadea está por apagarse.",
    huecos: [[30, 9, "~"], [70, 4, "~"], [104, 16, "~"], [150, 3]],
    piezas: [
        bloque(42, 11, 2, 2), bloque(44, 9, 6, 4, "#"),                 // un escalón y el primer estante
        bloque(54, 0, 8, 2, "#"),                                       // un estante colgado (de ahí baja la araña)
        bloque(57, 11, 2, 2), bloque(60, 9, 9, 4, "#"),                 // otro estante…
        escondite(61, 11, 4, 2, 60),                                    // …con un cuarto escondido (se entra por la izquierda)
        columna(108, 10), columna(116, 10),                             // dos pilares en el lago de tinta
        bloque(128, 0, 6, 3, "#"),
        bloque(138, 10, 4, 3),
        escalera(170, 4), bloque(174, 9, 4, 4), bloque(179, 5, 2, 1),   // la escalera final y la repisa alta
    ],
    filas: {
        2: { 57: "r", 180: "R" },
        3: { 131: "r" },
        5: { 112: "R" },
        7: { 88: "h" },
        8: { 33: "ooo", 47: "i" },
        9: { 9: "?!?", 86: "B$B", 92: "+", 126: "?B?", 139: "i", 145: "*" },
        10: { 18: "ooo", 70: "oooo", 112: "EE" },
        11: { 30: "AA", 33: "EE", 36: "AA", 61: "oo", 105: "AA" },   // el primer puente de runas, sobre la tinta
        12: { 2: "S", 5: "T", 12: "T", 16: "c", 24: "g", 63: "R", 78: "T", 80: "C", 82: "T", 90: "g", 96: "c",
              134: "c", 160: "g", 165: "c", 184: "T", 186: "F" },
    },
});

const N5_2 = nivel({
    id: "5-2", mundo: 5, numero: 2, nombre: "La galería de los ecos", tiempo: 320, ancho: 196, compas: 1.6,
    consejo: "Aquí el compás va más rápido. En el pasillo, las runas son puertas: pasa cuando se apaguen.",
    huecos: [[18, 20], [72, 32, "~"]],
    piezas: [
        techo(0, 196),
        bloque(155, 0, 14, 2, "."),                                     // un tragaluz: ahí se puede subir alto
        bloque(46, 10, 3, 3),
        bloque(53, 11, 2, 2), bloque(56, 8, 8, 5, "#"),                 // un estante alto…
        escondite(58, 11, 5, 2, 63),                                    // …con un cuarto escondido (se entra por la derecha)
        bloque(91, 6, 4, 1, "="),                                       // una repisa sobre la tinta
        bloque(132, 2, 20, 6, "#"),                                     // el techo bajo del pasillo de las puertas…
        bloque(136, 8, 1, 5, "A"), bloque(142, 8, 1, 5, "E"), bloque(148, 8, 1, 5, "A"),   // …y sus puertas de runas
    ],
    filas: {
        2: { 115: "r", 157: "R" },
        3: { 93: "R" },
        4: { 157: "AA" },                                               // la torre de runas bajo el tragaluz
        5: { 29: "h" },
        6: { 24: "ooooo", 86: ":" },
        7: { 161: "EE" },
        8: { 75: "ooo", 84: "h", 96: "AA" },
        9: { 8: "?!?", 28: "EE", 40: "B$B", 47: "i", 108: "?B?" },
        10: { 22: "EE", 31: "AA", 73: "M", 80: ">", 100: "EE", 158: "AA" },
        11: { 19: "AA", 25: "AA", 34: "EE", 59: "ooo", 86: "N", 138: "ooo", 144: "ooo" },
        12: { 2: "S", 5: "T", 11: "T", 15: "c", 51: "g", 59: "R", 66: "T", 68: "C", 70: "T", 112: "c", 118: "c", 124: "g",
              126: "T", 128: "C", 130: "T", 139: "c", 165: "i", 172: "c", 180: "T", 188: "T", 190: "F" },
    },
});

const N5_3 = nivel({
    id: "5-3", mundo: 5, numero: 3, nombre: "El mar de tinta", tiempo: 340, ancho: 200, compas: 1.8, suelo: "~",
    consejo: "Solo hay islas de libros sobre la tinta. Las páginas sueltas se deshacen al pisarlas.",
    piezas: [
        bloque(0, 13, 14, 2, "#"),                                      // cada isla de libros sobre la tinta
        bloque(20, 12, 8, 3, "#"),
        bloque(37, 11, 10, 4, "#"), bloque(42, 7, 5, 4, "#"),           // una isla con una torre de estantes…
        escondite(43, 9, 3, 2, 42),                                     // …y un cuarto escondido en la torre
        bloque(59, 12, 6, 3, "#"),
        columna(72, 9), columna(81, 10),                                // dos pilares bajo el candelabro de fuego
        bloque(86, 12, 14, 3, "#"),
        bloque(117, 11, 12, 4, "#"),
        bloque(136, 5, 6, 1, "="),                                      // la repisa alta
        bloque(150, 11, 21, 4, "#"),
        bloque(178, 11, 22, 4, "#"),
    ],
    filas: {
        2: { 138: "R" },
        3: { 77: "G" },                                                 // el candelabro que gira
        5: { 106: "R", 131: ":" },
        6: { 44: "i", 112: "h", 164: "$", 185: "h" },
        7: { 52: "h", 143: "AA", 160: "+" },
        8: { 89: "?B?", 102: "oo", 110: "oo", 184: "ooooo" },
        9: { 7: "?!?", 76: "EE", 146: "EE" },
        10: { 21: "ooo", 33: "EE", 44: "R", 48: "M", 54: ">", 67: "AA", 105: "DD", 113: "DD", 118: "T", 120: "C", 125: "c", 127: "i",
              156: "g", 162: "c", 172: "DDDD", 182: "T", 190: "T", 194: "F" },
        11: { 24: "g", 29: "AA", 61: "C", 63: "T", 90: "c", 95: "g", 101: "DD", 109: "DD", 131: "N" },
        12: { 2: "S", 5: "T", 11: "c", 15: "DDD" },                    // el primer puente de páginas sueltas
    },
});

const N5_J = nivel({
    id: "5-J", mundo: 5, numero: 4, nombre: "El Archivista", tiempo: 260, ancho: 60,
    jefe: "archivista", arena: [30, 59],
    piezas: [techo(0, 60)],
    filas: {
        9: { 11: "B!B", 36: "---", 50: "---" },
        11: { 4: "ooo", 17: "ooo" },
        12: { 3: "S", 8: "T", 22: "T", 24: "C", 28: "T", 55: "b", 57: "F" },
    },
});


// ===================== Mundo 6: El Mar de Abajo (v214) =====================
// Bajo el Archivo, la tinta se aclara hasta volverse agua: un mar quieto bajo la roca. Se nada a brazadas (saltar),
// se cuida el aliento (respiraderos «V» y bolsas de aire) y se aprovechan (o se resisten) las corrientes.
// agua: [[c0, c1, f]] = el agua, desde la fila f hasta el fondo · corrientes: [[c0, c1, f0, f1, vx, vy]] (puntos por segundo).

const N6_1 = nivel({
    id: "6-1", mundo: 6, numero: 1, nombre: "La orilla de Velmar", tiempo: 320, ancho: 200,
    consejo: "Bajo el agua, cada toque de saltar es una brazada. Cerca de la superficie, saltar te saca. Cuida el aliento.",
    agua: [[25, 44, 10], [63, 100, 8], [121, 157, 9]],
    piezas: [
        bloque(0, 9, 25, 4, "#"),                                       // la orilla: la tierra seca está más alta que el fondo
        bloque(45, 9, 18, 4, "#"),
        bloque(80, 7, 8, 3, "#"),                                       // una roca que asoma en la laguna (abajo, un hueco)
        bloque(101, 9, 20, 4, "#"),
        bloque(124, 2, 30, 7, "#"),                                     // la pared de roca: hay que bucear por debajo…
        bloque(140, 6, 2, 3, "."),                                      // …y en el techo del túnel, una bolsa de aire
        bloque(158, 9, 42, 4, "#"),
        bloque(173, 7, 2, 2, "#"), bloque(176, 5, 10, 4, "#"),          // una colina al final…
        escondite(182, 7, 3, 2, 185),                                   // …con un cuarto escondido
    ],
    filas: {
        2: { 179: "ooo" },
        4: { 178: "o", 184: "o" },
        5: { 8: "?!?", 50: "?B?", 106: "?*?", 162: "$" },
        6: { 66: "ooo", 91: "ooo" },
        7: { 140: "R" },
        8: { 3: "S", 6: "T", 15: "k", 21: "T", 47: "T", 52: "k", 60: "T", 84: "T", 104: "T", 110: "d", 112: "C", 118: "T",
             160: "T", 165: "d", 169: "oo", 183: "R", 190: "k", 193: "T", 196: "F" },
        10: { 68: "n", 70: "a", 90: "a", 134: "a" },
        11: { 72: "ooo", 95: "n", 128: "ooo", 146: "n" },
        12: { 29: "ooooo", 34: "d", 38: "ooo", 84: "R", 86: "o", 98: "o", 148: "V" },
    },
});

const N6_2 = nivel({
    id: "6-2", mundo: 6, numero: 2, nombre: "La ciudad hundida", tiempo: 340, ancho: 200,
    consejo: "Bajo las bóvedas no hay aire. Respira en los pozos abiertos o en las burbujas de los respiraderos. Las corrientes te llevan.",
    agua: [[0, 199, 3]],
    corrientes: [[99, 140, 9, 12, 60, 0], [99, 140, 6, 8, -45, 0]],   // la calle: abajo te lleva, arriba te frena
    piezas: [
        techo(0, 200),
        bloque(15, 2, 30, 4, "#"), bloque(53, 2, 38, 4, "#"),           // las bóvedas (sin aire debajo)
        bloque(99, 2, 19, 4, "#"), bloque(122, 2, 19, 4, "#"), bloque(150, 2, 28, 4, "#"),
        bloque(136, 4, 3, 2, "."),                                      // un nicho en la bóveda de la calle
        bloque(20, 9, 6, 4, "="), bloque(32, 10, 3, 3, "="),            // las casas hundidas
        bloque(60, 8, 4, 5, "="),
        bloque(80, 8, 8, 5, "="), bloque(81, 10, 6, 3, "."), bloque(83, 8, 2, 2, "."),   // el templo: se entra por la chimenea
        bloque(104, 11, 3, 2, "="), bloque(114, 10, 2, 3, "="),
        bloque(160, 8, 10, 5, "="), escondite(161, 11, 3, 2, 160),      // una casa con una pared que no es pared
        bloque(182, 10, 4, 3, "="), bloque(188, 8, 4, 5, "="),
    ],
    filas: {
        2: { 6: "ooo", 47: "ooo", 93: "ooo", 143: "ooo" },
        5: { 137: "R" },
        6: { 8: "?!?", 27: "ooo", 66: "ooo", 128: "oooo", 190: "n" },
        7: { 63: "o", 73: "a", 109: "oo" },
        8: { 35: "a", 21: "oo", 155: "o", 172: "a" },
        9: { 10: "n", 110: "a", 155: "n", 162: "ooo" },
        10: { 66: "n", 120: "oooo" },
        11: { 44: "o" },
        12: { 3: "S", 30: "V", 40: "d", 48: "C", 70: "V", 85: "R", 88: "d", 95: "C", 126: "k", 131: "V", 162: "R", 176: "V", 185: "d", 196: "F" },
    },
});

const N6_3 = nivel({
    id: "6-3", mundo: 6, numero: 3, nombre: "Las corrientes del abismo", tiempo: 360, ancho: 210,
    consejo: "Las corrientes fuertes no se pueden nadar en contra: sube o baja para salir de ellas. Los erizos del fondo pinchan.",
    agua: [[10, 209, 7]],
    corrientes: [
        [12, 60, 10, 12, 95, 0],                                        // el río: te arrastra hacia adelante, sin remedio
        [82, 112, 7, 12, 40, 0],                                        // entre los pilares, una corriente que ayuda
        [115, 148, 7, 8, -70, 0],                                       // arriba de la repisa, el agua viene de frente
    ],
    piezas: [
        techo(0, 210),
        bloque(0, 6, 10, 7, "#"),                                       // la roca del inicio
        bloque(30, 13, 4, 1, "."),                                      // una hondonada en el fondo del río (ahí no hay corriente)
        bloque(61, 6, 12, 7, "#"),                                      // una isla para descansar
        bloque(84, 9, 2, 4, "#"), bloque(92, 2, 2, 9, "#"),             // los pilares: por arriba, por abajo…
        bloque(100, 9, 2, 4, "#"), bloque(108, 2, 2, 9, "#"),
        bloque(115, 9, 34, 1, "="),                                     // la repisa larga: dos caminos, arriba y abajo
        bloque(150, 6, 14, 7, "#"),
        bloque(196, 6, 14, 7, "#"), escondite(197, 11, 4, 2, 196),      // la última roca, con un cuarto escondido abajo
    ],
    filas: {
        2: { 65: "?!?", 155: "?*?" },
        5: { 2: "S", 7: "T", 63: "T", 67: "C", 70: "d", 153: "T", 158: "d", 160: "C", 199: "T", 204: "k", 208: "F" },
        7: { 40: "oooo", 88: "o", 104: "o", 120: "oooo", 182: "ooo" },
        8: { 20: "a", 28: "a", 35: "n", 52: "a", 88: "a", 104: "a", 147: "R", 175: "a" },
        10: { 185: "n" },
        11: { 45: "a", 125: "n", 133: "oooo" },
        12: { 22: "^^", 47: "^^", 96: "a", 120: "^^", 131: "V", 138: "^^", 140: "k", 170: "V", 199: "R" },
        13: { 31: "R" },
    },
});

const N6_J = nivel({
    id: "6-J", mundo: 6, numero: 4, nombre: "La Bestia de las Mareas", tiempo: 300, ancho: 62,
    jefe: "marea", arena: [30, 61],
    agua: [[0, 61, 4]],
    piezas: [techo(0, 62), bloque(10, 9, 6, 4, "=")],
    filas: {
        6: { 11: "?!?" },
        8: { 12: "oo" },
        11: { 4: "ooo", 20: "ooo" },
        12: { 3: "S", 18: "V", 24: "C", 34: "V", 56: "b", 58: "V", 59: "F" },
    },
});


// ===================== Mundo 7: El Bosque Hueco (v215) =====================
// Bajo el mar, las raíces del mundo: un bosque al revés, a oscuras, donde los hongos dan la luz. Las setas saltarinas
// («H») te lanzan al pisarlas (con saltar apretado, el doble de alto). Hongos que sueltan esporas, gusanos que viajan
// bajo tierra y asoman donde estás, raíces en urnas y arañas.

const N7_1 = nivel({
    id: "7-1", mundo: 7, numero: 1, nombre: "Las raíces colgantes", tiempo: 300, ancho: 190,
    consejo: "Las setas te lanzan solas al pisarlas. Mantén saltar apretado y subirás el doble. Los hongos sueltan esporas hacia arriba: pásales por al lado.",
    huecos: [[42, 5], [136, 4]],
    piezas: [
        techo(0, 190, 1),
        bloque(20, 7, 2, 6, "#"),                                       // una pared de raíces: solo se pasa con la seta
        bloque(47, 6, 3, 1, "="),                                       // una repisa alta sobre el pozo de setas
        bloque(56, 9, 3, 1, "="),
        bloque(100, 4, 4, 9, "#"), escondite(101, 11, 2, 2, 100),       // el tronco hueco (y algo adentro)
        bloque(124, 4, 4, 1, "="),                                      // una repisa en lo alto del bosquecillo
        escalera(160, 4), bloque(164, 9, 4, 4, "#"), escalera(168, 4, true),
    ],
    filas: {
        3: { 125: "R", 126: "oo" },
        5: { 18: "ooo", 48: "R", 97: "o", 150: "v" },
        7: { 72: "v", 97: "o" },
        8: { 57: "ooo" },
        9: { 8: "?!?", 112: "B?B", 152: "?*?" },
        12: { 3: "S", 6: "T", 17: "H", 26: "T", 30: "f", 52: "T", 60: "f", 66: "m", 84: "C", 90: "T", 97: "H", 102: "R",
              110: "p", 118: "T", 122: "H", 130: "f", 146: "m", 156: "T", 175: "p", 178: "T", 182: "F" },
        14: { 42: "HHHHH" },                                           // el fondo del pozo: un colchón de setas
        1: { 110: "r" },
    },
});

const N7_2 = nivel({
    id: "7-2", mundo: 7, numero: 2, nombre: "Las setas gigantes", tiempo: 330, ancho: 200,
    consejo: "Sobre el abismo, de seta en seta: no te quedes quieto, cada una te lanza otra vez. Las rocas lisas son para descansar.",
    huecos: [[18, 44], [104, 30]],
    piezas: [
        columna(21, 10), columna(27, 8), columna(33, 11), columna(38, 9),   // las columnas del abismo (las de arriba son setas)
        columna(44, 10), columna(49, 7), columna(55, 9),
        bloque(41, 3, 3, 1, "="),                                       // una repisa en lo alto, sobre las setas
        bloque(80, 6, 20, 7, "#"), escondite(81, 11, 3, 2, 80),         // la meseta (con un cuarto a ras del suelo)
        bloque(106, 10, 3, 1, "="), bloque(114, 6, 3, 1, "="), bloque(121, 8, 3, 1, "="), bloque(127, 9, 3, 1, "="),
        bloque(118, 2, 2, 1, "="),
        escalera(170, 4), bloque(174, 9, 4, 4, "#"),
    ],
    filas: {
        1: { 118: "R" },
        2: { 42: "R" },
        4: { 26: "ooo", 48: "ooo" },
        5: { 36: "v", 55: "v", 86: "f", 90: "C", 93: "f", 115: "ooo" },
        6: { 118: "v" },
        7: { 49: "HH" }, 8: { 27: "HH" }, 9: { 38: "HH" }, 10: { 21: "HH" },
        12: { 3: "S", 7: "T", 64: "T", 70: "f", 72: "m", 77: "H", 83: "R", 100: "T", 140: "C", 145: "p", 150: "f", 156: "z", 160: "m",
              166: "T", 186: "T", 192: "F" },
        14: { 109: "HHHH", 125: "HHHHH" },
    },
});

const N7_3 = nivel({
    id: "7-3", mundo: 7, numero: 3, nombre: "El corazón del bosque", tiempo: 340, ancho: 200,
    consejo: "Sobre las espinas, salta de seta en seta sin parar. Ojo con lo que cuelga del techo.",
    huecos: [[58, 6]],
    piezas: [
        techo(0, 150, 3), techo(150, 50, 1),
        bloque(18, 6, 3, 1, "="),                                       // una repisa sobre la primera seta
        bloque(84, 12, 42, 1, "^"),                                     // un colchón de espinas…
        ...[86, 90, 94, 98, 102, 110, 114, 118, 122].map((c) => bloque(c, 12, 1, 1, "H")),   // …con setas para cruzarlo
        bloque(104, 9, 4, 1, "="),                                      // un descanso sobre las espinas
        bloque(99, 6, 2, 1, "="),
        bloque(160, 5, 3, 8, "#"), escondite(161, 11, 2, 2, 160),       // la raíz madre (hueca por dentro)
        escalera(176, 3), bloque(179, 10, 3, 3, "#"),
    ],
    filas: {
        3: { 30: "r", 52: "r", 112: "r" },
        5: { 19: "R", 99: "R" },
        6: { 75: "v" },
        8: { 105: "ooo" },
        9: { 9: "?!?", 70: "?B?", 135: "?*?" },
        12: { 3: "S", 7: "T", 16: "H", 25: "m", 35: "z", 45: "m", 58: "DDDDDD", 66: "f", 70: "C", 78: "T",
              130: "C", 138: "f", 140: "m", 150: "z", 157: "H", 162: "R",
              170: "T", 175: "m", 185: "f", 192: "F", 196: "T" },
    },
});

const N7_J = nivel({
    id: "7-J", mundo: 7, numero: 4, nombre: "El Árbol Hueco", tiempo: 280, ancho: 62,
    jefe: "arbol", arena: [30, 61],
    piezas: [techo(0, 62, 1)],
    filas: {
        9: { 11: "B!B", 36: "---", 44: "---" },
        11: { 4: "ooo", 17: "ooo" },
        12: { 3: "S", 8: "T", 22: "T", 24: "C", 28: "T", 52: "b", 58: "F" },
    },
});


// ===================== Mundo 8: El Corazón del Abismo (v215) =====================
// El fondo de todo. Casi no hay luz: los puentes de luz («L») solo son firmes cerca de tu farol (de lejos se ve
// su contorno). Los espejos negros (espejos: [[c1, f1, c2, f2]] = dónde quedan los pies en cada uno) te llevan
// de uno al otro. Acólitos, canes, sabuesos y las sacerdotisas veladas («Y»).

const N8_1 = nivel({
    id: "8-1", mundo: 8, numero: 1, nombre: "La escalera de las Sombras", tiempo: 300, ancho: 190,
    consejo: "Los puentes de luz solo existen cerca de tu farol: de lejos ves su contorno. Confía y camina.",
    huecos: [[20, 8], [34, 14], [76, 30], [116, 22]],
    piezas: [
        bloque(140, 7, 4, 6, "#"), escondite(141, 11, 2, 2, 140),       // una roca con un hueco escondido
        escalera(166, 3), bloque(169, 10, 4, 3, "#"),
    ],
    filas: {
        2: { 133: "R" },
        3: { 132: "LL" },
        5: { 128: "LL" },
        6: { 130: "Y" },
        7: { 24: "R", 100: "Y", 124: "LL" },
        8: { 23: "LLL", 60: "Y", 88: "oo", 120: "LL" },
        9: { 9: "?!?", 40: "L", 155: "?*?" },
        10: { 27: "LL", 44: "L", 85: "LLL", 90: "LL", 102: "LL", 117: "LLL" },
        11: { 36: "L", 52: "ooo" },
        12: { 3: "S", 6: "T", 18: "T", 30: "T", 55: "c", 62: "q", 70: "C", 74: "T", 108: "T", 112: "c", 136: "s", 142: "R",
              150: "T", 158: "q", 160: "c", 176: "s", 178: "T", 182: "F" },
        13: { 20: "LLLLLLLL", 76: "LLLLLLL", 94: "LLLLLL" },   // los puentes, a ras del suelo
    },
});

const N8_2 = nivel({
    id: "8-2", mundo: 8, numero: 2, nombre: "Los espejos negros", tiempo: 330, ancho: 200,
    consejo: "Entra en un espejo negro y saldrás por su pareja. Algunos llevan adonde ningún salto llega.",
    espejos: [[21, 12, 30, 12], [46, 12, 52, 4], [74, 12, 98, 12], [117, 8, 136, 12], [160, 12, 170, 3]],
    huecos: [[60, 8], [138, 12]],
    piezas: [
        bloque(24, 0, 3, 13, "#"),                                      // un muro hasta el cielo: se cruza por el espejo
        bloque(50, 5, 6, 1, "="),                                       // una repisa altísima (la alcanza el espejo)
        bloque(78, 0, 16, 13, "#"), escondite(89, 11, 4, 2, 93),        // la torre negra: del otro lado, un cuarto
        bloque(112, 9, 8, 4, "#"),
        bloque(164, 0, 2, 13, "#"), bloque(168, 4, 6, 1, "="),          // el último muro, y una repisa en lo alto
    ],
    filas: {
        2: { 58: "ooo" },
        3: { 54: "R", 172: "R" },
        6: { 115: "ooo", 150: "Y" },
        8: { 114: "Y" },
        9: { 9: "?!?", 40: "Y", 104: "?B?", 146: "LLL" },
        10: { 142: "L", 151: "L" },
        11: { 61: "LLL", 65: "LLL" },
        12: { 3: "S", 6: "T", 16: "c", 33: "T", 38: "q", 56: "C", 70: "T", 90: "R", 100: "T", 104: "c", 108: "q", 126: "C",
              130: "T", 154: "s", 177: "T", 182: "c", 186: "s", 192: "F", 196: "T" },
        13: { 138: "LL", 148: "LL" },   // los puentes, a ras del suelo
    },
});

const N8_3 = nivel({
    id: "8-3", mundo: 8, numero: 3, nombre: "El borde del vacío", tiempo: 360, ancho: 210,
    consejo: "Los sabuesos corren rápido y las sacerdotisas se esconden tras su velo. Aquí todo junto: luz, espejos y vacío.",
    espejos: [[54, 12, 66, 5], [120, 12, 148, 12]],
    huecos: [[16, 18], [40, 12], [72, 26], [150, 30]],
    piezas: [
        bloque(64, 6, 6, 1, "="),
        bloque(124, 0, 2, 13, "#"),
        bloque(186, 9, 4, 4, "#"), escondite(187, 11, 2, 2, 186),
    ],
    filas: {
        3: { 67: "R" },
        5: { 26: "LL", 87: "R", 165: "Y" },
        6: { 85: "LLLL", 30: "ooo" },
        7: { 22: "LL", 160: "LL" },
        8: { 80: "LL", 92: "LL", 156: "LL" },
        9: { 9: "?!?", 18: "LL", 98: "LL", 152: "LL", 164: "LL", 167: "LL" },
        10: { 44: "LLL", 75: "LL", 104: "LL" },
        11: { 50: "L", 108: "ooo" },
        12: { 3: "S", 6: "T", 34: "c", 38: "T", 58: "Y", 62: "C", 68: "c", 98: "Y", 110: "s", 116: "T", 138: "q", 146: "C",
              182: "q", 188: "R", 194: "s", 198: "c", 200: "T", 204: "F" },
        13: { 16: "LL", 30: "LL", 40: "LL", 72: "LL", 150: "LL", 170: "LL", 172: "LLLLLL" },   // los puentes, a ras del suelo
    },
});

const N8_J = nivel({
    id: "8-J", mundo: 8, numero: 4, nombre: "El Rey Hueco", tiempo: 300, ancho: 62,
    jefe: "rey", arena: [30, 61],
    filas: {
        9: { 11: "B!B", 36: "---", 52: "---" },
        11: { 4: "ooo", 17: "ooo" },
        12: { 3: "S", 8: "T", 22: "T", 24: "C", 28: "T", 55: "b", 58: "F" },
    },
});


// ===================== La historia de la Senda (v213) =====================
// Una minihistoria que se cuenta de a poco: cada nivel tiene su pedacito (se lee en el mapa, antes de jugar)
// y cada jefe, su desenlace (se lee al vencerlo).
const HISTORIA = {
    "1-1": "La Llama del reino se apagó una noche sin viento. Al amanecer, el último Vigía te entrega su farol vacío: «Síguela hasta donde se perdió. Ya nadie más recuerda el camino».",
    "1-2": "El puente donde cayó el viejo reino sigue en pie a medias. Los soldados de aquella guerra todavía lo vigilan, aunque olvidaron para quién.",
    "1-3": "Los árboles repiten lo último que oyeron. Entre los susurros se cuela un nombre que no reconoces… y que suena al tuyo.",
    "1-J": "Un caballero cierra el paso. Su escudo no tiene emblema y su voz no tiene recuerdos: alguien le quitó el nombre.",
    "2-1": "Las huellas del ladrón de la Llama bajan a la montaña. Los mineros huyeron hace años; sus faroles siguen encendidos, esperando.",
    "2-2": "Los cristales guardan el reflejo de quien pasó por aquí. En uno ves una figura encapuchada que carga un libro enorme.",
    "2-3": "Dicen que el pozo no tiene fondo porque alguien olvidó dónde estaba. Baja con cuidado: lo olvidado no avisa.",
    "2-J": "Los mineros forjaron un guardián para proteger la veta. Ya no recuerda a sus dueños, así que protege la puerta de cualquiera.",
    "3-1": "Más allá de la mina, la montaña. El hielo conserva pisadas de hace siglos: todas suben y ninguna vuelve.",
    "3-2": "Las islas de piedra flotan desde que la Llama se apagó. El viento empuja como si quisiera que te rindas.",
    "3-3": "Un rayo partió la cumbre en dos. Desde la grieta se ve, a lo lejos, una fortaleza que arde.",
    "3-J": "El dragón no guarda un tesoro: guarda el paso. Fue el último en ver pasar al encapuchado del libro.",
    "4-1": "La Fortaleza de la Llama, tomada por el fuego del abismo. Los estandartes arden, pero las murallas aún recuerdan a sus defensores.",
    "4-2": "La lava corre por donde antes corría el agua. Cada piedra que se derrite es un recuerdo que el reino pierde.",
    "4-3": "En el centro de la fortaleza, el pedestal de la Llama está vacío. Alguien escribió en el suelo, con tinta: «Lo que se olvida, se apaga».",
    "4-J": "El Señor de la Fragua usó el fuego robado para forjar su trono. Si cae, la Llama volverá a arder… pero ¿quién se la entregó?",
    "5-1": "La luz de la Llama descubre una escalera bajo la fortaleza. Huele a papel viejo. Abajo, alguien pasa páginas sin parar.",
    "5-2": "El Archivo guarda todo lo que el reino olvidó: canciones, rostros, promesas. Las runas se encienden al compás de un reloj que nadie ve.",
    "5-3": "Aquí terminan los recuerdos que nadie quiso guardar: se deshacen en un mar de tinta. Entre las olas flota una página con tu nombre.",
    "5-J": "El encapuchado del libro. Robó la Llama para que el reino olvidara y así nada volviera a doler. Para él, olvidar es piedad. Para ti, es rendirse.",
    "6-1": "Por la grieta, la tinta se aclara hasta volverse agua. Abajo hay un mar quieto bajo la roca y, en la orilla, faroles de los primeros Vigías que todavía alumbran.",
    "6-2": "Velmar, la ciudad de los primeros Vigías, se hundió para que nadie la saqueara. Sus calles siguen enteras bajo el agua, y en sus templos aún se lee el juramento de la Llama.",
    "6-3": "Las corrientes bajan hacia un pozo donde la luz no llega. Algo respira allá abajo, y cada respiro mueve el mar entero.",
    "6-J": "La Bestia nació de todo lo que el reino tiró al agua para no verlo más. No es malvada: tiene hambre de olvido. Y tú bajas cargado de recuerdos.",
    "7-1": "Debajo del mar, las raíces del mundo cuelgan como un bosque al revés. Los hongos dan la única luz, y el rastro de ceniza fría sigue bajando.",
    "7-2": "Las setas crecieron gigantes sobre un abismo sin fondo. Cada una te devuelve hacia arriba, como si el bosque no quisiera que cayeras.",
    "7-3": "En el centro del bosque, la raíz madre late como un corazón. Alguien le clavó una espina negra, y desde entonces el bosque se pudre por dentro.",
    "7-J": "El Árbol Hueco era el más viejo del bosque. El que bajó con la ceniza le vació el corazón para hacerse un trono, y ahora el árbol solo sabe defender su vacío.",
    "8-1": "El Corazón del Abismo: aquí nacen las Sombras. No hay suelo de verdad, solo puentes que tu farol recuerda. Donde la luz no llega, el camino no existe.",
    "8-2": "Espejos negros, altos como puertas. En cada uno ves al Vigía que habrías sido si te rendías. Entrar no duele: lo que cuesta es no quedarse a mirar.",
    "8-3": "El borde del vacío. A lo lejos flota una corona sin rey. Todo lo que el reino olvidó cae hasta aquí, y algo lo va juntando.",
    "8-J": "El Rey Hueco fue el primer Vigía, el que dejó de subir. La Llama le pesaba tanto que quiso que el reino entero la olvidara: el Archivista y la Bestia solo cumplían su orden.",
};
const DESENLACE = {
    "1-J": "El caballero cae de rodillas y, por un instante, recuerda su nombre. Te lo dice en voz baja antes de desvanecerse.",
    "2-J": "El gólem se detiene y señala la montaña con su brazo de hierro. El encapuchado se fue por ahí.",
    "3-J": "El dragón se aparta de la grieta. Del otro lado, la fortaleza en llamas te espera.",
    "4-J": "La Llama vuelve a arder… y su luz descubre una escalera que baja, muy hondo, bajo la fortaleza.",
    "5-J": "El libro del Archivista se cierra y los recuerdos vuelven a sus dueños. Pero la tinta del mar se escurre por una grieta, hacia abajo, y algo enorme se mueve en lo hondo.",
    "6-J": "La Bestia se hunde en calma y el mar se aclara. En el fondo de Velmar, el primer farol de los Vigías alumbra una grieta entre raíces: alguien bajó por ahí hace poco, dejando un rastro de ceniza fría.",
    "7-J": "La raíz madre suelta la espina negra y el árbol se recuesta, en paz. Por el hueco de su tronco baja una escalera de piedra hacia una oscuridad que late.",
    "8-J": "La corona cae y se apaga. El primer Vigía te mira sin rabia: «Pesaba tanto…». «Por eso se comparte», le dices, y le das un poco de tu Llama. El abismo se ilumina de punta a punta.",
};

// Todos, en el orden en que se juegan (cada uno con su pedacito de historia).
export const NIVELES_DATOS = [
    N1_1, N1_2, N1_3, N1_J, N2_1, N2_2, N2_3, N2_J, N3_1, N3_2, N3_3, N3_J, N4_1, N4_2, N4_3, N4_J,
    N5_1, N5_2, N5_3, N5_J, N6_1, N6_2, N6_3, N6_J, N7_1, N7_2, N7_3, N7_J, N8_1, N8_2, N8_3, N8_J,
].map((n) => ({ ...n, historia: HISTORIA[n.id], ...(DESENLACE[n.id] ? { desenlace: DESENLACE[n.id] } : {}) }));
