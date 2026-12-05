// plataformas-motor.js — El motor de «La Senda del Reino» (v185): todo lo que se MUEVE en una partida.
//
// No dibuja ni toca la pantalla (eso es dibujo-plataformas.js y app-plataformas.js): solo calcula. Así se puede probar
// sin abrir el juego: las pruebas crean una partida, «aprietan» botones y miran qué pasó.
//
//   const partida = crearPartida("1-1", { ventajas });
//   paso(partida, { izquierda, derecha, saltar, fuego }, PASO);   // 120 veces por segundo
//
// Los sonidos y avisos no se reproducen aquí: se anotan en partida.sonidos y partida.avisos y app-plataformas.js los saca.
// Cuando la partida termina, partida.resultado = { gano, puntos, reliquias, tiempo, monedas, enemigos }.
//
// (v187) El «jugo» (lo que hace que un golpe se SIENTA): polvo al correr y aterrizar, estrellas al pisar, aros al tomar
// monedas… son partículas de partida.particulas. Y tres números que solo miran el dibujo y la app:
//   destello (s) = la pantalla se tiñe de rojo (te golpearon) · fogonazo (s) = un destello blanco (algo grande)
//   congelar (s) = la app detiene el juego un instante («hit-stop»): así un golpe fuerte pesa. El motor no lo usa.

import * as P from "./plataformas.js";

const { CELDA, FISICA, HEROE } = P;

// Un número «al azar» que siempre sale igual para la misma semilla (así cada partida es repetible).
function azarFijo(semilla) {
    let s = semilla >>> 0 || 1;
    return () => {
        s ^= s << 13; s >>>= 0;
        s ^= s >> 17;
        s ^= s << 5; s >>>= 0;
        return s / 4294967296;
    };
}

const signo = (n) => (n > 0 ? 1 : n < 0 ? -1 : 0);
const acercar = (valor, meta, cuanto) => (valor < meta ? Math.min(meta, valor + cuanto) : Math.max(meta, valor - cuanto));
const centroX = (a) => a.x + a.ancho / 2;
const centroY = (a) => a.y + a.alto / 2;


// ===== Crear la partida =====

// opciones.ventajas: lo que te da tu equipo (arcade.ventajasDelEquipo): escudos (≥ 1 = empiezas con armadura),
// vidasExtra, fuerza (las bolas de fuego dañan más a los jefes), zona (la bendición dura más) y suerte (monedas).
// opciones.def: (para las pruebas) un nivel hecho a mano, { id, mundo, tiempo, filas, jefe?, arena? }, en vez de uno de los de verdad.
export function crearPartida(nivelId, opciones = {}) {
    const def = opciones.def || P.POR_ID[nivelId];
    if (!def) throw new Error("Ese nivel no existe.");
    const ventajas = { escudos: 0, vidasExtra: 0, fuerza: 1, zona: 1, suerte: 1, ...opciones.ventajas };
    const nivel = P.prepararNivel(def);
    const partida = {
        def, nivel, mundo: def.mundo, ventajas,
        vista: { ancho: opciones.vistaAncho || 256, alto: P.VISTA_FILAS * CELDA },
        camara: { x: 0, y: 0 },
        vidas: P.VIDAS + (ventajas.vidasExtra || 0),
        monedas: 0, puntos: 0, tiempo: def.tiempo, usado: 0,
        reliquias: new Set(), control: -1, descubiertos: new Set(),   // descubiertos = los escondites que ya encontraste
        enemigos: [], objetos: [], disparos: [], proyectiles: [], particulas: [], textos: [],
        plataformas: [], derrumbes: [], cadenas: [], cofres: [], controles: [], golpeados: [], multi: {},
        setas: [],   // (v215) las setas que acaban de lanzarte (se aplastan y rebotan: solo para el dibujo)
        jefe: null, puerta: null, metaAbierta: !def.jefe,
        fase: "jugando", reloj: 0, temblor: 0, espera: 0, combo: 0, destello: 0, fogonazo: 0, congelar: 0,
        sonidos: [], avisos: [], cambios: [], terminado: false, resultado: null,
        antes: { saltar: false, fuego: false },
        enemigosVencidos: 0,
        azar: azarFijo([...nivelId].reduce((s, letra) => s * 31 + letra.charCodeAt(0), 7)),
    };
    poblar(partida);
    nacer(partida);
    return partida;
}

// Pone en el nivel todo lo que se mueve: enemigos, plataformas, cofres, el jefe…
function poblar(partida) {
    const n = partida.nivel;
    for (const e of n.enemigos) partida.enemigos.push(crearEnemigo(partida, e.letra, e.c, e.f));
    for (const p of n.plataformas) {
        const x0 = p.c * CELDA;
        const y0 = p.f * CELDA;
        const plataforma = { tipo: p.tipo, x: x0, y: y0, ancho: 3 * CELDA, alto: 8, fase: 0, dx: 0, dy: 0 };
        if (p.tipo === "lado") Object.assign(plataforma, { desde: x0, hasta: p.hasta * CELDA });
        else Object.assign(plataforma, { desde: y0, hasta: p.hasta * CELDA });
        plataforma.velocidad = p.tipo === "lado" ? 46 : 38;
        partida.plataformas.push(plataforma);
    }
    for (const d of n.derrumbes) {
        partida.derrumbes.push({ x0: d.c * CELDA, y0: d.f * CELDA, x: d.c * CELDA, y: d.f * CELDA, ancho: d.ancho * CELDA, alto: 8,
                                 estado: "quieto", t: 0, vy: 0, dx: 0, dy: 0 });
    }
    for (const g of n.cadenas) {
        // Unas giran a un lado y otras al otro (según su columna), y no todas empiezan en el mismo ángulo.
        partida.cadenas.push({ cx: g.c * CELDA + 8, cy: g.f * CELDA + 8, angulo: (g.c * 0.7) % (Math.PI * 2),
                               velocidad: g.c % 2 ? 1.7 : -1.5, eslabones: 5 });
    }
    for (const k of n.cofres) partida.cofres.push({ x: k.c * CELDA + 1, y: k.f * CELDA + 4, ancho: 14, alto: 12, abierto: false });
    for (const [i, k] of n.controles.entries()) partida.controles.push({ i, c: k.c, f: k.f, x: k.c * CELDA, y: (k.f - 2) * CELDA, ancho: CELDA, alto: 3 * CELDA, activo: false });
    if (n.jefe) partida.jefe = crearJefe(partida, n.jefe.c, n.jefe.f);
}

function crearEnemigo(partida, letra, c, f) {
    const def = P.ENEMIGOS[letra];
    const e = {
        letra, def, conducta: def.conducta, ancho: def.ancho, alto: def.alto,
        x: c * CELDA + (CELDA - def.ancho) / 2, y: (f + 1) * CELDA - def.alto,
        vx: 0, vy: 0, mira: -1, activo: false, vivo: true, estado: "normal", t: 0, golpesFuego: 0, enSuelo: false,
        origen: { x: c * CELDA + (CELDA - def.ancho) / 2, y: (f + 1) * CELDA - def.alto }, celda: { c, f },
        espera: partida.azar() * 1.5,
    };
    if (def.conducta === "trampa") {          // sale de la urna que está en su celda
        e.y = f * CELDA - def.alto;
        e.salida = 0;                          // 0 = escondida, 1 = afuera del todo
        e.estado = "dentro";
    } else if (def.conducta === "ascua") {    // espera bajo la lava
        e.y = (f + 1) * CELDA;
        e.origen.y = e.y;
        e.estado = "espera";
    } else if (def.conducta === "arana") {    // cuelga del techo de su celda
        e.y = f * CELDA + 2;
        e.origen.y = e.y;
        e.estado = "arriba";
    } else if (def.conducta === "mazo") {     // un bloque de 2 × 2 celdas que cae
        e.x = c * CELDA + 1;
        e.y = f * CELDA + 1;
        e.origen = { x: e.x, y: e.y };
        e.estado = "arriba";
    } else if (def.conducta === "volador" || def.conducta === "picado" || def.conducta === "medusa" || def.conducta === "nadador" || def.conducta === "velada") {
        e.y = f * CELDA + (CELDA - def.alto) / 2;
        e.origen.y = e.y;
    } else if (def.conducta === "gusano") {   // (v215) empieza bajo tierra
        e.estado = "bajo";
        e.salida = 0;
    } else if (def.conducta === "hongo") {
        e.espera = 1 + partida.azar() * 2;
    }
    return e;
}

function crearJefe(partida, c, f) {
    const especie = partida.def.jefe;
    const def = P.JEFES[especie];
    const [a0, a1] = partida.def.arena;
    const j = {
        especie, def, nombre: def.nombre, ancho: def.ancho, alto: def.alto,
        x: c * CELDA + CELDA / 2 - def.ancho / 2, y: (f + 1) * CELDA - def.alto,
        vx: 0, vy: 0, mira: -1, vida: def.golpes, dano: 0, estado: "espera", t: 0, inmune: 0, ciclo: 0,
        activo: false, vencido: false, vulnerable: false, enSuelo: false,
        arena: { x0: (a0 + 1) * CELDA, x1: Math.min(partida.nivel.ancho, a1 + 1) * CELDA },
        suelo: (f + 1) * CELDA,   // la altura del piso de la arena (donde pisa el jefe al empezar)
    };
    j.inicio = { x: j.x, y: j.y };
    if (def.flota) {   // el dragón y el Archivista empiezan volando, alto (fila 4); la Bestia, bajo el agua (fila 6)
        j.y = (especie === "marea" ? 6 : 4) * CELDA;
        j.inicio.y = j.y;
    }
    return j;
}

// Pone al héroe en el inicio o en el último punto de control, con una vida nueva.
function nacer(partida) {
    const n = partida.nivel;
    const control = partida.controles[partida.control];
    const lugar = control ? { c: control.c, f: control.f } : n.inicio;
    partida.heroe = {
        x: lugar.c * CELDA + (CELDA - HEROE.ancho) / 2, y: (lugar.f + 1) * CELDA - HEROE.alto,
        ancho: HEROE.ancho, alto: HEROE.alto, vx: 0, vy: 0, enSuelo: true, mira: 1,
        poder: partida.ventajas.escudos >= 1 ? "armadura" : "normal",
        inmune: control ? 2 : 0, bendicion: 0, coyote: 0, buffer: 0, saltando: false, sobre: null,
        andar: 0, aterrizaje: 0, lanzando: 0, cambio: 0, abajoAntes: 0,
        aliento: P.ALIENTO.max, brazada: 0, mojado: false, saleDelAgua: 0,   // (v214) bajo el agua
    };
    partida.nube = 0;   // (v214) la nube de tinta de la Bestia de las Mareas (segundos que le quedan)
    partida.tiempo = partida.def.tiempo;
    partida.usado = 0;
    partida.fase = "jugando";
    partida.combo = 0;
    partida.disparos = [];
    partida.proyectiles = [];
    for (const d of partida.derrumbes) Object.assign(d, { x: d.x0, y: d.y0, estado: "quieto", t: 0, vy: 0 });
    // Si caíste ante el jefe, vuelve a empezar la pelea (con toda su vida) y la puerta se abre.
    const j = partida.jefe;
    if (j && !j.vencido) {
        const nuevo = crearJefe(partida, partida.nivel.jefe.c, partida.nivel.jefe.f);
        Object.assign(j, nuevo);
        abrirPuerta(partida);
    }
    partida.camara.x = limitarCamara(partida, centroX(partida.heroe) - partida.vista.ancho / 2);
    partida.camara.y = Math.max(0, n.alto * CELDA - partida.vista.alto);
}


// ===== Un paso del juego =====
// entrada = { izquierda, derecha, saltar, fuego }: qué botones están apretados ahora mismo.
export function paso(partida, entrada, dt = P.PASO) {
    if (partida.terminado) return;
    const pulso = {
        saltar: Boolean(entrada.saltar) && !partida.antes.saltar,   // recién apretado (no sostenido)
        fuego: Boolean(entrada.fuego) && !partida.antes.fuego,
    };
    partida.antes = { saltar: Boolean(entrada.saltar), fuego: Boolean(entrada.fuego) };
    partida.reloj += dt;
    partida.temblor = Math.max(0, partida.temblor - dt);
    partida.destello = Math.max(0, partida.destello - dt);
    partida.fogonazo = Math.max(0, partida.fogonazo - dt);
    partida.nube = Math.max(0, (partida.nube || 0) - dt);

    if (partida.fase === "jugando") {
        partida.tiempo -= dt;
        partida.usado += dt;
        if (partida.tiempo <= 0) {
            partida.tiempo = 0;
            morir(partida);
        }
        if (partida.tiempo < 60 && partida.tiempo + dt >= 60) partida.sonidos.push("aviso");
        moverPlataformas(partida, dt);
        moverCompas(partida);
        moverLuces(partida);
        moverHeroe(partida, entrada, pulso, dt);
        for (const e of partida.enemigos) moverEnemigo(partida, e, dt);
        if (partida.jefe) moverJefe(partida, partida.jefe, dt);
        moverObjetos(partida, dt);
        ambiente(partida, dt);
        moverDisparos(partida, dt);
        moverProyectiles(partida, dt);
        for (const k of partida.cadenas) k.angulo += k.velocidad * dt;
        if (partida.fase === "jugando") revisarChoques(partida, entrada);
    } else if (partida.fase === "muriendo") {
        const h = partida.heroe;
        partida.espera -= dt;
        if (partida.espera < 1.4) {   // primero queda quieto un instante; después salta y cae fuera de la pantalla
            h.vy = Math.min(FISICA.caidaMax * 1.4, h.vy + FISICA.gravedad * 0.8 * dt);
            h.y += h.vy * dt;
        }
        if (partida.espera <= 0) {
            partida.vidas -= 1;
            if (partida.vidas <= 0) terminar(partida, false);
            else nacer(partida);
        }
    } else if (partida.fase === "meta") {
        partida.espera -= dt;
        const h = partida.heroe;
        h.vx = 0;
        h.vy = Math.min(FISICA.caidaMax, h.vy + FISICA.gravedad * dt);
        P.moverCuerpo(h, partida.nivel, dt);
        if (partida.espera <= 0) terminar(partida, true);
    }

    for (const g of partida.golpeados) g.t -= dt;
    partida.golpeados = partida.golpeados.filter((g) => g.t > 0);
    for (const s of partida.setas) s.t += dt;
    partida.setas = partida.setas.filter((s) => s.t < 0.45);
    moverParticulas(partida, dt);
    moverCamara(partida, dt);
}

function terminar(partida, gano) {
    partida.fase = "fin";
    partida.terminado = true;
    partida.resultado = {
        gano, puntos: Math.floor(partida.puntos), reliquias: [...partida.reliquias].sort((a, b) => a - b),
        tiempo: Math.round(partida.usado), monedas: partida.monedas, enemigos: partida.enemigosVencidos,
    };
}

function sumar(partida, puntos, x, y, texto = null) {
    partida.puntos += puntos;
    if (x !== undefined) partida.textos.push({ texto: texto || `${puntos}`, x, y, vida: 0.9, max: 0.9, color: "#fde68a" });
}

// ===== El «jugo»: partículas que no cambian el juego, solo cómo se siente =====
// max = la vida con la que nace (el dibujo la usa para saber cuánto le queda).
function particula(partida, datos) {
    partida.particulas.push({ vx: 0, vy: 0, gravedad: 0, ...datos, max: datos.vida });
}

// Nubecitas de polvo (o de nieve, o de ceniza: el dibujo elige el color según el mundo).
function polvo(partida, x, y, cuantas, abre = 40, sube = 30) {
    for (let i = 0; i < cuantas; i++) {
        const lado = cuantas === 1 ? 0 : (i / (cuantas - 1)) * 2 - 1;
        particula(partida, { tipo: "polvo", x: x + lado * 3, y, vx: lado * abre, vy: -sube * (0.6 + 0.4 * Math.abs(lado)), vida: 0.32 });
    }
}

