// cinematicas-senda.js — (v214) Las cinemáticas de «La Senda del Reino»: al llegar a cada mundo, antes de cada jefe
// y al vencerlo (la última, al vencer al Rey Hueco, es el final de toda la Senda; v215).
//
// Solo datos, como cinematicas-reino.js: las reproduce el mismo reproductor de la Torre (torre/cine.js).
//   · fondo "senda-3" = el paisaje del Mundo 3, dibujado por la Senda (dibujo-plataformas.js › escenaDeMundo).
//   · actores: "heroe" (tu héroe) y "criatura" (el jefe de ese mundo: app-plataformas.js prepara su dibujo).
// Cada una sale UNA vez (se anota en estado.mapa.cines con su clave) y se puede volver a ver desde el mapa (🎬).
// Se respetan las cinemáticas apagadas en Ajustes (ver acciones › verCinematica).

import * as P from "./plataformas.js";

// Las claves con las que se anota lo que ya viste.
export const claveDeMundo = (numero) => `senda-mundo-${numero}`;
export const claveDeJefe = (numero) => `senda-jefe-${numero}`;
export const claveDeVictoria = (numero) => `senda-victoria-${numero}`;

const conNombre = (texto, nombre) => (texto || "").replaceAll("{n}", nombre);

// Rellena lo que todas las tomas necesitan y escribe el nombre del héroe (igual que cinematicas-reino.js › armar).
function armar(tipo, tomas, nombre) {
    return {
        tipo,
        tomas: tomas.map((t) => ({
            efecto: null, titulo: "", sonido: null, foco: "50% 70%", ambiente: null, camara: "quieto", ...t,
            texto: conNombre(t.texto, nombre),
            titulo: conNombre(t.titulo, nombre),
        })),
    };
}

const tu = (x = 34, extra = {}) => ({ quien: "heroe", x, ...extra });
const jefe = (x = 70, extra = {}) => ({ quien: "criatura", x, ...extra });

// El aire de cada mundo (una capa que se mueve encima de la escena: ver cine.js).
const AMBIENTE = { 1: "chispas", 2: "chispas", 3: "lluvia", 4: "chispas", 5: "niebla", 6: "niebla", 7: "chispas", 8: "niebla" };

// Lo que une un mundo con el anterior (se lee al llegar).
const LLEGADA = {
    1: "La Llama del reino se apagó una noche sin viento. Al amanecer, el último Vigía te entrega su farol vacío: «Síguela hasta donde se perdió».",
    2: "Más allá del puente caído, la montaña se abre como una boca. Las huellas del ladrón de la Llama se pierden entre los cristales.",
    3: "La mina termina en una grieta que sube y sube. Arriba, el viento aúlla con voz de dragón.",
    4: "Desde la cumbre partida se ve la fortaleza en llamas. Allí ardía la Llama antes de que el reino la olvidara.",
    5: "Bajo el trono vacío, una escalera baja hacia el olor del papel viejo. Alguien pasa páginas sin parar.",
    6: "Por la grieta del Archivo, la tinta se aclara hasta volverse agua. Abajo, un mar quieto guarda una ciudad entera.",
    7: "Bajo el fondo del mar, la grieta se llena de raíces. El rastro de ceniza fría se pierde entre hongos que brillan solos.",
    8: "La escalera del Árbol baja y baja hasta que ya no hay paredes. Abajo, en el vacío, algo late como un corazón.",
};

// Lo que dice (o hace) cada jefe cuando llegas.
const AMENAZA = {
    caballero: "«No recuerdo a quién sirvo. Solo recuerdo que por aquí nadie pasa.»",
    golem: "El gólem levanta su puño de hierro. Lo forjaron para proteger la veta… de todos.",
    dragon: "«El encapuchado pasó por aquí con algo que ardía. Tú no pasarás.»",
    demonio: "«Esta Llama ahora es mía. Ven a quitármela, si te atreves.»",
    archivista: "«Olvidar es la única piedad que queda. Déjame borrarte a ti también, {n}.»",
    marea: "La Bestia abre un ojo del tamaño de una puerta. El mar entero respira con ella.",
    arbol: "Las ramas crujen. Desde el hueco del tronco, una voz de madera vieja: «Lo vacío también es mío».",
    rey: "«Yo también subí, {n}. Y un día entendí que la Llama solo pesa. Déjala aquí, conmigo, y descansa.»",
};