// La estrella del golpe (al pisar, romper o pegarle al jefe).
function estrella(partida, x, y, grande = false) {
    particula(partida, { tipo: "estrella", x, y, vida: grande ? 0.28 : 0.16, grande });
}


// ===== La cámara =====
function limitarCamara(partida, x) {
    const n = partida.nivel;
    let min = 0;
    let max = n.ancho * CELDA - partida.vista.ancho;
    const j = partida.jefe;
    if (j && j.activo && !j.vencido) {       // en la pelea, la cámara se queda en la arena
        min = j.arena.x0 - CELDA;
        max = j.arena.x1 - partida.vista.ancho;
    }
    if (max < min) return (min + max) / 2;
    return Math.max(min, Math.min(max, x));
}

function moverCamara(partida, dt) {
    const h = partida.heroe;
    const ancho = partida.vista.ancho;
    let objetivo = centroX(h) - ancho / 2 + h.mira * 18;   // mira un poco hacia donde vas
    const j = partida.jefe;
    if (j && j.activo && !j.vencido) {
        // En la pelea, la cámara busca el punto medio entre tú y el jefe (sin dejarte nunca fuera de la pantalla).
        const medio = (centroX(h) + centroX(j)) / 2 - ancho / 2;
        objetivo = Math.max(centroX(h) - ancho + 48, Math.min(centroX(h) - 48, medio));
    }
    const actual = partida.camara.x;
    if (partida.cortarCamara) {   // (v215) al cruzar un espejo, la cámara salta contigo (si no, se deslizaría de lejos)
        partida.cortarCamara = false;
        partida.camara.x = limitarCamara(partida, objetivo);
    } else {
        partida.camara.x = limitarCamara(partida, actual + (objetivo - actual) * (1 - Math.exp(-dt * 5)));
    }
    partida.camara.y = Math.max(0, partida.nivel.alto * CELDA - partida.vista.alto);
}


// ===== El héroe =====
function moverHeroe(partida, entrada, pulso, dt) {
    const h = partida.heroe;
    const n = partida.nivel;
    h.inmune = Math.max(0, h.inmune - dt);
    h.bendicion = Math.max(0, h.bendicion - dt);
    h.aterrizaje = Math.max(0, h.aterrizaje - dt);
    h.lanzando = Math.max(0, h.lanzando - dt);
    h.cambio = Math.max(0, h.cambio - dt);

    // Si estás sobre una plataforma que se mueve, te lleva con ella.
    if (h.sobre) {
        const p = h.sobre;
        if (p.dx) {
            const llevado = { x: h.x, y: h.y, ancho: h.ancho, alto: h.alto, vx: p.dx / dt, vy: 0 };
            P.moverCuerpo(llevado, n, dt);
            h.x = llevado.x;
        }
        h.y = p.y - h.alto;
    }

    // Moverse de lado: acelera hacia donde aprietas; si sueltas, frena (sobre hielo, patina).
    const direccion = (entrada.derecha ? 1 : 0) - (entrada.izquierda ? 1 : 0);
    // (v214) ¿Estás bajo el agua? (el centro del cuerpo) ¿Y los pies? ¿Tienes la cabeza cerca de la superficie?
    const agua = P.enAgua(n, centroX(h), centroY(h));
    const piesMojados = P.enAgua(n, centroX(h), h.y + h.alto - 2);
    const cabezaMojada = P.enAgua(n, centroX(h), h.y + 3);
    const cercaDeLaSuperficie = piesMojados && !P.enAgua(n, centroX(h), h.y - 6);
    entrarOSalirDelAgua(partida, agua);
    const hielo = h.enSuelo && h.pisa === "I";
    const reglas = agua ? FISICA.agua : hielo ? FISICA.hielo : FISICA;
    const tope = agua ? FISICA.agua.velocidadMax : FISICA.velocidadMax;
    if (direccion) {
        h.mira = direccion;
        let aceleracion = agua ? reglas.aceleracion : h.enSuelo ? reglas.aceleracion : FISICA.aceleracionAire;
        if (!agua && h.vx && signo(h.vx) !== direccion) aceleracion = h.enSuelo ? reglas.giro : FISICA.aceleracionAire * 1.6;
        h.vx = Math.max(-tope, Math.min(tope, h.vx + direccion * aceleracion * dt));
    } else {
        h.vx = acercar(h.vx, 0, (agua ? reglas.friccion : h.enSuelo ? reglas.friccion : FISICA.friccionAire) * dt);
    }
    if (agua && Math.abs(h.vx) > tope) h.vx = acercar(h.vx, signo(h.vx) * tope, 400 * dt);   // al caer al agua corriendo, frena

    // Saltar, con «tiempo de coyote» y «buffer» (ver FISICA). (v214) En el agua: brazadas, o un salto para salir.
    h.coyote = h.enSuelo ? FISICA.coyote : Math.max(0, h.coyote - dt);
    h.buffer = pulso.saltar ? FISICA.buffer : Math.max(0, h.buffer - dt);
    h.brazada = Math.max(0, h.brazada - dt);
    h.saleDelAgua = Math.max(0, h.saleDelAgua - dt);
    if (pulso.saltar && cercaDeLaSuperficie) {
        // Con la cabeza afuera (o casi), saltar te saca del agua de un impulso.
        h.vy = -FISICA.agua.salida;
        h.saleDelAgua = 0.3;
        h.buffer = 0;
        h.coyote = 0;
        h.saltando = true;
        h.enSuelo = false;
        h.sobre = null;
        partida.sonidos.push("salto");
    } else if (agua && pulso.saltar && h.brazada <= 0) {
        // Una brazada: subes unas 3 celdas (si ya subías, suma un poco).
        h.vy = Math.max(-FISICA.agua.subidaMax, Math.min(h.vy, 0) * 0.4 - FISICA.agua.brazada);
        h.brazada = FISICA.agua.pausaBrazada;
        h.buffer = 0;
        h.enSuelo = false;
        h.sobre = null;
        partida.sonidos.push("brazada");
        for (const lado of [-1, 1]) particula(partida, { tipo: "burbuja", x: centroX(h) + lado * 4, y: h.y + h.alto - 4, vx: lado * 14, vy: -20, vida: 0.9, gravedad: -40 });
    } else if (!agua && h.buffer > 0 && h.coyote > 0) {
        h.vy = -(FISICA.salto + Math.abs(h.vx) * FISICA.saltoCorriendo);
        h.buffer = 0;
        h.coyote = 0;
        h.saltando = true;
        h.enSuelo = false;
        h.sobre = null;
        partida.sonidos.push("salto");
        polvo(partida, centroX(h), h.y + h.alto - 1, 2, 30, 10);
    }
    // Salto variable: mientras subes con el botón apretado, la gravedad pesa menos.
    if (h.vy >= 0) h.saltando = false;
    if (agua && h.saleDelAgua <= 0) {
        // (v214) Bajo el agua te hundes despacio, y lo más rápido que subes tiene un tope.
        h.saltando = false;
        h.vy = Math.min(FISICA.agua.caidaMax, h.vy + FISICA.agua.gravedad * dt);
        if (h.vy > FISICA.agua.caidaMax) h.vy = FISICA.agua.caidaMax;
        if (h.vy < -FISICA.agua.subidaMax) h.vy = acercar(h.vy, -FISICA.agua.subidaMax, 900 * dt);
    } else {
        const gravedad = h.saltando && entrada.saltar && h.vy < 0 ? FISICA.gravedadSalto : FISICA.gravedad;
        h.vy = Math.min(FISICA.caidaMax, h.vy + gravedad * dt);
    }
    respirar(partida, cabezaMojada, dt);
    if (partida.fase !== "jugando") return;
    if (agua) moverConElAgua(partida, dt);

    // Bolas de fuego (con la brasa rúnica): máximo 2 a la vez. (v214) Bajo el agua, la brasa se apaga en la mano.
    if (pulso.fuego && h.poder === "fuego" && agua) {
        h.lanzando = 0.18;
        vapor(partida, centroX(h) + h.mira * 6, h.y + 10);
        if (!partida.avisoDelVapor) { partida.avisoDelVapor = true; partida.avisos.push({ texto: "🔥 Bajo el agua el fuego se apaga", tipo: "poder" }); }
    } else if (pulso.fuego && h.poder === "fuego" && partida.disparos.length < 2) {
        partida.disparos.push({ x: centroX(h) + h.mira * 6 - 3, y: h.y + 8, ancho: 6, alto: 6, vx: h.mira * 210, vy: 40, vida: 1.6 });
        h.lanzando = 0.18;
        partida.sonidos.push("bola");
    }

    const estabaEnSuelo = h.enSuelo;
    const caidaAntes = h.vy;
    h.abajoAntes = h.y + h.alto;
    const res = P.moverCuerpo(h, n, dt, { esconditos: true });
    h.enSuelo = Boolean(res.suelo);
    h.pisa = res.suelo;
    h.sobre = null;

    // Las plataformas (las que se mueven, las que se derrumban y el lomo de los mazos): se pisan desde arriba.
    if (h.vy >= 0) {
        for (const p of pisables(partida)) {
            if (h.x + h.ancho <= p.x || h.x >= p.x + p.ancho) continue;
            const pies = h.y + h.alto;
            if (h.abajoAntes <= p.y + 2 + Math.abs(p.dy || 0) && pies >= p.y - 0.01) {
                h.y = p.y - h.alto;
                h.vy = 0;
                h.enSuelo = true;
                h.sobre = p;
                h.pisa = "=";
                if (p.estado === "quieto") { p.estado = "tiembla"; p.t = 0; }
                break;
            }
        }
    }
    if (h.enSuelo && !estabaEnSuelo && caidaAntes > 120) {
        h.aterrizaje = 0.12;
        polvo(partida, centroX(h), h.y + h.alto - 1, caidaAntes > 300 ? 4 : 2, 30 + caidaAntes * 0.08, 14);
    }
    // Al correr se levanta polvo detrás de los pies; al frenar en seco (o dar la vuelta), delante.
    h.polvo = Math.max(0, (h.polvo || 0) - dt);
    if (h.enSuelo && h.polvo <= 0) {
        const frena = direccion && h.vx && signo(h.vx) !== direccion && Math.abs(h.vx) > 50;
        if (frena || Math.abs(h.vx) > FISICA.velocidadMax * 0.75) {
            particula(partida, { tipo: "polvo", x: centroX(h) - signo(h.vx) * (frena ? -4 : 5), y: h.y + h.alto - 2,
                                 vx: -signo(h.vx) * 18, vy: -14, vida: frena ? 0.3 : 0.24 });
            h.polvo = frena ? 0.05 : 0.13;
        }
    }
    // (v215) Una seta saltarina bajo los pies: te lanza (con saltar apretado, el doble de alto; ver FISICA.seta).
    const seta = h.enSuelo && !h.sobre ? setaBajoLosPies(n, h) : null;
    if (seta) {
        h.vy = -FISICA.seta;
        h.saltando = true;
        h.enSuelo = false;
        h.coyote = 0;
        h.buffer = 0;
        partida.setas.push({ c: seta.c, f: seta.f, t: 0 });
        partida.sonidos.push("seta");
        for (const lado of [-1, 1]) {
            particula(partida, { tipo: "espora", x: seta.c * CELDA + 8 + lado * 5, y: seta.f * CELDA, vx: lado * 28, vy: -30, vida: 0.7, gravedad: -10 });
        }
    }
    if (h.enSuelo) partida.combo = 0;
    h.andar = h.enSuelo && Math.abs(h.vx) > 8 ? h.andar + Math.abs(h.vx) * dt : 0;

    // Bloques golpeados con la cabeza: el que está más cerca del centro del héroe.
    if (res.arriba.length) {
        const cx = centroX(h);
        const golpeado = res.arriba.reduce((a, b) => (Math.abs((a.c + 0.5) * CELDA - cx) <= Math.abs((b.c + 0.5) * CELDA - cx) ? a : b));
        golpearBloque(partida, golpeado.c, golpeado.f);
    }

    cruzarEspejo(partida);

    // Caer al vacío.
    if (h.y > n.alto * CELDA + 8) morir(partida);
}

// ===== El Bosque Hueco y el Corazón del Abismo (v215, Mundos 7 y 8) =====

// ¿Hay una seta bajo los pies? (mira debajo de cada pie: basta con uno)
function setaBajoLosPies(n, h) {
    const f = Math.floor((h.y + h.alto + 1) / CELDA);
    for (const x of [h.x + 2, h.x + h.ancho - 2]) {
        const c = Math.floor(x / CELDA);
        if (P.celda(n, c, f) === "H") return { c, f };
    }
    return null;
}

// Los puentes de luz: cada paso, un puente es firme ("L") si tu farol está cerca (P.LUZ_PUENTE) y se apaga (".") si no.
// Como las runas de compás: uno que tiene que aparecer donde hay alguien espera a que se aparte.
function moverLuces(partida) {
    const n = partida.nivel;
    if (!n.luces.length) return;
    const h = partida.heroe;
    const hx = centroX(h);
    const hy = centroY(h);
    for (const k of n.luces) {
        const cerca = Math.hypot(k.c * CELDA + 8 - hx, k.f * CELDA + 8 - hy) <= P.LUZ_PUENTE;
        const firme = P.celda(n, k.c, k.f) === "L";
        if (cerca === firme) continue;
        if (cerca) {
            const caja = { x: k.c * CELDA + 1, y: k.f * CELDA + 1, ancho: CELDA - 2, alto: CELDA - 2 };
            if (P.seTocan(h, caja) || partida.enemigos.some((e) => e.vivo && P.seTocan(e, caja))) continue;
            P.ponerCelda(n, k.c, k.f, "L");
        } else {
            P.ponerCelda(n, k.c, k.f, ".");
        }
    }
}

// Los espejos negros: si el centro de tu héroe entra en uno (su celda y la de arriba), sales por su pareja, con la
// misma velocidad. Para usar otro, primero hay que salir del espejo por el que llegaste (si no, irías y vendrías).
function cruzarEspejo(partida) {
    const n = partida.nivel;
    if (!n.espejos.length || partida.fase !== "jugando") return;
    const h = partida.heroe;
    const cx = centroX(h);
    const cy = centroY(h);
    const dentro = (p) => cx >= p.c * CELDA && cx < (p.c + 1) * CELDA && cy >= (p.f - 1) * CELDA && cy < (p.f + 1) * CELDA;
    if (h.espejo) {
        if (!dentro(h.espejo)) h.espejo = null;
        return;
    }
    for (const { a, b } of n.espejos) {
        for (const [desde, hacia] of [[a, b], [b, a]]) {
            if (!dentro(desde)) continue;
            destelloDeEspejo(partida, desde);
            h.x = hacia.c * CELDA + (CELDA - h.ancho) / 2;
            h.y = (hacia.f + 1) * CELDA - h.alto;
            h.sobre = null;
            h.espejo = hacia;
            destelloDeEspejo(partida, hacia);
            partida.sonidos.push("espejo");
            partida.fogonazo = Math.max(partida.fogonazo, 0.06);
            partida.cortarCamara = true;
            return;
        }
    }
}

function destelloDeEspejo(partida, p) {
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        particula(partida, { tipo: "chispa", x: p.c * CELDA + 8, y: p.f * CELDA, vx: Math.cos(a) * 50, vy: Math.sin(a) * 70, vida: 0.35, gravedad: 0,
                             color: i % 2 ? "#c4b5fd" : "#f5f3ff" });
    }
}

// Las esporas del hongo carroñero: tres nubecitas que suben despacio y se abren (tocarlas duele).
function soltarEsporas(partida, e) {
    for (const lado of [-1, 0, 1]) {
        partida.proyectiles.push({ tipo: "espora", x: centroX(e) - 4 + lado * 3, y: e.y - 4, ancho: 8, alto: 8,
                                   vx: lado * 20, vy: -54, gravedad: 17, vida: 2.2, solido: false });
    }
    partida.sonidos.push("espora");
}

// ===== El agua (v214, Mundo 6) =====

// Al entrar o salir del agua: salpica (y suena) si ibas rápido.
function entrarOSalirDelAgua(partida, agua) {
    const h = partida.heroe;
    if (agua === h.mojado) return;
    h.mojado = agua;
    const fuerte = Math.abs(h.vy) > 90;
    if (agua && h.vy > 60) h.vy *= 0.45;   // el agua frena la caída
    if (!fuerte) return;
    // La superficie: la primera fila con agua de esa columna, cerca del héroe.
    const c = Math.floor(centroX(h) / CELDA);
    let f = Math.floor(centroY(h) / CELDA);
    while (f > 0 && P.mojada(partida.nivel, c, f - 1)) f--;
    if (!P.mojada(partida.nivel, c, f)) f++;
    const y = f * CELDA;
    for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i / 5 - 0.5) * 1.8;
        particula(partida, { tipo: "gota", x: centroX(h), y, vx: Math.cos(a) * 70, vy: Math.sin(a) * 110, vida: 0.6, gravedad: 600 });
    }
    partida.sonidos.push("chapuzon");
}

// El aliento: baja con la cabeza bajo el agua y sube afuera (o en un respiradero). Si se acaba, te ahogas.
function respirar(partida, cabezaMojada, dt) {
    const h = partida.heroe;
    const enBurbujas = respiraderoQueToca(partida, h);
    if (enBurbujas) {
        if (h.aliento < P.ALIENTO.max - 0.5) partida.sonidos.push("respira");
        h.aliento = P.ALIENTO.max;
        h.vy = acercar(h.vy, -FISICA.agua.subidaMax * 0.8, 1100 * dt);   // las burbujas te suben
        return;
    }
    if (!cabezaMojada) {
        if (h.aliento < P.ALIENTO.max - 0.5 && h.aliento + P.ALIENTO.recupera * dt >= P.ALIENTO.max - 0.5) partida.sonidos.push("respira");
        h.aliento = Math.min(P.ALIENTO.max, h.aliento + P.ALIENTO.recupera * dt);
        return;
    }
    const antes = h.aliento;
    h.aliento -= dt;
    // Con poco aire, un aviso por segundo (y unas burbujas que se escapan).
    if (h.aliento <= P.ALIENTO.aviso && Math.ceil(h.aliento) !== Math.ceil(antes)) {
        partida.sonidos.push("ahogo");
        particula(partida, { tipo: "burbuja", x: centroX(h), y: h.y + 4, vx: 0, vy: -30, vida: 1, gravedad: -30 });
    } else if (Math.floor(antes / 0.7) !== Math.floor(h.aliento / 0.7)) {
        particula(partida, { tipo: "burbuja", x: centroX(h) + h.mira * 3, y: h.y + 5, vx: h.mira * 6, vy: -24, vida: 1.2, gravedad: -20 });
    }
    if (h.aliento <= 0) {
        h.aliento = P.ALIENTO.trasAhogo;
        partida.avisos.push({ texto: "🫧 ¡Te quedaste sin aire!", tipo: "poder" });
        h.inmune = 0;
        danarHeroe(partida);
    }
}

// ¿Estás en la columna de burbujas de algún respiradero? (devuelve ese respiradero)
function respiraderoQueToca(partida, cuerpo) {
    for (const r of partida.nivel.respiraderos) {
        const caja = { x: r.c * CELDA + 2, y: r.arriba * CELDA, ancho: CELDA - 4, alto: (r.f + 1 - r.arriba) * CELDA };
        if (P.seTocan(cuerpo, caja)) return r;
    }
    return null;
}

// Las corrientes te arrastran (como una plataforma que se mueve: el empujón choca con las paredes).
function moverConElAgua(partida, dt) {
    const h = partida.heroe;
    const cx = centroX(h);
    const cy = centroY(h);
    for (const k of partida.nivel.corrientes) {
        if (cx < k.x0 || cx >= k.x1 || cy < k.y0 || cy >= k.y1) continue;
        const llevado = { x: h.x, y: h.y, ancho: h.ancho, alto: h.alto, vx: k.vx, vy: k.vy };
        P.moverCuerpo(llevado, partida.nivel, dt);
        h.x = llevado.x;
        h.y = llevado.y;
        return;
    }
}

// Una nubecita de vapor (el fuego que se apaga en el agua).
function vapor(partida, x, y) {
    for (let i = 0; i < 4; i++) particula(partida, { tipo: "burbuja", x: x + (i - 1.5) * 2, y, vx: (i - 1.5) * 10, vy: -40 - i * 6, vida: 0.7, gravedad: -30 });
    partida.sonidos.push("vapor");
}

function pisables(partida) {
    const lista = [...partida.plataformas];
    for (const d of partida.derrumbes) if (d.estado !== "ido") lista.push(d);
    for (const e of partida.enemigos) if (e.vivo && e.conducta === "mazo") lista.push(e);
    return lista;
}

// Recibir un golpe: la brasa vuelve a armadura, la armadura se pierde, y sin nada… caes.
function danarHeroe(partida) {
    const h = partida.heroe;
    if (h.inmune > 0 || h.bendicion > 0 || partida.fase !== "jugando") return;
    if (h.poder === "fuego") {
        h.poder = "armadura";
    } else if (h.poder === "armadura") {
        h.poder = "normal";
    } else {
        morir(partida);
        return;
    }
    h.inmune = 1.6;
    h.cambio = 0.6;
    partida.sonidos.push("impacto");
    partida.temblor = 0.2;
    partida.destello = 0.25;
    partida.congelar = 0.07;
    chispa(partida, centroX(h), centroY(h), "#fca5a5");
}

function morir(partida) {
    if (partida.fase !== "jugando") return;
    const h = partida.heroe;
    partida.fase = "muriendo";
    partida.espera = 1.9;
    h.vx = 0;
    h.vy = -330;
    h.poder = "normal";
    h.bendicion = 0;
    partida.sonidos.push("fallo");
    partida.temblor = 0.25;
    partida.destello = 0.35;
    partida.congelar = 0.14;
}


// ===== Los bloques =====
function golpearBloque(partida, c, f) {
    const n = partida.nivel;
    const h = partida.heroe;
    const letra = P.celda(n, c, f);
    partida.golpeados.push({ c, f, t: 0.2 });
    polvo(partida, c * CELDA + 8, (f + 1) * CELDA + 1, 2, 26, -12);   // el golpe suelta polvo del bloque
    const arriba = { x: c * CELDA, y: f * CELDA - 4, ancho: CELDA, alto: 6 };
    // Lo que estaba parado encima del bloque salta (los enemigos caen vencidos).
    for (const e of partida.enemigos) {
        if (e.vivo && e.activo && e.conducta !== "mazo" && e.conducta !== "trampa" && e.conducta !== "ascua" && P.seTocan(e, arriba)) {
            vencer(partida, e, "golpe");
        }
    }
    const cambiar = (nueva) => {
        P.ponerCelda(n, c, f, nueva);
        partida.cambios.push({ c, f });
    };
    const x = c * CELDA + 8;
    const y = f * CELDA;
    if (letra === "?" || letra === "$") {
        ganarMoneda(partida, x, y - 4, true);
        if (letra === "?") cambiar("u");
        else {
            const clave = `${c},${f}`;
            partida.multi[clave] = (partida.multi[clave] || 0) + 1;
            if (partida.multi[clave] >= 10) cambiar("u");
        }
    } else if (letra === "!" || letra === "*" || letra === "+") {
        cambiar("u");
        const tipo = letra === "*" ? "bendicion" : letra === "+" ? "vida" : h.poder === "normal" ? "pocion" : "brasa";
        partida.objetos.push({ tipo, x: c * CELDA + 2, y: y - 0.01, ancho: 12, alto: 12, vx: 0, vy: 0, saliendo: 0.5, base: y, enSuelo: false });
        partida.sonidos.push("poder");
    } else if (letra === "B" && h.poder !== "normal") {
        cambiar(".");
        for (const [vx, vy] of [[-60, -260], [60, -260], [-40, -170], [40, -170], [-90, -200], [90, -200]]) {
            partida.particulas.push({ tipo: "escombro", x: x - 3, y: y + 4, vx, vy, vida: 1.2, gravedad: 900, mundo: partida.mundo });
        }
        polvo(partida, x, y + 8, 3, 50, 20);
        estrella(partida, x, y + 8);
        sumar(partida, P.PUNTOS.ladrillo);
        partida.sonidos.push("ladrillo");
    } else {
        partida.sonidos.push("bloque");
    }
}

function ganarMoneda(partida, x, y, saltando = false) {
    partida.monedas += 1;
    const valor = Math.round(P.PUNTOS.moneda * (partida.ventajas.suerte || 1));
    sumar(partida, valor);
    partida.sonidos.push("moneda");
    if (saltando) partida.particulas.push({ tipo: "moneda", x: x - 4, y: y - 8, vx: 0, vy: -240, vida: 0.45, gravedad: 900 });
    else {
        particula(partida, { tipo: "brillo", x, y: y - 2, vy: -20, vida: 0.3 });
        particula(partida, { tipo: "anillo", x, y, vida: 0.25, radio: 7 });
    }
    if (partida.monedas % P.MONEDAS_POR_VIDA === 0) ganarVida(partida);
}

function ganarVida(partida) {
    partida.vidas += 1;
    partida.sonidos.push("vidaExtra");
    const h = partida.heroe;
    partida.textos.push({ texto: "+1♥", x: centroX(h), y: h.y - 4, vida: 1.2, max: 1.2, color: "#fb7185" });
}


// ===== Plataformas =====
function moverPlataformas(partida, dt) {
    for (const p of partida.plataformas) {
        const distancia = Math.max(CELDA, Math.abs(p.hasta - p.desde));
        p.fase += dt * Math.PI * (p.velocidad / distancia) / 2;
        const ahora = p.desde + (p.hasta - p.desde) * (1 - Math.cos(p.fase)) / 2;
        if (p.tipo === "lado") { p.dx = ahora - p.x; p.dy = 0; p.x = ahora; }
        else { p.dy = ahora - p.y; p.dx = 0; p.y = ahora; }
    }
    for (const d of partida.derrumbes) {
        d.dx = 0;
        d.dy = 0;
        if (d.estado === "tiembla") {
            d.t += dt;
            if (d.t >= 0.45) { d.estado = "cae"; d.vy = 0; partida.sonidos.push("ladrillo"); }
        } else if (d.estado === "cae") {
            d.vy = Math.min(400, d.vy + 900 * dt);
            d.dy = d.vy * dt;
            d.y += d.dy;
            if (d.y > partida.nivel.alto * CELDA + 20) d.estado = "ido";
        }
    }
}


// ===== Los enemigos =====
// (v210) La voz de una criatura: se anota como «voz:esqueleto:cae» y app-plataformas.js la hace sonar (sonarVoz).
// Solo suena lo que está en pantalla.
function voz(partida, c, momento) {
    if (enVista(partida, c, 8)) partida.sonidos.push(`voz:${c.def.id}:${momento}`);
}

// (v210) El ambiente: de vez en cuando la criatura que ves murmura y cada mundo tiene sus ruidos (el trueno de las Cumbres sale
// junto al destello del cielo, que se pinta con el mismo reloj). Usa Math.random: no toca el azar del juego (los niveles siguen repetibles).
function ambiente(partida, dt) {
    const a = (partida.ambiente ||= { voz: 3, cosa: 4 });
    a.voz -= dt;
    if (a.voz <= 0) {
        a.voz = 4 + Math.random() * 4;
        const vistas = partida.enemigos.filter((e) => e.vivo && e.activo && e.conducta !== "mazo" && enVista(partida, e, 0));
        if (vistas.length) voz(partida, vistas[Math.floor(Math.random() * vistas.length)], "aparece");
    }
    if (partida.mundo === 3) {   // el rayo lejano: crujido con el destello y trueno poco después
        const CADA = 8.5;
        const t = (partida.reloj - 3) % CADA;
        if (partida.reloj >= 3 && t < dt) partida.sonidos.push("crujido");
        if (partida.reloj >= 3 && t >= 1.4 && t - dt < 1.4) partida.sonidos.push("trueno");
    }
    a.cosa -= dt;
    if (a.cosa <= 0) {
        const cada = { 1: [11, 8, "ulular"], 2: [2.5, 4, "gota"], 3: [7, 6, "ventisca"], 4: [7, 5, "brasa"], 5: [8, 6, "susurro"], 6: [9, 6, "marea"], 7: [8, 6, "crujido"], 8: [7, 5, "latido"] }[partida.mundo];
        if (cada) {
            partida.sonidos.push(cada[2]);
            a.cosa = cada[0] + Math.random() * cada[1];
        } else a.cosa = 10;
    }
}

// ===== Las runas de compás (v213, Mundo 5) =====
// Cada paso: cada runa se pone firme ("A") o se apaga (".") según el reloj (ver plataformas.js › compasFirme).
// Una runa que tiene que aparecer donde está tu héroe (o una criatura) espera a que se aparte: si no, quedaría encerrado.
function moverCompas(partida) {
    const n = partida.nivel;
    if (!n.compases.length) return;
    const periodo = partida.def.compas || P.COMPAS.periodo;
    const vivos = [partida.heroe, ...partida.enemigos.filter((e) => e.vivo && e.conducta !== "ascua")];
    let visible = false;
    for (const k of n.compases) {
        const firme = P.compasFirme(k.grupo, partida.reloj, periodo);
        const ahora = P.celda(n, k.c, k.f) === "A";
        if (!visible && enVista(partida, { x: k.c * CELDA, ancho: CELDA }, 0)) visible = true;
        if (firme === ahora) continue;
        if (firme) {
            const caja = { x: k.c * CELDA + 1, y: k.f * CELDA + 1, ancho: CELDA - 2, alto: CELDA - 2 };
            if (vivos.some((v) => P.seTocan(v, caja))) continue;   // ocupada: aparece cuando se libere
            P.ponerCelda(n, k.c, k.f, "A");
        } else {
            P.ponerCelda(n, k.c, k.f, ".");
        }
    }
    // Un «tic» de campana cada vez que un grupo se enciende (solo si se ve alguna runa).
    const vuelta = Math.floor(partida.reloj / periodo);
    if (vuelta !== partida.vueltaCompas) {
        if (partida.vueltaCompas !== undefined && visible) partida.sonidos.push("compas");
        partida.vueltaCompas = vuelta;
    }
}

function enVista(partida, a, margen = 40) {
    const cam = partida.camara.x;
    return a.x + a.ancho > cam - margen && a.x < cam + partida.vista.ancho + margen;
}