// Al entrar por primera vez a un mundo (en su primer nivel).
export function cinematicaDeMundo(numero, nombre) {
    const m = P.MUNDOS[numero - 1];
    if (!m) return null;
    const fondo = `senda-${numero}`;
    const ambiente = AMBIENTE[numero];
    const tomas = [];
    if (numero === 1) {
        tomas.push({ fondo, actores: [], camara: "arriba", ambiente, titulo: "La Senda del Reino", sonido: "campana",
                     texto: "Dicen que mientras la Llama arde, el reino recuerda quién es.", ms: 4200 });
    }
    tomas.push(
        { fondo, actores: [tu(40, { anim: "cine-camina" })], camara: "derecha", ambiente, sonido: numero === 1 ? "cursor" : "campana",
          texto: LLEGADA[numero], ms: 5600 },
        { fondo, actores: [tu(50)], camara: "zoom", ambiente, titulo: `Mundo ${numero} · ${m.nombre}`, sonido: "logro",
          texto: m.texto, ms: 5200 },
    );
    return armar("senda-mundo", tomas, nombre);
}

// Antes de pelear con un jefe (la primera vez que entras a su nivel).
export function cinematicaDelJefe(def, nombre) {
    if (!def?.jefe) return null;
    const j = P.JEFES[def.jefe];
    const fondo = `senda-${def.mundo}`;
    const ambiente = AMBIENTE[def.mundo];
    const anim = j.flota ? "cine-flota" : "";
    return armar("senda-jefe", [
        { fondo, actores: [tu(26, { anim: "cine-camina" }), jefe(72, { anim })], camara: "derecha", efecto: "oscuro", ambiente,
          titulo: j.nombre, sonido: "retumbo", texto: def.historia, ms: 6000 },
        { fondo, actores: [tu(26), jefe(70, { anim: `${anim} cine-late`.trim() })], camara: "zoom", foco: "70% 60%", efecto: "temblor",
          ambiente, sonido: "marea", texto: AMENAZA[def.jefe], ms: 4600 },
    ], nombre);
}

// Al vencer a un jefe por primera vez: su desenlace y lo que se abre. Con el último, el final de la Senda.
export function cinematicaDeVictoria(def, nombre) {
    if (!def?.jefe) return null;
    const fondo = `senda-${def.mundo}`;
    const ambiente = AMBIENTE[def.mundo];
    const siguiente = P.MUNDOS[def.mundo];   // (MUNDOS empieza en 0: este es el mundo que sigue)
    const tomas = [
        { fondo, actores: [tu(30), jefe(70, { anim: "cine-cae" })], camara: "quieto", efecto: "destello", ambiente,
          sonido: "descarga", texto: def.desenlace, ms: 6200 },
    ];
    if (siguiente) {
        tomas.push({ fondo, actores: [tu(46, { anim: "cine-camina" })], camara: "derecha", ambiente, sonido: "campana",
                     titulo: `Se abre el Mundo ${siguiente.numero}`, texto: siguiente.nombre, ms: 3600 });
    } else {
        // El final de toda la Senda.
        tomas.push(
            { fondo: "senda-4", actores: [tu(50)], camara: "arriba", ambiente: "chispas", sonido: "campana",
              texto: "Arriba, la Llama arde en lo alto de la fortaleza. Su luz baja piso por piso: por el Archivo, por el mar y por el bosque, hasta el fondo del abismo.", ms: 6400 },
            { fondo: "senda-1", actores: [tu(40, { anim: "cine-camina" })], camara: "derecha", ambiente: "chispas", sonido: "cursor",
              texto: "En los Campos del Alba, el último Vigía mira la luz y sonríe: «El reino vuelve a decir tu nombre, {n}. Esa era la Senda».", ms: 6400 },
            { fondo: "senda-1", actores: [tu(50)], camara: "zoom", efecto: "destello", ambiente: "chispas", sonido: "logro",
              titulo: "La Senda del Reino", texto: "Fin. Gracias por recorrerla, {n}.", ms: 5200 },
        );
    }
    return armar("senda-victoria", tomas, nombre);
}

// Los fondos que usa una cinemática ("senda-3" → 3), para dibujarlos antes de empezar.
export function mundosDe(cinematica) {
    return [...new Set(cinematica.tomas.map((t) => Number(String(t.fondo).replace("senda-", ""))).filter(Boolean))];
}