function moverEnemigo(partida, e, dt) {
    if (!e.vivo) {
        // Vencido: o queda aplastado un momento, o sale volando y cae fuera de la pantalla.
        e.t += dt;
        if (e.estado === "cae") {
            e.vy = Math.min(FISICA.caidaMax, e.vy + FISICA.gravedad * dt);
            e.x += e.vx * dt;
            e.y += e.vy * dt;
        }
        return;
    }
    if (!e.activo) {
        if (!enVista(partida, e, 24)) return;
        e.activo = true;
        e.mira = centroX(partida.heroe) < centroX(e) ? -1 : 1;
        voz(partida, e, "aparece");
    }
    e.t += dt;
    const h = partida.heroe;
    const n = partida.nivel;
    const d = e.def;
    const haciaHeroe = centroX(h) < centroX(e) ? -1 : 1;

    switch (e.conducta) {
        case "caminante":
        case "caparazon": {
            if (e.conducta === "caparazon" && e.estado === "concha") {
                e.vx = 0;
                if (e.t > 6) { e.estado = "normal"; e.t = 0; e.mira = haciaHeroe; }
            } else if (e.conducta === "caparazon" && e.estado === "rueda") {
                e.vx = e.mira * 220;
                e.inmuneHeroe = Math.max(0, (e.inmuneHeroe || 0) - dt);
            } else {
                e.vx = e.mira * d.velocidad;
                if (d.cuidadoso && e.enSuelo) {
                    const col = Math.floor((e.mira > 0 ? e.x + e.ancho + 1 : e.x - 1) / CELDA);
                    const fila = Math.floor((e.y + e.alto + 2) / CELDA);
                    const abajo = P.celda(n, col, fila);
                    if (!P.esSolida(abajo) && !P.esTabla(abajo)) e.mira = -e.mira;
                }
            }
            e.vy = Math.min(FISICA.caidaMax, e.vy + FISICA.gravedad * dt);
            const res = P.moverCuerpo(e, n, dt);
            e.enSuelo = Boolean(res.suelo);
            if (res.pared) {
                e.mira = -res.pared;
                if (e.estado === "rueda") partida.sonidos.push("bloque");
            }
            // Dos que caminan y se encuentran, se dan vuelta (no se atraviesan).
            if (e.estado === "normal") {
                for (const otro of partida.enemigos) {
                    if (otro === e || !otro.vivo || !otro.activo || otro.estado !== "normal") continue;
                    if (otro.conducta !== "caminante" && otro.conducta !== "caparazon") continue;
                    if (P.seTocan(e, otro) && (centroX(otro) - centroX(e)) * e.mira > 0) e.mira = -e.mira;
                }
            }
            break;
        }
        case "volador": {
            // Patrulla de lado a lado (3 celdas a cada lado de donde nace) con un vaivén suave.
            e.x += e.mira * d.velocidad * dt;
            if (e.x < e.origen.x - 3 * CELDA) e.mira = 1;
            if (e.x > e.origen.x + 3 * CELDA) e.mira = -1;
            e.y = e.origen.y + Math.sin(e.t * 3 + e.origen.x) * 10;
            break;
        }
        case "picado": {
            if (e.estado === "normal") {
                e.y = e.origen.y + Math.sin(e.t * 2.2) * 4;
                e.x += Math.sin(e.t * 0.9) * 10 * dt;
                e.mira = haciaHeroe;
                const dx = Math.abs(centroX(h) - centroX(e));
                if (e.espera <= 0 && dx < 100 && h.y > e.y + 8) { e.estado = "apunta"; e.t = 0; }
                e.espera -= dt;
            } else if (e.estado === "apunta") {
                if (e.t > 0.45) {
                    const ang = Math.atan2(centroY(h) - centroY(e), centroX(h) - centroX(e));
                    e.vx = Math.cos(ang) * 160;
                    e.vy = Math.sin(ang) * 160;
                    e.estado = "baja";
                    e.t = 0;
                    partida.sonidos.push("graznido");
                    voz(partida, e, "ataque");
                }
            } else if (e.estado === "baja") {
                e.x += e.vx * dt;
                e.y += e.vy * dt;
                const suelo = P.esSolida(P.celda(n, Math.floor(centroX(e) / CELDA), Math.floor((e.y + e.alto + 1) / CELDA)));
                if (e.t > 1.1 || suelo) { e.estado = "sube"; e.t = 0; }
            } else {   // sube: vuelve a su sitio
                const dx = e.origen.x - e.x;
                const dy = e.origen.y - e.y;
                const largo = Math.hypot(dx, dy);
                if (largo < 2) { e.estado = "normal"; e.t = 0; e.espera = 1.4; }
                else { e.x += (dx / largo) * 60 * dt; e.y += (dy / largo) * 60 * dt; }
            }
            break;
        }
        case "saltador": {
            e.vy = Math.min(FISICA.caidaMax, e.vy + FISICA.gravedad * dt);
            if (e.enSuelo) {
                e.vx = 0;
                e.espera -= dt;
                if (e.espera <= 0) {
                    voz(partida, e, "ataque");
                    e.vy = -300;
                    e.vx = haciaHeroe * d.velocidad;
                    e.mira = haciaHeroe;
                    e.enSuelo = false;
                    e.espera = 1.3 + partida.azar() * 0.6;
                }
            }
            const res = P.moverCuerpo(e, n, dt);
            if (res.pared) e.vx = -e.vx;
            e.enSuelo = Boolean(res.suelo) && e.vy >= 0;
            break;
        }
        case "hongo": {
            // (v215) El hongo carroñero no camina: se hincha despacio (el aviso) y suelta una nube de esporas que sube.
            e.mira = haciaHeroe;
            e.espera -= dt;
            e.hincha = Math.max(0, Math.min(1, 1 - e.espera / 0.8));   // los últimos 0,8 s (para el dibujo)
            if (e.espera <= 0) {
                e.espera = 2.8 + partida.azar() * 0.8;
                if (enVista(partida, e, 0)) {
                    soltarEsporas(partida, e);
                    voz(partida, e, "ataque");
                }
            }
            break;
        }
        case "gusano": {
            // (v215) Viaja bajo tierra hacia ti (solo se ve la tierra que se levanta). Cuando está debajo, el suelo
            // tiembla (el aviso) y asoma de golpe, mordiendo. Afuera se le puede pisar; después se vuelve a hundir.
            const dx = centroX(h) - centroX(e);
            const mismoPiso = Math.abs(h.y + h.alto - (e.y + e.alto)) < 3 * CELDA;
            const ciclo = { tiembla: 0.55, sube: 0.16, fuera: 1.3, baja: 0.3 };
            if (e.estado === "bajo") {
                e.salida = 0;
                if (mismoPiso && Math.abs(dx) < 150 && Math.abs(dx) > 4 && e.t > 0.8) {
                    // Avanza solo si debajo sigue habiendo tierra y adelante no hay pared (no sale de su piso).
                    const lado = Math.sign(dx);
                    const x = e.x + lado * d.velocidad * dt;
                    const borde = Math.floor((lado > 0 ? x + e.ancho : x) / CELDA);
                    const fila = Math.floor((e.y + e.alto - 1) / CELDA);
                    if (P.esSolida(P.celda(n, borde, fila + 1)) && !P.esSolida(P.celda(n, borde, fila))) e.x = x;
                    e.mira = lado;
                    if (Math.floor(e.t / 0.12) !== Math.floor((e.t - dt) / 0.12)) {
                        particula(partida, { tipo: "polvo", x: centroX(e), y: e.y + e.alto - 1, vx: -lado * 14, vy: -18, vida: 0.3 });
                    }
                }
                if (mismoPiso && Math.abs(dx) < 12 && e.t > 0.8) {
                    e.estado = "tiembla";
                    e.t = 0;
                    partida.sonidos.push("excavar");
                }
            } else if (e.t >= ciclo[e.estado]) {
                const siguiente = { tiembla: "sube", sube: "fuera", fuera: "baja", baja: "bajo" }[e.estado];
                e.estado = siguiente;
                e.t = 0;
                if (siguiente === "sube") voz(partida, e, "ataque");
            }
            e.salida = e.estado === "bajo" || e.estado === "tiembla" ? 0 : e.estado === "fuera" ? 1
                : e.estado === "sube" ? e.t / ciclo.sube : 1 - e.t / ciclo.baja;
            break;
        }
        case "velada": {
            // (v215) La sacerdotisa flota hacia ti, despacio. Cada tanto se cubre con su velo (casi no se ve: ni la tocas
            // ni te toca) y avanza más rápido; al quitárselo, aparece más cerca.
            if (e.t > (e.estado === "velo" ? 1.4 : 2.6)) {
                e.estado = e.estado === "velo" ? "normal" : "velo";
                e.t = 0;
                if (e.estado === "velo") partida.sonidos.push("sellar");
            }
            const rapidez = d.velocidad * (e.estado === "velo" ? 2.2 : 1);
            if (Math.abs(centroX(h) - centroX(e)) > 6) e.x += haciaHeroe * rapidez * dt;
            e.mira = haciaHeroe;
            // Sube o baja un poco hacia tu altura (sin alejarse más de 3 celdas de donde nació), meciéndose.
            const meta = Math.max(e.origen.y - 3 * CELDA, Math.min(e.origen.y + 3 * CELDA, h.y + 2));
            e.y = acercar(e.y, meta + Math.sin(e.t * 2.4) * 3, 18 * dt);
            e.alfa = e.estado === "velo" ? Math.max(0.12, 1 - e.t / 0.3) : Math.min(1, 0.12 + e.t / 0.3);
            break;
        }
        case "torreta": {
            e.mira = haciaHeroe;
            e.espera -= dt;
            const dx = Math.abs(centroX(h) - centroX(e));
            const dy = Math.abs(centroY(h) - centroY(e));
            if (e.espera <= 0 && dx < 180 && dy < 110 && enVista(partida, e, 0)) {
                e.espera = 2.6;
                e.t = 0;   // para el dibujo: el destello de disparo
                voz(partida, e, "ataque");
                disparar(partida, e, h);
            }
            break;
        }
        case "trampa": {
            // dentro (escondida) → sube → fuera → baja. No sale si estás pegado a la urna.
            const cerca = Math.abs(centroX(h) - centroX(e)) < 22 && h.y + h.alto > e.y - 6;
            const ciclo = { dentro: 2.0, sube: 0.45, fuera: 1.3, baja: 0.45 };
            if (e.t >= ciclo[e.estado]) {
                const siguiente = { dentro: "sube", sube: "fuera", fuera: "baja", baja: "dentro" }[e.estado];
                if (!(e.estado === "dentro" && cerca)) { e.estado = siguiente; e.t = 0; if (siguiente === "sube") voz(partida, e, "ataque"); }
            }
            e.salida = e.estado === "dentro" ? 0 : e.estado === "fuera" ? 1 : e.estado === "sube" ? e.t / ciclo.sube : 1 - e.t / ciclo.baja;
            break;
        }
        case "ascua": {
            if (e.estado === "espera") {
                e.espera -= dt;
                if (e.espera <= 0) { e.estado = "salta"; e.vy = -390; voz(partida, e, "ataque"); }
            } else {
                e.vy += 900 * dt;
                e.y += e.vy * dt;
                if (e.y >= e.origen.y) { e.y = e.origen.y; e.estado = "espera"; e.espera = 1.6 + partida.azar() * 1.2; }
            }
            break;
        }
        case "arana": {
            const dx = Math.abs(centroX(h) - centroX(e));
            if (e.estado === "arriba") {
                e.espera -= dt;
                if (e.espera <= 0 && dx < 40 && h.y > e.y) { e.estado = "baja"; e.t = 0; voz(partida, e, "ataque"); }
            } else if (e.estado === "baja") {
                e.y += d.velocidad * dt;
                const tope = P.esSolida(P.celda(n, Math.floor(centroX(e) / CELDA), Math.floor((e.y + e.alto + 1) / CELDA)));
                if (tope || e.y > e.origen.y + 6 * CELDA) { e.estado = "espera"; e.t = 0; }
            } else if (e.estado === "espera") {
                if (e.t > 0.9) e.estado = "sube";
            } else {
                e.y -= 40 * dt;
                if (e.y <= e.origen.y) { e.y = e.origen.y; e.estado = "arriba"; e.espera = 1.2; }
            }
            break;
        }
        case "medusa": {
            // (v214) La aguaviva late: se encoge y sube de un impulso, y baja flotando despacio. Nunca sale del agua.
            const ciclo = (e.t + e.espera) % 2.6;
            e.latido = ciclo < 0.4 ? ciclo / 0.4 : 0;   // para el dibujo (0 = suelta, 1 = encogida)
            e.vy = ciclo < 0.4 ? -62 : acercar(e.vy, 14, 90 * dt);
            e.y += e.vy * dt;
            e.y = Math.max(e.origen.y - 2.5 * CELDA, Math.min(e.origen.y + CELDA, e.y));
            if (!P.enAgua(n, centroX(e), e.y + 2)) e.y += 30 * dt;
            e.x = e.origen.x + Math.sin(e.t * 0.6 + e.origen.x) * 5;
            break;
        }
        case "nadador": {
            // (v214) La sanguijuela patrulla 4 celdas a cada lado ondulando; si te ve delante y cerca, se encoge y se lanza.
            if (e.estado === "normal") {
                e.x += e.mira * d.velocidad * dt;
                if (e.x < e.origen.x - 4 * CELDA) e.mira = 1;
                if (e.x > e.origen.x + 4 * CELDA) e.mira = -1;
                e.y = acercar(e.y, e.origen.y + Math.sin(e.t * 2.4 + e.origen.x) * 4, 30 * dt);
                const dx = centroX(h) - centroX(e);
                const dy = centroY(h) - centroY(e);
                e.espera -= dt;
                if (e.espera <= 0 && Math.abs(dx) < 84 && Math.abs(dy) < 44 && signo(dx) === e.mira && P.enAgua(n, centroX(h), centroY(h))) {
                    e.estado = "apunta";
                    e.t = 0;
                }
            } else if (e.estado === "apunta") {
                if (e.t > 0.4) {
                    const ang = Math.atan2(centroY(h) - centroY(e), centroX(h) - centroX(e));
                    e.vx = Math.cos(ang) * 125;
                    e.vy = Math.sin(ang) * 125;
                    e.mira = signo(e.vx) || e.mira;
                    e.estado = "embiste";
                    e.t = 0;
                    voz(partida, e, "ataque");
                }
            } else if (e.estado === "embiste") {
                const res = P.moverCuerpo(e, n, dt, { tablas: false });
                if (!P.enAgua(n, centroX(e), centroY(e)) || res.pared || res.suelo || e.t > 0.75) { e.estado = "vuelve"; e.t = 0; }
            } else {   // vuelve: a su lugar, despacio
                const dx = e.origen.x - e.x;
                const dy = e.origen.y - e.y;
                const largo = Math.hypot(dx, dy);
                if (Math.abs(dx) > 1) e.mira = signo(dx);
                if (largo < 2) { e.estado = "normal"; e.t = 0; e.espera = 1.6; }
                else { e.x += (dx / largo) * 40 * dt; e.y += (dy / largo) * 40 * dt; }
            }
            break;
        }
        case "mazo": {
            e.dx = 0;
            e.dy = 0;
            const debajo = h.x + h.ancho > e.x - 6 && h.x < e.x + e.ancho + 6 && h.y > e.y;
            if (e.estado === "arriba") {
                e.espera -= dt;
                if (e.espera <= 0 && debajo) { e.estado = "cae"; e.vy = 0; }
            } else if (e.estado === "cae") {
                e.vy = Math.min(480, e.vy + 1800 * dt);
                const antes = e.y;
                const res = P.moverCuerpo(e, n, dt);
                e.dy = e.y - antes;
                if (res.suelo) {
                    e.estado = "suelo";
                    e.t = 0;
                    partida.sonidos.push("retumbo");
                    if (enVista(partida, e, 0)) partida.temblor = Math.max(partida.temblor, 0.25);
                    for (const lado of [-1, 1]) {
                        partida.particulas.push({ tipo: "polvo", x: centroX(e) + lado * 14, y: e.y + e.alto - 4, vx: lado * 50, vy: -20, vida: 0.5, gravedad: 0 });
                    }
                }
            } else if (e.estado === "suelo") {
                if (e.t > 0.9) e.estado = "sube";
            } else {
                const antes = e.y;
                e.y = Math.max(e.origen.y, e.y - 48 * dt);
                e.dy = e.y - antes;
                if (e.y <= e.origen.y) { e.estado = "arriba"; e.espera = 0.6; }
            }
            break;
        }
    }
    // Lo que cae al vacío o a la lava desaparece.
    if (e.conducta !== "ascua" && e.y > n.alto * CELDA + 16) e.vivo = false;
    if ((e.conducta === "caminante" || e.conducta === "caparazon" || e.conducta === "saltador") &&
        P.celdasQueToca({ x: e.x + 2, y: e.y + e.alto - 4, ancho: e.ancho - 4, alto: 4 }, n, (l) => l === "~").length) {
        e.vivo = false;
        e.estado = "cae";
        e.vy = -100;
    }
}

function disparar(partida, e, h) {
    const x = centroX(e);
    const y = e.y + 5;
    if (e.def.disparo === "esquirla") {
        // El Cristal gélido: tres esquirlas en abanico hacia ti.
        const base = Math.atan2(centroY(h) - y, centroX(h) - x);
        for (const giro of [-0.32, 0, 0.32]) {
            partida.proyectiles.push({ tipo: "esquirla", x: x - 3, y: y - 3, ancho: 6, alto: 6, vx: Math.cos(base + giro) * 105,
                                       vy: Math.sin(base + giro) * 105, gravedad: 0, vida: 3, solido: true });
        }
        partida.sonidos.push("hielo");
    } else if (e.def.disparo === "tinta") {
        // (v213) El Ojo vigía: una gota de tinta que va directo hacia ti (más lenta que una bola de fuego).
        const ang = Math.atan2(centroY(h) - y, centroX(h) - x);
        partida.proyectiles.push({ tipo: "tinta", x: x - 4, y: y - 4, ancho: 8, alto: 8, vx: Math.cos(ang) * 80,
                                   vy: Math.sin(ang) * 80, gravedad: 0, vida: 4, solido: true });
        partida.sonidos.push("tinta");
    } else {
        partida.proyectiles.push({ tipo: "bola", x: x - 4, y: y, ancho: 8, alto: 8, vx: e.mira * 95, vy: 0, gravedad: 0, vida: 4, solido: true });
        partida.sonidos.push("fuego");
    }
}

// La caja con la que un enemigo te toca (la trampa y el ascua cambian según dónde están).
function cajaDe(e) {
    if (e.conducta === "trampa" || e.conducta === "gusano") {
        const alto = e.def.alto * e.salida;
        return { x: e.x, y: e.y + e.def.alto - alto, ancho: e.ancho, alto };
    }
    return e;
}

function tangible(e) {
    if (!e.vivo || !e.activo) return false;
    if (e.conducta === "trampa" || e.conducta === "gusano") return e.salida > 0.3;
    if (e.conducta === "velada") return e.estado !== "velo";
    if (e.conducta === "ascua") return e.estado === "salta" && e.y < e.origen.y - 4;
    return true;
}

function vencer(partida, e, como) {
    e.vivo = false;
    e.t = 0;
    partida.enemigosVencidos += 1;
    if (como === "pisado") {
        e.estado = "aplastado";
    } else {
        e.estado = "cae";
        e.vy = -220;
        e.vx = (como === "golpe" ? 0 : signo(e.vx || e.mira)) * 40;
    }
    const puntos = como === "concha" ? P.PUNTOS.concha : como === "fuego" ? P.PUNTOS.fuego : P.PUNTOS.pisoton;
    if (como !== "pisado") {
        sumar(partida, puntos, centroX(e), e.y);
        estrella(partida, centroX(e), centroY(e));
    }
    if (e.def.id === "esqueleto") {
        for (const [vx, vy] of [[-50, -200], [40, -240], [0, -160]]) {
            partida.particulas.push({ tipo: "hueso", x: centroX(e), y: e.y + 4, vx, vy, vida: 0.9, gravedad: 900 });
        }
    }
    partida.sonidos.push(como === "pisado" ? "pisar" : "impacto");
    voz(partida, e, "cae");
}


// ===== Los objetos (poderes que salen de los bloques) =====
function moverObjetos(partida, dt) {
    const n = partida.nivel;
    for (const o of partida.objetos) {
        if (o.saliendo > 0) {   // sale del bloque, subiendo despacio
            o.saliendo -= dt;
            o.y = o.base - 12 * (1 - Math.max(0, o.saliendo) / 0.5);
            if (o.saliendo <= 0) {
                o.vx = o.tipo === "brasa" ? 0 : o.tipo === "bendicion" ? 62 : 48;
                if (centroX(partida.heroe) > centroX(o) && o.tipo !== "brasa") o.vx = -o.vx;   // se aleja de ti
            }
            continue;
        }
        if (o.tipo === "brasa") continue;
        o.vy = Math.min(FISICA.caidaMax, o.vy + FISICA.gravedad * dt);
        const res = P.moverCuerpo(o, n, dt);
        if (res.pared) o.vx = -res.pared * Math.abs(o.vx || 48);
        if (res.suelo && o.tipo === "bendicion") o.vy = -250;
    }
    partida.objetos = partida.objetos.filter((o) => o.y < n.alto * CELDA + 16);
}

function tomarObjeto(partida, o) {
    const h = partida.heroe;
    particula(partida, { tipo: "anillo", x: centroX(o), y: centroY(o), vida: 0.35, radio: 14, color: o.tipo === "vida" ? "#fb7185" : "#fde68a" });
    if (o.tipo === "bendicion") partida.fogonazo = 0.18;
    sumar(partida, o.tipo === "vida" ? 0 : P.PUNTOS.poder, centroX(o), o.y, o.tipo === "vida" ? "+1♥" : null);
    if (o.tipo === "pocion") {
        if (h.poder === "normal") { h.poder = "armadura"; h.cambio = 0.6; partida.avisos.push({ texto: "🛡️ ¡Armadura!", tipo: "poder" }); }
        partida.sonidos.push("coraza");
    } else if (o.tipo === "brasa") {
        h.poder = "fuego";
        h.cambio = 0.6;
        partida.sonidos.push("fuego");
        partida.avisos.push({ texto: "🔥 ¡Brasa rúnica! Lanza fuego con 🔥", tipo: "poder" });
    } else if (o.tipo === "bendicion") {
        h.bendicion = P.BENDICION_SEGUNDOS * (partida.ventajas.zona || 1);
        partida.sonidos.push("habilidad");
        partida.avisos.push({ texto: "✨ ¡Bendición de la Llama!", tipo: "poder" });
    } else if (o.tipo === "vida") {
        partida.vidas += 1;
        partida.sonidos.push("vidaExtra");
    }
}


// ===== Disparos =====
function moverDisparos(partida, dt) {
    const n = partida.nivel;
    for (const b of partida.disparos) {
        b.vida -= dt;
        b.vy = Math.min(320, b.vy + 1100 * dt);
        const vxAntes = b.vx;
        const res = P.moverCuerpo(b, n, dt);
        if (res.suelo) b.vy = -185;
        if (res.pared || b.vx === 0) {
            b.vida = 0;
            chispa(partida, b.x + (vxAntes > 0 ? 6 : 0), b.y + 3, "#fb923c");
        }
        if (!enVista(partida, b, 16)) b.vida = 0;
        if (b.vida > 0 && P.enAgua(n, centroX(b), centroY(b))) { b.vida = 0; vapor(partida, centroX(b), centroY(b)); }   // (v214)
        // Contra los enemigos.
        for (const e of partida.enemigos) {
            if (b.vida <= 0 || !tangible(e) || !P.seTocan(b, cajaDe(e))) continue;
            b.vida = 0;
            chispa(partida, centroX(b), centroY(b), "#fb923c");
            if (!e.def.fuego) { partida.sonidos.push("bloque"); continue; }
            e.golpesFuego += 1;
            if (e.golpesFuego >= e.def.fuego) vencer(partida, e, "fuego");
            else { partida.sonidos.push("impacto"); e.golpeEn = partida.reloj; voz(partida, e, "herido"); }   // (el dibujo lo hace destellar)
        }
        const j = partida.jefe;
        if (b.vida > 0 && j && j.activo && !j.vencido && !j.intangible && P.seTocan(b, j)) {
            b.vida = 0;
            chispa(partida, centroX(b), centroY(b), "#fb923c");
            if (j.inmune <= 0) {
                j.dano += j.def.fuego * (partida.ventajas.fuerza || 1);
                partida.sonidos.push("impacto");
                if (j.dano >= 1) { j.dano -= 1; golpearJefe(partida, j); }
            }
        }
    }
    partida.disparos = partida.disparos.filter((b) => b.vida > 0);
}

function moverProyectiles(partida, dt) {
    const n = partida.nivel;
    for (const p of partida.proyectiles) {
        p.vida -= dt;
        if (p.aviso > 0) { p.aviso -= dt; continue; }   // los rayos y pilares avisan antes de dañar
        if (p.busca > 0) {
            // (v213) Las páginas del Archivista te buscan un rato: giran despacio hacia ti (como mucho 2,2 radianes por segundo).
            p.busca -= dt;
            const h = partida.heroe;
            const rapidez = Math.hypot(p.vx, p.vy);
            const ahora = Math.atan2(p.vy, p.vx);
            let giro = Math.atan2(centroY(h) - centroY(p), centroX(h) - centroX(p)) - ahora;
            giro = Math.atan2(Math.sin(giro), Math.cos(giro));   // el giro más corto (entre −π y π)
            const nuevo = ahora + Math.max(-2.2 * dt, Math.min(2.2 * dt, giro));
            p.vx = Math.cos(nuevo) * rapidez;
            p.vy = Math.sin(nuevo) * rapidez;
        }
        p.vy += (p.gravedad || 0) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.solido && P.celdasQueToca({ x: p.x + 1, y: p.y + 1, ancho: p.ancho - 2, alto: p.alto - 2 }, n, P.esSolida).length) {
            p.vida = 0;
            const color = { esquirla: "#bae6fd", tinta: "#a78bfa", pagina: "#e9dcc0", bellota: "#a16207", vacio: "#c4b5fd" }[p.tipo] || "#fb923c";
            chispa(partida, centroX(p), centroY(p), color);
        }
        if (p.y > n.alto * CELDA + 20) p.vida = 0;
    }
    partida.proyectiles = partida.proyectiles.filter((p) => p.vida > 0);
}

function chispa(partida, x, y, color) {
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + partida.reloj;
        partida.particulas.push({ tipo: "chispa", x, y, vx: Math.cos(a) * 70, vy: Math.sin(a) * 70, vida: 0.25, gravedad: 0, color });
    }
}

function moverParticulas(partida, dt) {
    for (const p of partida.particulas) {
        p.vida -= dt;
        p.vy += (p.gravedad || 0) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.tipo === "burbuja") {   // (v214) las burbujas se mecen y revientan al llegar a la superficie
            p.x += Math.sin(p.vida * 9 + p.y * 0.1) * 6 * dt;
            p.vy = Math.max(p.vy, -60);
            if (!P.enAgua(partida.nivel, p.x, p.y)) p.vida = 0;
        }
    }
    partida.particulas = partida.particulas.filter((p) => p.vida > 0);
    if (partida.particulas.length > 160) partida.particulas.splice(0, partida.particulas.length - 160);   // un tope, para el iPhone
    for (const t of partida.textos) {
        t.vida -= dt;
        t.y -= 26 * dt;
    }
    partida.textos = partida.textos.filter((t) => t.vida > 0);
}


// ===== Los choques del héroe con todo lo demás =====
function revisarChoques(partida, entrada) {
    const h = partida.heroe;
    const n = partida.nivel;

    // ¿Entraste a un escondite? (al cruzar su pared falsa, el cuarto se descubre)
    if (n.escondites.length) {
        for (const k of P.celdasQueToca(h, n, () => true)) {
            const numero = n.escondite[`${k.c},${k.f}`];
            if (numero !== undefined && !partida.descubiertos.has(numero)) descubrir(partida, numero);
        }
    }
    // Monedas (son letras del nivel).
    for (const m of P.celdasQueToca(h, n, (l) => l === "o")) {
        P.ponerCelda(n, m.c, m.f, ".");
        ganarMoneda(partida, m.c * CELDA + 8, m.f * CELDA + 8);
    }
    // Pinchos (la mitad de abajo de la celda) y lava.
    const pies = { x: h.x + 2, y: h.y + h.alto - 8, ancho: h.ancho - 4, alto: 8 };
    if (P.celdasQueToca(pies, n, (l) => l === "~").some((k) => h.y + h.alto > k.f * CELDA + 6)) { morir(partida); return; }
    if (P.celdasQueToca(pies, n, (l) => l === "^").some((k) => h.y + h.alto > k.f * CELDA + 8)) {
        danarHeroe(partida);
        if (partida.fase === "jugando") h.vy = -240;
        if (partida.fase !== "jugando") return;
    }

    // Enemigos.
    for (const e of partida.enemigos) {
        if (!tangible(e)) continue;
        const caja = cajaDe(e);
        if (!P.seTocan(h, caja)) continue;
        if (e.conducta === "mazo") {
            if (h.sobre === e) continue;   // parado encima del mazo: no pasa nada
            danarHeroe(partida);
            continue;
        }
        if (h.bendicion > 0) { vencer(partida, e, "bendicion"); continue; }
        const desdeArriba = h.vy > 0 && h.abajoAntes <= caja.y + 7;
        if (e.conducta === "caparazon" && e.estado === "concha") {
            patear(partida, e, desdeArriba, entrada);
            continue;
        }
        if (e.def.pisable && desdeArriba) {
            pisar(partida, e, entrada);
            continue;
        }
        if (e.conducta === "caparazon" && e.estado === "rueda" && e.inmuneHeroe > 0) continue;
        danarHeroe(partida);
        if (partida.fase !== "jugando") return;
    }
    // Una concha que rueda vence a los enemigos que encuentra.
    for (const c of partida.enemigos) {
        if (!c.vivo || c.estado !== "rueda") continue;
        for (const e of partida.enemigos) {
            // (también a los que todavía no se movían: la concha puede llegar antes que la cámara)
            if (e === c || !e.vivo || (e.activo && !tangible(e)) || e.conducta === "mazo" || e.conducta === "ascua" || e.conducta === "trampa") continue;
            if (P.seTocan(c, cajaDe(e))) vencer(partida, e, "concha");
        }
    }

    // La cadena de fuego.
    for (const k of partida.cadenas) {
        for (let i = 1; i <= k.eslabones; i++) {
            const x = k.cx + Math.cos(k.angulo) * i * 10;
            const y = k.cy + Math.sin(k.angulo) * i * 10;
            if (P.seTocan(h, { x: x - 3, y: y - 3, ancho: 6, alto: 6 })) danarHeroe(partida);
        }
    }

    // Proyectiles de los enemigos y del jefe.
    for (const p of partida.proyectiles) {
        if (p.aviso > 0 || !P.seTocan(h, { x: p.x + 1, y: p.y + 1, ancho: p.ancho - 2, alto: p.alto - 2 })) continue;
        danarHeroe(partida);
        if (["bola", "esquirla", "roca", "tinta", "pagina", "espora", "bellota", "vacio"].includes(p.tipo)) p.vida = 0;
        if (partida.fase !== "jugando") return;
    }

    // El jefe (el Archivista, mientras se desvanece, no se puede tocar).
    const j = partida.jefe;
    if (j && j.activo && !j.vencido && !j.intangible && P.seTocan(h, j)) {
        const desdeArriba = h.vy > 0 && h.abajoAntes <= j.y + 10;
        if (desdeArriba) {
            h.vy = -(entrada.saltar ? 400 : 340) * (P.enAgua(n, centroX(h), centroY(h)) ? FISICA.agua.rebote : 1);
            h.y = j.y - h.alto;
            if (j.vulnerable && j.inmune <= 0) golpearJefe(partida, j);
            else partida.sonidos.push("coraza");
        } else if (h.bendicion <= 0) {
            danarHeroe(partida);
            h.vx = (centroX(h) < centroX(j) ? -1 : 1) * 150;
        }
    }

    // Objetos (poderes).
    for (const o of partida.objetos) {
        if (o.saliendo > 0.15 || !P.seTocan(h, o)) continue;
        o.tomado = true;
        tomarObjeto(partida, o);
    }
    partida.objetos = partida.objetos.filter((o) => !o.tomado);

    // Puntos de control.
    for (const k of partida.controles) {
        if (k.activo || !P.seTocan(h, k)) continue;
        k.activo = true;
        partida.control = Math.max(partida.control, k.i);
        partida.sonidos.push("campana");
        partida.avisos.push({ texto: "🚩 Punto de control", tipo: "control" });
    }
    // Reliquias.
    for (const r of n.reliquias) {
        if (partida.reliquias.has(r.i)) continue;
        if (!P.seTocan(h, { x: r.c * CELDA + 2, y: r.f * CELDA + 1, ancho: 12, alto: 14 })) continue;
        partida.reliquias.add(r.i);
        sumar(partida, P.PUNTOS.reliquia, r.c * CELDA + 8, r.f * CELDA);
        partida.sonidos.push("habilidad");
        partida.avisos.push({ texto: `◆ Reliquia ${partida.reliquias.size} de ${n.reliquias.length}`, tipo: "reliquia" });
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            partida.particulas.push({ tipo: "chispa", x: r.c * CELDA + 8, y: r.f * CELDA + 8, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, vida: 0.5, gravedad: 0, color: "#fbbf24" });
        }
    }
    // Cofres: dan 5 monedas.
    for (const k of partida.cofres) {
        if (k.abierto || !P.seTocan(h, k)) continue;
        k.abierto = true;
        partida.sonidos.push("cofre");
        sumar(partida, P.PUNTOS.cofre);
        for (let i = 0; i < 5; i++) ganarMoneda(partida, k.x + 7 + (i - 2) * 3, k.y - 4 * i, true);
    }
    // La meta: el Arco de la Llama (si hay jefe, está sellado hasta vencerlo).
    if (n.meta && partida.metaAbierta) {
        const arco = { x: n.meta.c * CELDA, y: (n.meta.f - 2) * CELDA, ancho: CELDA, alto: 3 * CELDA };
        if (P.seTocan(h, arco)) llegarALaMeta(partida);
    }
}

function descubrir(partida, numero) {
    partida.descubiertos.add(numero);
    for (const clave of partida.nivel.escondites[numero]) {
        const [c, f] = clave.split(",").map(Number);
        partida.cambios.push({ c, f });
    }
    partida.sonidos.push("secreto");
    partida.avisos.push({ texto: "🗝️ ¡Un pasaje secreto!", tipo: "secreto" });
}

// ¿Esa celda está dentro de un escondite que todavía no encontraste? (para no dibujar lo que hay adentro)
export function escondida(partida, c, f) {
    const numero = partida.nivel.escondite[`${c},${f}`];
    return numero !== undefined && !partida.descubiertos.has(numero);
}

function pisar(partida, e, entrada) {
    const h = partida.heroe;
    h.vy = -(entrada.saltar ? FISICA.reboteAlto : FISICA.rebote) * (P.enAgua(partida.nivel, centroX(h), centroY(h)) ? FISICA.agua.rebote : 1);
    h.saltando = entrada.saltar;
    h.y = cajaDe(e).y - h.alto;
    partida.combo += 1;
    const puntos = P.PUNTOS.pisoton * 2 ** Math.min(3, partida.combo - 1);
    sumar(partida, puntos, centroX(e), e.y);
    estrella(partida, centroX(h), h.y + h.alto, partida.combo > 2);
    polvo(partida, centroX(e), cajaDe(e).y + 2, 2, 50, 6);
    partida.congelar = Math.max(partida.congelar, 0.035);
    if (e.conducta === "caparazon") {
        e.estado = "concha";
        e.t = 0;
        e.vx = 0;
        partida.sonidos.push("pisar");
        return;
    }
    vencer(partida, e, "pisado");
}

function patear(partida, e, desdeArriba, entrada) {
    const h = partida.heroe;
    e.estado = "rueda";
    e.t = 0;
    e.mira = centroX(h) < centroX(e) ? 1 : -1;
    e.inmuneHeroe = 0.3;
    if (desdeArriba) {
        h.vy = -(entrada.saltar ? FISICA.reboteAlto : FISICA.rebote);
        h.y = e.y - h.alto;
    }
    sumar(partida, P.PUNTOS.pisoton, centroX(e), e.y);
    partida.sonidos.push("patada");
}

function llegarALaMeta(partida) {
    partida.fase = "meta";
    partida.espera = 2.4;
    const h = partida.heroe;
    h.vx = 0;
    const bono = P.PUNTOS.meta + Math.floor(partida.tiempo) * P.PUNTOS.porSegundo;
    sumar(partida, bono, centroX(h), h.y - 6);
    partida.sonidos.push("victoria");
    partida.avisos.push({ texto: `¡Nivel superado! +${bono}`, tipo: "meta" });
    for (let i = 0; i < 16; i++) {   // chispas doradas que salen del Arco
        const a = -Math.PI / 2 + (i / 15 - 0.5) * 2.4;
        particula(partida, { tipo: "chispa", x: centroX(h), y: h.y + 8, vx: Math.cos(a) * (90 + (i % 4) * 30), vy: Math.sin(a) * (90 + (i % 4) * 30),
                             gravedad: 220, vida: 1.1, color: i % 3 ? "#fde68a" : "#fff7d6" });
    }
}


// ===== Los jefes =====
function cerrarPuerta(partida) {
    const n = partida.nivel;
    const c = partida.def.arena[0];
    partida.puerta = [];
    for (let f = 0; f < n.alto; f++) {
        if (P.celda(n, c, f) === ".") {
            P.ponerCelda(n, c, f, "=");
            partida.cambios.push({ c, f });
            partida.puerta.push(f);
        }
    }
}

function abrirPuerta(partida) {
    if (!partida.puerta) return;
    const c = partida.def.arena[0];
    for (const f of partida.puerta) {
        P.ponerCelda(partida.nivel, c, f, ".");
        partida.cambios.push({ c, f });
    }
    partida.puerta = null;
}

function golpearJefe(partida, j) {
    j.vida -= 1;
    j.inmune = 1.1;
    partida.temblor = 0.3;
    partida.sonidos.push("critico");
    voz(partida, j, j.vida <= 0 ? "cae" : "herido");
    chispa(partida, centroX(j), j.y + 6, "#fde68a");
    estrella(partida, centroX(j), j.y + 4, true);
    partida.congelar = 0.12;
    partida.fogonazo = 0.12;
    if (j.vida <= 0) {
        j.vencido = true;
        j.vulnerable = false;
        j.estado = "vencido";
        j.t = 0;
        j.vy = -200;
        partida.proyectiles = [];
        sumar(partida, P.PUNTOS.jefe, centroX(j), j.y);
        partida.congelar = 0.3;
        partida.fogonazo = 0.35;
        partida.temblor = 0.6;
        j.alfa = 1;
        j.intangible = false;
        // Revienta en ascuas y chispas (el Archivista, en hojas de papel y tinta).
        const colores = { archivista: ["#efe3c4", "#a78bfa"], marea: ["#99f6e4", "#38bdf8"], arbol: ["#bef264", "#fde68a"], rey: ["#c4b5fd", "#f5f3ff"] }[j.especie]
            || ["#fde68a", "#fb923c"];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            particula(partida, { tipo: "chispa", x: centroX(j), y: centroY(j), vx: Math.cos(a) * 120, vy: Math.sin(a) * 120 - 60, gravedad: 300,
                                 vida: 0.8, color: colores[i % 2] });
        }
        partida.sonidos.push("descarga");
        partida.avisos.push({ texto: `¡Venciste a ${j.nombre}!`, tipo: "jefe" });
        partida.enemigosVencidos += 1;
        return;
    }
    // Después del golpe, el jefe se aleja de un salto y sigue (más rápido).
    j.estado = "herido";
    j.t = 0;
    j.vulnerable = false;
    j.alfa = 1;
    j.intangible = false;
    j.vy = j.def.flota || j.especie === "arbol" ? 0 : -260;   // (el Árbol Hueco tiene raíces: no salta)
    // (el Señor de la Fragua salta en su sitio: si se alejara, podría caer a la lava)
    j.vx = j.especie === "demonio" || j.especie === "arbol" ? 0 : (centroX(partida.heroe) < centroX(j) ? 1 : -1) * 90;
}

// Qué tan furioso está: 1 al empezar; sube con cada golpe que le das.
const furia = (j) => 1 + 0.18 * (j.def.golpes - j.vida);

function cambiarEstado(j, estado) {
    j.estado = estado;
    j.t = 0;
}

// (v210) Los estados en los que el jefe ataca: al entrar en uno, ruge.
const ESTADOS_DE_ATAQUE = new Set(["carga", "lanza", "tajo", "salta", "salto", "pilares", "bolas", "rayos", "picado", "despega", "paginas", "tinta",
                                    "tentaculos", "embiste", "traga", "raices", "bellotas", "ramas", "orbes", "manos", "eclipse"]);

function moverJefe(partida, j, dt) {
    const h = partida.heroe;
    j.inmune = Math.max(0, j.inmune - dt);
    j.t += dt;
    if (j.activo && !j.vencido && j.estado !== j.estadoVoz) {
        j.estadoVoz = j.estado;
        if (ESTADOS_DE_ATAQUE.has(j.estado)) voz(partida, j, "ataque");
    }
    if (j.vencido) {
        // Cae, se apaga y a los 1,6 s se abre la puerta y el Arco de la Llama.
        if (j.especie === "archivista") j.y -= 24 * dt;   // se eleva despacio mientras se deshace en hojas
        else if (j.especie === "marea") { j.y = Math.min(j.suelo - j.alto * 0.4, j.y + 26 * dt); j.alfa = Math.max(0.25, 1 - j.t / 2.4); }   // se hunde despacio
        else if (j.especie === "rey") { j.y = Math.min(j.suelo - j.alto, j.y + 30 * dt); j.alfa = Math.max(0.2, 1 - j.t / 2.2); }   // baja y se apaga
        else if (j.especie === "arbol") { j.vy = 0; }   // se queda en su sitio (se recuesta: lo dibuja el pintor)
        else if (j.def.flota) j.y += 60 * dt;
        else gravedadJefe(partida, j, dt);
        if (j.t > 1.6 && !partida.metaAbierta) {
            partida.metaAbierta = true;
            abrirPuerta(partida);
            partida.sonidos.push("logro");
            partida.avisos.push({ texto: "El Arco de la Llama se abrió →", tipo: "meta" });
        }
        return;
    }
    if (!j.activo) {
        if (h.x > j.arena.x0 + CELDA * 1.5 && partida.fase === "jugando") {
            j.activo = true;
            cerrarPuerta(partida);
            partida.sonidos.push("retumbo");
            voz(partida, j, "aparece");
            partida.temblor = 0.4;
            partida.avisos.push({ texto: j.nombre, tipo: "jefe" });
            cambiarEstado(j, j.especie === "dragon" ? "vuela" : "anda");
        } else {
            if (!j.def.flota) gravedadJefe(partida, j, dt);
            return;
        }
    }
    // Si un jefe cae al vacío o a la lava (no debería pasar), vuelve a su sitio.
    if (j.y > partida.nivel.alto * CELDA) {
        j.x = j.inicio.x;
        j.y = j.inicio.y - 8;
        j.vy = 0;
        j.vx = 0;
    }
    const hacia = centroX(h) < centroX(j) ? -1 : 1;
    if (j.estado === "herido") {
        j.vulnerable = false;
        if (j.def.flota) {   // los que vuelan vuelven a subir
            j.y = Math.max(j.inicio.y, j.y - 90 * dt);
            if (j.t > 0.7) cambiarEstado(j, j.especie === "dragon" ? "vuela" : "eleva");
        } else {
            gravedadJefe(partida, j, dt);
            if (j.t > 0.5 && j.enSuelo) { j.vx = 0; cambiarEstado(j, "anda"); }
        }
        return;
    }
    ({ caballero, golem, dragon, demonio, archivista, marea, arbol, rey })[j.especie](partida, j, h, hacia, dt);
}

function gravedadJefe(partida, j, dt) {
    j.vy = Math.min(FISICA.caidaMax, j.vy + FISICA.gravedad * dt);
    const res = P.moverCuerpo(j, partida.nivel, dt, { tablas: false });
    j.enSuelo = Boolean(res.suelo);
    return res;
}

// Una onda que corre por el suelo (hay que saltarla).
function onda(partida, x, suelo, lado, velocidad) {
    partida.proyectiles.push({ tipo: "onda", x: x - 6, y: suelo - 12, ancho: 12, alto: 12, vx: lado * velocidad, vy: 0, gravedad: 0, vida: 3, solido: true });
}

// --- El Caballero sin Nombre: camina hacia ti, tira tajos, embiste y queda aturdido al chocar contra el muro ---
function caballero(partida, j, h, hacia, dt) {
    const f = furia(j);
    j.vulnerable = j.estado === "aturdido";
    if (j.estado === "anda") {
        j.mira = hacia;
        j.vx = hacia * 42 * f;
        if (Math.abs(centroX(h) - centroX(j)) < 34 && j.t > 0.4) cambiarEstado(j, "tajo");
        else if (j.t > 2.2 / f) {
            if (j.vida <= 1 && partida.azar() < 0.5) {
                j.vy = -430;
                j.vx = hacia * 120;
                cambiarEstado(j, "salto");
            } else cambiarEstado(j, "aviso");
        }
    } else if (j.estado === "tajo") {
        j.vx = j.t < 0.35 ? 0 : j.t < 0.6 ? j.mira * 170 : 0;
        if (j.t > 0.35 && j.t < 0.4) partida.sonidos.push("tajo");
        if (j.t > 0.9) cambiarEstado(j, "aviso");
    } else if (j.estado === "aviso") {
        j.vx = 0;
        j.mira = hacia;
        if (j.t > 0.75) { cambiarEstado(j, "carga"); partida.sonidos.push("carga"); }
    } else if (j.estado === "carga") {
        j.vx = j.mira * 240 * f;
    } else if (j.estado === "salto") {
        if (j.enSuelo && j.t > 0.2) {
            partida.temblor = 0.3;
            partida.sonidos.push("retumbo");
            onda(partida, centroX(j), j.y + j.alto, -1, 120);
            onda(partida, centroX(j), j.y + j.alto, 1, 120);
            j.vx = 0;
            cambiarEstado(j, "anda");
        }
    } else if (j.estado === "aturdido") {
        j.vx = 0;
        if (j.t > 2.0) cambiarEstado(j, "anda");
    }
    const res = gravedadJefe(partida, j, dt);
    if (j.estado === "carga" && res.pared) {
        cambiarEstado(j, "aturdido");
        partida.temblor = 0.35;
        partida.sonidos.push("retumbo");
        j.vx = 0;
    }
    // El tajo: la espada alcanza un poco más allá de su cuerpo.
    if (j.estado === "tajo" && j.t > 0.35 && j.t < 0.65) {
        const filo = { x: j.mira > 0 ? j.x + j.ancho : j.x - 16, y: j.y + 8, ancho: 16, alto: 16 };
        if (P.seTocan(h, filo)) danarHeroe(partida);
    }
}

// --- El Gólem de hierro: salta y hace temblar el suelo, lanza rocas y se cansa ---
function golem(partida, j, h, hacia, dt) {
    const f = furia(j);
    j.vulnerable = j.estado === "cansado";
    if (j.estado === "anda") {
        j.mira = hacia;
        j.vx = hacia * 26 * f;
        if (j.t > 1.4) {
            j.vy = -470;
            j.vx = Math.max(-150, Math.min(150, (centroX(h) - centroX(j)) / 0.9));
            cambiarEstado(j, "salta");
        }
    } else if (j.estado === "salta") {
        if (j.enSuelo && j.t > 0.2) {
            j.vx = 0;
            partida.temblor = 0.4;
            partida.sonidos.push("retumbo");
            onda(partida, centroX(j), j.y + j.alto, -1, 125 * f);
            onda(partida, centroX(j), j.y + j.alto, 1, 125 * f);
            cambiarEstado(j, "lanza");
        }
    } else if (j.estado === "lanza") {
        j.vx = 0;
        j.mira = hacia;
        const rocas = j.vida <= 2 ? 3 : 2;
        const momentos = [0.4, 0.75, 1.1].slice(0, rocas);
        for (const m of momentos) {
            if (j.t >= m && j.t - dt < m) {
                const vuelo = 1.0;
                partida.proyectiles.push({ tipo: "roca", x: centroX(j) - 5, y: j.y, ancho: 10, alto: 10,
                                           vx: (centroX(h) - centroX(j)) / vuelo + (partida.azar() - 0.5) * 30, vy: -330, gravedad: 640, vida: 4, solido: true });
                partida.sonidos.push("impacto");
            }
        }
        if (j.t > momentos[momentos.length - 1] + 0.5) {
            j.ciclo += 1;
            cambiarEstado(j, j.ciclo % 2 === 0 ? "cansado" : "anda");
        }
    } else if (j.estado === "cansado") {
        j.vx = 0;
        if (j.t > 1.9) cambiarEstado(j, "anda");
    }
    gravedadJefe(partida, j, dt);
}

// --- El Dragón de la tormenta: vuela, llama a los rayos y se lanza en picado (y queda en el suelo, cansado) ---
function dragon(partida, j, h, hacia, dt) {
    const f = furia(j);
    const suelo = j.suelo;
    const centro = (j.arena.x0 + j.arena.x1) / 2;
    const rango = (j.arena.x1 - j.arena.x0) / 2 - j.ancho;
    j.vulnerable = j.estado === "posado";
    if (j.estado === "vuela" || j.estado === "anda") {
        j.mira = hacia;
        const objetivoX = centro + Math.sin(partida.reloj * 0.9) * rango - j.ancho / 2;
        j.x += (objetivoX - j.x) * Math.min(1, dt * 1.6);
        j.y = j.inicio.y + Math.sin(partida.reloj * 2.4) * 8;
        if (j.t > 2.4 / f) {
            j.ciclo += 1;
            cambiarEstado(j, j.ciclo % 2 ? "rayos" : "picado");
            if (j.estado === "picado") {
                const ang = Math.atan2(suelo - 10 - centroY(j), centroX(h) - centroX(j));
                j.vx = Math.cos(ang) * 230 * f;
                j.vy = Math.sin(ang) * 230 * f;
                partida.sonidos.push("chillido");
            }
        }
    } else if (j.estado === "rayos") {
        if (j.t < dt * 1.5) {
            // Marca dónde van a caer los rayos (avisan 1 segundo antes).
            const cantidad = j.vida <= 2 ? 5 : 3;
            const base = Math.floor(centroX(h) / CELDA);
            for (let i = 0; i < cantidad; i++) {
                const col = base + (i - Math.floor(cantidad / 2)) * 3;
                const x = col * CELDA + 4;
                if (x < j.arena.x0 || x > j.arena.x1 - 8) continue;
                partida.proyectiles.push({ tipo: "rayo", x, y: 0, ancho: 8, alto: suelo, vx: 0, vy: 0, gravedad: 0, aviso: 1.0, vida: 1.35, solido: false });
            }
        }
        if (j.t >= 1.0 && j.t - dt < 1.0) { partida.sonidos.push("rayo"); partida.temblor = 0.2; }
        if (j.t > 1.5) cambiarEstado(j, "vuela");
    } else if (j.estado === "picado") {
        j.x += j.vx * dt;
        j.y += j.vy * dt;
        j.mira = signo(j.vx) || j.mira;
        if (j.y + j.alto >= suelo - 1 || j.t > 1.6) {
            j.y = suelo - j.alto;
            partida.temblor = 0.3;
            partida.sonidos.push("retumbo");
            cambiarEstado(j, "posado");
        }
        j.x = Math.max(j.arena.x0, Math.min(j.arena.x1 - j.ancho, j.x));
    } else if (j.estado === "posado") {
        if (j.t > 1.7) cambiarEstado(j, "despega");
    } else if (j.estado === "despega") {
        j.y -= 110 * dt;
        if (j.y <= j.inicio.y) { j.y = j.inicio.y; cambiarEstado(j, "vuela"); }
    }
}

// --- (v213) El Archivista: flota leyendo, lanza páginas que te buscan, hace llover tinta del techo y, cada tres ataques,
//     se desvanece y reaparece en el suelo para escribir en su libro. Mientras escribe, absorto, se le puede pisar ---
// Estados: anda (flota sobre ti) → paginas → anda → tinta → anda → desvanece → aparece → escribe → eleva → anda…
// j.alfa (0 a 1) = qué tan visible está (lo usa el dibujo) · j.intangible = no se le puede tocar ni quemar.
function archivista(partida, j, h, hacia, dt) {
    const f = furia(j);
    j.vulnerable = j.estado === "escribe";
    j.intangible = false;
    j.alfa = 1;
    const altura = j.inicio.y + Math.sin(partida.reloj * 2) * 5;   // al flotar, sube y baja un poco
    if (j.estado === "anda") {
        // Se acerca despacio a un punto sobre ti (sin salir de la arena).
        j.mira = hacia;
        const meta = Math.max(j.arena.x0 + 4, Math.min(j.arena.x1 - j.ancho - 4, centroX(h) - j.ancho / 2));
        j.x = acercar(j.x, meta, 38 * f * dt);
        j.y = acercar(j.y, altura, 60 * dt);
        if (j.t > 1.5 / f) {
            j.ciclo += 1;
            cambiarEstado(j, ["paginas", "tinta", "desvanece"][(j.ciclo - 1) % 3]);
        }
    } else if (j.estado === "paginas") {
        // Arranca páginas de su libro: salen en abanico y te persiguen un poco más de un segundo.
        j.mira = hacia;
        j.y = acercar(j.y, altura, 60 * dt);
        if (j.t >= 0.45 && j.t - dt < 0.45) {
            const cantidad = j.vida <= 2 ? 5 : 3;
            const base = Math.atan2(centroY(h) - centroY(j), centroX(h) - centroX(j));
            for (let i = 0; i < cantidad; i++) {
                const giro = (i - (cantidad - 1) / 2) * 0.5;
                partida.proyectiles.push({ tipo: "pagina", x: centroX(j) - 4, y: centroY(j) - 3, ancho: 8, alto: 7,
                                           vx: Math.cos(base + giro) * 62 * f, vy: Math.sin(base + giro) * 62 * f,
                                           gravedad: 0, vida: 4.5, busca: 1.1, solido: true });
            }
            partida.sonidos.push("pagina");
        }
        if (j.t > 1.2) cambiarEstado(j, "anda");
    } else if (j.estado === "tinta") {
        // La tinta gotea del techo en columnas: primero se ve la gota y la mancha en el piso (aviso), después cae el chorro.
        j.y = acercar(j.y, altura, 60 * dt);
        if (j.t < dt * 1.5) {
            const base = Math.floor(centroX(h) / CELDA);
            const techo = 2 * CELDA;
            for (const desvio of j.vida <= 2 ? [-4, -2, 0, 2, 4] : [-3, 0, 3]) {
                const x = (base + desvio) * CELDA + 3;
                if (x < j.arena.x0 || x > j.arena.x1 - 12) continue;
                partida.proyectiles.push({ tipo: "chorro", x, y: techo, ancho: 10, alto: j.suelo - techo, vx: 0, vy: 0, gravedad: 0,
                                           aviso: 0.95, vida: 1.5, solido: false });
            }
            partida.sonidos.push("gota");
        }
        if (j.t >= 0.95 && j.t - dt < 0.95) { partida.sonidos.push("tinta"); partida.temblor = Math.max(partida.temblor, 0.15); }
        if (j.t > 1.7) cambiarEstado(j, "anda");
    } else if (j.estado === "desvanece") {
        j.alfa = Math.max(0, 1 - j.t / 0.5);
        j.intangible = j.t > 0.2;
        if (j.t >= 0.5) {
            reaparecerEnElSuelo(partida, j, h);
            cambiarEstado(j, "aparece");
            partida.sonidos.push("sellar");
            chispa(partida, centroX(j), centroY(j), "#a78bfa");
        }
    } else if (j.estado === "aparece") {
        j.alfa = Math.min(1, j.t / 0.35);
        j.intangible = j.t < 0.15;
        if (j.t >= 0.35) cambiarEstado(j, "escribe");
    } else if (j.estado === "escribe") {
        // Absorto, escribe en su libro (le saltan gotitas de tinta). Con poca vida, escribe más rápido y suelta una página.
        if (Math.floor(j.t / 0.3) !== Math.floor((j.t - dt) / 0.3)) {
            particula(partida, { tipo: "chispa", x: centroX(j) + j.mira * 8, y: j.y + 18, vx: j.mira * 20, vy: -40, gravedad: 200, vida: 0.4, color: "#7c3aed" });
        }
        if (j.vida <= 2 && j.t >= 0.9 && j.t - dt < 0.9) {
            partida.proyectiles.push({ tipo: "pagina", x: centroX(j) - 4, y: j.y, ancho: 8, alto: 7, vx: 0, vy: -60,
                                       gravedad: 0, vida: 4, busca: 1.3, solido: true });
            partida.sonidos.push("pagina");
        }
        if (j.t > 2.2 - 0.12 * (j.def.golpes - j.vida)) cambiarEstado(j, "eleva");
    } else if (j.estado === "eleva") {
        j.y -= 110 * dt;
        if (j.y <= j.inicio.y) { j.y = j.inicio.y; cambiarEstado(j, "anda"); }
    }
}

// Reaparece en el suelo, a unas 4 celdas de ti (nunca encima), sobre piso firme. El lado lo decide el azar.
// (La usan el Archivista y el Rey Hueco.)
function reaparecerEnElSuelo(partida, j, h) {
    const n = partida.nivel;
    const fila = Math.floor(j.suelo / CELDA);
    const columnas = [];
    for (let c = Math.ceil(j.arena.x0 / CELDA) + 1; c < j.arena.x1 / CELDA - 2; c++) {
        if (P.esSolida(P.celda(n, c, fila)) && P.esSolida(P.celda(n, c + 1, fila))) columnas.push(c);
    }
    const tuya = centroX(h) / CELDA - 1;   // (la columna que dejaría su centro justo sobre ti)
    const lejos = columnas.filter((c) => Math.abs(c - tuya) >= 3.5);
    const izquierda = lejos.filter((c) => c < tuya);
    const derecha = lejos.filter((c) => c > tuya);
    const lado = izquierda.length && derecha.length ? (partida.azar() < 0.5 ? izquierda : derecha) : izquierda.length ? izquierda : derecha.length ? derecha : columnas;
    const elegida = lado.reduce((a, b) => (Math.abs(b - tuya) < Math.abs(a - tuya) ? b : a), lado[0] ?? Math.floor(j.x / CELDA));
    j.x = (elegida + 1) * CELDA - j.ancho / 2;
    j.y = j.suelo - j.alto;
    j.mira = centroX(h) < centroX(j) ? -1 : 1;
}

// Algo que sale del piso en columnas, alrededor de tu columna (tentáculos, raíces, manos de sombra): primero avisa.
// cada = cada cuántas celdas; cuantas = 3 o 5.
function brotarDelPiso(partida, j, h, tipo, { alto, aviso, vida, cada = 3, cuantas = 3 }) {
    const base = Math.floor(centroX(h) / CELDA);
    const desvios = cuantas >= 5 ? [-2, -1, 0, 1, 2] : [-1, 0, 1];
    for (const k of desvios) {
        const x = (base + k * (cuantas >= 5 ? Math.max(2, cada - 1) : cada)) * CELDA + 2;
        if (x < j.arena.x0 + CELDA || x > j.arena.x1 - 14) continue;
        partida.proyectiles.push({ tipo, x, y: j.suelo - alto, ancho: 12, alto, vx: 0, vy: 0, gravedad: 0, aviso, vida, solido: false, fase: k });
    }
}

// --- (v215) El Árbol Hueco: no se mueve de su sitio. Levanta raíces del suelo donde estás, sacude la copa (caen
// bellotas: mira su sombra en el piso) y golpea el piso con las ramas (una onda que hay que saltar). Después del golpe
// queda trabado, con las ramas clavadas en la tierra: ahí se le pisa la copa. ---
function arbol(partida, j, h, hacia, dt) {
    const f = furia(j);
    j.vulnerable = j.estado === "trabado";
    j.alfa = 1;
    j.vx = 0;
    gravedadJefe(partida, j, dt);
    j.mira = hacia;
    if (j.estado === "anda") {
        // Se mece, mirándote. Elige qué hacer.
        if (j.t > 1.5 / f) {
            j.ciclo += 1;
            cambiarEstado(j, ["raices", "bellotas", "ramas"][(j.ciclo - 1) % 3]);
        }
    } else if (j.estado === "raices") {
        if (j.t < dt * 1.5) {
            brotarDelPiso(partida, j, h, "raiz", { alto: 3 * CELDA, aviso: 0.8, vida: 1.8, cuantas: j.vida <= 3 ? 5 : 3 });
            partida.sonidos.push("excavar");
        }
        if (j.t >= 0.8 && j.t - dt < 0.8) { partida.sonidos.push("raiz"); partida.temblor = Math.max(partida.temblor, 0.2); }
        if (j.t > 1.9) cambiarEstado(j, "anda");
    } else if (j.estado === "bellotas") {
        // Sacude la copa: caen bellotas del techo, cerca de ti (primero tiemblan arriba y se ve su sombra abajo).
        if (j.t >= 0.4 && j.t - dt < 0.4) {
            const cuantas = j.vida <= 3 ? 6 : 4;
            const base = centroX(h);
            for (let i = 0; i < cuantas; i++) {
                const x = Math.max(j.arena.x0 + CELDA, Math.min(j.x - 12, base + (i - (cuantas - 1) / 2) * 34 + (partida.azar() - 0.5) * 12));
                partida.proyectiles.push({ tipo: "bellota", x, y: CELDA + 2, ancho: 8, alto: 9, vx: 0, vy: 0, gravedad: 520,
                                           aviso: 0.55 + i * 0.12, vida: 4, solido: true, sombra: j.suelo });
            }
            partida.sonidos.push("crujido");
        }
        if (j.t > 1.9) cambiarEstado(j, "anda");
    } else if (j.estado === "ramas") {
        // Levanta las ramas (aviso) y golpea el piso: una onda corre hacia ti (con poca vida, dos).
        if (j.t >= 0.9 && j.t - dt < 0.9) {
            onda(partida, centroX(j) + hacia * (j.ancho / 2), j.suelo, hacia, 125 * f);
            partida.temblor = Math.max(partida.temblor, 0.45);
            partida.sonidos.push("retumbo");
            polvo(partida, centroX(j) + hacia * 18, j.suelo - 2, 5, 60, 18);
        }
        if (j.vida <= 3 && j.t >= 1.5 && j.t - dt < 1.5) onda(partida, centroX(j) + hacia * (j.ancho / 2), j.suelo, hacia, 150 * f);
        if (j.t > (j.vida <= 3 ? 1.7 : 1.2)) cambiarEstado(j, "trabado");
    } else if (j.estado === "trabado") {
        // Las ramas quedaron clavadas: no puede moverse. Le sale savia del hueco.
        if (Math.floor(j.t / 0.4) !== Math.floor((j.t - dt) / 0.4)) {
            particula(partida, { tipo: "chispa", x: centroX(j), y: j.y + 16, vx: (partida.azar() - 0.5) * 30, vy: -30, gravedad: 160, vida: 0.6, color: "#bef264" });
        }
        if (j.t > 2.6 - 0.15 * (j.def.golpes - j.vida)) cambiarEstado(j, "suelta");
    } else if (j.estado === "suelta") {
        if (j.t > 0.5) cambiarEstado(j, "anda");
    }
}

// --- (v215) El Rey Hueco: flota sobre la arena. Lanza orbes de vacío que te persiguen, hace salir manos de sombra
// del piso y trae el eclipse: todo se apaga, y en la oscuridad baja al suelo a «vaciar» la Llama. Ahí, con la corona
// a tu alcance, se le pisa. Con poca vida, todo es más rápido y más. ---
function rey(partida, j, h, hacia, dt) {
    const f = furia(j);
    j.vulnerable = j.estado === "vacia";
    j.intangible = false;
    j.alfa = 1;
    const altura = j.inicio.y + Math.sin(partida.reloj * 1.6) * 6;
    if (j.estado === "anda") {
        j.mira = hacia;
        const meta = Math.max(j.arena.x0 + 4, Math.min(j.arena.x1 - j.ancho - 4, centroX(h) - j.ancho / 2 + (centroX(h) < (j.arena.x0 + j.arena.x1) / 2 ? 40 : -40)));
        j.x = acercar(j.x, meta, 42 * f * dt);
        j.y = acercar(j.y, altura, 60 * dt);
        if (j.t > 1.4 / f) {
            j.ciclo += 1;
            cambiarEstado(j, ["orbes", "manos", "eclipse"][(j.ciclo - 1) % 3]);
        }
    } else if (j.estado === "orbes") {
        j.mira = hacia;
        j.y = acercar(j.y, altura, 60 * dt);
        if (j.t >= 0.5 && j.t - dt < 0.5) {
            const cuantos = j.vida <= 3 ? 5 : 3;
            const base = Math.atan2(centroY(h) - centroY(j), centroX(h) - centroX(j));
            for (let i = 0; i < cuantos; i++) {
                const giro = (i - (cuantos - 1) / 2) * 0.55;
                partida.proyectiles.push({ tipo: "vacio", x: centroX(j) - 5, y: centroY(j) - 5, ancho: 10, alto: 10,
                                           vx: Math.cos(base + giro) * 58 * f, vy: Math.sin(base + giro) * 58 * f,
                                           gravedad: 0, vida: 5, busca: 1.3, solido: true });
            }
            partida.sonidos.push("vacio");
        }
        if (j.t > 1.3) cambiarEstado(j, "anda");
    } else if (j.estado === "manos") {
        j.y = acercar(j.y, altura, 60 * dt);
        if (j.t < dt * 1.5) {
            brotarDelPiso(partida, j, h, "mano", { alto: 3 * CELDA, aviso: 0.85, vida: 1.9, cuantas: j.vida <= 3 ? 5 : 3 });
            partida.sonidos.push("sellar");
        }
        if (j.t >= 0.85 && j.t - dt < 0.85) partida.sonidos.push("vacio");
        if (j.t > 2) cambiarEstado(j, "anda");
    } else if (j.estado === "eclipse") {
        // Apaga la luz y se desvanece; reaparece en el suelo, lejos de ti.
        if (j.t < dt * 1.5) {
            partida.nube = 3.2;
            partida.sonidos.push("eclipse");
        }
        j.alfa = Math.max(0, 1 - j.t / 0.5);
        j.intangible = j.t > 0.2;
        if (j.t >= 0.6) {
            reaparecerEnElSuelo(partida, j, h);
            cambiarEstado(j, "aparece");
            chispa(partida, centroX(j), centroY(j), "#c4b5fd");
        }
    } else if (j.estado === "aparece") {
        j.alfa = Math.min(1, j.t / 0.35);
        j.intangible = j.t < 0.15;
        if (j.t >= 0.35) cambiarEstado(j, "vacia");
    } else if (j.estado === "vacia") {
        // Clava el cetro en el piso y «vacía»: la luz se le escapa hacia él en hilos. Con poca vida suelta un orbe.
        if (Math.floor(j.t / 0.15) !== Math.floor((j.t - dt) / 0.15)) {
            const a = partida.azar() * Math.PI * 2;
            particula(partida, { tipo: "chispa", x: centroX(j) + Math.cos(a) * 40, y: centroY(j) + Math.sin(a) * 30,
                                 vx: -Math.cos(a) * 80, vy: -Math.sin(a) * 60, gravedad: 0, vida: 0.45, color: "#fde68a" });
        }
        if (j.vida <= 3 && j.t >= 1.0 && j.t - dt < 1.0) {
            partida.proyectiles.push({ tipo: "vacio", x: centroX(j) - 5, y: j.y - 6, ancho: 10, alto: 10, vx: 0, vy: -50,
                                       gravedad: 0, vida: 4, busca: 1.4, solido: true });
            partida.sonidos.push("vacio");
        }
        if (j.t > 2.4 - 0.12 * (j.def.golpes - j.vida)) cambiarEstado(j, "eleva");
    } else if (j.estado === "eleva") {
        j.y -= 110 * dt;
        if (j.y <= j.inicio.y) { j.y = j.inicio.y; cambiarEstado(j, "anda"); }
    }
}

// --- (v214) La Bestia de las Mareas: acecha bajo el agua, levanta tentáculos del fondo, embiste entre su tinta y traga
// agua (te arrastra hacia su boca) hasta que se cansa y se hunde: ahí, agotada en el fondo, se le puede pisar la cabeza ---
function marea(partida, j, h, hacia, dt) {
    const f = furia(j);
    j.vulnerable = j.estado === "agotada";
    j.alfa = 1;
    const crucero = j.inicio.y + Math.sin(partida.reloj * 1.4) * 6;   // la altura a la que nada (se mece)
    const x0 = j.arena.x0 + 10;
    const x1 = j.arena.x1 - j.ancho - 10;
    const medio = (j.arena.x0 + j.arena.x1) / 2;
    if (j.estado === "anda") {
        // Se aleja nadando hacia el lado contrario al tuyo: te mira desde lejos antes de atacar.
        j.mira = hacia;
        j.x = acercar(j.x, centroX(h) < medio ? x1 - 24 : x0 + 24, 36 * f * dt);
        j.y = acercar(j.y, crucero, 40 * dt);
        if (j.t > 1.7 / f) {
            j.ciclo += 1;
            cambiarEstado(j, ["tentaculos", "apunta", "traga"][(j.ciclo - 1) % 3]);
        }
    } else if (j.estado === "tentaculos") {
        // Del fondo salen tentáculos en columnas: primero se levanta arena y burbujas (aviso), después suben.
        j.y = acercar(j.y, crucero, 40 * dt);
        if (j.t < dt * 1.5) {
            const base = Math.floor(centroX(h) / CELDA);
            for (const desvio of j.vida <= 3 ? [-4, -2, 0, 2, 4] : [-3, 0, 3]) {
                const x = (base + desvio) * CELDA + 2;
                if (x < j.arena.x0 + CELDA || x > j.arena.x1 - 14) continue;
                const alto = 5 * CELDA;
                partida.proyectiles.push({ tipo: "tentaculo", x, y: j.suelo - alto, ancho: 12, alto, vx: 0, vy: 0, gravedad: 0,
                                           aviso: 0.9, vida: 2.1, solido: false, fase: desvio });
            }
            partida.sonidos.push("burbujas");
        }
        if (j.t >= 0.9 && j.t - dt < 0.9) { partida.sonidos.push("tentaculo"); partida.temblor = Math.max(partida.temblor, 0.2); }
        if (j.t > 2.2) cambiarEstado(j, "anda");
    } else if (j.estado === "apunta") {
        // Se pone a tu altura, en su lado, y le brillan los ojos: va a cruzar la arena de una embestida.
        j.mira = hacia;
        j.x = acercar(j.x, centroX(j) > medio ? x1 : x0, 90 * dt);
        const alto = Math.max(j.inicio.y - CELDA, Math.min(j.suelo - j.alto, centroY(h) - j.alto / 2));
        j.y = acercar(j.y, alto, 60 * dt);
        if (j.t > 1.0) {
            j.vx = (centroX(j) > medio ? -1 : 1) * 150 * f;
            j.mira = signo(j.vx);
            partida.nube = 3.4;   // suelta su tinta: casi no se ve nada, salvo cerca de ti
            partida.sonidos.push("tinta");
            cambiarEstado(j, "embiste");
        }
    } else if (j.estado === "embiste") {
        j.x += j.vx * dt;
        if ((j.vx < 0 && j.x <= x0) || (j.vx > 0 && j.x >= x1)) {
            j.x = Math.max(x0, Math.min(x1, j.x));
            j.vx = 0;
            partida.temblor = Math.max(partida.temblor, 0.25);
            partida.sonidos.push("retumbo");
            cambiarEstado(j, "anda");
        }
    } else if (j.estado === "traga") {
        // Abre la boca y traga agua: te arrastra hacia ella (nada en contra). Se cansa y se hunde.
        j.mira = hacia;
        j.y = acercar(j.y, crucero, 40 * dt);
        if (P.enAgua(partida.nivel, centroX(h), centroY(h)) && j.t > 0.3) {
            const tira = Math.min(60, 40 + 5 * (j.def.golpes - j.vida));
            const boca = { x: centroX(j) + j.mira * 14, y: centroY(j) + 4 };
            const dx = boca.x - centroX(h);
            const dy = boca.y - centroY(h);
            const largo = Math.max(1, Math.hypot(dx, dy));
            const llevado = { x: h.x, y: h.y, ancho: h.ancho, alto: h.alto, vx: (dx / largo) * tira, vy: (dy / largo) * tira * 0.6 };
            P.moverCuerpo(llevado, partida.nivel, dt);
            h.x = llevado.x;
            h.y = llevado.y;
            if (Math.floor(j.t / 0.07) !== Math.floor((j.t - dt) / 0.07)) {   // el agua que entra: burbujas hacia la boca
                const a = partida.azar() * Math.PI * 2;
                const r = 50 + partida.azar() * 40;
                particula(partida, { tipo: "burbuja", x: boca.x + Math.cos(a) * r, y: boca.y + Math.sin(a) * r * 0.6,
                                     vx: -Math.cos(a) * 110, vy: -Math.sin(a) * 66, vida: 0.45, gravedad: 0 });
            }
        }
        if (j.t < dt * 1.5) partida.sonidos.push("burbujas");
        if (j.t > 2.6) cambiarEstado(j, "hunde");
    } else if (j.estado === "hunde") {
        // Se hunde A UN LADO de los respiraderos: sobre las burbujas no podrías caerle encima (te suben).
        j.x = acercar(j.x, lugarSinBurbujas(partida, j, x0, x1), 70 * dt);
        j.y = acercar(j.y, j.suelo - j.alto, 80 * dt);
        if (j.y >= j.suelo - j.alto - 0.5) {
            cambiarEstado(j, "agotada");
            partida.sonidos.push("retumbo");
            polvo(partida, centroX(j), j.suelo - 2, 4, 50, 16);
        }
    } else if (j.estado === "agotada") {
        // En el fondo, jadeando (le salen burbujas): ¡ahora! Con menos vida, se recupera antes.
        if (Math.floor(j.t / 0.5) !== Math.floor((j.t - dt) / 0.5)) {
            particula(partida, { tipo: "burbuja", x: centroX(j) + j.mira * 10, y: j.y + 8, vx: 0, vy: -30, vida: 1.4, gravedad: -20 });
        }
        if (j.t > 2.8 - 0.15 * (j.def.golpes - j.vida)) cambiarEstado(j, "eleva");
    } else if (j.estado === "eleva") {
        j.y = acercar(j.y, j.inicio.y, 85 * dt);
        if (Math.abs(j.y - j.inicio.y) < 1) cambiarEstado(j, "anda");
    }
}

// Dónde puede quedar la Bestia sin tapar ningún respiradero (la x más cercana a la suya, entre x0 y x1).
function lugarSinBurbujas(partida, j, x0, x1) {
    for (const r of partida.nivel.respiraderos) {
        const izq = r.c * CELDA - 6;            // las burbujas (con un margen para tus pies)
        const der = (r.c + 1) * CELDA + 6;
        if (j.x + j.ancho <= izq || j.x >= der) continue;
        // Se corre hacia el lado que le queda más cerca… si cabe; si no, hacia el otro.
        const aLaIzq = izq - j.ancho;
        const aLaDer = der;
        const cabeIzq = aLaIzq >= x0;
        const cabeDer = aLaDer <= x1;
        if (cabeIzq && (!cabeDer || centroX(j) < (izq + der) / 2)) return aLaIzq;
        if (cabeDer) return aLaDer;
    }
    return j.x;
}

// --- El Señor de la Fragua: salta hacia ti, lanza abanicos de fuego, levanta pilares de llamas y se cansa ---
function demonio(partida, j, h, hacia, dt) {
    const f = furia(j);
    const n = partida.nivel;
    j.vulnerable = j.estado === "cansado";
    if (j.estado === "anda") {
        j.vx = 0;
        j.mira = hacia;
        if (j.t > 0.7 / f) {
            // Elige dónde caer: cerca de ti, pero sobre piso firme (no en la lava).
            const fila = Math.floor(j.suelo / CELDA);
            const columnas = [];
            for (let c = Math.ceil(j.arena.x0 / CELDA); c < j.arena.x1 / CELDA - 1; c++) {
                if (P.esSolida(P.celda(n, c, fila)) && P.esSolida(P.celda(n, c + 1, fila))) columnas.push(c);
            }
            const objetivo = columnas.reduce((a, b) => (Math.abs(b * CELDA - centroX(h) + hacia * 40) < Math.abs(a * CELDA - centroX(h) + hacia * 40) ? b : a), columnas[0] ?? 0);
            // Con vy = −500 y la gravedad de 1500, el salto dura 2 × 500 / 1500 ≈ 0,67 s: así cae justo donde quiere.
            j.vy = -500;
            j.vx = (objetivo * CELDA + CELDA - centroX(j)) / 0.67;
            cambiarEstado(j, "salta");
        }
    } else if (j.estado === "salta") {
        if (j.enSuelo && j.t > 0.2) {
            j.vx = 0;
            partida.temblor = 0.3;
            partida.sonidos.push("retumbo");
            cambiarEstado(j, j.ciclo % 2 ? "pilares" : "bolas");
        }
    } else if (j.estado === "bolas") {
        j.mira = hacia;
        if (j.t >= 0.5 && j.t - dt < 0.5) {
            const cantidad = j.vida <= 2 ? 5 : 3;
            const base = Math.atan2(centroY(h) - (j.y + 10), centroX(h) - centroX(j));
            for (let i = 0; i < cantidad; i++) {
                const giro = (i - (cantidad - 1) / 2) * 0.24;
                partida.proyectiles.push({ tipo: "bola", x: centroX(j) - 4, y: j.y + 10, ancho: 8, alto: 8,
                                           vx: Math.cos(base + giro) * 115 * f, vy: Math.sin(base + giro) * 115 * f, gravedad: 0, vida: 4, solido: true });
            }
            partida.sonidos.push("fuego");
        }
        if (j.t > 1.1) { j.ciclo += 1; cambiarEstado(j, j.ciclo % 3 === 2 ? "cansado" : "anda"); }
    } else if (j.estado === "pilares") {
        if (j.t < dt * 1.5) {
            const base = Math.floor(centroX(h) / CELDA);
            for (const desvio of j.vida <= 2 ? [-4, -2, 0, 2, 4] : [-3, 0, 3]) {
                const x = (base + desvio) * CELDA + 2;
                if (x < j.arena.x0 || x > j.arena.x1 - 12) continue;
                partida.proyectiles.push({ tipo: "pilar", x, y: j.suelo - 4 * CELDA, ancho: 12, alto: 4 * CELDA, vx: 0, vy: 0, gravedad: 0, aviso: 0.9, vida: 1.5, solido: false });
            }
        }
        if (j.t >= 0.9 && j.t - dt < 0.9) partida.sonidos.push("fuego");
        if (j.t > 1.6) { j.ciclo += 1; cambiarEstado(j, j.ciclo % 3 === 2 ? "cansado" : "anda"); }
    } else if (j.estado === "cansado") {
        j.vx = 0;
        if (j.t > 1.6) cambiarEstado(j, "anda");
    }
    gravedadJefe(partida, j, dt);
}


// ===== Para las pruebas y para la app =====
// Qué botones mostrar: el de fuego solo si tienes la brasa rúnica.
export const tieneFuego = (partida) => partida.heroe.poder === "fuego";

// Lo que se muestra arriba (vidas, monedas, puntos, tiempo, reliquias y la vida del jefe).
export function marcador(partida) {
    const j = partida.jefe;
    return {
        vidas: partida.vidas, monedas: partida.monedas, puntos: Math.floor(partida.puntos), tiempo: Math.ceil(partida.tiempo),
        reliquias: [...partida.reliquias], totalReliquias: partida.nivel.reliquias.length,
        jefe: j && j.activo && !j.vencido ? { nombre: j.nombre, vida: j.vida, golpes: j.def.golpes } : null,
        poder: partida.heroe.poder,
    };
}

// Saca (y vacía) los sonidos y avisos pendientes.
export function sacarSonidos(partida) {
    const lista = partida.sonidos;
    partida.sonidos = [];
    return lista;
}

export function sacarAvisos(partida) {
    const lista = partida.avisos;
    partida.avisos = [];
    return lista;
}
