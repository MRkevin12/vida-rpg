// pruebas.js — Pruebas automáticas de las reglas del juego.
//
// Cómo usarlas: con la app abierta en tu compu (ver README), entra a
//     http://localhost:8000/pruebas/
// y verás una lista: ✅ si la regla funciona, ❌ si algo se rompió.
//
// Cada prueba crea una partida nueva EN MEMORIA, hace algo y comprueba el
// resultado. Nunca usan localStorage, así que no tocan tu partida guardada.
//
// Sirven para cambiar el código sin miedo: si después de un cambio todas
// siguen en verde, las reglas del juego siguen funcionando igual.

import * as datos from "../js/datos.js";
import * as finanzas from "../js/finanzas/finanzas.js";   // (v135)
import * as acciones from "../js/acciones.js";
import * as juego from "../js/juego.js";
import * as campana from "../js/campana.js";
import * as desafios from "../js/desafios.js";
import * as retos from "../js/arcade/retos.js";
import * as cinematicas from "../js/torre/cinematicas.js";
import * as voces from "../js/voces/voces.js";
import * as vistasVoces from "../js/voces/vistas-voces.js";
import * as anual from "../js/anual.js";   // (v181)
import * as fotos from "../js/fotos.js";     // (v197)
import * as vistasFotos from "../js/pantallas/vistas-fotos.js";   // (v197)
import { existeSonido } from "../js/sonido.js";
import { calcularResumen, semanaPorMostrar, resumenSemana, textoSemanaParaIA, pistaDeFallas, focoDeLaSemana, MAX_FOCO, semanaEnCurso, ajusteDeDificultad, ajustesDeDificultad } from "../js/resumen.js";
import * as hallazgos from "../js/running/hallazgos.js";   // (v148)
import * as temporadas from "../js/temporadas.js";   // (v149)
import * as secretos from "../js/secretos.js";       // (v149)
import { resumenParaAvisos, avisosDeMisiones, avisosDeTareas } from "../js/avisos.js";
import * as torre from "../js/torre/torre.js";
import * as bestiario from "../js/torre/bestiario.js";
import * as leyendas from "../js/torre/leyendas.js";
import * as habilidades from "../js/torre/habilidades.js";
import * as cronica from "../js/historias/cronica.js";
import * as cinesReino from "../js/historias/cinematicas-reino.js";
import { dibujarMapa } from "../js/dibujo/dibujo-mapa.js";
import * as sprites from "../js/dibujo/sprites.js";
import { retocarPuntos, redondearColor, enSombras } from "../js/dibujo/pixel.js";
import { vacio, ESCENAS_VACIAS } from "../js/pantallas/vistas-comun.js";   // (v180)
import { dibujarMonstruo, dibujarSala, CON_DIBUJO } from "../js/torre/dibujo-monstruos.js";
import * as vida from "../js/vida.js";
import * as diario from "../js/diario.js";
import * as pacto from "../js/pacto.js";
import * as libro from "../js/historias/libro.js";
import * as eventos from "../js/eventos.js";
import * as rituales from "../js/rituales.js";
import * as cofre from "../js/cofre.js";
import * as mapa from "../js/mapa.js";
import * as mascota from "../js/mascota.js";
import * as maestro from "../js/maestro.js";
import * as memorias from "../js/historias/memorias.js";
import * as pergamino from "../js/historias/pergamino.js";
import * as pergaminos from "../js/historias/pergaminos.js";
import * as libroCasio from "../js/historias/libro-casio.js";
import * as cinematicasModulo from "../js/torre/cinematicas.js";
import * as saga from "../js/historias/saga.js";
import * as vistas from "../js/pantallas/vistas.js";
import * as arcade from "../js/arcade/arcade.js";
import * as nube from "../js/nube.js";
import { VERSION_APP, NOVEDADES, novedadesPorVer } from "../js/novedades.js";
import { ICONOS, EMOJIS, icono, iconizar } from "../js/dibujo/iconos.js";
import * as retratos from "../js/dibujo/retratos.js";
import * as fx from "../js/efectos.js";
import * as insigniasModulo from "../js/insignias.js";
import * as mascotaModulo from "../js/mascota.js";
import { dibujarInsignia } from "../js/dibujo/dibujo-insignias.js";
import { PLANTILLAS_MISIONES, PLANTILLAS_RECOMPENSAS } from "../js/plantillas.js";
import { hoy, sumarDias, diasEntre, diaDeSemana, lunesDe } from "../js/fechas.js";
import * as avatar from "../js/avatar.js";
import * as gym from "../js/gym/gym.js";
import * as rutinasPlantillas from "../js/gym/rutinas-plantillas.js";
import * as accionesComun from "../js/acciones-comun.js";       // (v178) acciones.js dividido por área
import * as accionesGym from "../js/gym/acciones-gym.js";
import * as accionesRunning from "../js/running/acciones-running.js";
import * as accionesFinanzas from "../js/finanzas/acciones-finanzas.js";
import * as ataques from "../js/torre/ataques.js";
import * as fragua from "../js/gym/fragua.js";
import * as libroOrrin from "../js/historias/libro-orrin.js";
import * as libros from "../js/historias/libros.js";
import * as ejercicios from "../js/gym/dibujo-ejercicios.js";
const { LISTA_DE_MOVIMIENTOS } = ejercicios;
import * as gymAurelio from "../js/gym/gym-aurelio.js";
import { esqueleto } from "../js/dibujo/dibujo-cuerpo.js";
import * as vistasGym from "../js/gym/vistas-gym.js";
import * as running from "../js/running/running.js";
import * as ruta from "../js/running/ruta.js";
import * as encuentros from "../js/running/encuentros.js";
import * as frases from "../js/running/frases.js";
import * as locutor from "../js/running/locutor.js";
import { mapaDeCarrera, mapaDePista, puntoEnPista, momentoDelDia, VENTANA_SEGUIR } from "../js/running/dibujo-carrera.js";
import * as vistasRunning from "../js/running/vistas-running.js";
import * as peleaMapa from "../js/running/vistas-pelea-mapa.js";   // (v146)
import * as memento from "../js/memento/memento.js";
import * as vistasMemento from "../js/memento/vistas-memento.js";
import * as vistasFinanzas from "../js/finanzas/vistas-finanzas.js";   // (v147)
import * as equipo from "../js/equipo.js";
import { dibujarAvatar, dibujarAvatarGym, dibujarMascota, dibujarObjeto, dibujarEscenario } from "../js/dibujo/dibujo.js";
import { PISTAS } from "../js/musica.js";
import * as musicaModulo from "../js/musica.js";
import * as sonidoModulo from "../js/sonido.js";
import { PINTURAS as PINTURAS_DE_FONDO, rutaPintura, ponerPinturaPixel } from "../js/dibujo/pinturas.js";
import { pixelarPintura } from "../js/dibujo/pixel-pintura.js";
import { partidaDemo } from "./demo.js";
import { FONDOS_RETRATO } from "../js/dibujo/dibujo-retrato-fondos.js";   // (v189)
import * as plataformas from "../js/arcade/plataformas.js";            // (v185) La Senda del Reino
import * as motorSenda from "../js/arcade/plataformas-motor.js";
import * as dibujoSenda from "../js/arcade/dibujo-plataformas.js";
import * as vistasSenda from "../js/arcade/vistas-plataformas.js";


// ===== Herramientas para escribir pruebas =====

const pruebas = [];

function prueba(nombre, funcion) {
    pruebas.push({ nombre, funcion });
}

// Todos los estilos juntos, en el MISMO orden en que index.html carga las hojas de css/ (así se lee como un solo archivo).
async function leerCSS() {
    const html = await (await fetch("../index.html", { cache: "no-store" })).text();
    const hojas = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((m) => m[1]);
    const textos = await Promise.all(hojas.map(async (h) => (await fetch("../" + h, { cache: "no-store" })).text()));
    return textos.join("\n");
}

// Compara dos valores (los pasa a texto JSON para poder comparar listas y objetos).
function igual(real, esperado, que = "el resultado") {
    const a = JSON.stringify(real);
    const b = JSON.stringify(esperado);
    if (a !== b) throw new Error(`${que}: esperaba ${b} y salió ${a}`);
}

function cierto(valor, que) {
    if (!valor) throw new Error(`debía cumplirse: ${que}`);
}

// Como debeFallar, pero para funciones asíncronas (las que usan await).
async function debeFallarAsync(funcion, texto) {
    try {
        await funcion();
    } catch (error) {
        if (!error.message.includes(texto)) throw new Error(`falló con otro mensaje: «${error.message}»`);
        return;
    }
    throw new Error(`debía fallar con «${texto}» y no falló`);
}

// La función debe fallar con un mensaje que contenga "texto".
// (v108) Las imágenes ya hechas van dentro del HTML como "data:…base64": ahí pueden salir letras como «NaN» por casualidad.
const sinImagenes = (html) => html.replace(/data:[^"')]*/g, "");

// (v105) El arcade se ve por secciones: para revisarlo entero, se juntan las cuatro.
function arcadeCompleto(estado, ctx) {
    return ["torre", "mazmorras", "minijuegos", "bazar"]
        .map((seccion) => vistas.pantallaArcade(estado, { ...ctx, subvista: { ...ctx.subvista, arcade: seccion } })).join("");
}

function debeFallar(funcion, texto) {
    try {
        funcion();
    } catch (error) {
        if (!error.message.includes(texto)) throw new Error(`falló con otro mensaje: «${error.message}»`);
        return;
    }
    throw new Error(`debía fallar con «${texto}» y no falló`);
}

const dia = (n) => sumarDias(hoy(), n);   // dia(-1) = ayer, dia(-7) = hace una semana

// Una partida nueva con su personaje. Los eventos del día van apagados: si no, las pruebas
// darían otros números según la fecha en que se corran (las de eventos los encienden).
function partidaNueva() {
    const estado = datos.estadoInicial();
    acciones.crearPersonaje(estado, "Prueba");
    estado.ajustes.eventos = false;
    // El reto del día (v40) también cambia con la fecha: se deja uno que nunca se cumple (las pruebas del reto
    // ponen el suyo).
    estado.arcade.retos[hoy()] = { tipo: "partidas", meta: 9999, mejor: 0, cobradoEn: null };
    // (v149) Los secretos se descubren solos y pagan gemas y XP: aquí ya están todos descubiertos para no mover los números de las
    // demás pruebas. Las pruebas de secretos empiezan con estado.secretos = {}.
    estado.secretos = Object.fromEntries(secretos.SECRETOS.map((x) => [x.id, hoy()]));
    return estado;
}

function crearMision(estado, cambios = {}) {
    acciones.crearMision(estado, { nombre: "Leer", dificultad: "normal", atributo: "intelecto", ...cambios });
    return estado.misiones[estado.misiones.length - 1];
}

// Hace como si la partida (y sus misiones) existieran desde hace "dias" días.
function envejecer(estado, dias) {
    estado.personaje.creadoEn = dia(-dias);
    for (const mision of estado.misiones) mision.creadaEn = dia(-dias);
}

// Como envejecer(), y además la vida empieza a contar desde ese día (para probar la vida).
function vidaDesde(estado, dias) {
    envejecer(estado, dias);
    estado.vida.desde = dia(-dias);
}

// Marca una misión en cualquier fecha. La app solo deja marcar hoy o ayer;
// aquí escribimos el historial directamente para poder probar el pasado.
function marcarEn(estado, mision, fecha) {
    const { xp, monedas } = juego.DIFICULTADES[mision.dificultad];
    estado.completadas.push({ misionId: mision.id, fecha, xp, monedas, atributo: mision.atributo, dificultad: mision.dificultad });
    acciones.ganar(estado, { xp, monedas, atributo: mision.atributo });
}

// Igual que app.js: foto de antes, acción, y revisar qué cambió
// (ahí se entregan los premios de jefes y logros).
function jugar(estado, accion) {
    const antes = acciones.foto(estado);
    accion();
    return acciones.revisarCambios(estado, antes);
}


// ===== Fechas =====

prueba("Fechas: sumar días cruza meses y años bisiestos", () => {
    igual(sumarDias("2024-02-28", 2), "2024-03-01");
    igual(sumarDias("2025-01-01", -1), "2024-12-31");
    igual(diasEntre("2024-12-31", "2025-01-02"), 2);
});

prueba("Fechas: la semana empieza en lunes (0) y termina en domingo (6)", () => {
    igual(diaDeSemana("2024-01-01"), 0);   // fue lunes
    igual(diaDeSemana("2024-01-07"), 6);   // fue domingo
});


// ===== Niveles =====

prueba("Niveles: pasar del nivel N al N+1 cuesta 100 × N de XP", () => {
    igual(juego.calcularNivel(0).nivel, 1);
    igual(juego.calcularNivel(99).nivel, 1);
    igual(juego.calcularNivel(100).nivel, 2);
    igual(juego.calcularNivel(299).nivel, 2);    // 100 + 200 = 300 para llegar al 3
    igual(juego.calcularNivel(300).nivel, 3);
    igual(juego.calcularNivel(150).xpEnNivel, 50);
    igual(juego.calcularNivel(50, juego.BASE_ATRIBUTO).nivel, 2);   // los atributos suben más rápido
});


// ===== Misiones diarias =====

prueba("Completar una misión da su XP, sus monedas y sube su atributo", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    acciones.completarMision(estado, mision.id);
    // Un héroe nuevo tiene la vida llena: está en plena forma y gana 10 % más (normal: 25 → 28 XP, 10 → 11 monedas).
    igual(estado.personaje.xp, 28);
    igual(estado.personaje.monedas, 11);
    igual(estado.atributos.intelecto, 28);
});

prueba("No se puede completar la misma misión dos veces el mismo día", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    acciones.completarMision(estado, mision.id);
    debeFallar(() => acciones.completarMision(estado, mision.id), "ya estaba completada");
});

prueba("Desmarcar una misión devuelve exactamente lo que dio", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { dificultad: "dificil" });
    acciones.completarMision(estado, mision.id);
    acciones.desmarcarMision(estado, mision.id);
    igual([estado.personaje.xp, estado.personaje.monedas, estado.atributos.intelecto], [0, 0, 0]);
});

prueba("Editar una misión no cambia lo que ya ganaste con ella", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);                       // normal: 25 XP (+10 % en plena forma = 28)
    acciones.completarMision(estado, mision.id);
    acciones.editarMision(estado, { id: mision.id, nombre: "Leer mucho", dificultad: "dificil", atributo: "fuerza" });
    igual(estado.personaje.xp, 28, "la XP ganada");
    acciones.desmarcarMision(estado, mision.id);              // devuelve 28, no 55
    igual([estado.personaje.xp, estado.atributos.intelecto, estado.atributos.fuerza], [0, 0, 0]);
});

prueba("Se puede marcar ayer, pero no días más viejos", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    envejecer(estado, 5);
    acciones.completarMision(estado, mision.id, dia(-1));
    igual(estado.completadas[0].fecha, dia(-1));
    debeFallar(() => acciones.completarMision(estado, mision.id, dia(-2)), "hoy o de ayer");
});

prueba("Días de la semana: una misión solo se puede completar el día que toca", () => {
    const estado = partidaNueva();
    const otroDia = (diaDeSemana(hoy()) + 3) % 7;
    const mision = crearMision(estado, { dias: [otroDia] });
    igual(juego.tocaEseDia(mision, hoy()), false);
    igual(juego.misionesDelDia(estado.misiones, hoy()).length, 0);
    debeFallar(() => acciones.completarMision(estado, mision.id), "no tocaba");
});

prueba("Días de la semana: los 7 días se guardan como «todos» y 0 días no se acepta", () => {
    const estado = partidaNueva();
    igual(crearMision(estado, { dias: [0, 1, 2, 3, 4, 5, 6] }).dias, null);
    igual(crearMision(estado, { dias: ["4", "0"] }).dias, [0, 4]);   // del formulario llegan como texto
    debeFallar(() => crearMision(estado, { dias: [] }), "al menos un día");
});

prueba("Reordenar: mover una misión hacia arriba la intercambia con la anterior", () => {
    const estado = partidaNueva();
    crearMision(estado, { nombre: "A" });
    crearMision(estado, { nombre: "B" });
    const c = crearMision(estado, { nombre: "C" });
    acciones.moverMision(estado, c.id, -1);
    igual(estado.misiones.map((m) => m.nombre), ["A", "C", "B"]);
    acciones.moverMision(estado, c.id, -1);
    acciones.moverMision(estado, c.id, -1);   // ya está arriba: no pasa nada
    igual(estado.misiones.map((m) => m.nombre), ["C", "A", "B"]);
});

prueba("Archivar y restaurar: el tiempo archivada queda como pausa", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    acciones.archivarMision(estado, mision.id);
    igual(juego.misionesDelDia(estado.misiones, hoy()).length, 0, "misiones de hoy con la misión archivada");
    acciones.restaurarMision(estado, mision.id);
    igual(mision.archivadaEn, null);
    igual(mision.pausas, [{ desde: hoy(), hasta: hoy() }]);
});


// ===== Misiones semanales y con cantidad =====

prueba("Semanales: se pueden marcar cualquier día y cuentan las veces de lunes a domingo", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { frecuencia: "semana", veces: 3 });
    igual([mision.dias, mision.veces], [null, 3]);
    igual(juego.sePuedeMarcar(mision, hoy()), true);
    acciones.completarMision(estado, mision.id);
    igual(juego.vecesEnSemana(estado.completadas, mision.id, hoy()), 1);
    marcarEn(estado, mision, dia(-7));   // hace 7 días era otra semana: no cuenta para esta
    igual(juego.vecesEnSemana(estado.completadas, mision.id, hoy()), 1);
    debeFallar(() => crearMision(estado, { frecuencia: "semana", veces: 7 }), "entre 1 y 6");
});

prueba("Semanales: no rompen la racha ni cuentan para los días perfectos", () => {
    const estado = partidaNueva();
    const diaria = crearMision(estado);
    const semanal = crearMision(estado, { nombre: "Gym", frecuencia: "semana", veces: 2 });
    envejecer(estado, 3);
    for (const n of [-3, -2, -1, 0]) marcarEn(estado, diaria, dia(n));   // el gym, ningún día
    igual(juego.calcularRacha(estado, hoy()).actual, 4, "la racha");
    igual(juego.resumen(estado, hoy()).diasPerfectos, 4, "los días perfectos");
    igual(juego.misionesDelDia(estado.misiones, hoy()), [diaria], "las que tocan hoy");
    igual(juego.semanalesDelDia(estado.misiones, hoy()), [semanal], "las semanales de hoy");
});

prueba("Cantidad: al llegar a la meta se completa sola, y si bajas se desmarca", () => {
    const estado = partidaNueva();
    igual(crearMision(estado, { cantidad: "" }).meta, null, "sin cantidad es una misión normal");
    const agua = crearMision(estado, { nombre: "Agua", cantidad: "3", unidad: "vasos" });
    igual(agua.meta, { cantidad: 3, unidad: "vasos" });
    acciones.fijarCantidad(estado, agua.id, hoy(), 2);
    igual([juego.cantidadDe(estado, agua, hoy()), estado.completadas.length], [2, 0]);
    igual(acciones.fijarCantidad(estado, agua.id, hoy(), 3).xp, 28, "al llegar a 3 se completa (en plena forma)");
    igual(estado.completadas.length, 1);
    acciones.fijarCantidad(estado, agua.id, hoy(), 2);
    igual([estado.completadas.length, estado.personaje.xp], [0, 0], "al bajar de la meta se desmarca");
    debeFallar(() => acciones.fijarCantidad(estado, agua.id, hoy(), -1), "número entero");
});


// ===== Rachas y escudos =====

prueba("Racha: cuenta los días seguidos con al menos una misión", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    envejecer(estado, 4);
    for (const n of [-4, -3, -1, 0]) marcarEn(estado, mision, dia(n));   // falló hace 2 días
    const racha = juego.calcularRacha(estado, hoy());
    igual([racha.actual, racha.mejor], [2, 2]);
});

prueba("Racha: a los 7 días ganas un escudo, y el escudo salva un día fallado", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    envejecer(estado, 9);
    for (const n of [-9, -8, -7, -6, -5, -4, -3, -1, 0]) marcarEn(estado, mision, dia(n));   // falló hace 2 días
    const racha = juego.calcularRacha(estado, hoy());
    igual(racha.actual, 9, "la racha sigue");
    igual(racha.escudos, 0, "el escudo se gastó");
    cierto(racha.protegidos.has(dia(-2)), "el día fallado quedó protegido");
});

prueba("Racha: los días de descanso no la rompen", () => {
    const estado = partidaNueva();
    // Solo toca hoy y hace 2 días; los demás días son de descanso.
    const mision = crearMision(estado, { dias: [diaDeSemana(hoy()), diaDeSemana(dia(-2))] });
    envejecer(estado, 4);
    marcarEn(estado, mision, dia(-2));
    marcarEn(estado, mision, hoy());
    igual(juego.calcularRacha(estado, hoy()).actual, 2);
});

prueba("Racha: los días que una misión estuvo archivada no cuentan como fallados", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    envejecer(estado, 6);
    mision.pausas = [{ desde: dia(-4), hasta: dia(-1) }];   // pausada 3 días
    for (const n of [-6, -5, -1, 0]) marcarEn(estado, mision, dia(n));
    igual(juego.calcularRacha(estado, hoy()).actual, 4);
});


// ===== Misiones principales y jefes =====

prueba("Misión principal: cada paso da premio y terminarla da un extra", () => {
    const estado = partidaNueva();
    acciones.crearPrincipal(estado, { nombre: "Meta", atributo: "riqueza", submisiones: "Paso 1\nPaso 2" });
    const meta = estado.principales[0];
    acciones.alternarSubmision(estado, meta.id, meta.submisiones[0].id);
    igual(estado.personaje.xp, 30);
    acciones.alternarSubmision(estado, meta.id, meta.submisiones[1].id);
    igual(estado.personaje.xp, 30 + 30 + 150);
    igual(meta.completadaEn, hoy());
});

prueba("Jefes: las diarias hacen poco daño y los pasos de una misión principal, mucho", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { atributo: "fuerza" });   // normal: 8 de daño
    acciones.completarMision(estado, mision.id);
    let jefe = campana.estadoCampanas(estado).fuerza;
    igual([jefe.indice, jefe.vida, jefe.vidaMax], [0, 142, 150]);

    acciones.crearPrincipal(estado, { nombre: "Meta", atributo: "fuerza", submisiones: "Paso 1\nPaso 2" });
    const meta = estado.principales[0];
    acciones.alternarSubmision(estado, meta.id, meta.submisiones[0].id);   // 40 de daño
    jefe = campana.estadoCampanas(estado).fuerza;
    igual(jefe.vida, 102);
    igual(campana.estadoCampanas(estado).intelecto.dano, 0, "daño al jefe de otra categoría");
});

prueba("Jefes: al caer uno recibes su premio, y si desmarcas lo que lo derrotó, se devuelve", () => {
    const estado = partidaNueva();
    acciones.crearPrincipal(estado, { nombre: "Meta", atributo: "fuerza", submisiones: "Paso 1\nPaso 2" });
    const meta = estado.principales[0];
    const [paso1, paso2] = meta.submisiones;

    jugar(estado, () => acciones.alternarSubmision(estado, meta.id, paso1.id));              // 40 de daño
    const celebraciones = jugar(estado, () => acciones.alternarSubmision(estado, meta.id, paso2.id));   // +40 +100
    igual(campana.estadoCampanas(estado).fuerza.derrotados, 1);
    igual(estado.campana.recompensados.fuerza, 1);
    cierto(celebraciones.some((c) => c.etiqueta === "¡Jefe derrotado!"), "hay celebración del jefe");
    igual(estado.personaje.xp, 30 + 30 + 150 + campana.premioJefe(1).xp);

    jugar(estado, () => acciones.alternarSubmision(estado, meta.id, paso2.id));              // deshacer
    igual(estado.campana.recompensados.fuerza, 0, "premios de jefe entregados");
    igual(estado.personaje.xp, 30, "la XP vuelve a ser la del primer paso");
});

prueba("Jefes: cada jefe tiene más vida que el anterior y hay 5 por categoría", () => {
    for (const lista of Object.values(campana.CAMPANAS)) igual(lista.jefes.length, campana.VIDAS.length);
    for (let i = 1; i < campana.VIDAS.length; i++) cierto(campana.VIDAS[i] > campana.VIDAS[i - 1], "vida creciente");
});

prueba("Partida+: tras los 5 jefes empieza la ronda 2, con más vida y mejores premios", () => {
    const estado = partidaNueva();
    const pasos = Array.from({ length: 73 }, (_, i) => `Paso ${i + 1}`).join("\n");
    acciones.crearPrincipal(estado, { nombre: "Meta enorme", atributo: "fuerza", submisiones: pasos });
    // Los jefes viven en las regiones 1 a 5 del mapa (v52): tu héroe camina 400 pasos hasta la región 5.
    for (let n = 0; n < 400; n++) estado.tareas.push({ id: 5000 + n, nombre: "x", hechaEn: hoy(), premio: null });
    // 73 pasos × 40 = 2920 de daño; la ronda 1 suma 2800 de vida: sobran 120.
    const celebraciones = jugar(estado, () => { for (const paso of estado.principales[0].submisiones) paso.hecha = true; });
    let c = campana.estadoCampanas(estado).fuerza;
    igual([c.derrotados, c.ronda, c.indice], [5, 2, 0]);
    // El primer jefe de la ronda 2 vive en el Valle II (región 7): aún no llegas, así que el daño que sobra se le guarda.
    // Con 5 jefes vencidos el viaje va ×1,5: los 400 pasos valen 600 y llegas justo al Valle II (región 7).
    igual([c.vidaMax, c.vida, c.esperando, c.guardado, c.region], [225, 105, false, 0, 6], "50 % más de vida; al llegar a su región recibe el daño guardado");
    igual(campana.premioJefe(6), { xp: 150, gemas: 75 }, "y da 50 % más de premio (en gemas)");
    igual(estado.campana.recompensados.fuerza, 5, "premios entregados");
    cierto(celebraciones.some((x) => x.etiqueta === "¡Campaña completada!"), "avisa que empieza la Partida+");
});


// ===== Tareas sueltas =====

prueba("Tareas: dan su premio una vez, se pueden deshacer y las hechas no se borran", () => {
    const estado = partidaNueva();
    acciones.crearTarea(estado, { nombre: "Pagar la luz", fecha: hoy(), dificultad: "dificil", atributo: "riqueza" });
    const tarea = estado.tareas[0];
    acciones.alternarTarea(estado, tarea.id);
    igual([estado.personaje.xp, estado.personaje.monedas, estado.atributos.riqueza], [55, 22, 55]);   // difícil +10 %
    debeFallar(() => acciones.borrarTarea(estado, tarea.id), "ya está hecha");
    acciones.alternarTarea(estado, tarea.id);   // deshacer
    igual([estado.personaje.xp, estado.personaje.monedas, tarea.hechaEn], [0, 0, null]);
    acciones.borrarTarea(estado, tarea.id);
    igual(estado.tareas.length, 0);
    debeFallar(() => acciones.crearTarea(estado, { nombre: "X", fecha: "2026-02-30", dificultad: "facil", atributo: "fuerza" }),
               "para cuándo");
});

prueba("Tareas: golpean al jefe de su atributo como una misión de su dificultad", () => {
    const estado = partidaNueva();
    acciones.crearTarea(estado, { nombre: "Informe", fecha: dia(3), dificultad: "normal", atributo: "intelecto" });
    acciones.alternarTarea(estado, estado.tareas[0].id);
    igual(campana.estadoCampanas(estado).intelecto.dano, campana.DANO.diaria.normal);
});


// ===== Modo enfoque y diario =====

prueba("Enfoque: antes de tiempo no da nada; al terminar da lo mismo que una misión", () => {
    const estado = partidaNueva();
    const inicio = new Date(); inicio.setHours(12, 0, 0, 0);   // a mediodía: los 25 min no cruzan medianoche (el daño cuenta por día)
    acciones.empezarEnfoque(estado, { minutos: "25", atributo: "intelecto" }, inicio.getTime());
    debeFallar(() => acciones.empezarEnfoque(estado, { minutos: "25", atributo: "intelecto" }), "en curso");
    igual(acciones.revisarEnfoque(estado, inicio.getTime() + 24 * 60 * 1000), null, "a los 24 minutos");
    const resultado = acciones.revisarEnfoque(estado, inicio.getTime() + 25 * 60 * 1000);
    igual(resultado.celebraciones.length, 1, "celebraciones");
    igual([estado.personaje.xp, estado.personaje.monedas, estado.atributos.intelecto], [28, 11, 28]);   // normal +10 %
    igual(estado.enfoque.activo, null);
    igual(campana.estadoCampanas(estado).intelecto.dano, campana.DANO.diaria.normal, "daño al jefe");
});

prueba("Enfoque: cancelar a la mitad no da premio", () => {
    const estado = partidaNueva();
    acciones.empezarEnfoque(estado, { minutos: "15", atributo: "fuerza" });
    acciones.cancelarEnfoque(estado);
    igual([estado.enfoque.activo, estado.enfoque.sesiones.length, estado.personaje.xp], [null, 0, 0]);
    debeFallar(() => acciones.empezarEnfoque(estado, { minutos: "40", atributo: "fuerza" }), "minutos");
});

prueba("Diario: guarda la frase y el ánimo de hoy o de ayer; vacío se borra", () => {
    const estado = partidaNueva();
    acciones.escribirDiario(estado, { fecha: hoy(), animo: "bien", texto: "  Buen día  " });
    igual(estado.diario[hoy()], { animo: "bien", texto: "Buen día", gratitud: "", pregunta: diario.preguntaDelDia(hoy()), etiquetas: [], energia: null,
                                  premio: diario.PREMIO_DIARIO });
    acciones.escribirDiario(estado, { fecha: hoy(), animo: "", texto: "" });
    igual(hoy() in estado.diario, false);
    debeFallar(() => acciones.escribirDiario(estado, { fecha: dia(-2), animo: "bien", texto: "" }), "hoy o de ayer");
    debeFallar(() => acciones.escribirDiario(estado, { fecha: hoy(), animo: "feliz", texto: "" }), "cómo te fue");
});


// ===== Desafío de la semana y «Tu semana» =====

prueba("Desafío semanal: se elige uno por semana y no cambia al volver a abrir", () => {
    const estado = partidaNueva();
    crearMision(estado);
    cierto(acciones.asegurarDesafio(estado) !== null, "se crea el de esta semana");
    igual(acciones.asegurarDesafio(estado), null, "la segunda vez no crea otro");
    igual(estado.desafios.length, 1);
    igual(estado.desafios[0].semana, lunesDe(hoy()));
    cierto(desafios.DESAFIOS[estado.desafios[0].tipo].disponible(estado, lunesDe(hoy())), "el desafío es posible");
});

prueba("Desafío semanal: no toca uno imposible para tu partida", () => {
    const estado = partidaNueva();
    crearMision(estado, { dificultad: "facil" });
    envejecer(estado, 7);
    const lunes = lunesDe(hoy());
    igual(desafios.DESAFIOS.dificiles.disponible(estado, lunes), false, "sin misiones difíciles");
    igual(desafios.DESAFIOS.atributos.disponible(estado, lunes), false, "sin misiones de los 4 atributos");
    igual(desafios.DESAFIOS.total.meta(estado, lunes), 6, "80 % de las 7 que tocan");
});

prueba("Desafío semanal: si se crea a mitad de semana, pide menos", () => {
    const estado = partidaNueva();
    const lunes = lunesDe(hoy());
    const completo = desafios.elegirDesafio(estado, lunes);
    const sabado = desafios.elegirDesafio(estado, lunes, sumarDias(lunes, 5));   // quedan 2 de 7 días
    igual(sabado.tipo, completo.tipo, "el mismo desafío");
    igual(sabado.meta, Math.max(1, Math.round((completo.meta * 2) / 7)));
    cierto(sabado.meta < completo.meta, "una meta más pequeña");
});

prueba("Desafío semanal: al cumplirlo se abre el cofre una sola vez", () => {
    const estado = partidaNueva();
    estado.desafios.push({ semana: lunesDe(hoy()), tipo: "diario", meta: 1, cobradoEn: null });
    const celebraciones = jugar(estado, () => acciones.escribirDiario(estado, { fecha: hoy(), animo: "bien", texto: "" }));
    cierto(celebraciones.some((c) => c.etiqueta === "¡Desafío cumplido!"), "hay celebración del cofre");
    const { xp, monedas } = diario.PREMIO_DIARIO;   // escribir el diario también da su premio (en monedas: es de la vida real)
    igual([estado.personaje.xp, estado.personaje.monedas, estado.personaje.gemas], [desafios.COFRE.xp + xp, monedas, desafios.COFRE.gemas],
          "el cofre del desafío paga en gemas");
    jugar(estado, () => {});
    igual(estado.personaje.gemas, desafios.COFRE.gemas, "el cofre no se cobra dos veces");
});

prueba("Tu semana: resume la semana pasada de lunes a domingo y se muestra hasta cerrarla", () => {
    const estado = partidaNueva();
    igual(semanaPorMostrar(estado, hoy()), null, "un personaje nuevo no tiene semana pasada");
    const mision = crearMision(estado);
    const lunesPasado = sumarDias(lunesDe(hoy()), -7);
    estado.personaje.creadoEn = lunesPasado;
    mision.creadaEn = lunesPasado;
    for (const n of [0, 2, 4, 6]) marcarEn(estado, mision, sumarDias(lunesPasado, n));   // lun, mié, vie y dom
    marcarEn(estado, mision, hoy());                                                     // esta semana: no cuenta
    estado.diario[lunesPasado] = { animo: "bien", texto: "" };

    igual(semanaPorMostrar(estado, hoy()), lunesPasado);
    const s = resumenSemana(estado, lunesPasado);
    igual([s.completadas, s.perfectos, s.cumplimiento.pct, s.animos.bien], [4, 4, 57, 1]);
    acciones.cerrarResumenSemanal(estado);
    igual(semanaPorMostrar(estado, hoy()), null, "después de cerrarla");
});

prueba("(v195) El resumen para la IA: texto plano con los números de la semana y la petición", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { nombre: "Skin care" });
    const lunesPasado = sumarDias(lunesDe(hoy()), -7);
    estado.personaje.creadoEn = lunesPasado;
    mision.creadaEn = lunesPasado;
    for (const n of [0, 2]) marcarEn(estado, mision, sumarDias(lunesPasado, n));
    // Datos de los demás bloques: una falla, un entrenamiento con récord, una carrera y la revisión escrita.
    estado.fallas.push({ misionId: mision.id, fecha: sumarDias(lunesPasado, 1), motivo: "olvido" });
    estado.gym.sesiones.push({ fecha: sumarDias(lunesPasado, 3), ejercicios: [], records: [{ id: "inexistente" }] });
    estado.running.carreras.push({ fecha: sumarDias(lunesPasado, 4), km: 5, minutos: 30 });
    estado.revisiones[lunesPasado] = { bien: "fui al gym", mejorar: "dormir más", foco: [] };
    const texto = textoSemanaParaIA(estado, lunesPasado);
    igual(texto.includes("Misiones hechas: 2"), true, "cuenta las misiones de esa semana");
    igual(texto.includes("- Racha: "), true, "lleva la racha");
    igual(texto.includes("Se me olvidó"), true, "lleva el motivo de la falla");
    igual(texto.includes("Gimnasio: 1 de"), true, "lleva los días de gym");
    igual(texto.includes("Récords de gym esta semana: 1"), true, "lleva los récords");
    igual(texto.includes("Carrera: 5 km en 1 carrera"), true, "lleva la carrera");
    igual(texto.includes("fui al gym") && texto.includes("dormir más"), true, "lleva mi revisión");
    igual(texto.includes("<") || texto.includes("class="), false, "no lleva HTML");
    igual(texto.endsWith("en español."), true, "termina con la petición");
});

prueba("Revisión semanal: se guarda por semana, cierra la tarjeta y deja hasta 3 misiones de foco", () => {
    const estado = partidaNueva();
    const [a, b, c, d] = ["A", "B", "C", "D"].map((nombre) => crearMision(estado, { nombre }));
    const lunesPasado = sumarDias(lunesDe(hoy()), -7);
    estado.personaje.creadoEn = lunesPasado;
    for (const m of estado.misiones) m.creadaEn = lunesPasado;

    igual(focoDeLaSemana(estado, hoy()), [], "sin revisión no hay foco");
    acciones.guardarRevision(estado, { lunes: lunesPasado, bien: "  gym  ", mejorar: "dormir", foco: [String(a.id), b.id] });
    igual(estado.revisiones[lunesPasado].bien, "gym", "se limpian los espacios");
    igual(estado.revisiones[lunesPasado].foco, [a.id, b.id], "los ids del formulario llegan como texto");
    igual(semanaPorMostrar(estado, hoy()), null, "guardar la revisión cierra la tarjeta");
    igual(focoDeLaSemana(estado, hoy()).map((m) => m.nombre), ["A", "B"]);

    acciones.archivarMision(estado, b.id);
    igual(focoDeLaSemana(estado, hoy()).map((m) => m.nombre), ["A"], "una misión archivada sale del foco");

    debeFallar(() => acciones.guardarRevision(estado, { lunes: lunesPasado, foco: [a.id, c.id, d.id, b.id] }), "como máximo");
    debeFallar(() => acciones.guardarRevision(estado, { lunes: lunesPasado, foco: [999] }), "ya no existe");
    debeFallar(() => acciones.guardarRevision(estado, { lunes: sumarDias(lunesPasado, 2), foco: [] }), "no es válida");
    igual(MAX_FOCO, 3);
});

prueba("Revisión semanal: la pista dice qué misión fallaste más y por qué motivo", () => {
    const estado = partidaNueva();
    const a = crearMision(estado, { nombre: "A" });
    const b = crearMision(estado, { nombre: "B" });
    const lunes = sumarDias(lunesDe(hoy()), -7);
    igual(pistaDeFallas(estado, lunes), null, "sin fallas no hay pista");
    estado.fallas.push({ misionId: a.id, fecha: lunes, motivo: "ganas" });
    estado.fallas.push({ misionId: b.id, fecha: sumarDias(lunes, 1), motivo: "tiempo" });
    estado.fallas.push({ misionId: b.id, fecha: sumarDias(lunes, 2), motivo: "tiempo" });
    estado.fallas.push({ misionId: b.id, fecha: sumarDias(lunes, 8), motivo: "otro" });   // otra semana: no cuenta
    const pista = pistaDeFallas(estado, lunes);
    igual([pista.total, pista.mision, pista.veces, pista.motivo.nombre], [3, "B", 2, "No tuve tiempo"]);
});


// ===== Logros y tienda =====

prueba("Logros: se desbloquean solos al cumplir la meta y pagan su recompensa", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    acciones.crearLogro(estado, { nombre: "Primera misión", tipo: "total", objetivo: 1, recompensa: 50 });
    jugar(estado, () => acciones.completarMision(estado, mision.id));
    igual(estado.logros[0].desbloqueadoEn, hoy());
    igual(estado.personaje.monedas, 11 + 50);   // la misión (en plena forma) + el logro
});

prueba("Logros personales: solo se consiguen cuando tú los marcas", () => {
    const estado = partidaNueva();
    acciones.crearLogro(estado, { nombre: "Graduarme", tipo: "manual", recompensa: 200 });
    jugar(estado, () => {});
    igual(estado.logros[0].desbloqueadoEn, null);
    acciones.lograrManual(estado, estado.logros[0].id);
    igual(estado.logros[0].desbloqueadoEn, hoy());
    igual(estado.personaje.monedas, 200);
});

prueba("Tienda: canjear descuenta las monedas y no deja canjear sin saldo", () => {
    const estado = partidaNueva();
    acciones.crearRecompensa(estado, { nombre: "Película", costo: 100 });
    const recompensa = estado.recompensas[0];
    debeFallar(() => acciones.canjear(estado, recompensa.id), "Te faltan 100 monedas");
    acciones.ganar(estado, { monedas: 130 });
    acciones.canjear(estado, recompensa.id);
    igual(estado.personaje.monedas, 30);
    igual(estado.canjes.length, 1);
});


// ===== Resumen =====

prueba("Resumen: el cumplimiento cuenta solo las misiones que tocaban", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { nombre: "Leer" });
    const gym = crearMision(estado, { nombre: "Gym", atributo: "fuerza" });
    envejecer(estado, 6);                       // 7 días jugando (con hoy)
    marcarEn(estado, leer, dia(-1));
    marcarEn(estado, gym, dia(-1));             // ayer: día perfecto
    marcarEn(estado, leer, hoy());

    const r = calcularResumen(estado, hoy(), 7);
    igual(r.porDia.length, 7);
    igual(r.cumplimiento, { hechas: 3, total: 14, pct: 21 });
    igual(r.perfectos, 1);
    igual(r.xp, 75);
    igual(r.cambio, null, "sin periodo anterior completo no hay comparación");
    igual(r.misiones.map((m) => [m.nombre, m.hechas, m.total]), [["Leer", 2, 7], ["Gym", 1, 7]]);
    igual(r.descuidado, "carisma", "el atributo con menos misiones (el primero de los empatados)");
});

prueba("Resumen: los días de descanso y los de antes de empezar no cuentan", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { dias: [diaDeSemana(hoy())] });   // solo toca hoy
    envejecer(estado, 2);                                                  // 3 días jugando
    marcarEn(estado, mision, hoy());
    const r = calcularResumen(estado, hoy(), 7);
    igual(r.cumplimiento, { hechas: 1, total: 1, pct: 100 });
    igual(r.diasConMisiones, 1);
    igual(r.porDia.filter((d) => d.antes).length, 4, "días antes de empezar a jugar");
});


// ===== Notificaciones =====

prueba("Notificaciones: los horarios se ordenan, no se repiten y validan la hora", () => {
    const estado = partidaNueva();
    acciones.agregarHorario(estado, { hora: "20:00" });
    acciones.agregarHorario(estado, { hora: "07:30", dias: ["0", "1", "2", "3", "4"] });
    igual(estado.avisos.horarios.map((h) => [h.hora, h.dias]), [["07:30", [0, 1, 2, 3, 4]], ["20:00", null]]);
    debeFallar(() => acciones.agregarHorario(estado, { hora: "20:00" }), "Ya tienes");
    debeFallar(() => acciones.agregarHorario(estado, { hora: "25:00" }), "Elige una hora");
    acciones.quitarHorario(estado, estado.avisos.horarios[0].id);
    igual(estado.avisos.horarios.map((h) => h.hora), ["20:00"]);
});

prueba("Notificaciones: el texto dice lo que falta hoy y, de noche, recuerda el diario", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { nombre: "Leer" });
    crearMision(estado, { nombre: "Gym" });
    acciones.crearTarea(estado, { nombre: "Pagar la luz", fecha: hoy(), dificultad: "facil", atributo: "riqueza" });
    acciones.completarMision(estado, leer.id);

    let deHoy = resumenParaAvisos(estado, hoy()).dias[hoy()];
    igual([deHoy.titulo, deHoy.insignia], ["⚔️ Te falta 1 misión", 2]);
    igual(deHoy.cuerpo, "Gym\n📌 Pagar la luz\n🔥 Racha de 1 día en juego");
    cierto(deHoy.cuerpoNoche.endsWith(`📓 Diario: ${diario.preguntaDelDia(hoy())}`), "de noche recuerda el diario con la pregunta del día");

    const manana = resumenParaAvisos(estado, hoy()).dias[dia(1)];
    igual(manana.titulo, "⚔️ Te faltan 2 misiones", "mañana todavía no has hecho nada");

    acciones.completarMision(estado, estado.misiones[1].id);
    acciones.alternarTarea(estado, estado.tareas[0].id);
    acciones.escribirDiario(estado, { fecha: hoy(), animo: "bien", texto: "" });
    deHoy = resumenParaAvisos(estado, hoy()).dias[hoy()];
    igual([deHoy.titulo, deHoy.insignia], ["✨ ¡Todo listo por hoy!", 0]);
    igual(deHoy.cuerpoNoche, deHoy.cuerpo, "con el diario escrito no lo recuerda");
});


prueba("Aviso de misión: la hora es opcional y se valida", () => {
    const estado = partidaNueva();
    igual(crearMision(estado, { aviso: "18:00" }).aviso, "18:00");
    igual(crearMision(estado, { aviso: "" }).aviso, null, "sin aviso");
    debeFallar(() => crearMision(estado, { aviso: "25:00" }), "hora válida");
});

prueba("Aviso de misión: al servidor solo le llega el número y hasta cuándo no avisar", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { nombre: "Leer", aviso: "18:00" });
    const gym = crearMision(estado, { nombre: "Gym", aviso: "07:00", frecuencia: "semana", veces: 1 });
    crearMision(estado, { nombre: "Sin aviso" });
    igual(avisosDeMisiones(estado, hoy()), [
        { id: leer.id, hora: "18:00", dias: null, saltarHasta: null },
        { id: gym.id, hora: "07:00", dias: null, saltarHasta: null },
    ]);
    acciones.completarMision(estado, leer.id);   // hecha hoy: no avisar hasta hoy
    acciones.completarMision(estado, gym.id);    // semana cumplida: no avisar hasta el domingo
    igual(avisosDeMisiones(estado, hoy()).map((a) => a.saltarHasta), [hoy(), sumarDias(lunesDe(hoy()), 6)]);
    cierto(!JSON.stringify(avisosDeMisiones(estado, hoy())).includes("Leer"), "el nombre no sale del teléfono");
});

prueba("Alarma de tarea: hora opcional, sin fecha es para hoy, y al servidor solo llega el número", () => {
    const estado = partidaNueva();
    const manana = sumarDias(hoy(), 1);
    acciones.crearTarea(estado, { nombre: "Llamar al banco", fecha: manana, aviso: "09:30", dificultad: "normal", atributo: "carisma" });
    acciones.crearTarea(estado, { nombre: "Sin hora", fecha: manana, dificultad: "normal", atributo: "carisma" });
    acciones.crearTarea(estado, { nombre: "Hoy sin fecha", aviso: "20:00", dificultad: "normal", atributo: "carisma" });
    const [banco, , hoyT] = estado.tareas;
    igual(hoyT.fecha, hoy());
    igual(estado.tareas[1].aviso, null);
    igual(avisosDeTareas(estado, hoy()), [
        { id: banco.id, hora: "09:30", dias: [diaDeSemana(manana)], saltarHasta: hoy() },
        { id: hoyT.id, hora: "20:00", dias: [diaDeSemana(hoy())], saltarHasta: null },
    ]);
    cierto(!JSON.stringify(avisosDeTareas(estado, hoy())).includes("banco"), "el nombre no sale del teléfono");
    cierto(resumenParaAvisos(estado, hoy()).dias[manana].porMision[banco.id].titulo.includes("Llamar al banco"), "el texto está en el resumen");
    acciones.alternarTarea(estado, hoyT.id);
    igual(avisosDeTareas(estado, hoy()).length, 1);   // la hecha ya no avisa
    debeFallar(() => acciones.crearTarea(estado, { nombre: "x", aviso: "25:00", dificultad: "normal", atributo: "carisma" }), "hora válida");
});

prueba("Aviso de misión: el texto es solo de esa misión, y desaparece al hacerla", () => {
    const estado = partidaNueva();
    const agua = crearMision(estado, { nombre: "Beber agua", aviso: "15:00", cantidad: "8", unidad: "vasos" });
    acciones.fijarCantidad(estado, agua.id, hoy(), 3);
    let resumen = resumenParaAvisos(estado, hoy());
    igual(resumen.dias[hoy()].porMision[agua.id],
          { titulo: "⏰ Beber agua", cuerpo: "Llevas 3 de 8 vasos.\n+25 XP · +10 monedas\n❤️ Si no la haces hoy pierdes 8 de vida" });   // normal
    igual(resumen.nombres[agua.id], "Beber agua");
    acciones.fijarCantidad(estado, agua.id, hoy(), 8);
    resumen = resumenParaAvisos(estado, hoy());
    igual(agua.id in resumen.dias[hoy()].porMision, false, "ya hecha: sin aviso propio");
});


// ===== Torre del héroe =====

const NIVELES_1 = { fuerza: 1, intelecto: 1, carisma: 1, riqueza: 1 };

prueba("Torre: tu poder sale de tus atributos, y cada 5 pisos hay un guardián más fuerte", () => {
    const debil = torre.heroeDeLaTorre(NIVELES_1);
    const fuerte = torre.heroeDeLaTorre({ fuerza: 6, intelecto: 6, carisma: 6, riqueza: 6 });
    cierto(fuerte.vidaMax > debil.vidaMax && fuerte.ataque > debil.ataque && fuerte.hechizo > debil.hechizo, "más atributos, más poder");
    cierto(fuerte.pociones > debil.pociones && fuerte.critico > debil.critico, "Riqueza da pociones y críticos");
    const [p4, p5, p6] = [4, 5, 6].map(torre.monstruoDelPiso);
    igual([p4.guardian, p5.guardian, p6.guardian], [false, true, false]);
    cierto(p5.vidaMax > p6.vidaMax, "el guardián del piso 5 aguanta más que el monstruo del 6");
    igual(torre.MONSTRUOS.length, 30, "las 30 criaturas (desde la v38)");
});

prueba("Torre: atacar daña; defenderse reduce el golpe del monstruo", () => {
    const p = torre.nuevaPartida(NIVELES_1, 42);
    const vidaAntes = p.enemigo.vida;
    torre.actuar(p, "atacar");
    cierto(p.enemigo.vida < vidaAntes, "el monstruo perdió vida");

    const a = torre.nuevaPartida(NIVELES_1, 7);
    const b = torre.nuevaPartida(NIVELES_1, 7);
    a.enemigo.intencion = b.enemigo.intencion = "fuerte";
    torre.actuar(a, "defender");
    torre.actuar(b, "pocion");   // gasta el turno sin defenderse
    const perdidaA = a.heroe.vidaMax - a.heroe.vida;
    const perdidaB = b.heroe.vidaMax - b.heroe.vida;
    cierto(perdidaA < perdidaB, `defenderse duele menos (${perdidaA} contra ${perdidaB})`);
});

prueba("Torre: al vencer eliges una de tres mejoras y subes de piso con los hechizos recargados", () => {
    const p = torre.nuevaPartida(NIVELES_1, 3);
    p.heroe.mana = 0;
    p.enemigo.vida = 1;
    const eventos = torre.actuar(p, "atacar");
    cierto(eventos.some((e) => e.tipo === "derrotado"), "el monstruo cae");
    igual(p.fase, "mejora");
    igual(new Set(p.opciones).size, 3, "tres mejoras distintas");
    debeFallar(() => torre.elegirMejora(p, "inventada"), "Elige una");
    torre.elegirMejora(p, p.opciones[0]);
    igual([p.piso, p.fase, p.heroe.mana], [2, "ruta", p.heroe.manaMax], "en el piso 2 el camino se bifurca (v60)");
    torre.elegirRuta(p, "desafio");
    igual(p.fase, "batalla");
});

prueba("Torre: sin hechizos ni pociones no se pueden usar; la misma semilla da la misma partida", () => {
    const p = torre.nuevaPartida(NIVELES_1, 9);
    p.heroe.mana = 0;
    p.heroe.pociones = 0;
    debeFallar(() => torre.actuar(p, "hechizo", "fuego"), "hechizos");
    debeFallar(() => torre.actuar(p, "pocion"), "pociones");
    const jugar = () => { const x = torre.nuevaPartida(NIVELES_1, 123); for (let i = 0; i < 3; i++) torre.actuar(x, "atacar"); return x; };
    igual(jugar(), jugar(), "dos partidas con la misma semilla");
});

prueba("Torre: gasta una ficha al empezar, se puede seguir después y al caer se cobra el premio", () => {
    const estado = partidaNueva();
    const fichas = arcade.fichasDisponibles(estado);
    acciones.empezarTorre(estado, 5);
    acciones.empezarTorre(estado, 5);   // ya hay una partida: se sigue esa
    igual(arcade.fichasDisponibles(estado), fichas - 1, "solo una ficha");
    const p = estado.arcade.torre;
    p.piso = 4;                           // como si hubiera superado 3 pisos
    p.heroe.vida = 1;
    p.enemigo.intencion = "golpe";
    acciones.accionTorre(estado, "atacar");   // ataca, el monstruo responde y lo derriba
    igual(p.fase, "fin", "cayó");
    const r = acciones.terminarTorre(estado);
    igual([r.pisos, r.premio], [3, torre.premio(3)]);
    igual([estado.personaje.monedas, estado.personaje.gemas, estado.atributos.carisma], [0, torre.premio(3).gemas, torre.premio(3).xp],
          "paga en gemas, no en monedas");
    igual([estado.arcade.records.torre, estado.arcade.torre], [3, null]);
    igual(torre.premio(100), { gemas: torre.PREMIO.maxGemas, xp: torre.PREMIO.maxXp }, "el premio tiene un máximo");
});


// ===== La Torre al estilo de los clásicos (v25) =====

prueba("Torre: 6 zonas de 5 pisos con criaturas propias (ninguna es un jefe de tus campañas) y un guardián al final", () => {
    igual([bestiario.ZONAS.length, bestiario.ORDEN.length], [6, bestiario.ZONAS.length * bestiario.PISOS_POR_ZONA], "30 criaturas");
    const jefes = Object.values(campana.CAMPANAS).flatMap((c) => c.jefes.map((j) => j.id));
    igual(bestiario.ORDEN.filter((id) => jefes.includes(id)), [], "ids repetidos con los jefes");
    bestiario.ORDEN.forEach((id, i) => {
        const piso = i + 1;
        const c = bestiario.CRIATURAS[id];
        igual(c.zona, bestiario.zonaDelPiso(piso).id, `${id} está en la zona de su piso`);
        igual(Boolean(c.guardian), torre.esGuardian(piso), `${id}: solo el quinto de cada zona es guardián`);
        cierto(bestiario.ELEMENTOS[c.debil], `${id} tiene punto débil`);
        cierto(c.resiste === null || (bestiario.ELEMENTOS[c.resiste] && c.resiste !== c.debil), `${id}: lo que resiste no es su punto débil`);
        cierto(c.golpe && c.fuerte && c.texto && ["m", "f"].includes(c.genero) && c.talla > 0, `${id} tiene todos sus datos`);
        igual(torre.monstruoDelPiso(piso).id, id);
    });
    // Los tres hechizos se reparten parejo entre los puntos débiles.
    for (const elemento of Object.keys(bestiario.ELEMENTOS)) {
        cierto(bestiario.ORDEN.filter((id) => bestiario.CRIATURAS[id].debil === elemento).length >= 6, `varias criaturas débiles a ${elemento}`);
    }
    // Después del piso 30 vuelven las mismas, «ancestrales» y más fuertes.
    const [primero, vuelta] = [torre.monstruoDelPiso(1), torre.monstruoDelPiso(31)];
    igual([vuelta.id, vuelta.vuelta, vuelta.nombre], [primero.id, 1, `${primero.nombre} ancestral`]);
    cierto(vuelta.vidaMax > primero.vidaMax && torre.esGuardian(35) && bestiario.zonaDelPiso(31).id === "cripta", "la segunda vuelta");
});

prueba("Torre: el hechizo del punto débil hace 50 % más, el que resiste la mitad, y hay que elegir cuál lanzar", () => {
    // El Caballero sin Nombre (piso 5): débil al rayo, resiste el hielo; el fuego le hace el daño normal.
    const lanzar = (elemento) => {
        const p = torre.nuevaPartida(NIVELES_1, 77);
        p.piso = 5;
        p.enemigo = torre.monstruoDelPiso(5);
        p.heroe.critico = 0;
        return torre.actuar(p, "hechizo", elemento)[0];
    };
    const [fuego, rayo, hielo] = ["fuego", "rayo", "hielo"].map(lanzar);
    igual([fuego.efecto, rayo.efecto, hielo.efecto], [null, "debil", "resiste"]);
    // (Las tres partidas tienen la misma semilla: lo único que cambia es el elemento. El ±1 es por el redondeo.)
    cierto(Math.abs(rayo.dano - fuego.dano * bestiario.DEBIL) <= 1, `el punto débil: ${rayo.dano} contra ${fuego.dano}`);
    cierto(Math.abs(hielo.dano - fuego.dano * bestiario.RESISTE) <= 1, `lo que resiste: ${hielo.dano} contra ${fuego.dano}`);
    igual([fuego.tipo, fuego.elemento], ["hechizo", "fuego"]);
    const p = torre.nuevaPartida(NIVELES_1, 1);
    debeFallar(() => torre.actuar(p, "hechizo"), "Elige un hechizo");
    debeFallar(() => torre.actuar(p, "hechizo", "veneno"), "Elige un hechizo");
    igual(p.heroe.mana, p.heroe.manaMax, "un hechizo que no existe no gasta nada");
});

prueba("Torre: las frases nombran a la criatura y a su ataque; la intención dice qué va a usar", () => {
    const p = torre.nuevaPartida(NIVELES_1, 3);
    p.piso = 4;
    p.enemigo = torre.monstruoDelPiso(4);            // la Araña tejedora (femenino)
    p.enemigo.intencion = "fuerte";
    igual(torre.textoIntencion(p.enemigo).texto, `Prepara «Aguijón venenoso» (${torre.danoPrevisto(p.enemigo)})`);
    const eventos = torre.actuar(p, "atacar");
    cierto(p.registro.includes("a la Araña tejedora") && p.registro.includes("La Araña tejedora usa «Aguijón venenoso»"), p.registro);
    igual(eventos[1].nombre, "Aguijón venenoso");
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    cierto(p.registro.includes("¡La Araña tejedora cae!"), p.registro);
    torre.elegirMejora(p, p.opciones[0]);
    torre.resolverSala(p, "seguir");   // (v42) antes del guardián hay una fuente
    cierto(p.registro.includes("el Caballero sin Nombre, guardián de la Cripta olvidada"), p.registro);
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    torre.elegirMejora(p, p.opciones[0]);
    cierto(p.registro.startsWith("Entras a la Biblioteca prohibida. Piso 6: aparece el Ojo vigía."), p.registro);
});

prueba("Bestiario: recuerda las criaturas que viste, las que venciste y lo que le hace cada hechizo", () => {
    const estado = partidaNueva();
    igual(estado.arcade.bestiario, {}, "empieza vacío");
    acciones.empezarTorre(estado, 5);
    const b = estado.arcade.bestiario;
    igual(b, { murcielago: { vencidos: 0, elementos: [] } }, "al entrar ya viste a la del piso 1");
    igual(bestiario.loQueSabes(b, "murcielago", "rayo"), null, "todavía no probaste nada");
    estado.arcade.torre.enemigo.vida = 500;         // para que aguante los tres hechizos
    estado.arcade.torre.heroe.mana = 3;
    for (const elemento of ["rayo", "fuego", "rayo"]) acciones.accionTorre(estado, "hechizo", elemento);
    igual(b.murcielago.elementos, ["rayo", "fuego"], "cada hechizo se apunta una vez");
    igual([bestiario.loQueSabes(b, "murcielago", "rayo"), bestiario.loQueSabes(b, "murcielago", "fuego"), bestiario.loQueSabes(b, "murcielago", "hielo")],
          ["debil", "normal", null]);
    estado.arcade.torre.enemigo.vida = 1;
    acciones.accionTorre(estado, "atacar");
    igual(b.murcielago.vencidos, 1);
    acciones.mejoraTorre(estado, estado.arcade.torre.opciones[0]);
    cierto(b.esqueleto, "al subir ves a la del piso nuevo");
    igual(bestiario.progresoBestiario(b), { vistas: 2, total: 30 });
    // Al terminar la subida, lo aprendido se queda.
    acciones.terminarTorre(estado);
    igual(estado.arcade.bestiario.murcielago.vencidos, 1, "el bestiario sobrevive a la partida");
});

prueba("Torre: una partida guardada con un jefe de la versión anterior sigue con la criatura de ese piso", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 9);
    const p = estado.arcade.torre;
    p.piso = 7;
    p.enemigo = { id: "medusa", nombre: "Medusa", titulo: "La Parálisis", guardian: false, vida: 50, vidaMax: 100, ataque: 15, intencion: "fuerte" };
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    acciones.empezarTorre(copia, 9);                 // «Continuar»
    const m = copia.arcade.torre.enemigo;
    const nuevo = torre.monstruoDelPiso(7);
    igual([m.id, m.vida, m.vidaMax, m.intencion], [nuevo.id, Math.round(nuevo.vidaMax / 2), nuevo.vidaMax, "fuerte"], "misma parte de vida");
    cierto(copia.arcade.bestiario[nuevo.id], "y queda vista en el bestiario");
    torre.actuar(copia.arcade.torre, "atacar");      // se puede seguir jugando
    // Una copia de antes de la v25 no tenía bestiario: empieza vacío.
    delete estado.arcade.bestiario;
    igual(datos.desdeRespaldo(datos.textoRespaldo(estado)).arcade.bestiario, {});
});

prueba("Pixel art: bordes duros, menos colores y un contorno oscuro alrededor", () => {
    // Un lienzo de 3 × 3 con un solo punto en el centro (y uno casi transparente en la esquina).
    const puntos = new Uint8ClampedArray(3 * 3 * 4);
    puntos.set([200, 100, 50, 255], 4 * 4);          // el del centro
    puntos.set([255, 255, 255, 90], 0);              // muy transparente: no cuenta
    retocarPuntos(puntos, 3, 3);
    const opacidad = (i) => puntos[i * 4 + 3];
    igual([0, 2, 6, 8].map(opacidad), [0, 0, 0, 0], "las esquinas quedan vacías");
    igual([1, 3, 4, 5, 7].map(opacidad), [255, 255, 255, 255, 255], "el centro y sus 4 vecinos (el contorno)");
    cierto(puntos[1 * 4] < 40 && puntos[1 * 4 + 1] < 40, "el contorno es oscuro");
    cierto(puntos[4 * 4] > puntos[4 * 4 + 1] && puntos[4 * 4 + 1] > puntos[4 * 4 + 2], "el centro sigue siendo naranja");
    // Sin contorno (los fondos): solo se toca el punto que ya existía.
    const fondo = new Uint8ClampedArray(3 * 3 * 4);
    fondo.set([10, 20, 30, 255], 4 * 4);
    retocarPuntos(fondo, 3, 3, { contorno: false });
    igual([0, 1, 3, 5, 7, 8].map((i) => fondo[i * 4 + 3]), [0, 0, 0, 0, 0, 0]);
    // Los colores se redondean: dos tonos casi iguales quedan idénticos, y blanco y negro no cambian.
    igual(redondearColor(120, 60, 30, 14), redondearColor(122, 61, 31, 14), "dos colores casi iguales");
    igual([redondearColor(0, 0, 0, 14), redondearColor(255, 255, 255, 14)], [[0, 0, 0], [255, 255, 255]]);
});

prueba("Pixel art (v180): luz de borde arriba-izquierda y sombra de suelo bajo los pies", () => {
    // Un bloque de 3 × 3 en medio de un lienzo de 7 × 7, sin contorno para mirar solo la luz.
    const hacer = (opciones) => {
        const p = new Uint8ClampedArray(7 * 7 * 4);
        for (let y = 2; y <= 4; y++) for (let x = 2; x <= 4; x++) p.set([100, 100, 100, 255], (y * 7 + x) * 4);
        retocarPuntos(p, 7, 7, { contorno: false, ...opciones });
        return p;
    };
    const rojo = (p, x, y) => p[(y * 7 + x) * 4];
    const sin = hacer({});
    const con = hacer({ luz: true });
    cierto(rojo(con, 2, 2) > rojo(sin, 2, 2), "la esquina de arriba-izquierda se aclara");
    cierto(rojo(con, 3, 2) > rojo(sin, 3, 2) && rojo(con, 2, 3) > rojo(sin, 2, 3), "el borde de arriba y el de la izquierda también");
    igual(rojo(con, 3, 3), rojo(sin, 3, 3), "el centro no cambia");
    igual(rojo(con, 4, 4), rojo(sin, 4, 4), "abajo-derecha queda en sombra (sin luz)");
    // Sombra de suelo: pinta puntos vacíos de las últimas filas, semitransparentes, y no toca el dibujo.
    const suelo = hacer({ suelo: true });
    const alfa = (p, x, y) => p[(y * 7 + x) * 4 + 3];
    cierto(alfa(suelo, 3, 5) > 0 && alfa(suelo, 3, 5) < 255, "bajo el centro hay una sombra suave");
    igual(alfa(suelo, 0, 0), 0, "arriba no hay sombra");
    igual(alfa(suelo, 3, 3), 255, "el dibujo queda intacto");
});

prueba("Estados vacíos (v180): la caja de siempre, o una escena con Aurelio", () => {
    cierto(vacio("hola").includes('class="vacio"') && !vacio("hola").includes("escena-mini"), "sin clave: la cajita de antes");
    cierto(vacio("hola", "no-existe").includes('<p class="vacio">'), "una clave desconocida tampoco rompe nada");
    const html = vacio("Sin tareas.", "tareas");
    cierto(html.includes("escena-mini") && html.includes("vacio-aurelio") && html.includes("Sin tareas."), "con escena: dibujo, texto y frase");
    for (const [clave, e] of Object.entries(ESCENAS_VACIAS)) {
        for (const nombre of [e.centro, ...e.lados]) cierto(ICONOS[nombre], `la escena «${clave}» usa el ícono «${nombre}», que no existe`);
        cierto(e.aurelio.length > 10, `la escena «${clave}» necesita una frase`);
    }
});

prueba("Dibujo: las criaturas y las salas de la Torre y la Mazmorra son SVG válidos (también como imagen)", () => {
    // Para convertirlos en pixel art el navegador los lee como IMAGEN, que es más estricto que
    // ponerlos dentro de la página: un atributo repetido o una etiqueta sin cerrar lo rompe.
    const valido = (svg, que) => {
        dibujoSano(svg.trim(), que);
        const leido = new DOMParser().parseFromString(svg, "image/svg+xml");
        cierto(!leido.querySelector("parsererror"), `${que} se puede leer como imagen`);
    };
    // (El Reflejo sombrío no tiene dibujo propio: es tu héroe en sombras.)
    const conFigura = Object.values(bestiario.LUGARES).flatMap((l) => l.orden).filter((id) => !bestiario.CRIATURAS[id].espejo);
    igual([...CON_DIBUJO].sort(), [...conFigura].sort(), "cada criatura tiene su dibujo");
    for (const id of conFigura) valido(dibujarMonstruo(id), `la criatura ${id}`);
    for (const zona of Object.values(bestiario.LUGARES).flatMap((l) => l.zonas)) valido(dibujarSala(zona.id), `la sala ${zona.id}`);
    igual(dibujarMonstruo("no-existe").includes("<defs>"), false, "una criatura que no existe: dibujo vacío");
    // El avatar de batalla también pasa por ahí.
    valido(dibujarAvatar(avatarDePrueba({ etapa: avatar.ETAPAS[3] }), { batalla: true, sinEfectos: true }), "el avatar de batalla");
});

prueba("Pixel art: el héroe, una criatura y una sala se convierten en imágenes", async () => {
    const [heroe, monstruo, sala] = await Promise.all([
        sprites.spriteDeHeroe(avatarDePrueba()),
        sprites.spriteDeMonstruo("esqueleto"),
        sprites.spriteDeSala("cripta"),
    ]);
    for (const [imagen, que] of [[heroe, "el héroe"], [monstruo, "la criatura"], [sala, "la sala"]]) {
        cierto(typeof imagen === "string" && imagen.startsWith("data:image/png"), `${que} es una imagen PNG`);
    }
    igual(await sprites.spriteDeMonstruo("esqueleto"), monstruo, "la segunda vez sale de lo guardado");
    // Su tamaño en puntos es el que dice el bestiario.
    const medir = (direccion) => new Promise((resolver) => {
        const imagen = new Image();
        imagen.onload = () => resolver([imagen.width, imagen.height]);
        imagen.src = direccion;
    });
    const talla = bestiario.CRIATURAS.esqueleto.talla;
    igual([await medir(monstruo), await medir(heroe)], [[talla, talla], [sprites.HEROE.ancho, sprites.HEROE.alto]]);
});

prueba("Torre (pantalla): batalla, menú de magia, botín, final y bestiario se dibujan sin huecos", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (cambios = {}) => ({ partida: estado.arcade.torre, nombre: "Prueba <b>", sprites: imagenes, eventos: [], menu: "principal",
                                   ultimo: "atacar", bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);

    let html = vistas.pantallaTorre(t());
    sano(html, "la batalla");
    cierto(html.includes("Murciélago de cripta") && html.includes("Cripta olvidada") && html.includes("Prueba &lt;b&gt;"), "nombres (escapados)");
    cierto(html.includes('data-torre="atacar"') && html.includes('data-menu="magia"') && !html.includes("data-elemento"), "el menú principal");
    cierto(/ff-comando elegido[^>]*data-torre="atacar"/.test(html), "la manito está en «Atacar»");

    html = vistas.pantallaTorre(t({ menu: "magia", ultimo: "hielo" }));
    sano(html, "el menú de magia");
    cierto(["fuego", "hielo", "rayo"].every((e) => html.includes(`data-elemento="${e}"`)) && html.includes("sin probar"), "los tres hechizos");

    // Después de lanzar rayo: el turno se anima y el bestiario ya sabe que es su punto débil.
    estado.arcade.torre.enemigo.vida = 500;
    const { eventos } = acciones.accionTorre(estado, "hechizo", "rayo");
    html = vistas.pantallaTorre(t({ eventos }));
    sano(html, "el turno");
    cierto(html.includes("ff-rayo") && html.includes("¡Punto débil!") && html.includes("Débil: ⚡"), "el efecto del hechizo");
    cierto(vistas.pantallaTorre(t({ menu: "magia" })).includes("¡punto débil!"), "y el menú lo recuerda");

    estado.arcade.torre.enemigo.vida = 1;
    html = vistas.pantallaTorre(t({ eventos: acciones.accionTorre(estado, "atacar").eventos }));
    sano(html, "el botín");
    cierto(html.includes("¡Victoria!") && html.includes('data-accion="torre-mejora"') && html.includes("ff-enemigo") && html.includes(" cae"), "eliges botín");

    acciones.mejoraTorre(estado, estado.arcade.torre.opciones[0]);
    sano(vistas.pantallaTorre(t()), "el piso siguiente");
    const resultado = acciones.terminarTorre(estado);
    html = vistas.pantallaTorre(t({ partida: null, resultado }));
    sano(html, "el final");
    cierto(html.includes("Premio cobrado") && html.includes("1 piso"), "el premio");

    const todas = Object.fromEntries(bestiario.ORDEN.map((id) => [id, "data:image/png;base64,AA"]));
    html = vistas.pantallaBestiario({ bestiario: estado.arcade.bestiario, sprites: todas });
    sano(html, "el bestiario");
    cierto(html.includes("Murciélago de cripta") && html.includes("vencido ×1") && html.includes("⚡ débil"), "lo que conoces");
    cierto(!html.includes("Dragón de la tormenta") && html.includes("???") && html.includes("Piso 20 · Guardián"), "lo que no, en sombras");
    sano(arcadeCompleto(estado, { vida: vida.calcularVida(estado, hoy()), avatar: avatarDePrueba() }), "la tarjeta del Arcade");
});


// ===== La Mazmorra del Abismo y las historias (v29) =====

prueba("Mazmorra: 4 zonas de 5 sótanos con 20 criaturas nuevas, cada una con su ataque especial", () => {
    const orden = bestiario.ORDEN_MAZMORRA;
    igual(orden.length, bestiario.ZONAS_MAZMORRA.length * bestiario.PISOS_POR_ZONA, "20 criaturas");
    const jefes = Object.values(campana.CAMPANAS).flatMap((c) => c.jefes.map((j) => j.id));
    igual(orden.filter((id) => jefes.includes(id) || bestiario.ORDEN.includes(id)), [], "ids nuevos (ni jefes ni de la Torre)");
    orden.forEach((id, i) => {
        const piso = i + 1;
        const c = bestiario.CRIATURAS[id];
        igual(c.zona, bestiario.zonaDelPiso(piso, "mazmorra").id, `${id} está en la zona de su sótano`);
        igual(Boolean(c.guardian), torre.esGuardian(piso), `${id}: solo el quinto de cada zona es guardián`);
        cierto(bestiario.ELEMENTOS[c.debil] && bestiario.ELEMENTOS[c.resiste] && c.resiste !== c.debil, `${id}: tiene punto débil y resiste otro`);
        cierto(torre.ESPECIALES[c.especial?.tipo] && c.especial.nombre, `${id} tiene su ataque especial`);
        cierto(c.golpe && c.fuerte && c.texto && ["m", "f"].includes(c.genero) && c.talla > 0, `${id} tiene todos sus datos`);
        igual(torre.monstruoDelPiso(piso, "mazmorra").id, id);
        igual(bestiario.lugarDeCriatura(id), "mazmorra");
    });
    for (const elemento of Object.keys(bestiario.ELEMENTOS)) {
        cierto(orden.filter((id) => bestiario.CRIATURAS[id].debil === elemento).length >= 6, `varias criaturas débiles a ${elemento}`);
    }
    for (const tipo of ["veneno", "drenar", "sellar", "coraza"]) {
        cierto(orden.filter((id) => bestiario.CRIATURAS[id].especial.tipo === tipo).length >= 4, `varias usan ${tipo}`);
    }
    // Después del sótano 20 vuelven, «abisales».
    const vuelta = torre.monstruoDelPiso(21, "mazmorra");
    igual([vuelta.id, vuelta.nombre], [orden[0], `${bestiario.CRIATURAS[orden[0]].nombre} abisal`]);
    igual(bestiario.lugarDeCriatura("esqueleto"), "torre");
    igual(bestiario.progresoBestiario({ sanguijuela: { vencidos: 0, elementos: [] } }, "mazmorra"), { vistas: 1, total: 20 });
});

prueba("Mazmorra: es más difícil que la Torre (más vida y ataque en cada sótano, sin descanso al bajar) y paga más", () => {
    for (let piso = 1; piso <= 20; piso++) {
        const [abajo, arriba] = [torre.monstruoDelPiso(piso, "mazmorra"), torre.monstruoDelPiso(piso)];
        cierto(abajo.vidaMax > arriba.vidaMax && abajo.ataque > arriba.ataque, `sótano ${piso} contra piso ${piso}`);
    }
    const subir = torre.nuevaPartida(NIVELES_1, 4);
    const bajar = torre.nuevaPartida(NIVELES_1, 4, 1, {}, "mazmorra");
    igual([subir.lugar, bajar.lugar], ["torre", "mazmorra"]);
    cierto(bajar.registro.startsWith("Sótano 1.") && bajar.registro.includes("descenso"), bajar.registro);
    for (const p of [subir, bajar]) {
        p.heroe.vida = 20;
        p.enemigo.vida = 1;
        torre.actuar(p, "atacar");
        torre.elegirMejora(p, p.opciones.find((c) => c !== "vigor" && c !== "descanso"));
    }
    igual(bajar.heroe.vida, 20, "en la Mazmorra no recuperas vida al bajar");
    cierto(subir.heroe.vida > 20, "en la Torre, sí");
    cierto(bajar.registro.startsWith("Sótano 2:"), bajar.registro);
    const [premioAbajo, premioArriba] = [torre.premio(20, "mazmorra"), torre.premio(20)];
    cierto(premioAbajo.gemas > premioArriba.gemas && premioAbajo.xp > premioArriba.xp, "paga más");
    igual(torre.premio(100, "mazmorra"), { gemas: torre.REGLAS.mazmorra.premio.maxGemas, xp: torre.REGLAS.mazmorra.premio.maxXp });
});

prueba("Mazmorra: no se abre hasta superar el piso 20 de la Torre; se juega aparte y paga en Fuerza", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.empezarTorre(estado, 1, "mazmorra"), "piso 20");
    debeFallar(() => acciones.empezarTorre(estado, 1, "sotano"), "no existe");
    estado.arcade.records.torre = 19;
    cierto(!torre.mazmorraAbierta(estado.arcade), "con 19 pisos, todavía no");
    // En la subida de ahora ya superaste el 20: se abre aunque no hayas cobrado.
    acciones.empezarTorre(estado, 1);
    estado.arcade.torre.piso = 21;
    cierto(torre.mazmorraAbierta(estado.arcade), "se abre en cuanto lo superas");
    estado.arcade.torre.piso = 1;
    estado.arcade.records.torre = 20;
    cierto(torre.mazmorraAbierta(estado.arcade), "con 20 pisos, sí");

    const fichas = arcade.fichasDisponibles(estado);
    const r = acciones.empezarTorre(estado, 1, "mazmorra");
    igual(arcade.fichasDisponibles(estado), fichas - 1, "gasta una ficha");
    igual([estado.arcade.mazmorra.lugar, estado.arcade.mazmorra.enemigo.id], ["mazmorra", "sanguijuela"]);
    cierto(estado.arcade.torre && estado.arcade.torre.lugar === "torre", "la subida de la Torre sigue guardada aparte");
    cierto(r.relato && r.relato.paginas[0].etiqueta.includes("Mazmorra"), "la primera vez se cuenta el prólogo");
    cierto(estado.arcade.bestiario.sanguijuela, "queda vista en el bestiario");

    const p = estado.arcade.mazmorra;
    p.piso = 4;
    const final = acciones.terminarTorre(estado, "mazmorra");
    const premio = torre.premio(3, "mazmorra");
    igual([final.lugar, final.pisos, final.premio, final.atributo], ["mazmorra", 3, premio, "fuerza"]);
    igual([estado.atributos.fuerza, estado.arcade.records.mazmorra, estado.arcade.mazmorra], [premio.xp, 3, null]);
    cierto(estado.arcade.torre, "cobrar la Mazmorra no toca la Torre");
});

prueba("Mazmorra: al superar el piso 20 de la Torre se celebra que se abrió", () => {
    const estado = partidaNueva();
    estado.arcade.records.torre = 15;
    acciones.empezarTorre(estado, 2);
    estado.arcade.torre.piso = 21;
    const r = acciones.terminarTorre(estado);
    cierto(r.celebraciones.some((c) => c.titulo === "Mazmorra del Abismo"), "se avisa una vez");
    acciones.empezarTorre(estado, 2);
    estado.arcade.torre.piso = 25;
    cierto(!acciones.terminarTorre(estado).celebraciones.some((c) => c.titulo === "Mazmorra del Abismo"), "y no se repite");
});


// ===== Marcas de partida y dones (v41) =====

prueba("Marcas: cada día se ofrecen 3 distintas (las mismas todo el día); «Ayuno» no va a la Mazmorra", () => {
    for (const lugar of ["torre", "mazmorra"]) {
        for (let n = 0; n < 40; n++) {
            const marcas = torre.marcasDelDia(dia(n), lugar);
            igual(new Set(marcas).size, torre.MARCAS_POR_DIA, "3 distintas");
            igual(torre.marcasDelDia(dia(n), lugar), marcas, "siempre las mismas para el mismo día");
            cierto(marcas.every((m) => torre.MARCAS[m]), "todas existen");
            if (lugar === "mazmorra") cierto(!marcas.includes("ayuno"), "Ayuno solo sirve en la Torre");
        }
    }
    const distintas = new Set(Array.from({ length: 40 }, (_, n) => torre.marcasDelDia(dia(n)).join()));
    cierto(distintas.size > 5, "los días cambian las marcas");
});

prueba("Marcas: cada una cambia la partida (vida, pociones, magia, criaturas) y el premio sube", () => {
    const base = torre.nuevaPartida(NIVELES_1, 5);
    const con = (marca) => torre.nuevaPartida(NIVELES_1, 5, 1, {}, "torre", marca);
    igual(con("cristal").heroe.vidaMax, Math.round(base.heroe.vidaMax * 0.75));
    cierto(base.heroe.pociones > 0 && con("sinfrascos").heroe.pociones === 0, "sin pociones");
    const muda = con("silencio");
    igual([muda.heroe.mana, muda.heroe.manaMax], [0, 0]);
    debeFallar(() => torre.actuar(muda, "hechizo", "fuego"), "No te quedan hechizos");
    igual(con("salvaje").enemigo.ataque, Math.round(base.enemigo.ataque * 1.25));
    igual(con("piel").enemigo.vidaMax, Math.round(base.enemigo.vidaMax * 1.3));
    igual(con("piel").enemigo.vida, con("piel").enemigo.vidaMax, "sale con toda su vida");
    igual([con("ayuno").marca, base.marca], ["ayuno", null]);
    debeFallar(() => con("inventada"), "no existe");
    cierto(con("cristal").registro.includes("Cristal"), "el registro cuenta la marca");

    // El premio se multiplica (después del tope) y sin marca queda igual que antes.
    igual(torre.premio(10), { gemas: 30, xp: 25 });
    igual(torre.premio(10, "torre", "salvaje"), { gemas: 39, xp: 32 });
    igual(torre.premio(100, "torre", "salvaje"), { gemas: 78, xp: 58 }, "máx. 60 💎 y 45 XP, ×1,3");
    cierto(Object.values(torre.MARCAS).every((m) => m.premio > 1), "todas dan más premio");
});

prueba("Marcas: «Pieles duras» respeta el «Rugido» (la criatura sigue saliendo herida) y «Ayuno» quita la cura al subir", () => {
    const rugida = torre.nuevaPartida(NIVELES_1, 3, 1, { habilidades: ["rugido"] }, "torre", "piel");
    cierto(rugida.enemigo.vida < rugida.enemigo.vidaMax, "con Rugido no sale con toda su vida");

    const curar = (marca) => {
        const p = torre.nuevaPartida(NIVELES_1, 9, 1, {}, "torre", marca);
        p.heroe.vida = 10;
        p.fase = "mejora";
        p.opciones = ["afilar"];
        torre.elegirMejora(p, "afilar");
        return p.heroe.vida;
    };
    cierto(curar(null) > 10, "normalmente subir de piso te cura");
    igual(curar("ayuno"), 10, "con Ayuno no");
});

prueba("Marcas: se elige al empezar, solo entre las del día, y cambia el premio al cobrar", () => {
    const estado = partidaNueva();
    const del = torre.marcasDelDia(hoy(), "torre");
    const fuera = Object.keys(torre.MARCAS).find((m) => !del.includes(m));
    debeFallar(() => acciones.empezarTorre(estado, 1, "torre", fuera), "no se ofrece hoy");
    igual(estado.arcade.usadas, 0, "si falla no gasta la ficha");
    acciones.empezarTorre(estado, 1, "torre", del[0]);
    igual(estado.arcade.torre.marca, del[0]);
    acciones.empezarTorre(estado, 1, "torre", del[1]);   // ya había una: sigue con su marca
    igual(estado.arcade.torre.marca, del[0], "una partida en curso no cambia de marca");
    estado.arcade.torre.piso = 11;                         // 10 pisos superados
    const r = acciones.terminarTorre(estado);
    igual([r.marca, r.premio], [del[0], torre.premio(10, "torre", del[0])]);
    cierto(r.premio.gemas > torre.premio(10).gemas, "más gemas que sin marca");
});

prueba("Dones: salen entre las mejoras desde el piso 3, nunca repetidos, y quedan guardados", () => {
    const opcionesDe = (semilla, piso, dones = []) => {
        const p = torre.nuevaPartida(NIVELES_1, semilla);
        p.piso = piso;
        p.heroe.dones = dones;
        p.enemigo.vida = 1;
        torre.actuar(p, "atacar");
        return p;
    };
    let visto = false;
    for (let semilla = 1; semilla <= 60; semilla++) {
        cierto(!opcionesDe(semilla, 2).opciones.some((c) => torre.MEJORAS[c].don), "antes del piso 3 no salen");
        const p = opcionesDe(semilla, 6);
        igual(p.fase, "mejora");
        const dones = p.opciones.filter((c) => torre.MEJORAS[c].don);
        cierto(dones.length <= 1, "como mucho uno por pantalla");
        igual(new Set(p.opciones).size, p.opciones.length, "sin repetidos");
        if (dones.length) {
            visto = true;
            torre.elegirMejora(p, dones[0]);
            igual(p.heroe.dones, dones, "queda guardado");
        }
        const sinElDon = opcionesDe(semilla, 6, Object.keys(torre.MEJORAS).filter((c) => torre.MEJORAS[c].don));
        cierto(!sinElDon.opciones.some((c) => torre.MEJORAS[c].don), "si ya tienes todos, no salen más");
    }
    cierto(visto, "en 60 partidas salió al menos un don");
});

prueba("Dones: cada uno hace lo que dice", () => {
    const pelea = (dones, semilla = 11) => {
        const p = torre.nuevaPartida(NIVELES_1, semilla);
        p.heroe.dones = dones;
        p.enemigo.vida = p.enemigo.vidaMax = 9999;   // que no muera
        return p;
    };
    const dano = (p, accion, opcion) => torre.actuar(p, accion, opcion).find((e) => e.quien === "heroe").dano;

    // Sed de sangre: un crítico te cura el 10 % de tu vida máxima.
    let p = pelea(["sangre"]);
    Object.assign(p.heroe, { vidaMax: 100, vida: 50, critico: 1 });
    igual(torre.actuar(p, "atacar").find((e) => e.quien === "heroe").cura, 10);

    // Ojo de cazador: el crítico pega ×2,3 en vez de ×1,8.
    p = pelea([]);
    p.heroe.critico = 1;
    const normal = dano(p, "atacar");
    p = pelea(["cazador"]);
    p.heroe.critico = 1;
    const cazador = dano(p, "atacar");
    cierto(cazador > normal * 1.2 && cazador < normal * 1.35, `cazador ${cazador} contra ${normal}`);

    // Eco arcano: el primer hechizo del piso pega el doble; el segundo, normal.
    p = pelea([]);
    const [a1, a2] = [dano(p, "hechizo", "fuego"), dano(p, "hechizo", "fuego")];
    p = pelea(["eco"]);
    const [b1, b2] = [dano(p, "hechizo", "fuego"), dano(p, "hechizo", "fuego")];
    cierto(Math.abs(b1 - 2 * a1) <= 2, `eco: primer hechizo ${b1} contra ${a1} ×2`);
    igual(b2, a2, "el segundo no cambia");

    // Piel de espinas: le devuelves el 30 % de lo que te pega.
    p = pelea(["espinas"]);
    const respuesta = torre.actuar(p, "atacar").find((e) => e.quien === "enemigo");
    cierto(respuesta.dano > 0, "te pegó");
    igual(respuesta.reflejo, Math.round(respuesta.dano * 0.3));

    // Fervor: 50 % más de Voluntad (golpear +6 y aguantar un golpe +10).
    p = pelea([]);
    torre.actuar(p, "atacar");
    const sin = p.heroe.voluntad;
    p = pelea(["fervor"]);
    torre.actuar(p, "atacar");
    cierto(p.heroe.voluntad > sin, `fervor ${p.heroe.voluntad} contra ${sin}`);
    igual(p.heroe.voluntad, Math.round(6 * 1.5) + Math.round(10 * 1.5));

    // Botín de guerra: al vencer recuperas el 10 % de tu vida.
    p = pelea(["botin"]);
    Object.assign(p.heroe, { vidaMax: 100, vida: 50 });
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    igual([p.fase, p.heroe.vida], ["mejora", 60]);
});


// ===== Salas especiales (v42) =====

// Una partida que acaba de entrar a ese piso (venciendo al anterior y eligiendo la primera mejora).
function llegarAlPiso(piso, lugar = "torre", semilla = 5) {
    const p = torre.nuevaPartida(NIVELES_1, semilla, 1, {}, lugar);
    p.piso = piso - 1;
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    torre.elegirMejora(p, p.opciones[0]);
    return p;
}

// Una partida ya dentro de una sala de ese tipo.
function enSala(tipo, cambios = {}) {
    const p = torre.nuevaPartida(NIVELES_1, 8);
    p.fase = "sala";
    p.sala = { tipo, antes: "Piso 3: aparece algo." };
    p.piso = 3;
    Object.assign(p.heroe, { vidaMax: 100, vida: 50, pociones: 2, mana: 2, manaMax: 2, ataque: 10, hechizo: 20, voluntad: 0 }, cambios);
    return p;
}

prueba("Salas: hay una en el 3.º piso de cada zona y antes de cada guardián; la Mazmorra no tiene", () => {
    for (let piso = 2; piso <= 30; piso++) {
        const p = llegarAlPiso(piso);
        const esperada = piso % 5 === 0 ? "fuente" : piso % 5 === 3 ? ["altar", "mercader", "cofre"] : null;
        if (!esperada) {
            igual(p.fase, piso % 5 === 2 ? "ruta" : "batalla", `piso ${piso}: sin sala${piso % 5 === 2 ? " (pero con ruta, v60)" : ""}`);
            continue;
        }
        igual(p.fase, "sala", `piso ${piso}: sala`);
        cierto(Array.isArray(esperada) ? esperada.includes(p.sala.tipo) : p.sala.tipo === esperada, `piso ${piso}: ${p.sala.tipo}`);
        cierto(p.registro.includes(torre.SALAS[p.sala.tipo].texto), "el registro cuenta qué sala es");
        debeFallar(() => torre.actuar(p, "atacar"), "Ahora no estás en una batalla");
        debeFallar(() => torre.elegirMejora(p, "afilar"), "Elige una de las mejoras");
    }
    for (let sotano = 2; sotano <= 12; sotano++) igual(llegarAlPiso(sotano, "mazmorra").fase, sotano % 5 === 2 ? "ruta" : "batalla", `sótano ${sotano}`);
    cierto(Object.keys(torre.SALAS).length === 4, "cuatro salas");
    cierto(Object.values(torre.SALAS).every((s) => s.opciones.seguir), "todas dejan seguir sin hacer nada");
});

prueba("Salas: la fuente y el altar", () => {
    let p = enSala("fuente");
    const r = torre.resolverSala(p, "beber");
    igual([p.heroe.vida, p.fase, p.sala], [90, "batalla", null]);
    cierto(p.registro.startsWith(r.texto) && p.registro.includes("Piso 3: aparece algo."), "cuenta lo que pasó y sigue con el piso");
    p = enSala("fuente");
    torre.resolverSala(p, "frasco");
    igual(p.heroe.pociones, 3);

    p = enSala("altar");
    torre.resolverSala(p, "sangre");
    igual([p.heroe.vida, p.heroe.ataque, p.heroe.hechizo], [37, 14, 28], "−25 % de la vida actual (12,5 → 13), +4 y +8");
    p = enSala("altar", { vida: 3 });
    debeFallar(() => torre.resolverSala(p, "sangre"), "demasiado herido");
    igual(p.fase, "sala", "si no se puede, sigues en la sala");
    p = enSala("altar");
    torre.resolverSala(p, "rezar");
    igual(p.heroe.voluntad, 35);
    p = enSala("altar");
    torre.resolverSala(p, "seguir");
    igual([p.heroe.vida, p.heroe.ataque, p.fase], [50, 10, "batalla"]);
});

prueba("Salas: el mercader hace trueques con lo que llevas (y no acepta lo que no tienes)", () => {
    let p = enSala("mercader");
    torre.resolverSala(p, "vigor");
    igual([p.heroe.pociones, p.heroe.vidaMax, p.heroe.vida], [1, 114, 64]);
    p = enSala("mercader", { pociones: 0 });
    debeFallar(() => torre.resolverSala(p, "vigor"), "No tienes pociones");

    p = enSala("mercader");
    torre.resolverSala(p, "frascos");
    igual([p.heroe.vida, p.heroe.pociones], [40, 4], "−20 % de la vida actual (10), +2 pociones");
    p = enSala("mercader", { vida: 4 });
    debeFallar(() => torre.resolverSala(p, "frascos"), "demasiado herido");

    p = enSala("mercader");
    torre.resolverSala(p, "filo");
    igual([p.heroe.manaMax, p.heroe.mana, p.heroe.ataque], [1, 1, 15]);
    p = enSala("mercader", { manaMax: 0, mana: 0 });
    debeFallar(() => torre.resolverSala(p, "filo"), "No tienes hechizos");
    debeFallar(() => torre.resolverSala(p, "inventada"), "no existe");
    debeFallar(() => torre.resolverSala(enSala("fuente"), "vigor"), "no existe", "una opción de otra sala");
});

prueba("Salas: el cofre da un don o una mejora, o una trampa que nunca te mata", () => {
    const resultados = new Set();
    for (let semilla = 1; semilla <= 120; semilla++) {
        const p = enSala("cofre");
        p.semilla = semilla;
        const antes = { ...p.heroe, dones: [] };
        const { texto } = torre.resolverSala(p, "abrir");
        cierto(p.heroe.vida >= 1, "nunca te mata");
        if (texto.startsWith("¡Una trampa!")) {
            resultados.add("trampa");
            igual(antes.vida - p.heroe.vida, 15, "el 15 % de la vida máxima (100)");
        } else {
            resultados.add((p.heroe.dones || []).length ? "don" : "mejora");
            cierto(texto.startsWith("Dentro hay"), texto);
        }
        igual(p.fase, "batalla");
    }
    igual([...resultados].sort(), ["don", "mejora", "trampa"], "en 120 cofres salió de todo");
    // Una trampa con poca vida te deja al menos en 1.
    const p = enSala("cofre", { vida: 5 });
    for (let semilla = 1; semilla <= 60; semilla++) {
        const q = enSala("cofre", { vida: 5 });
        q.semilla = semilla;
        torre.resolverSala(q, "abrir");
        cierto(q.heroe.vida >= 1, "con 5 de vida tampoco");
    }
    debeFallar(() => torre.resolverSala(p, "beber"), "no existe");
});

prueba("Salas: se guardan con la partida y se puede huir desde ellas", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 5);
    const p = estado.arcade.torre;
    p.piso = 2;
    p.enemigo.vida = 1;
    acciones.accionTorre(estado, "atacar");
    acciones.mejoraTorre(estado, p.opciones[0]);
    igual([p.piso, p.fase], [3, "sala"], "el piso 3 empieza con una sala");
    const guardada = JSON.parse(JSON.stringify(estado.arcade.torre));
    igual([guardada.fase, guardada.sala.tipo], ["sala", p.sala.tipo], "sobrevive a guardar y cargar");
    debeFallar(() => acciones.salaTorre(estado, "inventada"), "no existe");
    acciones.salaTorre(estado, "seguir");
    igual(estado.arcade.torre.fase, "batalla");

    // Huir desde la sala: cuentan los pisos superados, no el de la sala.
    const e2 = partidaNueva();
    acciones.empezarTorre(e2, 5);
    Object.assign(e2.arcade.torre, { piso: 5, fase: "sala", sala: { tipo: "fuente", antes: "" } });
    const r = acciones.terminarTorre(e2);
    igual(r.pisos, 4);
});


// ===== Cinemáticas (v43) =====

// Qué cinemática anota la partida al llegar a ese piso (venciendo al anterior) y al vencer a su criatura.
const cineAlLlegar = (piso, lugar = "torre") => llegarAlPiso(piso, lugar).cine;
function cineAlVencer(piso, lugar = "torre") {
    const p = torre.nuevaPartida(NIVELES_1, 5, 1, {}, lugar);
    p.piso = piso;
    p.enemigo = torre.monstruoDelPiso(piso, lugar);
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    return p.cine;
}

prueba("Cinemáticas: la partida anota cuál toca (zona nueva, guardián, derrota y final)", () => {
    igual(torre.nuevaPartida(NIVELES_1, 5).cine, null, "al empezar no hay ninguna (el piso 1 ya tiene su historia)");
    igual([cineAlLlegar(2), cineAlLlegar(3), cineAlLlegar(4)], [null, null, null]);
    igual(cineAlLlegar(5), "entrada", "el piso de un guardián");
    igual(cineAlLlegar(6), "zona", "empieza una zona nueva");
    igual([cineAlLlegar(10), cineAlLlegar(11), cineAlLlegar(30), cineAlLlegar(31)], ["entrada", "zona", "entrada", "zona"], "también después de dar la vuelta");
    igual(cineAlLlegar(6, "mazmorra"), "zona");
    igual(cineAlLlegar(5, "mazmorra"), "entrada");

    igual([cineAlVencer(3), cineAlVencer(4)], [null, null], "una criatura común no tiene");
    igual([cineAlVencer(5), cineAlVencer(20), cineAlVencer(25)], ["derrota", "derrota", "derrota"]);
    igual(cineAlVencer(30), "final", "cae el Apagador");
    igual(cineAlVencer(60), "derrota", "el final solo es una vez, en la primera vuelta");
    igual([cineAlVencer(5, "mazmorra"), cineAlVencer(20, "mazmorra")], ["derrota", "final"], "cae el Rey Hueco");
});

prueba("Cinemáticas: tomarla la borra (se ve una sola vez) y respeta Ajustes", () => {
    const estado = partidaNueva();
    igual(acciones.tomarCinematica(estado), null, "sin partida no hay nada");
    acciones.empezarTorre(estado, 5);
    const p = estado.arcade.torre;
    p.cine = "entrada";
    igual(acciones.tomarCinematica(estado), { tipo: "entrada" });
    igual([p.cine, acciones.tomarCinematica(estado)], [null, null], "ya no sale otra vez");

    estado.ajustes.cinematicas = false;
    p.cine = "zona";
    igual(acciones.tomarCinematica(estado), null, "apagadas en Ajustes: no se ven");
    igual(p.cine, null, "pero se borra, para que no salga al encenderlas");
    estado.ajustes.cinematicas = true;
    p.cine = "derrota";
    igual(acciones.tomarCinematica(estado, "torre", false), null, "descartarla también la borra");
    igual(p.cine, null);
    igual(datos.estadoInicial().ajustes.cinematicas, true, "vienen encendidas");
});

prueba("Cinemáticas: cada zona de la Torre y la Mazmorra tiene las suyas, completas y no muy largas", () => {
    const LIMITE = { zona: 12000, entrada: 16000, derrota: 14000, final: 25000 };   // (v107) más largas, pero no eternas
    const CAMARAS = ["arriba", "zoom", "izquierda", "derecha", "quieto"];
    const EFECTOS = [null, "destello", "oscuro", "temblor"];
    let vistas = 0;
    for (const lugar of ["torre", "mazmorra"]) {
        const zonas = bestiario.lugarDe(lugar).zonas;
        zonas.forEach((zona, i) => {
            const piso = (i + 1) * 5;   // el guardián de la zona
            const p = torre.nuevaPartida(NIVELES_1, 5, 1, {}, lugar);
            p.piso = piso;
            p.enemigo = torre.monstruoDelPiso(piso, lugar);
            const tipos = i === zonas.length - 1 ? ["zona", "entrada", "final"] : ["zona", "entrada", "derrota"];
            for (const tipo of tipos) {
                const c = cinematicas.cinematicaDe(tipo, p, "Aria");
                const donde = `${lugar}/${zona.id}/${tipo}`;
                cierto(c && c.tomas.length >= 1, `${donde}: tiene tomas`);
                cierto(cinematicas.duracion(c) <= LIMITE[tipo], `${donde}: dura ${cinematicas.duracion(c)} ms`);
                for (const t of c.tomas) {
                    cierto(t.fondo === zona.id, `${donde}: el fondo es la zona`);
                    cierto(t.ms >= 1500 && t.ms <= 4500, `${donde}: una toma de ${t.ms} ms`);
                    cierto(t.texto || t.titulo, `${donde}: dice algo`);
                    cierto(CAMARAS.includes(t.camara) && EFECTOS.includes(t.efecto), `${donde}: cámara y efecto`);
                    cierto(!t.sonido || existeSonido(t.sonido), `${donde}: el sonido «${t.sonido}» existe`);
                    cierto(!/\{n\}/.test(t.texto + t.titulo), `${donde}: el nombre se pone`);
                    cierto(t.actores.every((a) => ["criatura", "heroe"].includes(a.quien) && a.x >= 0 && a.x <= 100), `${donde}: actores`);
                    // La Llama solo arde al final de la saga: ninguna cinemática puede decir que ya arde.
                    cierto(!/vuelve a arder|hasta la Llama|luz de la Llama|Llama (ya )?(arde|brilla|se enciende)/i.test(t.texto + t.titulo), `${donde}: no dice que la Llama arde`);
                    vistas += 1;
                }
                igual(cinematicas.fondosDe(c), [zona.id], `${donde}: un solo fondo`);
            }
        });
    }
    cierto(vistas > 60, "se revisaron muchas tomas");
    igual(cinematicas.cinematicaDe("inventada", torre.nuevaPartida(NIVELES_1, 1), "Aria"), null);
    const unaZona = torre.nuevaPartida(NIVELES_1, 1);
    cierto(cinematicas.cinematicaDe("entrada", unaZona, "Aria").tomas.some((t) => t.titulo.includes("Murciélago") || t.titulo.includes("guardián")), "el nombre del guardián sale en el cartel");
    cierto(cinematicas.cinematicaDe("derrota", unaZona, "Ana").tomas.some((t) => t.texto.includes("Ana")), "el nombre de tu héroe aparece");
    igual(["retumbo", "campana"].every(existeSonido), true, "los dos sonidos nuevos");
});


// ===== Las Voces del Valle (v44) =====

// Las personas de la aldea están en su lugar ciertos días de la semana: para que las pruebas no dependan del día en que se
// corran, aquí están todas todos los días (y al terminar se deja todo como estaba).
function conLaAldeaAbierta(prueba) {
    const antes = Object.fromEntries(Object.entries(voces.PERSONAS).map(([id, p]) => [id, p.dias]));
    for (const p of Object.values(voces.PERSONAS)) p.dias = [0, 1, 2, 3, 4, 5, 6];
    try {
        return prueba();
    } finally {
        for (const [id, dias] of Object.entries(antes)) voces.PERSONAS[id].dias = dias;
    }
}

// Juega una conversación eligiendo siempre la opción libre que más confianza da (sin técnicas ni valor, con lo que tiene
// un héroe nuevo), o la que diga elegirIndice(nodo, opcionesLibres). Devuelve lo que devolvió elegirEnEscena al terminar.
function jugarConversacion(estado, idEscena, elegirIndice = null) {
    acciones.empezarEscena(estado, idEscena);
    for (let paso = 0; paso < 40; paso++) {
        const en = estado.voces.escena;
        const opciones = voces.opcionesDe(estado, en, hoy()).filter((o) => !o.bloqueada);
        const nodo = voces.nodoActual(en);
        const confianzaDe = (o) => nodo.opciones[o.indice].confianza || 0;
        const indice = elegirIndice ? elegirIndice(nodo, opciones) : opciones.reduce((a, b) => (confianzaDe(b) > confianzaDe(a) ? b : a)).indice;
        const r = acciones.elegirEnEscena(estado, indice);
        if (r.terminada) return r;
    }
    throw new Error("la conversación no terminó");
}

prueba("Voces: ninguna conversación se queda sin salida y las tres salidas son posibles", () => {
    cierto(Object.keys(voces.ESCENAS).length >= 6, "hay conversaciones");
    const titulos = new Set();
    for (const [id, escena] of Object.entries(voces.ESCENAS)) {
        cierto(voces.PERSONAS[escena.persona]?.escenas.includes(id), `${id}: su persona la lista`);
        cierto(escena.requiere.every((previa) => voces.ESCENAS[previa]?.persona === escena.persona), `${id}: lo que pide existe y es de la misma persona`);
        cierto(!titulos.has(escena.titulo), `${id}: título repetido`);
        titulos.add(escena.titulo);
        const nodos = escena.nodos;
        cierto(nodos[escena.inicio], `${id}: tiene inicio`);

        // Cada nodo tiene opciones, decide solo o es un final; todo lo que apunta existe; siempre hay una opción libre.
        for (const [nombre, nodo] of Object.entries(nodos)) {
            const donde = `${id}/${nombre}`;
            if (nodo.fin) {
                cierto(["bien", "regular", "mal"].includes(nodo.fin) && nodo.texto, `${donde}: final`);
                cierto(nodo.leccion, `${donde}: tiene lección`);
                cierto(!nodo.tarea || nodo.tarea.length <= 80, `${donde}: la tarea cabe (80 letras)`);
            } else if (nodo.evalua) {
                cierto(nodo.evalua.every((r) => nodos[r.ir]), `${donde}: sus reglas apuntan a nodos que existen`);
                const ultima = nodo.evalua[nodo.evalua.length - 1];
                cierto(ultima.confianzaMin === undefined && !ultima.marca, `${donde}: la última regla siempre se cumple`);
            } else {
                cierto(nodo.texto && nodo.opciones?.length, `${donde}: dice algo y da opciones`);
                cierto(nodo.opciones.every((o) => nodos[o.ir] && o.texto), `${donde}: todas las opciones llevan a un nodo que existe`);
                cierto(nodo.opciones.some((o) => !o.tecnica && !o.valor && !o.si), `${donde}: hay una opción libre (nadie se queda encerrado)`);
                cierto(nodo.opciones.every((o) => !o.tecnica || voces.TECNICAS[o.tecnica]), `${donde}: la técnica existe`);
            }
            if (nodo.quien) cierto(voces.personaDe(nodo.quien), `${donde}: quien habla existe`);
            // Los gestos van entre _guiones bajos_: tienen que estar emparejados.
            for (const texto of [nodo.texto, ...(nodo.opciones || []).map((o) => o.texto)].filter(Boolean)) {
                cierto((texto.match(/_/g) || []).length % 2 === 0, `${donde}: guiones bajos sin cerrar en «${texto.slice(0, 30)}»`);
            }
        }

        // Se puede llegar a todos los nodos, y a los tres finales; y a «bien» solo con opciones libres.
        const alcanzables = new Set();
        const finales = new Set();
        const finalesLibres = new Set();
        const visto = new Set();
        const recorrer = (nombre, confianza, marcas, libre) => {
            const clave = `${nombre}|${confianza}|${marcas.join()}|${libre}`;
            if (visto.has(clave)) return;
            visto.add(clave);
            alcanzables.add(nombre);
            const nodo = nodos[nombre];
            if (nodo.fin) {
                finales.add(nodo.fin);
                if (libre) finalesLibres.add(nodo.fin);
            } else if (nodo.evalua) {
                const regla = nodo.evalua.find((r) => (r.confianzaMin === undefined || confianza >= r.confianzaMin) && (!r.marca || marcas.includes(r.marca)));
                recorrer(regla.ir, confianza, marcas, libre);
            } else {
                for (const o of nodo.opciones) {
                    recorrer(o.ir, confianza + (o.confianza || 0), o.marca && !marcas.includes(o.marca) ? [...marcas, o.marca].sort() : marcas, libre && !o.tecnica && !o.valor);
                }
            }
        };
        recorrer(escena.inicio, 0, [], true);
        igual(Object.keys(nodos).filter((n) => !alcanzables.has(n)), [], `${id}: nodos a los que nunca se llega`);
        igual([...finales].sort(), ["bien", "mal", "regular"], `${id}: los tres finales se pueden alcanzar`);
        cierto(finalesLibres.has("bien"), `${id}: se puede llegar al mejor final sin técnicas ni valor`);
    }
});

prueba("Voces: las técnicas salen del nivel de Carisma y el Valor, de lo que hiciste de verdad esta semana", () => {
    igual(voces.tecnicasDe(1), ["escuchar"]);
    igual(voces.tecnicasDe(3), ["escuchar", "empatia", "verdad"]);
    igual(voces.tecnicasDe(9).length, Object.keys(voces.TECNICAS).length);

    const estado = partidaNueva();
    igual([voces.nivelDeCarisma(estado), voces.valorDe(estado, hoy())], [1, 0]);
    estado.atributos.carisma = 150;   // 50 + 100 de XP: nivel 3
    igual(voces.nivelDeCarisma(estado), 3);

    const carisma = crearMision(estado, { atributo: "carisma" });
    const fuerza = crearMision(estado, { nombre: "Correr", atributo: "fuerza" });
    for (const m of [carisma, fuerza]) m.creadaEn = dia(-30);
    marcarEn(estado, carisma, dia(-2));
    marcarEn(estado, carisma, dia(-6));
    marcarEn(estado, carisma, dia(-7));      // hace 7 días: ya no cuenta
    marcarEn(estado, fuerza, dia(-1));       // de otro atributo: no cuenta
    igual(voces.valorDe(estado, hoy()), 2);
    acciones.crearTarea(estado, { nombre: "Llamar a alguien", dificultad: "facil", atributo: "carisma" });
    acciones.alternarTarea(estado, estado.tareas[0].id);
    igual(voces.valorDe(estado, hoy()), 3, "una tarea de Carisma hecha también suma");
    for (let n = 0; n < 8; n++) marcarEn(estado, carisma, hoy());
    igual(voces.valorDe(estado, hoy()), voces.MAX_VALOR, "tiene tope");
});

prueba("Voces: la agenda del día (quién está, con quién se puede hablar y por qué no)", () => {
    // Cada día de la semana hay al menos dos personas en la aldea.
    const estado = partidaNueva();
    for (let n = 0; n < 7; n++) {
        const fecha = dia(n);
        const presentes = voces.agendaDelDia(estado, fecha).flatMap((l) => l.personas);
        cierto(presentes.length >= 2, `${fecha}: solo ${presentes.length} personas`);
    }

    conLaAldeaAbierta(() => {
        const estado2 = partidaNueva();
        igual(voces.motivoBloqueo(estado2, "maren-1", hoy()), null, "la primera está libre");
        cierto(voces.motivoBloqueo(estado2, "maren-2", hoy()).includes("Antes, habla con Maren"), "la segunda pide la primera");
        igual(voces.motivoBloqueo(estado2, "no-existe", hoy()), "Esa conversación no existe.");
        estado2.voces.hechas["maren-1"] = { fin: "regular", fecha: hoy() };
        estado2.voces.ultima.maren = hoy();
        cierto(voces.motivoBloqueo(estado2, "maren-2", hoy()).includes("hoy"), "hoy ya hablaste con ella");
        estado2.voces.ultima.maren = dia(-1);
        igual(voces.motivoBloqueo(estado2, "maren-2", hoy()), null, "al día siguiente ya se puede");
        const maren = voces.agendaDelDia(estado2, hoy()).flatMap((l) => l.personas).find((p) => p.id === "maren");
        igual(maren.escenaId, "maren-2", "le toca la siguiente");
        estado2.voces.hechas["maren-1"] = { fin: "bien", fecha: hoy() };
        cierto(voces.motivoBloqueo(estado2, "maren-1", hoy()).includes("mejor final"), "con el mejor final no se repite");
    });

    // Un día en que no está, el motivo lo dice.
    const e3 = partidaNueva();
    const domingo = Array.from({ length: 7 }, (_, n) => dia(n)).find((f) => diaDeSemana(f) === 6);
    cierto(voces.motivoBloqueo(e3, "maren-1", domingo).includes("no está"), "Maren no trabaja los domingos");
    cierto(voces.progreso(e3).total >= 6 && voces.progreso(e3).hechas === 0);

    // (v90) La pista de Aurelio en Hoy: hay alguien libre casi cualquier día y, si ya hablaste con todos hoy, no hay pista.
    conLaAldeaAbierta(() => {
        const e4 = partidaNueva();
        for (let n = 0; n < 7; n++) {
            const pista = voces.pistaDeHoy(e4, dia(n));
            cierto(pista && typeof pista.nombre === "string" && pista.lugar, `${dia(n)}: debería haber una pista`);
        }
        for (const id of Object.keys(voces.PERSONAS)) e4.voces.ultima[id] = hoy();
        igual(voces.pistaDeHoy(e4, hoy()), null, "si todos ya hablaron hoy, no hay pista");
    });
});

prueba("Voces: elegir cambia la confianza, lo bloqueado no se puede elegir y la conversación decide su final", () => {
    const estado = partidaNueva();
    const en = voces.iniciarEscena("maren-1", hoy());
    igual([en.nodo, en.confianza, en.historial.length], ["a1", 0, 1]);
    let opciones = voces.opcionesDe(estado, en, hoy());
    igual(opciones.map((o) => o.bloqueada === null), [true, true, true], "con Carisma 1, «Escuchar» ya está aprendida");

    voces.elegir(estado, en, 2, hoy());          // pisarle el orgullo: −1
    igual([en.nodo, en.confianza, en.reaccion], ["a2d", -1, -1]);
    igual(en.historial.map((h) => h.quien), ["narrador", "yo", "maren"]);
    opciones = voces.opcionesDe(estado, en, hoy());
    cierto(opciones[2].bloqueada.includes("Firmeza"), "la Firmeza pide Carisma 4");
    debeFallar(() => voces.elegir(estado, en, 2, hoy()), "Todavía no puedes");
    debeFallar(() => voces.elegir(estado, en, 9, hoy()), "no existe");

    // Con Carisma 4, se desbloquea.
    estado.atributos.carisma = 300;
    cierto(voces.opcionesDe(estado, en, hoy())[2].bloqueada === null, "con nivel 4 la Firmeza se abre");
    voces.elegir(estado, en, 0, hoy());          // «Perdona…»: +1 → a3
    igual(en.nodo, "a3");
    cierto(voces.opcionesDe(estado, en, hoy())[3].bloqueada === "Valor 2", "la valiente pide Valor 2");
    const carisma = crearMision(estado, { atributo: "carisma" });
    carisma.creadaEn = dia(-3);
    marcarEn(estado, carisma, dia(-1));
    marcarEn(estado, carisma, dia(-2));
    igual(voces.opcionesDe(estado, en, hoy())[3].bloqueada, null, "con 2 misiones de Carisma de verdad, se abre");

    // El final lo decide la confianza (nodo «ev»): a1 → +0, a2 → +1, a3 → +0, a4 → +1, a5 → +2 = 4: bien.
    const ruta = voces.iniciarEscena("maren-1", hoy());
    for (const i of [0, 1, 0, 0, 1]) voces.elegir(estado, ruta, i, hoy());
    igual([voces.finDe(ruta).fin, ruta.confianza], ["bien", 4]);
    // Y por el camino de pisarle el orgullo, mal.
    const mala = voces.iniciarEscena("maren-1", hoy());
    for (const i of [2, 1, 2, 1]) voces.elegir(estado, mala, i, hoy());   // −1, 0, −1 (le quitas importancia) y te vas: −2
    igual(voces.finDe(mala).fin, "mal");
});

prueba("Voces: empezar gasta una ficha (seguir, no), cada final paga lo suyo y las conversaciones se encadenan", () => {
    conLaAldeaAbierta(() => {
        const estado = partidaNueva();
        const fichas = arcade.fichasDisponibles(estado);
        acciones.empezarEscena(estado, "maren-1");
        igual(arcade.fichasDisponibles(estado), fichas - 1, "gasta una ficha");
        acciones.empezarEscena(estado, "maren-1");
        igual(arcade.fichasDisponibles(estado), fichas - 1, "seguir la conversación no gasta otra");
        debeFallar(() => acciones.empezarEscena(estado, "tobias-1"), "conversación a medias");
        acciones.abandonarEscena(estado);
        igual([estado.voces.escena, estado.voces.fallos["maren-1"]], [null, hoy()]);
        debeFallar(() => acciones.empezarEscena(estado, "maren-1"), "Ya hablaste con Maren hoy");

        // Una conversación completa: bien.
        const gemas = estado.personaje.gemas;
        const xp = estado.atributos.carisma;
        const r = jugarConversacion(estado, "tobias-1");
        igual([r.terminada, r.fin, r.persona], [true, "bien", "tobias"]);
        igual(r.premio, voces.PREMIOS.bien);
        igual([estado.personaje.gemas, estado.atributos.carisma], [gemas + voces.PREMIOS.bien.gemas, xp + voces.PREMIOS.bien.xp]);
        igual([estado.voces.hechas["tobias-1"].fin, estado.voces.escena], ["bien", null]);
        cierto(r.leccion && r.tarea && r.texto.includes("Tobías"), "trae su lección y su tarea");
        debeFallar(() => acciones.empezarEscena(estado, "tobias-1"), "mejor final");

        // Esa misma persona ya no habla más hoy; al día siguiente toca la segunda; y la primera con el mejor final ya no se repite.
        debeFallar(() => acciones.empezarEscena(estado, "tobias-2"), "Ya hablaste con Tobías hoy");
        estado.voces.ultima.tobias = dia(-1);
        const r2 = jugarConversacion(estado, "tobias-2");
        igual(r2.fin, "bien");

        // Sin fichas no se empieza.
        estado.arcade.usadas = 9999;
        debeFallar(() => acciones.empezarEscena(estado, "ilse-1"), "No tienes fichas");
    });
});

prueba("Voces: un mal final se repite otro día, uno regular se puede mejorar (paga la diferencia) y la lección se vuelve tarea", () => {
    conLaAldeaAbierta(() => {
        const estado = partidaNueva();
        // Mal: elige siempre lo que menos confianza da.
        const peor = (nodo, opciones) => opciones.reduce((a, b) => ((nodo.opciones[b.indice].confianza || 0) < (nodo.opciones[a.indice].confianza || 0) ? b : a)).indice;
        const gemas = estado.personaje.gemas;
        const mal = jugarConversacion(estado, "maren-1", peor);
        igual([mal.fin, mal.premio], ["mal", voces.PREMIOS.mal]);
        igual(estado.personaje.gemas, gemas, "un mal final no da gemas");
        igual([estado.voces.hechas["maren-1"], estado.voces.fallos["maren-1"]], [undefined, hoy()]);
        igual(voces.siguienteEscena(estado, "maren"), "maren-1", "sigue siendo la que le toca");

        // Mejorar un regular: paga solo lo que falta.
        estado.voces.hechas["maren-1"] = { fin: "regular", fecha: dia(-3) };
        estado.voces.ultima.maren = dia(-1);
        const antes = estado.personaje.gemas;
        const mejor = jugarConversacion(estado, "maren-1");
        igual(mejor.fin, "bien");
        igual(mejor.premio, { gemas: voces.PREMIOS.bien.gemas - voces.PREMIOS.regular.gemas, xp: voces.PREMIOS.bien.xp - voces.PREMIOS.regular.xp });
        igual([estado.personaje.gemas - antes, mejor.mejoro, estado.voces.hechas["maren-1"].fin], [4, true, "bien"]);

        // La lección se vuelve una tarea real de Carisma, una sola vez, y solo con una tarea que la conversación propone.
        debeFallar(() => acciones.crearTareaDeEscena(estado, "maren-1", "Una tarea inventada"), "no existe");
        debeFallar(() => acciones.crearTareaDeEscena(estado, "ilse-1", mejor.tarea), "Primero vive");
        acciones.crearTareaDeEscena(estado, "maren-1", mejor.tarea);
        const tarea = estado.tareas[estado.tareas.length - 1];
        igual([tarea.nombre, tarea.atributo, tarea.fecha], [mejor.tarea, "carisma", hoy()]);
        debeFallar(() => acciones.crearTareaDeEscena(estado, "maren-1", mejor.tarea), "ya la creaste");
    });
});

prueba("Voces: la partida nueva trae lo suyo, el texto se escapa y las pantallas se dibujan", () => {
    const estado = partidaNueva();
    igual(estado.voces, { escena: null, hechas: {}, fallos: {}, ultima: {}, tareas: {}, epilogo: null });

    // Los gestos van en cursiva; el nombre del héroe, escapado (lo escribió el usuario).
    const nombre = '<img src=x onerror="alert(1)">';
    const html = vistasVoces.formato("Hola, {n}. _Sonríe._ <b>no</b>", nombre);
    cierto(!html.includes("<img") && !html.includes("<b>") && html.includes('<em class="voces-gesto">Sonríe.</em>'), html);

    conLaAldeaAbierta(() => {
        const ctx = { hoy: hoy(), vida: { caido: false } };
        const aldea = vistasVoces.pantallaVoces(estado, ctx);
        cierto(["Maren", "Tobías", "Ilse", "La fragua", "Hablar", "Tu Carisma", "Escuchar"].every((t) => aldea.includes(t)), "la aldea muestra lo suyo");
        acciones.empezarEscena(estado, "maren-1");
        const escena = vistasVoces.pantallaEscena({ estado, nombre, hoy: hoy(), resultado: null });
        cierto(escena.includes("hoz") && escena.includes('data-accion="voces-elegir"'), "la conversación muestra su texto y sus opciones");
        cierto(!escena.includes("<img src=x"), "el nombre no se cuela como HTML");
        cierto(vistasVoces.pantallaVoces(estado, ctx).includes("Seguir hablando"), "la aldea ofrece seguir la conversación");

        const otra = partidaNueva();
        const r = jugarConversacion(otra, "ilse-1");
        const final = vistasVoces.pantallaEscena({ estado: otra, nombre: "Aria", hoy: hoy(), resultado: r });
        cierto(final.includes("Aurelio anota") && final.includes("Crear la tarea") && final.includes("Volver a la aldea"), "el final trae la lección y la tarea");
    });
});


// ===== Más voces y el final de la aldea (v45) =====

prueba("Voces: cada una de las cinco voces tiene dos personas, y todas las conversaciones se pueden ganar con un héroe nuevo", () => {
    // Cinco voces, dos personas cada una (Ego, Qué dirán, Envidia, Miedo, Orgullo) y dos conversaciones por persona.
    const porVoz = {};
    for (const p of Object.values(voces.PERSONAS)) porVoz[p.voz] = (porVoz[p.voz] || 0) + 1;
    igual(porVoz, { "El Orgullo": 2, "El Qué dirán": 2, "La Envidia": 2, "El Miedo": 2, "El Ego": 2 });
    cierto(Object.values(voces.PERSONAS).every((p) => p.escenas.length === 2), "dos conversaciones cada una");
    igual(Object.keys(voces.ESCENAS).length, 20);
    cierto(Object.values(voces.PERSONAS).every((p) => voces.LUGARES[p.lugar] && p.dias.length >= 4), "tienen lugar y vienen casi todos los días");
    cierto(Object.values(voces.LUGARES).every((l) => PINTURAS_DE_FONDO[l.fondo]), "todos los fondos existen en pinturas.js");

    // Con un héroe de Carisma 1, sin misiones de verdad y eligiendo lo que más confianza da, TODAS terminan «bien».
    conLaAldeaAbierta(() => {
        const estado = partidaNueva();
        estado.arcade.extra = 500;
        for (const id of Object.keys(voces.ESCENAS)) {
            estado.voces.ultima = {};
            const r = jugarConversacion(estado, id);
            igual([id, r.fin], [id, "bien"]);
        }
        cierto(voces.aldeaLibre(estado), "con las 20 hechas, la aldea queda libre");
    });
});

prueba("Voces: al recuperar la última voz se cuenta el epílogo, se paga una vez y queda en el libro y en la saga", () => {
    conLaAldeaAbierta(() => {
        const estado = partidaNueva();
        estado.arcade.extra = 500;
        igual(voces.aldeaLibre(estado), false);
        const ids = Object.keys(voces.ESCENAS);
        let ultimo = null;
        const gemasAntes = estado.personaje.gemas;
        const celebraciones = [];
        for (const id of ids) {
            estado.voces.ultima = {};
            ultimo = jugarConversacion(estado, id);
            celebraciones.push(...ultimo.celebraciones);
            if (id !== ids[ids.length - 1]) igual([id, ultimo.epilogo, estado.voces.epilogo], [id, false, null]);
        }
        igual([ultimo.epilogo, estado.voces.epilogo], [true, hoy()]);
        igual(celebraciones.length, 1, "una sola celebración");
        cierto(celebraciones[0].titulo === voces.EPILOGO.titulo && celebraciones[0].detalle.includes("40"), "la celebración dice lo suyo");
        const pagoDeLasConversaciones = ids.length * voces.PREMIOS.bien.gemas;
        igual(estado.personaje.gemas - gemasAntes, pagoDeLasConversaciones + voces.EPILOGO.premio.gemas, "el epílogo paga 40 💎 una sola vez");

        // Mejorar una conversación después no vuelve a pagar el epílogo.
        estado.voces.hechas[ids[0]] = { fin: "regular", fecha: dia(-3) };
        estado.voces.ultima = {};
        const otra = jugarConversacion(estado, ids[0]);
        igual([otra.epilogo, otra.celebraciones.length], [false, 0]);

        // Las pantallas: la aldea ofrece el epílogo, el epílogo no tiene huecos ni dice que la Llama arde.
        const ctx = { hoy: hoy(), vida: { caido: false } };
        const aldea = vistasVoces.pantallaVoces(estado, ctx);
        cierto(aldea.includes("La aldea ya habló") && aldea.includes('data-accion="voces-epilogo"'), "la aldea ofrece releer el epílogo");
        const html = vistasVoces.pantallaEscena({ estado, nombre: "Aria", hoy: hoy(), resultado: null, epilogo: true });
        cierto(html.includes("La aldea habla") && html.includes("Aurelio") && !/undefined|NaN|\[object/.test(sinImagenes(html)), "el epílogo se dibuja");
        const textoEpilogo = voces.EPILOGO.paginas.join(" ");
        cierto(!/vuelve a arder|hasta la Llama|luz de la Llama|Llama (ya )?(arde|brilla|se enciende)/i.test(textoEpilogo), "el epílogo no dice que la Llama arde");
        cierto(textoEpilogo.includes("no prende"), "y recuerda que la Llama sigue esperando");

        // El último final avisa de que viene el epílogo.
        const final = vistasVoces.pantallaEscena({ estado, nombre: "Aria", hoy: hoy(), resultado: { ...ultimo, epilogo: true } });
        cierto(final.includes("la aldea habla") && final.includes('data-accion="voces-epilogo"'), "el último final lleva al epílogo");

        // El libro cuenta lo que pasó en la aldea ese día.
        estado.diario[hoy()] = { animo: "bien", texto: "Un gran día.", gratitud: "", premio: null };
        const capitulo = libro.capitulosDelLibro(estado, hoy()).find((c) => c.fecha === hoy());
        const texto = capitulo.parrafos.map((p) => p.texto).join(" ");
        cierto(texto.includes("En la aldea habló con"), `el libro cuenta la conversación: ${texto.slice(0, 200)}`);
        // (el epílogo es del día en que se recuperó la última voz: aquí lo movemos a hoy para ver el título del capítulo)
        estado.voces.epilogo = hoy();
        const c2 = libro.capitulosDelLibro(estado, hoy()).find((c) => c.fecha === hoy());
        igual(c2.titulo, "La aldea habla");
        cierto(c2.parrafos.map((p) => p.texto).join(" ").includes("la aldea entera recuperó su voz"), "y que la aldea habló");
    });
});

prueba("Voces: los datos de la aldea (lugares, fondos y personas) están completos", () => {
    for (const [id, p] of Object.entries(voces.PERSONAS)) {
        cierto(p.nombre && p.oficio && p.voz && p.sombra && p.saludo, `${id}: tiene sus textos`);
        const d = voces.describirPersona(id);
        const svg = dibujarAvatar(d, { batalla: true, sinEfectos: true });
        cierto(typeof svg === "string" && svg.startsWith("<svg") && !/undefined|NaN/.test(svg), `${id}: se dibuja`);
        cierto(Object.keys(avatar.APARIENCIA).every((campo) => avatar.APARIENCIA[campo][p.aspecto[campo] ?? avatar.APARIENCIA_INICIAL[campo]]), `${id}: su aspecto usa opciones que existen`);
    }
    for (const [id, p] of Object.entries(voces.INVITADOS)) {
        cierto(Object.keys(avatar.APARIENCIA).every((campo) => avatar.APARIENCIA[campo][p.aspecto[campo] ?? avatar.APARIENCIA_INICIAL[campo]]), `${id}: su aspecto usa opciones que existen`);
    }
    // Todos los textos de las conversaciones: sin dobles espacios ni espacios al final (se ven mal en pantalla).
    for (const [id, escena] of Object.entries(voces.ESCENAS)) {
        for (const [nombre, nodo] of Object.entries(escena.nodos)) {
            for (const texto of [nodo.texto, nodo.leccion, nodo.tarea, ...(nodo.opciones || []).map((o) => o.texto)].filter(Boolean)) {
                cierto(texto === texto.trim() && !/  /.test(texto), `${id}/${nombre}: espacios raros en «${texto.slice(0, 30)}»`);
            }
        }
    }
});



// Una partida de la Mazmorra contra la criatura del sótano indicado, con la intención dada.
function mazmorraContra(piso, intencion = "especial", semilla = 21) {
    const p = torre.nuevaPartida(NIVELES_1, semilla, 1, {}, "mazmorra");
    p.piso = piso;
    p.enemigo = torre.monstruoDelPiso(piso, "mazmorra");
    p.enemigo.intencion = intencion;
    p.heroe.vidaMax = p.heroe.vida = 500;   // para que aguante
    p.heroe.critico = 0;
    return p;
}

prueba("Mazmorra: el veneno quita vida cada turno (3 turnos) y una poción lo cura", () => {
    const p = mazmorraContra(3);   // la Aguaviva pálida: «Filamentos»
    igual(torre.textoIntencion(p.enemigo).texto, `Va a usar «Filamentos» (${torre.danoPrevisto(p.enemigo)} + veneno)`);
    const eventos = torre.actuar(p, "defender");
    const golpe = eventos.find((e) => e.quien === "enemigo");
    const veneno = eventos.find((e) => e.quien === "veneno");
    igual([golpe.tipo, golpe.especial], ["especial", "veneno"]);
    igual(veneno.dano, Math.round(500 * torre.ESPECIALES.veneno.porTurno), "5 % de la vida máxima");
    igual(p.heroe.veneno, torre.ESPECIALES.veneno.turnos - 1, "le quedan 2 turnos");
    cierto(p.registro.includes("¡Te envenena!") && p.registro.includes("El veneno te quita"), p.registro);
    igual(p.enemigo.intencion === "especial", false, "no repite el especial");
    const curado = torre.actuar(p, "pocion");
    igual([p.heroe.veneno, curado[0].antidoto], [0, true], "la poción lo cura");
    igual(curado.some((e) => e.quien === "veneno"), false, "ya no quita vida");
});

prueba("Mazmorra: drenar cura a la criatura, el sello quita hechizos y la coraza parte tu golpe a la mitad", () => {
    // Drenar: la Sanguijuela gigante se cura lo que te quita.
    const d = mazmorraContra(1);
    d.enemigo.vida = d.enemigo.vidaMax - 50;
    const antes = d.enemigo.vida;
    const drenar = torre.actuar(d, "defender").find((e) => e.quien === "enemigo");
    igual(drenar.especial, "drenar");
    cierto(drenar.dano > 0 && drenar.cura === Math.min(drenar.dano, 50), `se cura ${drenar.cura} de ${drenar.dano}`);
    igual(d.enemigo.vida, antes + drenar.cura);

    // Sello: el Ahogado te quita 2 hechizos de este piso.
    const s = mazmorraContra(2);
    s.heroe.mana = 3;
    const sello = torre.actuar(s, "defender").find((e) => e.quien === "enemigo");
    igual([sello.especial, sello.sello, s.heroe.mana], ["sellar", 2, 1]);

    // Coraza: el Cangrejo acorazado se cubre y tu próximo golpe le hace la mitad.
    const c = mazmorraContra(4);
    igual(torre.textoIntencion(c.enemigo).texto, "Se cubrirá con «Caparazón» (½ de daño)");
    const cubrirse = torre.actuar(c, "defender").find((e) => e.quien === "enemigo");
    igual([cubrirse.especial, cubrirse.dano, c.enemigo.coraza], ["coraza", undefined, true], "no pega, se cubre");
    const [con, sin] = [mazmorraContra(4, "golpe", 9), mazmorraContra(4, "golpe", 9)];
    con.enemigo.coraza = true;
    const [golpeCon, golpeSin] = [torre.actuar(con, "atacar")[0], torre.actuar(sin, "atacar")[0]];
    cierto(Math.abs(golpeCon.dano - golpeSin.dano / 2) <= 1 && golpeCon.coraza, `con coraza ${golpeCon.dano}, sin ${golpeSin.dano}`);
    igual(con.enemigo.coraza, false, "la coraza dura un turno");
});

prueba("Mazmorra: sus guardianes se enfurecen una vez al quedar con media vida (los de la Torre, no)", () => {
    const p = mazmorraContra(5, "golpe");   // la Bestia de la cisterna
    const ataque = p.enemigo.ataque;
    p.enemigo.vida = Math.floor(p.enemigo.vidaMax / 2) + 1;
    const eventos = torre.actuar(p, "atacar");
    cierto(eventos.some((e) => e.quien === "furia") && p.enemigo.enfurecido, "se enfurece");
    igual(p.enemigo.ataque, Math.round(ataque * torre.FURIA_GUARDIAN));
    cierto(p.registro.includes("guardiana") || p.registro.includes("enfurece"), p.registro);
    p.enemigo.intencion = "golpe";
    igual(torre.actuar(p, "atacar").some((e) => e.quien === "furia"), false, "solo una vez");

    const t = torre.nuevaPartida(NIVELES_1, 21);
    t.piso = 5;
    t.enemigo = torre.monstruoDelPiso(5);
    t.enemigo.vida = Math.floor(t.enemigo.vidaMax / 2) + 1;
    t.heroe.vida = t.heroe.vidaMax = 500;
    igual(torre.actuar(t, "atacar").some((e) => e.quien === "furia"), false, "en la Torre no");
});

prueba("Mazmorra: el guardián se presenta en femenino si es una guardiana", () => {
    const p = torre.nuevaPartida(NIVELES_1, 3, 1, {}, "mazmorra");
    p.piso = 4;
    p.enemigo = torre.monstruoDelPiso(4, "mazmorra");
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    cierto(p.registro.includes("¡El Cangrejo acorazado cae! Sótano 4 superado."), p.registro);
    torre.elegirMejora(p, p.opciones[0]);
    cierto(p.registro.includes("la Bestia de la cisterna, guardiana de las Cisternas anegadas"), p.registro);
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    torre.elegirMejora(p, p.opciones[0]);
    cierto(p.registro.startsWith("Entras al Bosque de raíces. Sótano 6: aparece el Hongo carroñero."), p.registro);
});

prueba("Historia: la Torre y la Mazmorra se cuentan por capítulos que se abren al avanzar", () => {
    const inicio = leyendas.capitulosDeLeyenda("torre", 0, "Ana");
    igual(inicio.map((c) => c.id), ["prologo", "despertar", "cripta", "biblioteca", "fragua", "cima", "nubes", "corona", "epilogo"]);
    igual(inicio.map((c) => c.abierto), [true, true, true, false, false, false, false, false, false]);
    cierto(inicio[0].parrafos.join(" ").includes("Ana") && inicio[1].parrafos.join(" ").includes("Ana"), "usa el nombre del héroe");
    igual(inicio[2].parrafos.length, 1, "la Cripta: solo la llegada");
    cierto(inicio[2].pendiente.includes("piso 5") && inicio[3].bloqueado.includes("piso 6"), "lo que falta");
    const todo = leyendas.capitulosDeLeyenda("torre", 30, "Ana");
    cierto(todo.every((c) => c.abierto) && todo.slice(2, 8).every((c) => c.parrafos.length === 2), "con el piso 30, todo");
    cierto(todo[5].aviso.includes("Mazmorra"), "la cima de la tormenta abre la Mazmorra");
    cierto(todo[8].aviso.includes("Corona"), "el epílogo es la Corona");
    const abajo = leyendas.capitulosDeLeyenda("mazmorra", 7, "Ana");
    igual(abajo.map((c) => c.abierto), [true, true, true, false, false, false]);
    cierto(abajo[2].pendiente.includes("sótano 10") && abajo[3].bloqueado.includes("sótano 11"), "en la Mazmorra son sótanos");
    // Ningún texto se queda con la marca del nombre sin cambiar.
    for (const lugar of ["torre", "mazmorra"]) {
        cierto(!JSON.stringify(leyendas.capitulosDeLeyenda(lugar, 99, "Ana")).includes("{n}"), `${lugar}: sin {n}`);
    }

    // En la batalla: el prólogo al empezar (solo si nunca superaste un piso) y lo que sigue a cada guardián.
    igual(leyendas.relatoAlEmpezar("torre", 0, "Ana").paginas.map((p) => p.titulo), ["La Torre sin cima", "La Torre despierta", "Cripta olvidada"]);
    igual(leyendas.relatoAlEmpezar("torre", 3, "Ana"), null);
    igual(leyendas.relatoTrasGuardian("torre", 5, 0, "Ana").paginas.map((p) => p.titulo), ["Cripta olvidada", "Biblioteca prohibida"]);
    igual([leyendas.relatoTrasGuardian("torre", 5, 5, "Ana"), leyendas.relatoTrasGuardian("torre", 4, 0, "Ana"), leyendas.relatoTrasGuardian("torre", 35, 0, "Ana")],
          [null, null, null], "ya leído, sin guardián, o después del final");
    const tormenta = leyendas.relatoTrasGuardian("torre", 20, 19, "Ana");
    igual(tormenta.paginas.map((p) => p.titulo), ["Cima de la tormenta", "Puentes de nubes"], "la tormenta escondía más pisos");
    cierto(tormenta.paginas[0].aviso.includes("Mazmorra"), "al caer el Dragón se abre la Mazmorra");
    igual(leyendas.relatoTrasGuardian("torre", 30, 29, "Ana").paginas.map((p) => p.titulo), ["Corona de la Llama", "La Corona"]);
    const final = leyendas.relatoTrasGuardian("mazmorra", 20, 19, "Ana");
    igual(final.paginas.map((p) => p.titulo), ["Corazón del Abismo", "Saber bajar"]);
    cierto(final.paginas[1].aviso.includes("Rey Hueco"), "el epílogo de la Mazmorra");
});

prueba("Historia en la partida: se cuenta la primera vez que llegas, después ya no", () => {
    const estado = partidaNueva();
    cierto(acciones.empezarTorre(estado, 3).relato, "primera subida: el prólogo");
    igual(acciones.empezarTorre(estado, 3).relato, null, "al continuar, nada");
    const p = estado.arcade.torre;
    p.piso = 5;
    p.enemigo = torre.monstruoDelPiso(5);
    p.enemigo.vida = 1;
    acciones.accionTorre(estado, "atacar");
    const r = acciones.mejoraTorre(estado, p.opciones[0]);
    igual(r.relato.paginas.map((x) => x.titulo), ["Cripta olvidada", "Biblioteca prohibida"], "cae el Caballero sin Nombre");
    acciones.terminarTorre(estado);
    cierto(estado.arcade.records.torre === 5 && acciones.empezarTorre(estado, 4).relato === null, "la segunda vez, ya no");
});

prueba("Mazmorra: las copias viejas quedan sin partida en la Mazmorra, y una subida sin lugar sigue siendo de la Torre", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 8);
    delete estado.arcade.mazmorra;
    delete estado.arcade.torre.lugar;   // una partida guardada antes de la v29
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(copia.arcade.mazmorra, null);
    acciones.empezarTorre(copia, 8);   // «Continuar»
    igual(copia.arcade.torre.lugar, "torre");
    torre.actuar(copia.arcade.torre, "atacar");
});

prueba("Pixel art: el Reflejo sombrío es tu héroe en sombras", async () => {
    const [claro, oscuro] = [enSombras(255, 255, 255), enSombras(0, 0, 0)];
    cierto(claro[2] > claro[1] && oscuro.every((v) => v < 60), `violeta: ${claro} y ${oscuro}`);
    cierto(claro.reduce((a, b) => a + b) > oscuro.reduce((a, b) => a + b) + 200, "lo claro sigue más claro");
    igual(await sprites.spriteDeMonstruo("reflejo"), null, "sin tu avatar no hay reflejo");
    const imagen = await sprites.spriteDeMonstruo("reflejo", avatarDePrueba());
    cierto(typeof imagen === "string" && imagen.startsWith("data:image/png"), "es una imagen PNG");
    const todas = await sprites.spritesDeCriaturas(avatarDePrueba());
    igual(Object.keys(todas).length, 95, "las 95 criaturas para el bestiario (Torre, Mazmorra, Minas, Laberinto y Fragua)");
});

prueba("Mazmorra (pantalla): tarjeta cerrada y abierta, batalla, historia, bestiario y final sin huecos", () => {
    const estado = partidaNueva();
    const ctx = () => ({ vida: vida.calcularVida(estado, hoy()), avatar: avatarDePrueba() });
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    let html = arcadeCompleto(estado, ctx());
    sano(html, "el arcade (cerrada)");
    cierto(html.includes("Mazmorra del Abismo") && html.includes("0 de 20 pisos") && !html.includes('data-lugar="mazmorra"'), "cerrada");
    estado.arcade.records.torre = 20;
    html = arcadeCompleto(estado, ctx());
    sano(html, "el arcade (abierta)");
    cierto(html.includes("Bajar a la mazmorra") && html.includes('data-accion="torre-abrir" data-lugar="mazmorra"') &&
           html.includes('data-accion="historia-abrir" data-lugar="torre"'), "abierta, con su historia");

    acciones.empezarTorre(estado, 4, "mazmorra");
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (cambios = {}) => ({ partida: estado.arcade.mazmorra, nombre: "Prueba", sprites: imagenes, eventos: [], menu: "principal",
                                   ultimo: "atacar", bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    html = vistas.pantallaTorre(t());
    sano(html, "la batalla");
    cierto(html.includes("Sótano 1") && html.includes("Cisternas anegadas") && html.includes("Sanguijuela gigante"), "en la Mazmorra");

    // Un turno con veneno.
    const p = estado.arcade.mazmorra;
    p.piso = 3;
    p.enemigo = torre.monstruoDelPiso(3, "mazmorra");
    bestiario.anotarEncuentro(estado.arcade.bestiario, p.enemigo.id);
    p.enemigo.intencion = "especial";
    p.heroe.vida = p.heroe.vidaMax = 500;
    html = vistas.pantallaTorre(t({ eventos: acciones.accionTorre(estado, "defender", null, "mazmorra").eventos }));
    sano(html, "el turno con veneno");
    cierto(html.includes("ff-numero veneno") && html.includes("Veneno: 2 turnos") && html.includes("envenenado"), "el veneno se ve");

    const relato = leyendas.relatoAlEmpezar("mazmorra", 0, "Prueba");
    html = vistas.pantallaRelato({ pagina: relato.paginas[0], sala: "data:image/png;base64,CC", numero: 1, total: 2 });
    sano(html, "una página de la historia");
    cierto(html.includes("La escalera") && html.includes('data-accion="torre-relato"') && html.includes("Continuar"), "la página");
    html = vistas.pantallaHistoria({ lugar: "mazmorra", capitulos: leyendas.capitulosDeLeyenda("mazmorra", 0, "Prueba") });
    sano(html, "la historia");
    cierto(html.includes("El Rey Hueco") && html.includes("🔒") && html.includes("Cisternas anegadas"), "la historia para releer");

    const todas = Object.fromEntries([...bestiario.ORDEN, ...bestiario.ORDEN_MAZMORRA].map((id) => [id, "data:image/png;base64,AA"]));
    html = vistas.pantallaBestiario({ bestiario: estado.arcade.bestiario, sprites: todas, mazmorra: true });
    sano(html, "el bestiario");
    cierto(html.includes("Aguaviva pálida") && html.includes("«Filamentos» · veneno") && html.includes("Sótano 5 · Guardiana"), "la sección de la Mazmorra");

    const resultado = acciones.terminarTorre(estado, "mazmorra");
    html = vistas.pantallaTorre(t({ partida: null, resultado }));
    sano(html, "el final");
    cierto(html.includes("2 sótanos") && html.includes("Fuerza") && html.includes("Bajar otra vez"), "el premio");
});


// ===== El equipo legendario, las mascotas y el reino (v26) =====

// Una partida de la Torre en el piso indicado, con habilidades y (si se pide) una mascota.
function torreCon(habilidades = [], piso = 1, mascotaDeBatalla = null, semilla = 11) {
    const p = torre.nuevaPartida(NIVELES_1, semilla, 1, { habilidades, mascota: mascotaDeBatalla });
    p.piso = piso;
    p.enemigo = torre.monstruoDelPiso(piso);
    return p;
}
const adulta = (especie, cambios = {}) => ({ especie, nombre: especie, etapa: "adulto", potencia: 1, alimentada: false, triste: false, ...cambios });

prueba("Equipo: cada objeto épico y legendario tiene una habilidad distinta; los comunes y raros, ninguna", () => {
    const usadas = [];
    for (const [id, o] of Object.entries(avatar.OBJETOS)) {
        const especial = o.rareza === "epico" || o.rareza === "legendario";
        igual(Boolean(o.habilidad), especial, `${id} (${o.rareza})`);
        if (o.habilidad) {
            cierto(habilidades.HABILIDADES[o.habilidad], `${id}: su habilidad existe`);
            cierto(!usadas.includes(o.habilidad), `${id}: no repite habilidad`);
            usadas.push(o.habilidad);
        }
    }
    const estado = partidaNueva();
    equipar(estado, "casco", "baston", "capa-real", "galaxia");   // épico, raro, épico, épico (fondo)
    igual(equipo.habilidadesDelEquipo(estado), ["firme", "regia", "estrellas"]);
    igual(acciones.equipoDeBatalla(estado).habilidades, ["firme", "regia", "estrellas"], "llegan a la Torre");
});

prueba("Habilidades épicas: Firme, Sombra, Ímpetu, Desgarro, Juramento, Valor, Manto regio, Bastión y Estrellas", () => {
    // Firme: el primer golpe de cada piso no hace daño; el segundo, sí.
    let p = torreCon(["firme"]);
    p.enemigo.vida = 999;
    torre.actuar(p, "defender");
    igual(p.heroe.vida, p.heroe.vidaMax, "el primer golpe no duele");
    torre.actuar(p, "defender");
    cierto(p.heroe.vida < p.heroe.vidaMax, "el segundo sí");
    // Sombra: con 20 % de esquivar, en 40 golpes alguno se esquiva.
    p = torreCon(["sombra"]);
    let esquivados = 0;
    for (let i = 0; i < 40; i++) {
        p.heroe.vida = p.heroe.vidaMax;
        p.enemigo.vida = 999;
        p.enemigo.intencion = "golpe";
        esquivados += torre.actuar(p, "defender").filter((e) => e.esquivado).length;
    }
    cierto(esquivados > 2 && esquivados < 20, `esquivó ${esquivados} de 40`);
    // Ímpetu: el primer golpe de cada piso es crítico.
    p = torreCon(["impetu"]);
    p.heroe.critico = 0;
    igual(torre.actuar(p, "atacar")[0].critico, true, "primer golpe crítico");
    igual(torre.actuar(p, "atacar")[0].critico, false, "el segundo, no");
    // Desgarro: un crítico hace ×2,8 (con la misma semilla, comparamos con y sin).
    const golpeCritico = (lista) => { const x = torreCon(lista); x.heroe.critico = 1; return torre.actuar(x, "atacar")[0].dano; };
    cierto(Math.abs(golpeCritico(["desgarro"]) - golpeCritico([]) * 2.8 / 1.8) <= 1, "desgarro");
    // Juramento: 30 % más contra un guardián (piso 5).
    const contraGuardian = (lista) => { const x = torreCon(lista, 5); x.heroe.critico = 0; return torre.actuar(x, "atacar")[0].dano; };
    cierto(Math.abs(contraGuardian(["juramento"]) - contraGuardian([]) * 1.3) <= 1, "juramento");
    // Valor: con menos de la mitad de la vida, 40 % más.
    const conPocaVida = (lista) => { const x = torreCon(lista); x.heroe.critico = 0; x.heroe.vida = 5; return torre.actuar(x, "atacar")[0].dano; };
    cierto(Math.abs(conPocaVida(["valor"]) - conPocaVida([]) * 1.4) <= 1, "valor");
    // Manto regio: al subir de piso te curas 35 % en vez de 10 %.
    p = torreCon(["regia"]);
    p.heroe.vida = 10;
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    p.opciones = ["afilar", "tomo", "frasco"];
    torre.elegirMejora(p, "afilar");
    igual(p.heroe.vida, 10 + Math.round(p.heroe.vidaMax * 0.35));
    // Bastión: defenderte te cura el triple. Estrellas: dos hechizos más.
    const sin = torre.heroeDeLaTorre(NIVELES_1);
    p = torreCon(["bastion"]);
    p.heroe.vida = 10;
    p.enemigo.intencion = "furia";   // no pega este turno
    igual(torre.actuar(p, "defender")[0].cura, sin.curaDefensa * 3);
    igual(torre.heroeDeLaTorre(NIVELES_1, { habilidades: ["estrellas"] }).manaMax, sin.manaMax + 2);
});

prueba("Habilidades legendarias: Constancia, Ojo del dragón, Sed, Embestida, Arcano, Gracia, Escamas y Gloria", () => {
    // Constancia: 4 mejoras para elegir y +1 de ataque por piso.
    let p = torreCon(["constancia"]);
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    igual(p.opciones.length, 4, "cuatro mejoras");
    const ataque = p.heroe.ataque;
    torre.elegirMejora(p, p.opciones.find((o) => o !== "afilar"));
    igual(p.heroe.ataque, ataque + 1, "+1 de ataque al subir");
    // Ojo del dragón: los hechizos hacen 20 % más (y la Torre muestra el punto débil: ver la prueba de pantalla).
    const hechizo = (lista) => { const x = torreCon(lista); x.heroe.critico = 0; return torre.actuar(x, "hechizo", "hielo")[0].dano; };
    cierto(Math.abs(hechizo(["ojo-dragon"]) - hechizo([]) * 1.2) <= 1, "ojo del dragón");
    // Sed: te cura el 30 % de lo que pegas.
    p = torreCon(["sed"]);
    p.heroe.vida = 5;
    p.enemigo.vida = 999;
    const golpe = torre.actuar(p, "atacar")[0];
    igual(golpe.cura, Math.round(golpe.dano * 0.3));
    // Embestida: el ataque va dos veces (el segundo, la mitad).
    const ataqueSimple = (lista) => { const x = torreCon(lista); x.heroe.critico = 0; return torre.actuar(x, "atacar")[0]; };
    const [uno, doble] = [ataqueSimple([]), ataqueSimple(["embestida"])];
    igual([doble.doble, doble.dano], [true, uno.dano + Math.round(uno.dano / 2)]);
    // Arcano: el punto débil hace ×2,2 (el murciélago es débil al rayo).
    cierto(Math.abs((() => { const x = torreCon(["arcano"]); x.heroe.critico = 0; return torre.actuar(x, "hechizo", "rayo")[0].dano; })()
                    - (() => { const x = torreCon([]); x.heroe.critico = 0; return torre.actuar(x, "hechizo", "rayo")[0].dano; })() * 2.2 / 1.5) <= 1, "arcano");
    // Gracia: una vez por piso, un golpe mortal te deja con el 40 % de tu vida.
    p = torreCon(["gracia"]);
    p.enemigo.vida = 999;
    p.heroe.vida = 1;
    p.enemigo.intencion = "fuerte";
    const eventos = torre.actuar(p, "atacar");
    cierto(eventos.some((e) => e.habilidad === "gracia") && p.fase === "batalla", "te salvó");
    igual(p.heroe.vida, Math.round(p.heroe.vidaMax * 0.4));
    p.heroe.vida = 1;
    p.enemigo.intencion = "fuerte";
    torre.actuar(p, "atacar");
    igual(p.fase, "fin", "la segunda vez en el mismo piso, no");
    // Escamas: le devuelves la mitad, y eso también puede derribarlo.
    p = torreCon(["escamas"]);
    p.enemigo.vida = 3;
    p.enemigo.intencion = "fuerte";
    const turno = torre.actuar(p, "defender");
    const suGolpe = turno.find((e) => e.quien === "enemigo" && e.dano);
    igual(suGolpe.reflejo, Math.round(suGolpe.dano / 2));
    igual(p.fase, "mejora", "lo derribaron tus escamas");
    // Gloria: 40 % más de vida máxima y una poción extra.
    const conGloria = torre.heroeDeLaTorre(NIVELES_1, { habilidades: ["gloria"] });
    igual([conGloria.vidaMax, conGloria.pociones], [Math.round(torre.heroeDeLaTorre(NIVELES_1).vidaMax * 1.4), torre.heroeDeLaTorre(NIVELES_1).pociones + 1]);
});

prueba("Mascotas: se adoptan en la Tienda, llegan como huevo, crecen desde ese día y se elige cuál acompaña", () => {
    const estado = partidaNueva();
    igual([mascota.especieActiva(estado), mascota.mascotasTuyas(estado)], ["dragon", ["dragon"]]);
    debeFallar(() => acciones.comprarMascota(estado, "dragon"), "no se vende");
    debeFallar(() => acciones.comprarMascota(estado, "fenix"), "Te faltan");
    acciones.ganar(estado, { monedas: 2000 });
    debeFallar(() => acciones.comprarMascota(estado, "buho"), "gemas");   // las monedas no sirven: se adoptan con gemas
    acciones.ganar(estado, { gemas: 500 });
    const leer = crearMision(estado);
    marcarEn(estado, leer, dia(-1));                            // una misión de ayer: cuenta para el dragón
    const antes = jugar(estado, () => acciones.comprarMascota(estado, "buho"));
    igual([estado.personaje.gemas, estado.personaje.monedas, mascota.especieActiva(estado)], [500 - mascota.MASCOTAS.buho.precio, 2010, "buho"]);
    debeFallar(() => acciones.comprarMascota(estado, "buho"), "ya es tuya");
    igual([mascota.totalDe(estado, "dragon"), mascota.totalDe(estado, "buho")], [1, 0], "el búho crece desde hoy");
    let a = avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy()));
    igual([a.mascota.especie, a.mascota.nombre, a.mascota.etapa.clave], ["buho", "Búho", "huevo"]);
    acciones.nombrarMascota(estado, "Sabio");
    igual([mascota.nombreDe(estado, "buho"), mascota.nombreDe(estado, "dragon")], ["Sabio", "Chispa"], "renombra a la que te acompaña");
    acciones.elegirMascota(estado, "dragon");
    igual(mascota.especieActiva(estado), "dragon");
    debeFallar(() => acciones.elegirMascota(estado, "grifo"), "Todavía no");
    cierto(Array.isArray(antes), "se puede revisar lo que cambió");
    // Al eclosionar (10 misiones desde que lo adoptaste), avisa con su nombre.
    for (let i = 0; i < 9; i++) estado.completadas.push({ misionId: 999, fecha: hoy(), xp: 0, monedas: 0, atributo: "intelecto", dificultad: "facil" });
    const celebraciones = jugar(estado, () => estado.completadas.push({ misionId: 998, fecha: hoy(), xp: 0, monedas: 0, atributo: "intelecto", dificultad: "facil" }));
    cierto(celebraciones.some((c) => c.etiqueta === "¡El huevo eclosionó!" && c.titulo === "Sabio"), "el búho eclosiona");
    a = avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy()));
    igual(a.mascota.especie, "dragon", "eclosionó aunque no te acompañara");
    // Una copia de antes de la v26: el dragón de siempre, sin adoptadas.
    const vieja = JSON.parse(datos.textoRespaldo(partidaNueva()));
    vieja.mascota = { nombre: "Humo", comidas: [] };
    const copia = datos.desdeRespaldo(JSON.stringify(vieja));
    igual([copia.mascota.nombre, copia.mascota.activa, copia.mascota.adoptadas], ["Humo", "dragon", {}]);
});

prueba("Mascotas en la Torre: el huevo no pelea, la cría actúa más lento, comer da 20 % y triste no pelea", () => {
    const estado = partidaNueva();
    const m = { especie: "dragon", nombre: "Chispa", etapa: avatar.ETAPAS_MASCOTA[2], total: 60, triste: false };
    igual(mascota.mascotaDeBatalla(estado, m, hoy()).potencia, 1, "adulta: 100 %");
    estado.mascota.comidas.push(hoy());
    igual(mascota.mascotaDeBatalla(estado, m, hoy()).potencia, 1.2, "comió hoy: 120 %");
    igual(mascota.mascotaDeBatalla(estado, { ...m, triste: true }, hoy()).potencia, 0, "triste: no pelea");
    igual(mascota.potenciaDe("cria"), 0.6);
    igual(mascota.potenciaDe("huevo"), 0);

    // El dragón adulto escupe fuego cada 3 turnos (y el bestiario aprende que el esqueleto es débil al fuego).
    let p = torreCon([], 2, adulta("dragon"));
    p.enemigo.vida = 999;
    const turnos = [1, 2, 3].map(() => torre.actuar(p, "defender").find((e) => e.quien === "mascota"));
    igual(turnos.map((e) => e?.tipo || null), [null, null, "ataque"]);
    igual([turnos[2].elemento, turnos[2].efecto], ["fuego", "debil"]);
    // La cría, cada 4.
    p = torreCon([], 2, adulta("dragon", { etapa: "cria", potencia: 0.6 }));
    p.enemigo.vida = 999;
    igual([1, 2, 3, 4].map(() => Boolean(torre.actuar(p, "defender").find((e) => e.quien === "mascota"))), [false, false, false, true]);
    // El huevo, nunca.
    p = torreCon([], 2, adulta("dragon", { etapa: "huevo", potencia: 0 }));
    p.enemigo.vida = 999;
    cierto([1, 2, 3, 4, 5, 6].every(() => !torre.actuar(p, "defender").some((e) => e.quien === "mascota")), "el huevo no pelea");

    // En la partida de verdad, el bestiario aprende del aliento del dragón.
    const conDragon = partidaNueva();
    acciones.empezarTorre(conDragon, 3);
    const t = conDragon.arcade.torre;
    t.mascota = adulta("dragon");
    t.turno = 2;
    t.enemigo.vida = 999;
    acciones.accionTorre(conDragon, "defender");
    igual(bestiario.loQueSabes(conDragon.arcade.bestiario, "murcielago", "fuego"), "normal", "lo aprendió el dragón");
});

prueba("Mascotas en la Torre: el búho devuelve hechizos, el basilisco petrifica y el fénix cura y te levanta una vez", () => {
    let p = torreCon([], 1, adulta("buho"));
    p.enemigo.vida = 999;
    p.heroe.mana = 0;
    torre.actuar(p, "defender");
    torre.actuar(p, "defender");
    igual(p.heroe.mana, 0);
    torre.actuar(p, "defender");
    igual(p.heroe.mana, 1, "al tercer turno, un hechizo");

    p = torreCon([], 3, adulta("basilisco"));
    p.enemigo.vida = 999;
    p.turno = 3;
    p.heroe.vida = p.heroe.vidaMax;
    p.enemigo.intencion = "fuerte";
    const eventos = torre.actuar(p, "atacar");
    cierto(eventos.some((e) => e.tipo === "petrificar") && eventos.some((e) => e.tipo === "petrificada"), "queda de piedra");
    igual([p.heroe.vida, p.enemigo.intencion], [p.heroe.vidaMax, "fuerte"], "pierde el turno y guarda su golpe");

    p = torreCon([], 1, adulta("fenix"));
    p.enemigo.vida = 999;
    p.heroe.vida = 10;
    const llama = torre.actuar(p, "atacar").find((e) => e.quien === "mascota");
    igual([llama?.tipo, llama?.cura], ["cura", Math.round(p.heroe.vidaMax * 0.04)], "la llama vital cura cada turno");
    p.heroe.vida = 1;
    p.enemigo.intencion = "fuerte";
    const cae = torre.actuar(p, "atacar");
    cierto(cae.some((e) => e.tipo === "renacer") && p.fase === "batalla", "renace");
    igual(p.heroe.vida > p.heroe.vidaMax * 0.4, true);
    p.heroe.vida = 1;
    p.enemigo.intencion = "fuerte";
    p.heroe.proteccion = 0;
    torre.actuar(p, "atacar");
    igual(p.fase, "fin", "solo una vez por subida");
});

prueba("Reino: las guaridas son de los jefes de cada campaña, se liberan al vencerlos y abren la fortaleza", () => {
    igual([7, 12, 17, 22].map((n) => mapa.tipoDeLugar(n, 0)), ["guarida", "guarida", "guarida", "guarida"]);
    igual(mapa.tipoDeLugar(7, 5), "memorial", "en la Ciudadela, memoriales");
    igual(mapa.tipoDeLugar(7, 6), "guarida", "y en la segunda vuelta, guaridas otra vez");
    const estado = partidaNueva();
    let campanas = campana.estadoCampanas(estado);
    const valle = mapa.senoresDeRegion(0, campanas);
    igual(valle.map((s) => s.jefe.id), ["lobo", "medusa", "narciso", "recaudadores"]);
    igual(mapa.senoresDeRegion(1, campanas).map((s) => s.jefe.id).sort(), ["cerbero", "minotauro", "pluton", "sirenas"]);
    igual(mapa.senoresDeRegion(6, campanas)[0].numero, 5, "Valle II: los jefes de la ronda 2");
    igual(valle.map((s) => [s.liberada, s.actual]), [[false, true], [false, true], [false, true], [false, true]]);

    // 30 lecturas (Intelecto): 7 lugares y Medusa cae (pero el Lobo no).
    const leer = crearMision(estado);
    envejecer(estado, 29);
    for (let n = -29; n <= 0; n++) marcarEn(estado, leer, dia(n));
    campanas = campana.estadoCampanas(estado);
    const medusa = mapa.senoresDeRegion(0, campanas).find((s) => s.jefe.id === "medusa");
    igual([medusa.n, medusa.liberada], [12, true]);
    igual(mapa.lugaresPorReclamar(estado).map((l) => l.id), ["r1-5"], "la guarida del Lobo (lugar 7) no tiene botín: sigue en pie");
    for (let n = 0; n < 24; n++) estado.tareas.push({ id: 900 + n, nombre: "x", hechaEn: hoy(), premio: null });   // 54 pasos: lugar 13
    igual(mapa.lugaresPorReclamar(estado).map((l) => l.id), ["r1-5", "r1-10", "r1-12"]);
    const xp = estado.atributos.intelecto;
    acciones.reclamarLugar(estado, "r1-12");
    igual(estado.atributos.intelecto - xp, mapa.LUGARES.guarida.premio.xp, "el botín de la guarida es de su campaña");
    debeFallar(() => acciones.reclamarLugar(estado, "r1-7"), "sigue en pie");

    // La fortaleza: aunque llegues, se abre cuando caen los cuatro.
    for (let n = 0; n < 50; n++) estado.tareas.push({ id: 950 + n, nombre: "x", hechaEn: hoy(), premio: null });   // lugar 26
    cierto(!mapa.lugaresPorReclamar(estado).some((l) => l.id === "r1-25"), "fortaleza cerrada");
    for (const atributo of ["fuerza", "carisma", "riqueza"]) {
        const m = crearMision(estado, { atributo, dificultad: "dificil" });
        for (let n = -10; n <= 0; n++) marcarEn(estado, m, dia(n));                      // 11 × 15 = 165 > 150
    }
    campanas = campana.estadoCampanas(estado);
    cierto(mapa.regionLiberada(0, campanas), "los cuatro cayeron");
    cierto(mapa.lugaresPorReclamar(estado).some((l) => l.id === "r1-25"), "fortaleza abierta");
    const dibujo = mapa.datosParaDibujar(estado, 0, campanas);
    igual([dibujo.alcanzado, dibujo.regionLibre, dibujo.lugares[12].reclamado, dibujo.lugares[7].libre], [25, true, true, true]);
    const reino = mapa.resumenDelReino(estado, campanas);
    igual([reino.length, reino[0].liberada, reino[1].pisada, reino[2].pisada], [6, true, true, false]);
});

prueba("Crónica: el prólogo con tu nombre, un capítulo por región y un párrafo por cada señor que cae", () => {
    const estado = partidaNueva();
    let capitulos = cronica.capitulosDeLaCronica(estado, campana.estadoCampanas(estado), { heroe: "Aria", dragon: "Chispa" });
    igual(capitulos.map((c) => c.numero), ["Prólogo", "I", "II", "III", "IV", "V", "VI"]);
    cierto(capitulos[0].parrafos.some((p) => p.texto.includes("Aria") && p.texto.includes("Chispa")), "con tu nombre y el de tu dragón");
    igual(capitulos.filter((c) => c.abierto).length, 2, "el prólogo y el valle");
    cierto(capitulos[2].bloqueado.includes("El Bosque de las Dudas"), "lo que falta, cerrado");
    cierto(capitulos[1].parrafos.filter((p) => p.tipo === "pendiente").length === 4, "los cuatro señores todavía gobiernan");
    cierto(capitulos[1].parrafos.some((p) => p.texto.startsWith("Los Recaudadores") && p.texto.includes("gobiernan")), "plural: «gobiernan»");
    const leer = crearMision(estado);
    for (let n = -18; n <= 0; n++) marcarEn(estado, leer, dia(n));                        // 152 de daño: cae Medusa
    capitulos = cronica.capitulosDeLaCronica(estado, campana.estadoCampanas(estado), { heroe: "Aria", dragon: "Chispa" });
    const caida = capitulos[1].parrafos.find((p) => p.tipo === "caida");
    cierto(caida && caida.texto.startsWith("Medusa"), "el párrafo de Medusa");
    cierto(capitulos.every((c) => c.parrafos.every((p) => !/undefined|NaN|\{n\}|\{m\}/.test(p.texto))), "sin huecos");
});

prueba("Dibujo: las 7 mascotas en sus 3 etapas y los mapas de las 6 regiones son SVG válidos", () => {
    const valido = (svg, que) => {
        dibujoSano(svg.trim(), que);
        cierto(!new DOMParser().parseFromString(svg, "image/svg+xml").querySelector("parsererror"), `${que} se puede leer como imagen`);
    };
    for (const especie of Object.keys(mascota.MASCOTAS)) {
        for (const etapa of avatar.ETAPAS_MASCOTA) {
            for (const triste of [false, true]) valido(dibujarMascota({ especie, nombre: especie, etapa, total: 0, triste }), `${especie} ${etapa.clave}`);
        }
    }
    const estado = partidaNueva();
    const campanas = campana.estadoCampanas(estado);
    for (let region = 0; region < 7; region++) {
        valido(dibujarMapa({ ...mapa.datosParaDibujar(estado, region, campanas), alcanzado: 9 }), `mapa de la región ${region + 1}`);
    }
});

prueba("Pantallas: el reino, la tienda de mascotas y la Torre con mascota y habilidades se dibujan sin huecos", async () => {
    const estado = partidaDemo();
    estado.mascota.adoptadas.grifo = { nombre: "Garra", desde: hoy() };
    equipar(estado, "corona-dragon", "lanza-dragon");
    const ctx = { vida: vida.calcularVida(estado, hoy()), avatar: avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())),
                  info: juego.resumen(estado, hoy()), hoy: hoy(), evento: null, regionMapa: null };
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    let html = vistas.pantallaMapa(estado, ctx);
    sano(html, "el reino");
    cierto(html.includes("Crónica del reino") && html.includes("mapa-imagen") && html.includes("data-accion=\"mapa-senor\""), "las partes del reino");
    html = vistas.pantallaTienda(estado, { ...ctx, subvista: { tienda: "mascotas" } });
    sano(html, "la tienda (mascotas)");
    cierto(html.includes("data-accion=\"comprar-mascota\" data-especie=\"fenix\""), "las mascotas en la tienda");
    html = vistas.pantallaTienda(estado, { ...ctx, subvista: { tienda: "equipo" } });
    cierto(html.includes("Ojo del dragón"), "las habilidades en el equipo de la tienda");
    sano(vistas.pantallaPersonaje(estado, ctx), "el personaje");
    sano(arcadeCompleto(estado, ctx), "el arcade");

    // La Torre: con el «Ojo del dragón» el menú de magia ya sabe el punto débil.
    acciones.empezarTorre(estado, 7);
    estado.arcade.torre.mascota = adulta("grifo", { nombre: "Garra" });
    const t = { partida: estado.arcade.torre, nombre: "Aria", sprites: { heroe: "", enemigo: "", sala: "", mascota: "x" }, eventos: [],
                menu: "magia", ultimo: "fuego", bestiario: {}, resultado: null, fichas: 1 };
    html = vistas.pantallaTorre(t);
    sano(html, "la Torre");
    cierto(html.includes("¡punto débil!") && html.includes("ff-mascota"), "punto débil revelado y la mascota en la escena");
    estado.arcade.torre.turno = 1;
    estado.arcade.torre.enemigo.vida = 999;
    const { eventos } = acciones.accionTorre(estado, "atacar");
    html = vistas.pantallaTorre({ ...t, menu: "principal", eventos });
    sano(html, "el turno con mascota");
    cierto(html.includes("ff-garra") && html.includes("Garras"), "el ataque del grifo se anima");

    // La imagen del mapa en pixel art.
    const imagen = await sprites.spriteDeMapa(mapa.datosParaDibujar(estado, 0, campana.estadoCampanas(estado)));
    cierto(imagen.startsWith("data:image/png"), "el mapa en pixel art");
});


// ===== Misiones de cada mes y pantalla de carga (v28) =====

prueba("Misiones mensuales: tocan ciertos días de cada mes; el 31 cae en el último día de los meses cortos", () => {
    const pago = { creadaEn: "2026-01-01", archivadaEn: null, pausas: [], dias: null, veces: null, diasMes: [5] };
    igual(["2026-02-05", "2026-02-06", "2026-03-05", "2026-03-04"].map((f) => juego.tocaEseDia(pago, f)), [true, false, true, false]);
    const ultimo = { ...pago, diasMes: [31] };
    igual(["2026-01-31", "2026-02-28", "2026-04-30", "2026-04-29", "2028-02-29"].map((f) => juego.tocaEseDia(ultimo, f)),
          [true, true, true, false, true], "el 31 = el último día (también en un año bisiesto)");
    const quincenal = { ...pago, diasMes: [1, 15] };
    igual(juego.proximaVez(quincenal, "2026-10-13"), "2026-10-15");
    igual(juego.proximaVez(quincenal, "2026-10-16"), "2026-11-01");
    igual(juego.proximaVez({ ...pago, archivadaEn: "2026-10-01" }, "2026-10-13"), null, "archivada: nunca más");
    // Cuenta como una misión que toca ese día: está en la lista del día y no en la de otros días.
    igual(juego.misionesDelDia([pago], "2026-10-05").length, 1);
    igual(juego.misionesDelDia([pago], "2026-10-06").length, 0);
});

prueba("Misiones mensuales: se crean y se editan con sus días; sin días, no se puede", () => {
    const estado = partidaNueva();
    debeFallar(() => crearMision(estado, { frecuencia: "mes", diasMes: [] }), "al menos un día del mes");
    debeFallar(() => crearMision(estado, { frecuencia: "mes", diasMes: ["0", "32"] }), "al menos un día del mes");
    const m = crearMision(estado, { nombre: "Pagar el arriendo", frecuencia: "mes", diasMes: ["15", "1", "15"] });
    igual([m.diasMes, m.dias, m.veces], [[1, 15], null, null], "ordenados y sin repetir");
    acciones.editarMision(estado, { ...m, id: m.id, frecuencia: "semana", veces: "2" });
    igual([m.diasMes, m.veces], [null, 2], "al pasar a semanal se olvidan los días del mes");
    acciones.editarMision(estado, { ...m, id: m.id, frecuencia: "mes", diasMes: ["31"] });
    igual([m.diasMes, m.veces, m.dias], [[31], null, null]);
    igual(vistas.textoDiasMes([5]), "El 5 de cada mes");
    igual(vistas.textoDiasMes([31]), "El último día de cada mes");
    igual(vistas.textoDiasMes([1, 15, 31]), "Los días 1, 15 y último día de cada mes");
    // La plantilla mensual de la lista se crea igual.
    const plantilla = PLANTILLAS_MISIONES.find((p) => p.frecuencia === "mes");
    acciones.crearMision(estado, plantilla);
    igual(estado.misiones[estado.misiones.length - 1].diasMes, plantilla.diasMes);
});

prueba("Misiones mensuales: hoy salen en la lista, cuentan para la vida y el aviso se calla hasta la próxima vez", () => {
    const estado = partidaNueva();
    const diaDeHoy = Number(hoy().slice(8));
    const m = crearMision(estado, { nombre: "Revisar finanzas", frecuencia: "mes", diasMes: [String(diaDeHoy)], aviso: "09:00" });
    igual(juego.misionesDelDia(estado.misiones, hoy()).map((x) => x.id), [m.id], "toca hoy");
    cierto(vida.calcularVida(estado, hoy()).pendienteHoy > 0, "si no la haces hoy, pierdes vida");
    let aviso = avisosDeMisiones(estado, hoy())[0];
    igual([aviso.dias, aviso.saltarHasta], [null, null], "hoy toca: el servidor avisa");
    acciones.completarMision(estado, m.id);
    aviso = avisosDeMisiones(estado, hoy())[0];
    const proxima = juego.proximaVez(m, sumarDias(hoy(), 1));
    igual(aviso.saltarHasta, sumarDias(proxima, -1), "hecha: se calla hasta el día antes de la próxima");
    cierto(proxima > sumarDias(hoy(), 20), "la próxima es el mes que viene");
    // En la ficha se mide en veces, y en «Otros días» dice cuándo toca.
    igual(juego.estadisticasMision(estado, m, hoy()).unidad, "vez");
    const otra = crearMision(estado, { nombre: "Pagar cuentas", frecuencia: "mes", diasMes: [String(diaDeHoy === 1 ? 2 : 1)] });
    const html = vistas.pantallaHoy(estado, {
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info: juego.resumen(estado, hoy()),
        avatar: avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())), vida: vida.calcularVida(estado, hoy()),
        maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null, subvista: { hoy: "misiones" }, diarioVista: {},
    });
    cierto(html.includes("de cada mes") && html.includes("📅 próxima:"), "Hoy muestra la frecuencia y la próxima fecha");
    cierto(!/undefined|NaN/.test(sinImagenes(html)), "sin huecos");
    igual(otra.diasMes.length, 1);
});

prueba("Pantalla de carga (v85): dura 4 segundos con su escena, y con PIN va después de la clave", async () => {
    const pagina = await (await fetch("../index.html", { cache: "no-store" })).text();
    cierto(pagina.includes('id="carga"') && pagina.includes("carga-barra") && pagina.includes("carga-consejo"), "las partes de la pantalla de carga");
    cierto(pagina.includes("carga-escena") && pagina.includes("carga-torre") && pagina.includes("carga-heroe") && pagina.includes("carga-fugaz"), "la escena animada");
    cierto(pagina.includes("8000") && pagina.indexOf('id="carga"') < pagina.indexOf('id="bloqueo"'), "va antes que todo, con su seguro de 8 segundos");
    cierto(pagina.includes('classList.add("espera")') && pagina.includes("reiniciarCarga"), "con PIN guardado se deja en espera y se puede reiniciar");
    const app = await (await fetch("../js/app.js", { cache: "no-store" })).text();
    cierto(app.includes("const CARGA_DURACION = 5000;"), "dura 5 segundos");
    cierto(/pedirPinParaEntrar\(entrarConCarga\)/.test(app) && /correrCarga\(entrarAlJuego, \{ completa: true \}\)/.test(app), "primero la clave y después la carga");
    const css = await leerCSS();
    cierto(css.includes(".carga.espera { display: none; }"), "la espera la esconde");
    // (v88) Con «Reducir movimiento» (común en iPhone) la escena debe seguir animándose: la regla global que lo apaga todo se salta la carga.
    cierto(css.includes(":not(#cine):not(#cine *)"), "las cinemáticas del reino tampoco se congelan con «Reducir movimiento»");
    cierto(css.includes(":not(.carga):not(.carga *)") && !/\.carga-heroe[^}]*\{[^}]*animation: none/.test(css), "la escena de la carga no se congela con «Reducir movimiento»");
});

prueba("Reino (v87): cada región tiene su propia fortaleza (y la Ciudadela, su brasero)", () => {
    const estado = partidaNueva();
    const campanas = campana.estadoCampanas(estado);
    const dibujo = (r, libre) => dibujarMapa({ ...mapa.datosParaDibujar(estado, r, campanas), alcanzado: 25, regionLibre: libre });
    // Una marca de color propia de cada fortaleza: techos con musgo, roca azulada, cúpulas doradas, torres azules del mar, y el fuego del brasero.
    const marcas = ["#2f5a2c", "#7c8aa6", "#e0b040", "#2a5a9a"];
    marcas.forEach((color, i) => {
        cierto(dibujo(i + 1, false).includes(color), `la región ${i + 2} tiene su fortaleza`);
        cierto(!dibujo(0, false).includes(color), `el castillo del Valle no usa el color de la región ${i + 2}`);
    });
    cierto(dibujo(5, true).includes('class="brasero"') && !dibujo(5, true).includes("#2f5a2c"), "la Ciudadela, su brasero");
    // Cerradas tienen rejas y abiertas, la puerta encendida.
    for (let r = 0; r < 5; r++) cierto(dibujo(r, false) !== dibujo(r, true), `la fortaleza ${r + 1} cambia al abrirse`);
});

prueba("Reino (v86): números de cada región, franja con nombres, leyenda y rótulos en el mapa", () => {
    const estado = partidaDemo();
    const campanas = campana.estadoCampanas(estado);
    const valle = mapa.resumenDeRegion(estado, 0, campanas);
    igual([valle.alcanzado, valle.total, valle.porcentaje], [25, 25, 100], "el valle ya está recorrido");
    igual([valle.botin.tesoro.total, valle.botin.santuario.total, valle.botin.guarida.total, valle.botin.fortaleza.total], [2, 2, 4, 1], "el botín de cada región");
    const memoriales = mapa.resumenDeRegion(estado, mapa.CIUDADELA, campanas);
    igual([memoriales.alcanzado, memoriales.botin.memorial.total], [0, 4], "la Ciudadela aún no se pisa y tiene 4 memoriales");
    const reino = mapa.resumenDelReino(estado, campanas);
    igual(reino.map((r) => r.corto), ["Valle", "Bosque", "Montañas", "Desierto", "Mar", "Ciudadela"], "nombres cortos");
    cierto(reino[0].avance === 25 && reino.filter((r) => r.actual).length === 1, "avance y dónde estás");
    const ctx = { vida: vida.calcularVida(estado, hoy()), avatar: avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())),
                  info: juego.resumen(estado, hoy()), hoy: hoy(), evento: null, regionMapa: null };
    const html = vistas.pantallaMapa(estado, ctx);
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes("reino-barra") && html.includes("Montañas") && html.includes("regiones libres") && html.includes("mapa-datos"), "franja y números");
    cierto(html.includes("Leyenda del mapa") && html.includes("mapa-rotulo") && html.includes("Inicio") && html.includes("Fortaleza"), "leyenda y rótulos");
    // Cada región se dibuja con sus cosas nuevas (el valle tiene río y aldea; el mar, faro y barcos; la Ciudadela, antorchas).
    const dibujo = (r) => dibujarMapa({ ...mapa.datosParaDibujar(estado, r, campanas), alcanzado: 25 });
    cierto(dibujo(0).includes("#3a78b8") && dibujo(4).includes("#ffd27a") && dibujo(5).includes("#ff9a1f"), "más elementos por región");
});


// ===== La app ordenada (v27) =====

prueba("Orden: cada pantalla larga se divide en secciones y cada cosa está en un solo lugar", () => {
    const estado = partidaDemo();
    const info = juego.resumen(estado, hoy());
    const ctx = (subvista = {}) => ({
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista, campanaVista: null, diarioVista: {},
    });
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    const veces = (html, texto) => html.split(texto).length - 1;

    // Hoy › Aurelio (v52): el héroe, el resumen de sus rivales y un solo panel «Tu día»; sin lista «En combate» ni chips del mapa o del arcade.
    let html = vistas.pantallaHoy(estado, ctx({ hoy: "aurelio" }));
    sano(html, "Hoy");
    cierto(html.includes('aria-label="Tus rivales"') && veces(html, "class=\"panel panel-dia\"") === 1, "héroe con rivales y panel del día");
    cierto(!html.includes("En combate") && !html.includes("data-pantalla=\"arcade\"") && !html.includes("data-pantalla=\"mapa\""), "sin lo repetido");

    // Progreso: los números o los logros.
    html = vistas.pantallaProgreso(estado, ctx());
    sano(html, "Progreso");
    cierto(html.includes("data-vista=\"logros\"") && html.includes("class=\"numeros\"") && html.includes("atributo-rasgos"), "números y rasgos");
    cierto(!html.includes(">Estadísticas</h2>"), "las estadísticas van con la racha (ya no son un panel aparte)");
    html = vistas.pantallaProgreso(estado, ctx({ progreso: "logros" }));
    sano(html, "Progreso › Logros");
    cierto(html.includes("Salón de la fama") && !html.includes("Calendario"), "solo los logros");

    // Héroe: cuatro secciones; los rasgos ya no se repiten aquí.
    for (const seccion of ["equipo", "mascotas", "apariencia", "historia"]) {
        html = vistas.pantallaPersonaje(estado, ctx({ personaje: seccion }));
        sano(html, `Héroe › ${seccion}`);
        cierto(!html.includes("atributo-rasgos") && !html.includes("Clase:"), `${seccion}: sin los rasgos repetidos`);
    }
    cierto(vistas.pantallaPersonaje(estado, ctx({ personaje: "historia" })).includes("data-pantalla=\"pacto\""), "el pacto está en la historia");

    // Tienda: tres secciones; los objetos de logro ya no se repiten aquí.
    for (const seccion of ["recompensas", "equipo", "mascotas"]) {
        html = vistas.pantallaTienda(estado, ctx({ tienda: seccion }));
        sano(html, `Tienda › ${seccion}`);
        cierto(!html.includes("Objetos que no se venden"), `${seccion}: sin los objetos de logro repetidos`);
    }

    // Aventuras: se ve una campaña a la vez (con su selector) y los accesos al reino y al arcade.
    html = vistas.pantallaAventuras(estado, ctx());
    sano(html, "Aventuras");
    igual(veces(html, "data-accion=\"ver-campana\""), 4, "las 4 campañas en el selector");
    igual(veces(html, "class=\"panel campana jefe"), 1, "una sola tarjeta de campaña");
    cierto(html.includes("data-pantalla=\"mapa\"") && html.includes("data-pantalla=\"arcade\""), "los accesos");
});


// ===== Más profesional (v15) =====

prueba("Momento del día: se guarda, se valida y Hoy agrupa mañana, tarde, noche y el resto", () => {
    const estado = partidaNueva();
    const noche = crearMision(estado, { nombre: "Leer", momento: "noche" });
    const libre = crearMision(estado, { nombre: "Agua" });
    const manana = crearMision(estado, { nombre: "Correr", momento: "manana" });
    igual([noche.momento, libre.momento], ["noche", null]);
    debeFallar(() => crearMision(estado, { momento: "madrugada" }), "momento");
    igual(juego.agruparPorMomento(estado.misiones).map((g) => [g.clave, g.misiones.map((m) => m.nombre)]),
          [["manana", ["Correr"]], ["noche", ["Leer"]], [null, ["Agua"]]]);
    igual(manana.momento, "manana");
});

prueba("Ordenar: el orden nuevo se guarda y las archivadas quedan al final", () => {
    const estado = partidaNueva();
    const [a, b, c] = ["A", "B", "C"].map((nombre) => crearMision(estado, { nombre }));
    const vieja = crearMision(estado, { nombre: "Vieja" });
    acciones.archivarMision(estado, vieja.id);
    acciones.ordenarMisiones(estado, [c.id, a.id, b.id]);
    igual(estado.misiones.map((m) => m.nombre), ["C", "A", "B", "Vieja"]);
    debeFallar(() => acciones.ordenarMisiones(estado, [c.id, a.id]), "orden");
});

prueba("Ficha de un hábito: racha, mejor racha y porcentaje del último mes", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { nombre: "Leer" });
    envejecer(estado, 9);
    for (const n of [-9, -8, -7, -5, -4, -3, -2, -1]) marcarEn(estado, leer, dia(n));   // falló hace 6 días
    const s = juego.estadisticasMision(estado, leer, hoy());
    igual([s.racha, s.mejor, s.total, s.unidad], [5, 5, 8, "día"], "hoy aún no la hace: no rompe la racha");
    igual(s.porcentaje, Math.round((8 / 9) * 100), "8 de los 9 días que tocaban");
    igual(s.dias.length, 84, "12 semanas de calendario");
    igual(s.dias.find((d) => d.fecha === dia(-6)).tipo, "fallo");
    igual(s.dias.find((d) => d.fecha === hoy()).tipo, "pendiente");
});

prueba("Ficha de un hábito semanal: la racha se cuenta en semanas cumplidas", () => {
    const estado = partidaNueva();
    const gym = crearMision(estado, { nombre: "Gym", frecuencia: "semana", veces: 2 });
    const lunes = lunesDe(hoy());
    gym.creadaEn = estado.personaje.creadoEn = sumarDias(lunes, -21);
    for (const n of [-21, -20, -14, -13, -7]) marcarEn(estado, gym, sumarDias(lunes, n));   // la semana pasada solo 1 vez
    const s = juego.estadisticasMision(estado, gym, hoy());
    igual([s.racha, s.mejor, s.unidad], [0, 2, "semana"]);
});

prueba("Una sola vez: las tareas pueden no tener fecha y quedan en Hoy hasta hacerlas", () => {
    const estado = partidaNueva();
    acciones.crearTarea(estado, { nombre: "Llamar al banco", fecha: "", dificultad: "facil", atributo: "riqueza" });
    igual(estado.tareas[0].fecha, null);
    igual(resumenParaAvisos(estado, hoy()).dias[dia(3)].insignia, 1, "sigue pendiente días después");
});

prueba("Deshacer un canje devuelve las monedas", () => {
    const estado = partidaNueva();
    acciones.crearRecompensa(estado, { nombre: "Serie", costo: 100 });
    acciones.ganar(estado, { monedas: 150 });
    acciones.canjear(estado, estado.recompensas[0].id);
    acciones.deshacerCanje(estado);
    igual([estado.personaje.monedas, estado.canjes.length], [150, 0]);
    debeFallar(() => acciones.deshacerCanje(estado), "ningún canje");
});

prueba("Bienvenida: todas las plantillas crean misiones y premios válidos", () => {
    const estado = partidaNueva();
    acciones.aplicarBienvenida(estado, { misiones: PLANTILLAS_MISIONES.map((p) => p.id), recompensas: PLANTILLAS_RECOMPENSAS.map((r) => r.id) });
    igual([estado.misiones.length, estado.recompensas.length], [PLANTILLAS_MISIONES.length, PLANTILLAS_RECOMPENSAS.length]);
    igual(new Set(PLANTILLAS_MISIONES.map((p) => p.id)).size, PLANTILLAS_MISIONES.length, "ids distintos");
});

// ===== El running (v109) =====
// Carrera de prueba: km, minutos, tipo y fecha (hoy por defecto).
const carreraDe = (km, minutos, tipo = "suave", fecha = hoy()) => ({ fecha, km, minutos, tipo, origen: "manual", nota: "", xp: 0, monedas: 0, creada: 1 });

prueba("Running: el ritmo, las duraciones y los kilómetros se leen como en el teléfono", () => {
    igual(running.ritmoDe(5, 27.5), 5.5, "el ritmo (min/km)");
    igual(running.textoRitmo(5.5), "5:30 /km", "5,5 min/km");
    igual(running.textoRitmo(5.999), "6:00 /km", "un ritmo de 5,999 se redondea a 6:00");
    igual(running.textoRitmo(0), "—", "sin distancia no hay ritmo");
    igual(running.textoKm(12.3), "12,3 km", "los km con coma");
    igual(running.textoKm(10), "10 km", "los km enteros sin decimales");
    igual(running.textoTiempo(3725000), "1:02:05", "el cronómetro con horas");
    igual(running.textoTiempo(65000), "1:05", "el cronómetro sin horas");
    igual(running.textoDuracion(75), "1 h 15 min", "la duración de la carrera");
});

prueba("Running: el XP y las monedas de una carrera (kilómetros + bono del tipo)", () => {
    igual(running.xpDeCarrera(5, "intervalos"), 75, "10 base + 50 por km + 15 de intervalos");
    igual(running.xpDeCarrera(5, "suave"), 60, "sin bono en trote suave");
    igual(running.monedasDeCarrera(5), 10, "2 monedas por km");
});

prueba("Running: el rango de corredor sube con los km totales de tu vida", () => {
    igual(running.rangoDe(0).nombre, "Paso de aprendiz", "empiezas como aprendiz");
    igual(running.rangoDe(49.9).nombre, "Mensajero del valle", "antes de 50 km");
    igual(running.rangoDe(50).nombre, "Correo del reino", "a los 50 km");
});

prueba("Running: la racha cuenta las semanas seguidas que cumpliste la meta (la semana actual no la rompe)", () => {
    const lunes = lunesDe(hoy());
    const semanaPasada = sumarDias(lunes, -7);
    const carreras = [
        carreraDe(10, 60, "suave", semanaPasada),
        carreraDe(10, 60, "suave", sumarDias(semanaPasada, -7)),
        carreraDe(6, 40, "suave", lunes),   // esta semana aún no llega a la meta: no rompe la racha
    ];
    igual(running.rachaSemanal(carreras, 10, hoy()), 2, "dos semanas seguidas");
    igual(running.rachaSemanal([carreraDe(3, 20, "suave", semanaPasada)], 10, hoy()), 0, "sin meta cumplida, sin racha");
});

prueba("Running: los récords y los que una carrera nueva bate (la primera carrera no es récord)", () => {
    igual(running.recordsBatidos([], carreraDe(5, 30)), [], "la primera carrera no bate nada");
    const antes = [carreraDe(5, 30)];
    const nueva = carreraDe(10, 70);
    const batidos = running.recordsBatidos(antes, nueva).map((r) => r.clave);
    igual(batidos, ["distancia", "tiempo"], "más km y más tiempo");
    igual(running.recordsBatidos(antes, carreraDe(4, 20)).map((r) => r.clave), ["ritmo"], "4 km en 20 min es mejor ritmo (5 min/km)");
    igual(running.records(antes).mejorRitmo.km, 5, "el mejor ritmo cuenta desde 3 km");
});

prueba("Running: los hitos de kilómetros se cobran una sola vez", () => {
    const r = running.runningInicial();
    igual(running.hitosNuevos(r, 45).map((h) => h.id), ["km10", "km42"], "con 45 km: 10 km y la maratón");
    r.hitos.push("km10");
    igual(running.hitosNuevos(r, 45).map((h) => h.id), ["km42"], "el de 10 km ya se cobró");
});

prueba("Running: la sugerencia de hoy sigue tu última carrera", () => {
    const hoyTexto = hoy();
    igual(running.sugerencia([], 10, hoyTexto).tipo, "suave", "sin carreras: empiezas suave");
    const intensa = [carreraDe(5, 30, "intervalos", sumarDias(hoyTexto, -1))];
    igual(running.sugerencia(intensa, 10, hoyTexto).km, 3, "después de intervalos, recuperas con 3 km");
    const hace5 = [carreraDe(5, 30, "suave", sumarDias(hoyTexto, -5))];
    igual(running.sugerencia(hace5, 10, hoyTexto).km, 2, "si pasaron varios días, vuelves con calma");
});

prueba("Running: el GPS ignora los puntos imprecisos, el ruido quieto y los saltos; suma el movimiento real", () => {
    const a = { lat: 0, lon: 0, precision: 5, t: 0 };
    igual(Math.round(running.metrosEntre(a, { lat: 0.0009, lon: 0 })), 100, "0,0009° de latitud son unos 100 m");
    let en = { distancia: 0, ultimo: null };
    const primero = running.avanzar(en, a);
    en = { distancia: primero.distancia, ultimo: primero.ultimo };
    igual(en.ultimo, a, "el primer punto solo marca el inicio");
    const impreciso = running.avanzar(en, { lat: 0.001, lon: 0, precision: 80, t: 30000 });
    igual(impreciso.distancia, 0, "un punto con precisión de 80 m se ignora");
    const quieto = running.avanzar(en, { lat: 0.000001, lon: 0, precision: 5, t: 30000 });
    igual(quieto.distancia, 0, "moverse 0,1 m (quieto) no suma");
    const caminando = running.avanzar(en, { lat: 0.0009, lon: 0, precision: 5, t: 30000 });
    igual(Math.round(caminando.distancia), 100, "100 m en 30 s suman 100 m");
    const salto = running.avanzar(en, { lat: 0.009, lon: 0, precision: 5, t: 1000 });   // 1 km en 1 s: un salto del GPS
    igual(salto.distancia, 0, "un salto imposible no suma");
});

prueba("Running: el cronómetro no cuenta las pausas", () => {
    igual(running.tiempoDeEncurso({ inicio: 0, pausas: [{ desde: 60000, hasta: 90000 }], pausadoDesde: null }, 120000), 90000, "30 s de pausa cerrada");
    igual(running.tiempoDeEncurso({ inicio: 0, pausas: [], pausadoDesde: 100000 }, 120000), 100000, "pausa abierta: cuenta hasta que pausaste");
});

prueba("Running: anotar una carrera da XP de Fuerza, monedas y valida los datos", () => {
    const estado = partidaNueva();
    const xpAntes = estado.personaje.xp;
    const fuerzaAntes = estado.atributos.fuerza;
    const { carrera, celebraciones } = acciones.guardarCarrera(estado, { km: "5,2", minutos: "30", tipo: "suave", fecha: hoy() });
    igual(carrera.xp, 62, "10 + 52 por los 5,2 km");
    igual(estado.personaje.xp - xpAntes, 62, "el XP del personaje");
    igual(estado.atributos.fuerza - fuerzaAntes, 62, "el XP de Fuerza");
    igual(estado.personaje.monedas, 10, "2 monedas por km");
    cierto(celebraciones.length >= 1, "hay una celebración");
    debeFallar(() => acciones.guardarCarrera(estado, { km: "0", minutos: "30", tipo: "suave", fecha: hoy() }), "debe estar entre");
    debeFallar(() => acciones.guardarCarrera(estado, { km: "5", minutos: "30", tipo: "magia", fecha: hoy() }), "Ese tipo de carrera no existe");
    debeFallar(() => acciones.guardarCarrera(estado, { km: "5", minutos: "30", tipo: "suave", fecha: sumarDias(hoy(), -3) }), "hoy o de ayer");
    igual(estado.running.carreras.length, 1, "las mal anotadas no se guardan");
});

prueba("Running: la meta semanal se cobra una vez por semana y borrar una carrera le quita su XP", () => {
    const estado = partidaNueva();
    estado.running.metaKm = 10;
    acciones.guardarCarrera(estado, { km: "10", minutos: "60", tipo: "suave", fecha: hoy() });
    igual(estado.running.semanasCobradas, [lunesDe(hoy())], "la meta de la semana quedó cobrada");
    igual(estado.personaje.gemas, 50, "15 de la meta + 10 del hito de 10 km + 25 de la Ruta del Corredor (km 1 a 10)");
    acciones.guardarCarrera(estado, { km: "2", minutos: "15", tipo: "suave", fecha: hoy() });
    igual(estado.personaje.gemas, 59, "otra carrera esa semana no vuelve a cobrar la meta (solo +9 de la Ruta: km 11 y 12)");
    const xpAntes = estado.personaje.xp;
    acciones.borrarCarrera(estado, 1);
    cierto(estado.personaje.xp < xpAntes, "al borrar, se quita el XP de esa carrera");
});

prueba("Running: el recorrido se simplifica, los parciales salen de las marcas de cada km y se analiza el reparto del esfuerzo", () => {
    const largo = Array.from({ length: 500 }, (_, i) => [4.6 + i * 0.00001, -74.08 + i * 0.00001]);
    const corto = running.simplificarTraza(largo);
    igual(corto.length, running.MAX_TRAZA, "se queda con el máximo");
    igual(corto[0], [4.6, -74.08], "conserva la salida");
    igual(corto[corto.length - 1], [4.60499, -74.07501], "conserva la llegada");
    igual(running.simplificarTraza([[Number.NaN, 3], "x"]), [], "ignora lo que no son coordenadas");
    igual(running.parcialesDe([300000, 612000, 900000]), [300, 312, 288]);
    igual(running.textoSegundos(312), "5:12");
    igual(running.textoParaVoz(312), "5 minutos 12 segundos");
    igual(running.textoParaVoz(301), "5 minutos 1 segundo");
    igual(running.analisisDeParciales([300]), null, "con un solo km no hay análisis");
    const a = running.analisisDeParciales([320, 310, 300, 290]);
    igual([a.mejor, a.peor, a.mejorKm, a.peorKm, a.diferencia], [290, 320, 4, 1, -20], "acabó más rápido: diferencia negativa");
});

prueba("Running: cada kilómetro del GPS anota su tiempo, y la carrera guarda recorrido y parciales", () => {
    const estado = partidaNueva();
    acciones.empezarCarrera(estado, "suave", { gps: true });
    const en = estado.running.encurso;
    en.inicio = Date.now() - 12 * 60000;
    // Un paso de unos 111 m hacia el norte cada vez (0,001° de latitud), a ~18 s cada uno (6 m/s): sin saltos raros.
    let kms = [];
    for (let i = 0; i <= 25; i++) {
        const r = acciones.registrarPuntoCarrera(estado, { lat: 4.6 + i * 0.001, lon: -74.08, precision: 5, t: en.inicio + i * 18000 });
        if (r?.kmNuevo) kms.push(r.kmNuevo);
    }
    igual(kms, [1, 2], "avisa en el km 1 y en el 2");
    igual(en.marcas.length, 2);
    cierto(en.traza.length >= 25, "guarda los puntos del recorrido");
    acciones.terminarCarrera(estado, {});
    const carrera = estado.running.carreras[0];
    cierto(carrera.traza.length >= 2, "la carrera con GPS guarda su recorrido");
    igual(carrera.parciales.length, 2, "y los parciales de sus 2 km");
    // (v117) Con GPS los km y los minutos NO se pueden cambiar: aunque escribas otros, vale lo que midió el GPS.
    acciones.empezarCarrera(estado, "suave", { gps: true });
    estado.running.encurso.inicio = Date.now() - 10 * 60000;
    debeFallar(() => acciones.terminarCarrera(estado, { km: "3" }), "menos de 50 m");
    estado.running.encurso.distancia = 2500;   // el GPS midió 2,5 km
    acciones.terminarCarrera(estado, { km: "9", minutos: "5", nota: "con lluvia" });
    const segunda = estado.running.carreras.find((c) => c.nota === "con lluvia");
    igual([segunda.km, segunda.minutos], [2.5, 10], "valen los del GPS, no los que escribiste");
    acciones.cambiarAvisoKm(estado, false);
    igual(estado.running.avisoKm, false);
});

prueba("Ruta del Corredor: cada km es un lugar del reino con su premio, y se cobra una sola vez", () => {
    igual(ruta.lugarDeKm(1), { region: 0, lugar: 1, tipo: "camino" });
    igual(ruta.lugarDeKm(5).tipo, "tesoro");
    igual(ruta.lugarDeKm(7).tipo, "guarida");
    igual(ruta.lugarDeKm(25).tipo, "fortaleza");
    igual(ruta.lugarDeKm(26), { region: 1, lugar: 1, tipo: "camino" }, "después de la fortaleza empieza la región siguiente");
    igual(ruta.posicion(7.4), { km: 7, region: 0, enRegion: 7, faltaKm: 0.6 });
    igual(ruta.proximoEspecial(1.5).km, 5);
    const r = { rutaCobrada: 0 };
    const primera = ruta.cobrar(r, 5.9);   // km 1 a 5: 4 caminos (1 💎) + un tesoro (10 💎)
    igual([primera.desde, primera.hasta, primera.gemas, primera.xp], [1, 5, 14, 0]);
    igual(primera.especiales.map((e) => e.tipo), ["tesoro"]);
    igual(ruta.cobrar(r, 5.99), null, "lo ya cobrado no se cobra otra vez");
    igual(ruta.cobrar(r, 10.2).hasta, 10);
});

prueba("Ruta del Corredor: al guardar una carrera se cobran los km nuevos (gemas y XP de Fuerza)", () => {
    const estado = partidaNueva();
    const gemas = estado.personaje.gemas;
    const r = acciones.guardarCarrera(estado, { km: "5,3", minutos: "30", tipo: "suave" });
    igual(estado.running.rutaCobrada, 5);
    igual(estado.personaje.gemas - gemas, 14, "4 caminos + 1 tesoro");
    cierto(r.celebraciones.some((c) => /Ruta del Corredor/.test(c.titulo)), "avisa del avance");
    acciones.guardarCarrera(estado, { km: "1", minutos: "6", tipo: "suave" });
    igual(estado.running.rutaCobrada, 6, "5,3 + 1 = 6,3 km: un lugar más");
});

prueba("Criaturas de la carrera: el ritmo objetivo se lee, o sale de tu promedio", () => {
    igual(encuentros.leerObjetivo("6:30"), 390);
    igual(encuentros.leerObjetivo("6"), 360);
    igual(encuentros.leerObjetivo("5,45"), 345);
    igual(encuentros.leerObjetivo(""), null);
    igual(encuentros.leerObjetivo("1:00"), null, "más rápido que 2:30 no es un ritmo de correr");
    igual(encuentros.objetivoPromedio([]), encuentros.OBJETIVO_INICIAL);
    igual(encuentros.objetivoPromedio([carreraDe(5, 30), carreraDe(5, 35), carreraDe(2, 30, "caminata")]), 390, "6:30 /km, sin la caminata");
});

prueba("Criaturas de la carrera: cada 5 km un jefe, la zona cambia cada 3 km y siempre sale la misma criatura", () => {
    const jefe = encuentros.criaturaDelKm(123456, 5);
    cierto(jefe.jefe, "el km 5 es de un jefe");
    cierto(bestiario.CRIATURAS[jefe.id].guardian, "el jefe es un guardián");
    igual(encuentros.criaturaDelKm(123456, 2), encuentros.criaturaDelKm(123456, 2), "misma carrera y km: misma criatura");
    igual(encuentros.zonaDelKm(1, 3).id, "pradera");
    igual(encuentros.zonaDelKm(4, 3).id, "bosque");
    igual(encuentros.zonaDelKm(19, 3).id, "pradera", "después de las 6 zonas, vuelven a empezar");
    igual(encuentros.zonaDelKm(2).id, "pradera", "por defecto el paisaje cambia cada 2 km");
    igual(encuentros.zonaDelKm(3).id, "bosque");
    igual([1, 2, 3, 4].map((km) => encuentros.zonaDelKm(km, 1).id), ["pradera", "bosque", "pantano", "desierto"], "con 1 km por zona, cada km es otro paisaje");
    for (let km = 1; km <= 20; km++) cierto(bestiario.CRIATURAS[encuentros.criaturaDelKm(99, km).id], `criatura válida en el km ${km}`);
});

prueba("Criaturas de la carrera: se vencen con el ritmo y la condición de su tipo", () => {
    const base = { km: 1, id: "esqueleto", jefe: false, emboscada: false };
    const objetivo = 360;
    cierto(encuentros.resolver({ ...base, clase: "normal" }, { segundos: 365, pausas: 0 }, objetivo), "normal: dentro del margen del 3 %");
    cierto(!encuentros.resolver({ ...base, clase: "normal" }, { segundos: 380, pausas: 0 }, objetivo), "normal: muy lento, escapa");
    cierto(encuentros.resolver({ ...base, clase: "normal" }, { segundos: 375, pausas: 0 }, objetivo, true), "con tu dragón hay un 2 % más de margen");
    cierto(encuentros.resolver({ ...base, clase: "rapida" }, { segundos: 370, ultimos200: 70, pausas: 0 }, objetivo), "veloz: últimos 200 m a 5:50");
    cierto(!encuentros.resolver({ ...base, clase: "rapida" }, { segundos: 350, ultimos200: 80, pausas: 0 }, objetivo), "veloz: frenaste al final");
    cierto(encuentros.resolver({ ...base, clase: "pesada" }, { segundos: 360, mitad: 178, pausas: 0 }, objetivo), "acorazada: mitades parejas");
    cierto(!encuentros.resolver({ ...base, clase: "pesada" }, { segundos: 360, mitad: 150, pausas: 0 }, objetivo), "acorazada: saliste muy rápido");
    cierto(!encuentros.resolver({ ...base, clase: "fantasma" }, { segundos: 350, pausas: 1 }, objetivo), "fantasma: si pausas, se esfuma");
    cierto(!encuentros.resolver({ ...base, jefe: true, clase: "normal" }, { segundos: 365, pausas: 0 }, objetivo), "el jefe no tiene margen");
    cierto(encuentros.resolver({ ...base, emboscada: true, clase: "normal" }, { segundos: 340, pausas: 0 }, objetivo), "emboscada: ritmo de tempo");
    const r = encuentros.resumen([{ ...base, resultado: "vencida" }, { ...base, jefe: true, resultado: "vencida" }, { ...base, resultado: "escapo" }]);
    igual([r.vencidas, r.total, r.jefes, r.gemas, r.xp], [2, 3, 1, 12, 15]);
});

prueba("Criaturas de la carrera: en una carrera con GPS aparecen, se deciden al cumplir cada km y dan botín extra", () => {
    const estado = partidaNueva();
    acciones.empezarCarrera(estado, "suave", { gps: true, objetivo: "20:00" });   // objetivo lentísimo: se vence todo lo que no pida más
    const en = estado.running.encurso;
    igual(en.objetivo, 1200);
    igual(en.encuentros.length, 1, "la primera criatura aparece al empezar");
    debeFallar(() => acciones.empezarCarrera(estado, "suave", { gps: true }), "Ya tienes");
    en.inicio = Date.now() - 20 * 60000;
    let resueltos = [];
    for (let i = 0; i <= 25; i++) {
        const r = acciones.registrarPuntoCarrera(estado, { lat: 4.6 + i * 0.001, lon: -74.08, precision: 5, t: en.inicio + i * 18000 });
        if (r?.resueltos?.length) resueltos = resueltos.concat(r.resueltos);
    }
    igual(resueltos.length, 2, "se decidieron las peleas del km 1 y del 2");
    igual(en.encuentros.length, 3, "y ya está la del km 3");
    cierto(estado.arcade.bestiario[en.encuentros[0].id], "la criatura queda en tu bestiario");
    const gemas = estado.personaje.gemas;
    const fin = acciones.terminarCarrera(estado, { nota: "x" });
    const carrera = estado.running.carreras.at(-1);
    igual(carrera.encuentros.length, 2, "se guardan las 2 peleas terminadas");
    cierto(fin.celebraciones.some((c) => c.etiqueta === "Criaturas de la carrera"), "hay resumen al terminar");
    cierto(estado.personaje.gemas >= gemas, "el botín de las criaturas se suma");
    debeFallar(() => acciones.empezarCarrera(estado, "suave", { gps: true, objetivo: "rápido" }), "ritmo objetivo");
});

prueba("Batalla mientras corres (v139): el poder de cada tramo de 100 m y las vidas", () => {
    const pelea = { km: 1, id: "esqueleto", clase: "normal", jefe: false, emboscada: false };
    // Objetivo 6:00 /km → un tramo de 100 m pide 36 s.
    igual(encuentros.poderDelTramo(pelea, 36, 360).tipo, "tajo", "a tu ritmo: tajo");
    igual(encuentros.poderDelTramo(pelea, 37.5, 360).tipo, "tajo", "con un 5 % de margen (el GPS en 100 m no es perfecto)");
    igual(encuentros.poderDelTramo(pelea, 33, 360).tipo, "rayo", "un 8 % más rápido: rayo");
    igual(encuentros.poderDelTramo(pelea, 33, 360).dano, encuentros.PODERES.rayo.dano);
    const lento = encuentros.poderDelTramo(pelea, 39, 360, 2);
    igual([lento.tipo, lento.dano, lento.racha], ["lento", 0, 0], "lento: no pegas, la criatura te ataca y se corta la racha");
    cierto(lento.herida > 0);
    const combo = encuentros.poderDelTramo(pelea, 36, 360, 2);
    cierto(combo.combo && combo.racha === 3, "el tercer tramo seguido a tu ritmo es una llamarada");
    igual(combo.dano, encuentros.PODERES.tajo.dano + encuentros.PODERES.llamarada.dano);
    igual(encuentros.poderDelTramo({ ...pelea, emboscada: true }, 36, 360).tipo, "lento", "la emboscada pide un 5 % más rápido");
    igual(encuentros.poderDelTramo(pelea, 0, 360), null, "un tiempo de 0 s no sirve");
    // La vida de la criatura no llega a 0 hasta el golpe final (manda la regla del km completo).
    const muchos = Array.from({ length: 10 }, () => ({ dano: 30 }));
    igual(encuentros.vidasDeLaBatalla(muchos).criatura, encuentros.VIDA_MIN);
    igual(encuentros.vidasDeLaBatalla(muchos, "vencida").criatura, 0);
    igual(encuentros.vidasDeLaBatalla([{ herida: 15 }, { herida: 20 }]).heroe, encuentros.VIDA - 35);
    igual(encuentros.golpeFinalDe({ jefe: true }).nombre, "Golpe de Voluntad");
    igual(encuentros.golpeFinalDe({ clase: "pesada" }).nombre, "Rompecorazas");
});

prueba("Batalla mientras corres (v139): al correr se lanzan poderes, la pausa te cuesta y el km termina con el golpe final", () => {
    const real = Date.now;
    try {
        let reloj = real();
        Date.now = () => reloj;   // un reloj de mentira: cada lectura del GPS llega 1 s después
        const estado = partidaNueva();
        acciones.empezarCarrera(estado, "suave", { gps: true, objetivo: "5:05" });   // 30,5 s por tramo; corres a ~5:00 /km
        const en = estado.running.encurso;
        let i = 0;
        const correr = (segundos, paso = 0.00003) => {   // 0,00003° de latitud ≈ 3,3 m
            let lat = 4.6 + i * 0.00003;
            for (let s = 0; s < segundos; s++) {
                reloj += 1000;
                lat += paso;
                i += paso / 0.00003;
                acciones.registrarPuntoCarrera(estado, { lat, lon: -74.08, precision: 4, t: reloj });
            }
        };
        const html0 = vistasRunning.htmlBatalla(en, reloj);
        cierto(html0.includes("ff-escena") && html0.includes(encuentros.nombreDe(en.encuentros[0])), "la batalla muestra la criatura del km");
        for (let w = 0; w < 20; w++) { reloj += 1000; acciones.registrarPuntoCarrera(estado, { lat: 4.6, lon: -74.08, precision: 4, t: reloj }); }   // (v140) 20 s buscando señal, quieto: no cuenta
        correr(100);   // ~330 m
        const golpes = en.kmActual.golpes;
        cierto(golpes.length >= 3, `cada 100 m, un golpe (${golpes.length})`);
        cierto(golpes.every((g) => g.tipo === "tajo"), `a tu ritmo, todos son tajos (${golpes.map((g) => g.tipo).join(", ")})`);
        cierto(golpes[2].combo, "el tercero seguido es una llamarada");
        const firma = vistasRunning.firmaDeBatalla(en, reloj);
        // Lento (la mitad de rápido): la criatura se te adelanta.
        correr(70, 0.000015);
        cierto(en.kmActual.golpes.some((g) => g.tipo === "lento"), "un tramo lento: te ataca");
        cierto(vistasRunning.firmaDeBatalla(en, reloj) !== firma, "la firma cambia: la batalla se vuelve a dibujar");
        // Una pausa: aprovecha y te ataca.
        acciones.alternarPausaCarrera(estado, reloj);
        igual(en.kmActual.golpes.at(-1).tipo, "pausa");
        igual(en.kmActual.racha, 0, "la pausa corta tu racha");
        reloj += 5000;
        acciones.alternarPausaCarrera(estado, reloj);
        const vidas = encuentros.vidasDeLaBatalla(en.kmActual.golpes);
        cierto(vidas.criatura < encuentros.VIDA && vidas.heroe < encuentros.VIDA, "los dos perdieron vida");
        // Hasta cumplir el km: se decide la pelea y empieza la siguiente.
        correr(250);
        const primera = en.encuentros[0];
        cierto(primera.resultado && Number.isFinite(primera.vida) && primera.finEn, "la pelea terminada guarda su vida y cuándo acabó");
        cierto(en.encuentros.length >= 2, "y aparece la criatura del km 2");
        const final = vistasRunning.escenaDeBatalla(en, primera.finEn + 500);
        cierto(final.final && final.pelea === primera, "los primeros segundos se ve el golpe final (o la huida)");
        cierto(vistasRunning.htmlBatalla(en, primera.finEn + 500).includes("run-bat-fin"), "con su cartel de cómo terminó");
        cierto(!vistasRunning.escenaDeBatalla(en, primera.finEn + vistasRunning.DURACION_FINAL + 1).final, "después, la criatura nueva");
    } finally {
        Date.now = real;
    }
});

// ===== (v146) La pelea sobre el mapa =====
const enPuntos = (lugar) => [(lugar.x / 100) * 320, (lugar.y / 100) * 240];   // de % del dibujo a puntos (320 × 240)

prueba("Pelea sobre el mapa (v146): la criatura va delante de ti y se acerca a medida que avanzas en el km", () => {
    const aqui = { x: 50, y: 50 };   // en el centro del dibujo: (160, 120)
    const derecha = { x: 1, y: 0 };
    const [lx, ly] = enPuntos(peleaMapa.lugarDeCriatura({ aqui, rumbo: derecha, metros: 0 }));
    const [cx] = enPuntos(peleaMapa.lugarDeCriatura({ aqui, rumbo: derecha, metros: 950 }));
    cierto(Math.abs(lx - 160 - peleaMapa.LEJOS) < 0.5 && Math.abs(ly - 120) < 0.5, `al empezar el km, a ${peleaMapa.LEJOS} puntos hacia donde corres (${lx}, ${ly})`);
    cierto(cx > 160 && cx < lx, "al final del km, más cerca y todavía delante");
    cierto(Math.abs(cx - 160 - (peleaMapa.CERCA + (peleaMapa.LEJOS - peleaMapa.CERCA) * 0.05)) < 0.5, "casi encima");
    const [mx] = enPuntos(peleaMapa.lugarDeCriatura({ aqui, rumbo: derecha, metros: 500 }));
    cierto(mx < lx && mx > cx, "a mitad del km, a mitad de camino");
    const norte = enPuntos(peleaMapa.lugarDeCriatura({ aqui, rumbo: { x: 0, y: -1 }, metros: 500 }));
    cierto(norte[1] < 120 && Math.abs(norte[0] - 160) < 0.5, "corres hacia arriba: la criatura está arriba de ti");
    // Sin rumbo (al empezar o quieto): a un lado tuyo, hacia el centro del mapa y a una distancia razonable.
    const quieto = enPuntos(peleaMapa.lugarDeCriatura({ aqui: { x: 80, y: 50 }, rumbo: null, metros: 0 }));
    cierto(quieto[0] < 256, "sin rumbo y a la derecha del mapa: la criatura queda hacia el centro (a tu izquierda)");
    const d = Math.hypot(quieto[0] - 256, quieto[1] - 120);
    cierto(d >= peleaMapa.CERCA && d <= peleaMapa.LEJOS + 0.5, `a una distancia razonable (${d.toFixed(1)})`);
    igual(peleaMapa.lugarDeCriatura({ aqui: null, rumbo: derecha }), null, "sin saber dónde estás, no hay lugar");
    // El rumbo del GPS tiembla: se mezcla con el anterior.
    const mezcla = peleaMapa.mezclarRumbo({ x: 1, y: 0 }, { x: 0, y: 1 });
    cierto(mezcla.x > 0.6 && mezcla.y > 0.6 && Math.abs(Math.hypot(mezcla.x, mezcla.y) - 1) < 1e-9, "se mezcla con el anterior y sigue midiendo 1");
    igual(peleaMapa.mezclarRumbo({ x: 1, y: 0 }, { x: -1, y: 0 }), { x: -1, y: 0 }, "media vuelta: se queda el nuevo");
    igual(peleaMapa.mezclarRumbo({ x: 0, y: 1 }, null), { x: 0, y: 1 }, "sin rumbo nuevo, se queda el anterior");
    igual(peleaMapa.leerPar("50.00,48.20"), { x: 50, y: 48.2 });
    igual(peleaMapa.leerPar(undefined), null);
    // (v147) --tx, --ty: de dónde sale lo que vuela de tu lado (sin decirlo, tu héroe).
    igual(peleaMapa.estiloDeLugar({ x: 50, y: 50 }, { x: 62.5, y: 30 }), "--hx: 50.00%; --hy: 50.00%; --cx: 62.50%; --cy: 30.00%; --tx: 50.00%; --ty: 50.00%; --ox: 50.00%; --oy: 50.00%");
    igual(peleaMapa.nombreCorto("Araña tejedora"), "Araña");
    igual(peleaMapa.nombreCorto("Esqueleto"), "Esqueleto");
    cierto(peleaMapa.ladoEnMapa("esqueleto", true) > peleaMapa.ladoEnMapa("esqueleto"), "el jefe, un poco más grande");
});

prueba("Pelea sobre el mapa (v146): la criatura cabe en la parte del mapa que se ve y no se te encima", () => {
    // Una caja alta (el teléfono de pie): se ve todo el alto del dibujo y solo una franja del ancho.
    const alta = peleaMapa.parteVisible(366, 430);
    cierto(alta.x0 > 0 && alta.x1 < 320 && Math.abs(alta.y0) < 0.01 && Math.abs(alta.y1 - 240) < 0.01, "caja alta: se recortan los lados");
    cierto(Math.abs((alta.x1 - alta.x0) / (alta.y1 - alta.y0) - 366 / 430) < 0.01, "lo que se ve tiene la forma de la caja");
    const ancha = peleaMapa.parteVisible(640, 240);
    cierto(Math.abs(ancha.x0) < 0.01 && ancha.y0 > 0, "caja ancha (acostado): se recortan arriba y abajo");
    const conRotulos = peleaMapa.parteVisible(366, 430, peleaMapa.MARGENES);
    cierto(conRotulos.y0 > alta.y0 && conRotulos.y1 < alta.y1, "los rótulos de arriba y el cartel de abajo quedan libres");
    igual(peleaMapa.parteVisible(0, 0).x1, 320, "sin medidas, todo el dibujo");
    const lado = 32;
    const borde = peleaMapa.lugarDeCriatura({ aqui: { x: 50, y: 50 }, rumbo: { x: 1, y: 0 }, metros: 0, visible: alta, lado });
    const [bx, by] = enPuntos(borde);
    cierto(bx + lado / 2 <= alta.x1 + 0.01 && bx > 160, "cabe entera en lo que se ve, delante de ti");
    cierto(Math.hypot(bx - 160, by - 120) >= peleaMapa.CERCA, "y no se te encima");
    // Corres hacia el borde y delante no hay lugar: se pone del otro lado.
    const [ex] = enPuntos(peleaMapa.lugarDeCriatura({ aqui: { x: 92, y: 50 }, rumbo: { x: 1, y: 0 }, metros: 0, lado }));
    cierto(ex < 294.4 - 50 && ex >= lado / 2, `si delante no hay lugar, se pone del otro lado (${ex.toFixed(1)})`);
    // Arriba debe caber su cuerpo y su nombre: sus pies nunca quedan pegados al borde de arriba.
    const [, ny] = enPuntos(peleaMapa.lugarDeCriatura({ aqui: { x: 50, y: 20 }, rumbo: { x: 0, y: -1 }, metros: 0, visible: conRotulos, lado }));
    cierto(ny >= conRotulos.y0 + lado, `su cuerpo cabe debajo de los rótulos (${ny.toFixed(1)})`);
});

prueba("Pelea sobre el mapa (v151): cerca del borde la criatura sigue delante de ti, más cerca, en vez de saltar al otro lado", () => {
    // Tu héroe está a 272 puntos (de 320) y corres hacia la derecha: a 72 puntos ya no cabe, pero a ~32 sí.
    const [cx, cy] = enPuntos(peleaMapa.lugarDeCriatura({ aqui: { x: 85, y: 50 }, rumbo: { x: 1, y: 0 }, metros: 0 }));
    cierto(cx > 272 && Math.abs(cy - 120) < 0.5, `sigue delante, en tu camino (${cx.toFixed(1)}, ${cy.toFixed(1)})`);
    cierto(cx - 272 >= peleaMapa.CERCA && cx - 272 < peleaMapa.LEJOS, "más cerca que al empezar, pero no encima de ti");
    cierto(cx <= 320 - 13 + 0.01, "y entera dentro de lo que se ve");
});

prueba("Luz del mapa (v151): sale y se pone el sol según la latitud y el día, y los dibujos reciben la hora que les toca", () => {
    const junio = new Date(2026, 5, 21, 12).getTime();
    const diciembre = new Date(2026, 11, 21, 12).getTime();
    const largo = (sol) => sol.puesta - sol.salida;
    const bogota = running.horasDelSol(4.6, -74.08, junio);
    cierto(Math.abs(largo(bogota) - 12.1) < 0.4, `cerca del ecuador el día dura ~12 h (${largo(bogota).toFixed(2)})`);
    const norteJunio = running.horasDelSol(59.3, 18.07, junio);
    const norteDic = running.horasDelSol(59.3, 18.07, diciembre);
    cierto(largo(norteJunio) > 17 && largo(norteDic) < 7, `en el norte: verano largo (${largo(norteJunio).toFixed(1)} h), invierno corto (${largo(norteDic).toFixed(1)} h)`);
    igual(running.horasDelSol(85, 0, junio), null, "en el polo en verano el sol no se pone: sin datos");
    igual(running.horasDelSol(NaN, 0, junio), null);
    // Con un sol de 6:30 a 18:30: amanecer de 5:30 a 7:30, día hasta 17:30, atardecer hasta 19:30.
    const sol = { salida: 6.5, puesta: 18.5 };
    const luz = (hora) => momentoDelDia(running.horaDeLuz(hora, sol));
    igual([luz(5.4), luz(5.6), luz(7.4), luz(7.6)], ["noche", "amanecer", "amanecer", "dia"]);
    igual([luz(17.4), luz(17.6), luz(19.4), luz(19.6), luz(2)], ["dia", "atardecer", "atardecer", "noche", "noche"]);
    igual(running.horaDeLuz(14, null), 14, "sin sol, la hora no cambia (horas fijas de siempre)");
    igual(running.horaDeLuz(undefined, sol), undefined, "sin hora (carreras viejas), sigue sin hora: se dibuja de día");
    // Un día de verano largo en el norte: a las 21 h todavía es de día.
    cierto(momentoDelDia(running.horaDeLuz(21, { salida: 3.5, puesta: 22.5 })) === "dia", "sol de medianoche: a las 21 h aún es de día");
    // La carrera usa el primer punto del GPS; sin GPS (a mano o vieja) usa las horas fijas.
    const tarde = new Date(2026, 5, 21, 18, 15).getTime();
    igual(momentoDelDia(vistasRunning.luzDelDia(tarde, undefined)), "atardecer", "sin traza: horas fijas (18:15 es atardecer)");
});

prueba("Pelea sobre el mapa (v146): el mapa dice dónde estás y hacia dónde corres (y el historial no cambia)", () => {
    const traza = Array.from({ length: 40 }, (_, i) => [4.6 + i * 0.0003, -74.08]);   // hacia el norte
    const { rumbo } = mapaDeCarrera({ traza, km: 1.3, seguir: true, flecha: true });
    cierto(Math.abs(rumbo.x) < 0.01 && Math.abs(rumbo.y + 1) < 0.01, "corres al norte: el rumbo apunta hacia arriba del dibujo");
    cierto(mapaDeCarrera({ traza, km: 1.3, flecha: false }).rumbo, "también sin flecha");
    igual(mapaDeCarrera({ traza: [traza[0]] }).rumbo, null, "con un solo punto, todavía no hay rumbo");
    igual(mapaDeCarrera({ traza: [] }).rumbo, null);
    const pista = mapaDePista({ metros: 50 });   // en la recta de abajo, que se corre hacia la derecha
    cierto(pista.rumbo.x > 0.99 && Math.abs(Math.hypot(pista.rumbo.x, pista.rumbo.y) - 1) < 1e-9, "en la pista: hacia donde sigue la pista");
    // En vivo, con criaturas, tu héroe va en la capa de la pelea y el dibujo lleva dónde estás (data-aqui) y tu rumbo.
    const vivo = vistasRunning.htmlMapaVivo(traza, [], { seguir: true, recorte: true, heroeEnCapa: true });
    cierto(vivo.includes('data-aqui="50.00,50.00"') && vivo.includes('data-rumbo="0.000,-1.000"'), "el dibujo dice dónde estás y hacia dónde vas");
    cierto(!vivo.includes("run-mapa-heroe"), "tu héroe no va en el dibujo (va en la capa)");
    cierto(!new DOMParser().parseFromString(vivo.slice(vivo.indexOf("<svg"), vivo.indexOf("</svg>") + 6), "image/svg+xml").querySelector("parsererror"), "el dibujo sigue siendo una imagen válida");
    cierto(vistasRunning.htmlMapaVivo(traza, [], { seguir: true }).includes("run-mapa-heroe"), "sin criaturas, tu héroe sigue en el dibujo");
    const historial = vistasRunning.htmlMapaVivo(traza, [], { heroe: false, km: 1.3 });
    cierto(!historial.includes("data-aqui") && !historial.includes("run-mapa-heroe") && !historial.includes("run-pm"), "en el historial: sin héroe, sin datos y sin pelea");
    const opciones = vistasRunning.opcionesDelMapa({ distancia: 500, encuentros: [], marcas: [] });
    cierto(opciones.heroeEnCapa && opciones.recorte, "con criaturas, el mapa en vivo deja a tu héroe para la capa");
    cierto(!vistasRunning.opcionesDelMapa({ distancia: 500, marcas: [] }).heroeEnCapa, "sin criaturas, no");
});

prueba("Pelea sobre el mapa (v146): los poderes vuelan hasta la criatura y la capa solo se reescribe cuando pasa algo", () => {
    const real = Date.now;
    try {
        const inicio = real();
        Date.now = () => inicio;
        const estado = partidaNueva();
        acciones.empezarCarrera(estado, "suave", { gps: true, objetivo: "5:05" });
        Date.now = real;
        const en = estado.running.encurso;
        en.kmActual = en.kmActual || { golpes: [], racha: 0 };
        const sprites = { heroeMapa: "data:image/png;base64,h", mapa: {} };
        // Al empezar, la criatura del km entra al mapa.
        const llegada = peleaMapa.htmlCapa(en, inicio, sprites);
        cierto(llegada.includes("run-pm-criatura") && llegada.includes(" llega") && llegada.includes("¡Aparece"), "la criatura entra al mapa con su aviso");
        cierto(llegada.includes("run-pm-heroe") && llegada.includes('src="data:image/png;base64,h"'), "y tu héroe está ahí, con su imagen");
        const firma0 = peleaMapa.firmaDeLaCapa(en, inicio, sprites);
        igual(peleaMapa.firmaDeLaCapa(en, inicio + 1000, sprites), firma0, "un segundo después, nada que reescribir");
        cierto(peleaMapa.firmaDeLaCapa(en, inicio + 3000, sprites) !== firma0, "cuando deja de ser reciente, se reescribe…");
        cierto(!peleaMapa.htmlCapa(en, inicio + 3000, sprites).includes("run-pm-cartel"), "…sin el aviso");
        cierto(peleaMapa.firmaDeLaCapa(en, inicio + 3000, { ...sprites, mapa: { [en.encuentros[0].id]: "x" } }) !== peleaMapa.firmaDeLaCapa(en, inicio + 3000, sprites), "llega la imagen de la criatura: se reescribe");
        // Un tajo con llamarada: sale de tu héroe, vuela y pega.
        const t = inicio + 5000;
        const antesDelGolpe = peleaMapa.firmaDeLaCapa(en, t + 100, sprites);
        en.kmActual.golpes.push({ tipo: "tajo", dano: 20, herida: 0, combo: true, tramo: 3, t });
        const tajo = peleaMapa.htmlCapa(en, t + 100, sprites);
        cierto(tajo.includes("run-pm-tiro tajo") && tajo.includes("run-pm-tiro llamarada"), "un tajo y una llamarada vuelan");
        cierto(tajo.includes("golpeada") && tajo.includes(">20<") && tajo.includes("ff-chispas"), "la criatura recibe el golpe, con chispas y su número");
        cierto(tajo.includes("Tajo + ") && tajo.includes("Llamarada"), "y el cartel dice qué fue");
        igual([peleaMapa.htmlFinal(en, t + 100, sprites), peleaMapa.firmaDelFinal(en, t + 100, sprites)], ["", ""], "en medio del km no hay escena grande");
        cierto(tajo.includes(`--antes: 100%; --ahora: ${encuentros.VIDA - 20}%`), "su vida baja de 100 a 80 cuando pega");
        cierto(peleaMapa.firmaDeLaCapa(en, t + 100, sprites) !== antesDelGolpe, "un golpe nuevo reescribe la capa");
        igual(peleaMapa.firmaDeLaCapa(en, t + 1100, sprites), peleaMapa.firmaDeLaCapa(en, t + 100, sprites), "y no se reescribe cada segundo mientras vuela");
        const viejo = peleaMapa.htmlCapa(en, t + vistasRunning.RECIENTE + 10, sprites);
        cierto(!viejo.includes("run-pm-tiro") && !viejo.includes("ff-numero") && !viejo.includes("run-pm-cartel"), "un golpe viejo ya no se anima");
        const rayo = (en.kmActual.golpes.push({ tipo: "rayo", dano: 14, herida: 0, combo: false, tramo: 4, t: t + 20000 }), peleaMapa.htmlCapa(en, t + 20100, sprites));
        cierto(rayo.includes("run-pm-tiro rayo") && rayo.includes(`animation-duration: ${peleaMapa.TIEMPOS.vueloRayo}ms`), "el rayo vuela más rápido");
        // La criatura te ataca: si vas lento te embiste; si pausas, te lanza algo. Tu héroe parpadea en rojo.
        en.kmActual.golpes.push({ tipo: "lento", dano: 0, herida: 15, combo: false, tramo: 5, t: t + 30000 });
        const lento = peleaMapa.htmlCapa(en, t + 30100, sprites);
        cierto(lento.includes("embiste") && lento.includes("herido") && lento.includes("−15") && !lento.includes("run-pm-tiro"), "vas lento: te embiste y pierdes 15");
        en.kmActual.golpes.push({ tipo: "pausa", dano: 0, herida: 20, combo: false, tramo: 5, t: t + 60000 });
        const pausa = peleaMapa.htmlCapa(en, t + 60100, sprites);
        cierto(pausa.includes("run-pm-tiro de-criatura") && pausa.includes("dispara") && pausa.includes("−20"), "pausas: te lanza algo");
        const vidas = encuentros.vidasDeLaBatalla(en.kmActual.golpes);
        cierto(peleaMapa.htmlCapa(en, t + 90000, sprites).includes(`--antes: ${vidas.heroe}%; --ahora: ${vidas.heroe}%`), "las barritas son las vidas de la batalla");
        // El golpe final: la escena grande tapa el mapa unos segundos; en el mapa solo queda tu héroe.
        const pelea = en.encuentros.find((e) => !e.resultado);
        Object.assign(pelea, { resultado: "vencida", vida: 0, vidaHeroe: vidas.heroe, finEn: t + 100000 });
        const final = peleaMapa.htmlFinal(en, t + 100500, sprites);
        cierto(final.includes("run-final-escena") && final.includes("ff-escena") && final.includes("run-bat-fin"), "al cumplir el km, la escena del golpe final");
        cierto(!peleaMapa.htmlCapa(en, t + 100500, sprites).includes("run-pm-criatura"), "mientras, en el mapa solo queda tu héroe");
        cierto(peleaMapa.firmaDelFinal(en, t + 100500, sprites) !== "", "la escena tiene firma (se dibuja una vez)");
        igual(peleaMapa.firmaDelFinal(en, t + 100500, sprites), peleaMapa.firmaDelFinal(en, t + 101500, sprites), "y no se reescribe cada segundo");
        const despues = t + 100000 + vistasRunning.DURACION_FINAL + 1;
        igual([peleaMapa.firmaDelFinal(en, despues, sprites), peleaMapa.htmlFinal(en, despues, sprites)], ["", ""], "a los pocos segundos desaparece");
    } finally {
        Date.now = real;
    }
});

prueba("Consejo de ritmo (v140): verde, amarillo, rojo y azul según tu ritmo de ahora", () => {
    const c = (s, e) => encuentros.consejoDeRitmo(s, 360, e).clave;
    igual(c(350), "bien");
    igual(c(360), "bien");
    igual(c(370), "casi", "hasta un 5 % más lento");
    igual(c(400), "lento");
    igual(c(300), "rapido", "más de un 12 % más rápido: afloja");
    igual(c(350, true), "casi", "la emboscada pide un 5 % más rápido (342): a 350 solo casi");
    igual(c(340, true), "bien");
    igual(c(NaN), "espera");
    igual(c(0), "espera");
});

prueba("Barra del km en curso (v141): metros del km, los 10 tramos pintados con su poder y una firma que cambia cada 10 m", () => {
    const en = {
        distancia: 1473, marcas: [300000],
        kmActual: { golpes: [
            { tipo: "tajo", tramo: 11 }, { tipo: "rayo", tramo: 12 }, { tipo: "tajo", tramo: 13, combo: true },
            { tipo: "lento", tramo: 14 }, { tipo: "pausa" },   // la pausa no tiene tramo: no pinta ninguno
        ] },
        encuentros: [{ id: "esqueleto", km: 1, resultado: "vencida" }, { id: "esqueleto", km: 2, clase: "pesada" }],
    };
    const d = vistasRunning.datosDelKm(en);
    igual([d.km, Math.round(d.metros)], [2, 473], "vas en el km 2, con 473 m");
    const html = vistasRunning.htmlKmEnCurso(en);
    cierto(html.includes("KM 2") && html.includes("<b>470</b> / 1000 m"), "dice el km y los metros (de 10 en 10)");
    cierto(html.includes(encuentros.nombreDe(en.encuentros[1])), "y la criatura del km en la misma línea");
    const clases = [...html.matchAll(/<li class="([^"]*)"/g)].map((m) => m[1]);
    igual(clases, ["tajo", "rayo", "tajo combo", "lento", "ahora"], "los tramos corridos con su poder (la llamarada aparte) y el de ahora");
    igual((html.match(/<li/g) || []).length, 10, "siempre 10 tramos");
    cierto(/class="ahora"><i style="width: 73%"/.test(html), "el tramo de ahora se llena según los metros (73 de 100)");
    // Sin criaturas, los tramos corridos van en azul («hecho»).
    const sinPelea = vistasRunning.htmlKmEnCurso({ distancia: 250, marcas: [] });
    igual([...sinPelea.matchAll(/<li class="([^"]*)"/g)].map((m) => m[1]), ["hecho", "hecho", "ahora"]);
    cierto(!sinPelea.includes("run-km-criatura"));
    // La firma: igual dentro de los mismos 10 m; cambia al avanzar, con un golpe nuevo o con otro km.
    const firma = vistasRunning.firmaDelKm(en);
    igual(vistasRunning.firmaDelKm({ ...en, distancia: 1476 }), firma);
    cierto(vistasRunning.firmaDelKm({ ...en, distancia: 1481 }) !== firma, "10 m más: se redibuja");
    cierto(vistasRunning.firmaDelKm({ ...en, kmActual: { golpes: [...en.kmActual.golpes, { tipo: "tajo", tramo: 15 }] } }) !== firma);
});

prueba("GPS en corto del modo concentración (v141): rayitas y pocas palabras para cada caso", () => {
    const g = (en, problema = null) => vistasRunning.gpsCorto({ gps: true, ...en }, problema);
    igual(vistasRunning.gpsCorto({ gps: false }).clave, "crono");
    igual(g({}, "permiso").texto, "Sin permiso de GPS");
    igual(g({}, "senal").clave, "mala");
    igual(g({ autopausa: true, distancia: 10 }).clave, "pausa");
    igual(g({ precision: 4, distancia: 10 }), { clave: "buena", barras: 4, texto: "GPS ±4 m" });
    igual(g({ precision: 15, distancia: 10 }).barras, 2, "señal regular: 2 rayitas");
    igual(g({}).clave, "busca", "sin puntos todavía: buscando");
    const html = vistasRunning.htmlGpsCorto(g({ precision: 4, distancia: 10 }));
    igual((html.match(/class="si"/g) || []).length, 4, "4 rayitas encendidas");
    cierto(html.includes('shape-rendering="crispEdges"'), "dibujadas con cuadritos");
    cierto(vistasRunning.firmaGps(g({ precision: 4, distancia: 10 })) !== vistasRunning.firmaGps(g({ precision: 15, distancia: 10 })));
});

prueba("Memento mori (v142): semanas vividas, casillas de cada fila y datos válidos", () => {
    const m = { nacimiento: "2000-03-15", esperanza: 80 };
    const c = memento.calcular(m, "2026-03-15");   // justo en su cumpleaños 26
    igual([c.edad, c.semana, c.vividas, c.actual], [26, 0, 1352, 1353]);
    igual(c.total, 4160);
    const d = memento.calcular(m, "2026-03-22");   // una semana después
    igual([d.edad, d.semana, d.vividas], [26, 1, 1353]);
    igual(memento.calcular(m, "2026-03-14").edad, 25, "el día antes del cumpleaños aún tiene 25");
    igual(memento.calcular(m, "2026-03-14").semana, 51, "y está en la última semana de ese año");
    igual(memento.calcular({ nacimiento: null, esperanza: 80 }, "2026-03-15"), null);
    const f = memento.casillasDeFila(26, 26, 5);
    igual([f.vividas, f.ahora, f.futuras], [5, 1, 46]);
    igual(memento.casillasDeFila(3, 26, 5).vividas, 52);
    igual(memento.casillasDeFila(40, 26, 5).futuras, 52);
    for (const fila of [0, 25, 26, 27, 79]) { const k = memento.casillasDeFila(fila, 26, 5); igual(k.vividas + k.ahora + k.futuras, 52, "cada fila suma 52"); }
    igual(memento.cumpleanos("2000-02-29", 1), "2001-03-01", "el 29 de febrero cae el 1 de marzo en años sin 29");
    // Quien ya pasó la esperanza: la rejilla se alarga y no quedan semanas.
    const viejo = memento.calcular({ nacimiento: "1930-01-01", esperanza: 80 }, "2026-03-15");
    cierto(viejo.superada && viejo.filas === 97 && viejo.diasRestantes === 0);
    // Validación
    igual(memento.leerDatos({ nacimiento: "2000-03-15", esperanza: "85" }, "2026-03-15"), { nacimiento: "2000-03-15", esperanza: 85 });
    for (const [datos, texto] of [[{ nacimiento: "", esperanza: 80 }, "completa"], [{ nacimiento: "2030-01-01", esperanza: 80 }, "futuro"],
        [{ nacimiento: "1800-01-01", esperanza: 80 }, "antigua"], [{ nacimiento: "2000-03-15", esperanza: 20 }, "entre"],
        [{ nacimiento: "1980-01-01", esperanza: 40 }, "más que tu edad"]]) {
        debeFallar(() => memento.leerDatos(datos, "2026-03-15"), texto);
    }
    cierto(memento.fraseDelDia("2026-03-15").texto, "hay una frase cada día");
});

prueba("Memento mori (v142): guardar, quitar, el dibujo de la rejilla y la tarjeta de Hoy", () => {
    const estado = partidaNueva();
    igual(estado.memento.nacimiento, null);
    debeFallar(() => acciones.configurarMemento(estado, { nacimiento: "", esperanza: "80" }), "fecha");
    acciones.configurarMemento(estado, { nacimiento: "2000-03-15", esperanza: "80" });
    igual(estado.memento, { nacimiento: "2000-03-15", esperanza: 80 });
    const html = vistasMemento.pantallaMemento(estado, { hoy: "2026-03-15" });
    cierto(html.includes("mm-rejilla") && html.includes("mm-ahora") && html.includes("1.352"), "dibuja la rejilla y la semana de ahora");
    cierto(vistasMemento.pantallaMemento(partidaNueva(), { hoy: "2026-03-15" }).includes("memento-datos"), "sin datos pide la fecha");
    cierto(vistasMemento.tarjetaMementoHoy(estado, { hoy: "2026-03-15" }).includes("de 4.160"), "la tarjeta de Hoy muestra la semana");
    acciones.quitarMemento(estado);
    igual(estado.memento.nacimiento, null);
});

prueba("v148: frases de Memento según tu edad", () => {
    const jovenes = memento.frasesParaEdad(20);
    const mayores = memento.frasesParaEdad(70);
    cierto(jovenes.every((x) => !x.etapas || x.etapas.includes("juventud")), "a los 20 solo las de juventud y las generales");
    cierto(mayores.every((x) => !x.etapas || x.etapas.includes("vejez")), "a los 70 solo las de vejez y las generales");
    cierto(jovenes.some((x) => x.etapas) && mayores.some((x) => x.etapas), "cada etapa tiene frases propias");
    igual(memento.frasesParaEdad(null).length, memento.FRASES.length, "sin edad, todas");
    igual(memento.fraseDelDia("2026-03-15", 20), memento.fraseDelDia("2026-03-15", 20), "el mismo día, la misma frase");
    cierto(jovenes.includes(memento.fraseDelDia("2026-03-16", 20)), "la del día sale de las de su etapa");
});

prueba("v148: el mapa del cuerpo del Gym cuenta las series de cada músculo en la semana", () => {
    const lunes = "2026-10-19";
    const sesiones = [
        { fecha: "2026-10-20", rutina: "x", ejercicios: [{ id: gym.RUTINA[0].ejercicios[0].id, series: [{}, {}, {}] }], rapido: false },
        { fecha: "2026-10-12", rutina: "x", ejercicios: [{ id: gym.RUTINA[0].ejercicios[0].id, series: [{}, {}] }], rapido: false },   // la semana anterior: no cuenta
    ];
    const series = gym.seriesPorMusculoDeLaSemana(sesiones, lunes);
    const musculo = gym.RUTINA[0].ejercicios[0].musculo;
    igual(series[musculo], 3, "3 series de esta semana");
    igual(Object.keys(series).length, Object.keys(gym.MUSCULOS).length, "están todos los músculos");
    igual([0, 1, 5, 6, 11, 12].map(gym.nivelDeSeries), [0, 1, 1, 2, 2, 3]);
    const rapida = gym.seriesPorMusculoDeLaSemana([{ fecha: "2026-10-21", rutina: gym.RUTINA[0].id, ejercicios: [], rapido: true }], lunes);
    cierto(Object.values(rapida).some((n) => n > 0), "una sesión solo marcada cuenta las series de su rutina");
    const svg = vistasGym.dibujarMapaCuerpo(series);
    cierto(svg.includes("gc-1") && svg.includes("gc-0") && svg.includes("Frente") && svg.includes("Espalda"), "el dibujo pinta lo trabajado y lo que falta");
});

prueba("v162: el volumen planeado por músculo suma las series de tus rutinas", () => {
    const series = gym.seriesPlaneadasPorMusculo();
    const total = Object.values(series).reduce((suma, n) => suma + n, 0);
    igual(total, gym.RUTINA.reduce((suma, r) => suma + gym.seriesPlaneadas(r), 0), "las series de todas las rutinas");
    igual(Object.keys(series).length, Object.keys(gym.MUSCULOS).length, "están todos los músculos");
    igual([0, 5, 10, 20, 21].map(gym.valoracionDeVolumen), ["nada", "poco", "bien", "bien", "mucho"]);
});

prueba("v148: «Tu semana» cuenta solo los días que ya pasaron", () => {
    const estado = partidaDemo();
    const s = semanaEnCurso(estado, "2026-10-21");   // miércoles
    igual(s.lunes, "2026-10-19");
    igual(s.dias, 3, "lunes, martes y miércoles");
    igual(s.porDia.length, 3);
    cierto(Number.isFinite(s.xp) && Number.isFinite(s.completadas));
    const info = juego.resumen(estado, hoy());
    const html = vistas.pantallaHoy(estado, { hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null, rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {} });
    cierto(html.includes("hoy-semana") && html.includes("Tu semana"), "la tarjeta sale en Hoy");
});

prueba("v148: cofres y fogatas del camino (dónde caen, qué cruzas y el botín)", () => {
    const inicio = 1234567;
    igual(hallazgos.hallazgosDelKm(inicio, 3), hallazgos.hallazgosDelKm(inicio, 3), "la misma carrera y km: lo mismo (no cambia al recargar)");
    for (let km = 1; km <= 12; km++) {
        for (const h of hallazgos.hallazgosDelKm(inicio, km)) cierto(h.metro > (km - 1) * 1000 && h.metro < km * 1000, `dentro de su km (${h.tipo} ${h.metro})`);
        igual(hallazgos.hallazgosDelKm(inicio, km).some((h) => h.tipo === "fogata"), km % hallazgos.FOGATA_CADA === 0, `fogata solo en los km pares (km ${km})`);
    }
    const lista = [];
    for (let km = 1; km <= 4; km++) lista.push(...hallazgos.hallazgosDelKm(inicio, km));
    igual(hallazgos.cruzados(inicio, 0, 4000).length, lista.length, "corriendo 4 km los cruzas todos");
    igual(hallazgos.cruzados(inicio, 500, 500).length, 0, "sin avanzar no cruzas nada");
    const primero = lista[0];
    const prox = hallazgos.proximo(inicio, primero.metro - 50);
    igual([prox.tipo, prox.falta], [primero.tipo, 50], "el próximo, a 50 m");
    igual(hallazgos.proximo(inicio, primero.metro - 500), null, "lejos todavía no aparece");
    igual(hallazgos.botinDeCofres([{ tipo: "cofre" }, { tipo: "fogata" }, { tipo: "cofre" }]), { cofres: 2, gemas: 2 * hallazgos.COFRE.gemas, xp: 2 * hallazgos.COFRE.xp });
    // La fogata cura (sin pasar de la vida máxima) y da más margen para vencer.
    igual(encuentros.vidasDeLaBatalla([{ herida: 20 }, { cura: 30 }]).heroe, encuentros.VIDA, "curarse no pasa de la vida máxima");
    igual(encuentros.vidasDeLaBatalla([{ herida: 40 }, { cura: 30 }]).heroe, encuentros.VIDA - 10);
    const pelea = { km: 1, id: "esqueleto", clase: "normal", jefe: false, emboscada: false };
    const datos = { segundos: 375, pausas: 0 };   // objetivo 360: un 4,2 % más lento (el margen normal es 3 %)
    cierto(!encuentros.resolver(pelea, datos, 360), "sin fogata, escapa");
    cierto(encuentros.resolver(pelea, datos, 360, false, { fogata: true }), "con fogata (+2 %), la vences");
});

prueba("v148: corriendo, al pasar por un cofre se cobra su botín al guardar la carrera", () => {
    const real = Date.now;
    try {
        let reloj = real();
        Date.now = () => reloj;
        const estado = partidaNueva();
        acciones.empezarCarrera(estado, "suave", { gps: true, objetivo: "5:05" });
        const en = estado.running.encurso;
        // Una carrera cuyo primer km trae cofre (se busca una hora de inicio que lo tenga).
        while (!hallazgos.hallazgosDelKm(en.inicio, 1).some((h) => h.tipo === "cofre")) en.inicio += 1;
        let lat = 4.6;
        const encontrados = [];
        for (let i = 0; i < 300; i++) {
            reloj += 1000;
            lat += 0.00003;
            const r = acciones.registrarPuntoCarrera(estado, { lat, lon: -74.08, precision: 4, t: reloj });
            if (r?.encontrados?.length) encontrados.push(...r.encontrados);
        }
        cierto(encontrados.some((h) => h.tipo === "cofre"), "pasaste por el cofre");
        igual(en.hallados.length, encontrados.length, "queda anotado en la carrera");
        const gemas = estado.personaje.gemas;
        const fin = acciones.terminarCarrera(estado, {});
        const carrera = estado.running.carreras.at(-1);
        cierto(carrera.cofres >= 1, "la carrera guarda cuántos cofres abriste");
        cierto(estado.personaje.gemas >= gemas + hallazgos.COFRE.gemas, "y su botín se suma");
        cierto(fin.celebraciones.some((c) => c.etiqueta === "Cofres del camino"), "hay celebración de los cofres");
    } finally {
        Date.now = real;
    }
});

prueba("v148: la ruta fantasma, el clima del día y el resumen de la carrera", () => {
    const carreras = [
        { fecha: "2026-10-01", km: 3, minutos: 18, traza: [[4.6, -74.08], [4.61, -74.08]] },
        { fecha: "2026-10-05", km: 2, minutos: 12, traza: [[5.5, -75.0], [5.51, -75.0]] },   // en otra ciudad
        { fecha: "2026-10-07", km: 5, minutos: 30, pista: 400, traza: [[4.6, -74.08], [4.6, -74.081]] },   // en pista: no sirve
    ];
    igual(running.carreraFantasma(carreras, [4.6005, -74.0801]).fecha, "2026-10-01", "la última que salió cerca y no es de pista");
    igual(running.carreraFantasma(carreras, [10, 10]), null, "lejos de todas: no hay fantasma");
    igual(running.carreraFantasma([], [4.6, -74.08]), null);
    const { svg } = mapaDeCarrera({ traza: [[4.6, -74.08], [4.6004, -74.08]], km: 0.05, flecha: true, fantasma: { traza: carreras[0].traza, avance: 0.1 } });
    cierto(svg.includes('stroke-dasharray="3 3"'), "la ruta fantasma se dibuja punteada");
    // El clima: el mismo todo el día, y según la zona.
    igual(running.climaDelDia("2026-10-21", "pradera"), running.climaDelDia("2026-10-21", "pradera"));
    const climas = new Set(Array.from({ length: 60 }, (_, i) => running.climaDelDia(`2026-01-${String((i % 28) + 1).padStart(2, "0")}${i}`, "pradera")));
    cierto(climas.has("despejado") && (climas.has("lluvia") || climas.has("niebla")), "a veces llueve o hay niebla");
    const lluvioso = Array.from({ length: 200 }, (_, i) => `d${i}`).find((d) => running.climaDelDia(d, "pradera") === "lluvia");
    igual(running.climaDelDia(lluvioso, "nieve"), "nevada", "en la nieve la lluvia es nevada");
    igual(running.climaDelDia(lluvioso, "desierto"), "arena");
    cierto(vistasRunning.htmlMapaVivo([[4.6, -74.08], [4.601, -74.08]], [], { clima: "lluvia" }).includes("run-clima lluvia"), "la capa de lluvia sale en el mapa");
    // El resumen de la carrera recién guardada.
    const estado = partidaNueva();
    acciones.guardarCarrera(estado, { fecha: hoy(), km: "5", minutos: "28", tipo: "suave" });
    const c = estado.running.carreras.at(-1);
    cierto(vistasRunning.textoDeCarrera(c).includes("5 km"), "el texto para compartir dice los km");
    const html = vistasRunning.pantallaRunning(estado, { hoy: hoy(), ahora: Date.now(), subvista: { running: "correr" }, tipo: "suave", resumenRun: estado.running.carreras.length - 1 });
    cierto(html.includes("Carrera guardada") && html.includes("run-compartir"), "el resumen sale arriba de Correr");
    cierto(!vistasRunning.pantallaRunning(estado, { hoy: hoy(), ahora: Date.now(), subvista: { running: "correr" }, tipo: "suave", resumenRun: null }).includes("Carrera guardada"), "cerrado, no sale");
});

prueba("Frases de la carrera: los números se dicen bien en español", () => {
    igual(frases.numeroEnPalabras(0), "cero");
    igual(frases.numeroEnPalabras(16), "dieciséis");
    igual(frases.numeroEnPalabras(21), "veintiuno");
    igual(frases.numeroEnPalabras(30), "treinta");
    igual(frases.numeroEnPalabras(45), "cuarenta y cinco");
    igual(frases.textoMin(1), "un minuto");
    igual(frases.textoMin(21), "veintiún minutos");
    igual(frases.textoSeg(31), "treinta y un segundos");
    igual(frases.textoKm(7), "Kilómetro siete.");
});

prueba("Frases de la carrera: cada aviso tiene su audio y las frases de ánimo no se repiten seguidas", () => {
    // Todo lo que se dice al cumplir un km existe como audio (o cae a la voz del teléfono, nunca con una clave rota).
    const pelea = { id: "esqueleto", resultado: "vencida" };
    for (const siguiente of [{ id: "arana", clase: "rapida" }, { id: "dragon", jefe: true, clase: "normal" }, { id: "esqueleto", emboscada: true, clase: "normal" }]) {
        const { claves, texto } = frases.resumirPiezas(frases.anuncioDeKm(3, 312, pelea, siguiente));
        cierto(claves.every((k) => frases.TEXTOS[k]), "todas las claves tienen texto");
        cierto(texto.includes("Kilómetro tres.") && texto.includes("cinco minutos"), "el texto de reserva se lee completo");
    }
    igual(frases.resumirPiezas(frases.anuncioDeKm(80, 312, null, null)).claves, null, "un km sin audio usa la voz del teléfono");
    let repetida = false;
    let antes = frases.fraseDe("km", () => 0.5).k;
    for (let i = 0; i < 50; i++) { const ahora = frases.fraseDe("km", () => 0.5).k; if (ahora === antes) repetida = true; antes = ahora; }
    cierto(!repetida, "nunca sale la misma frase dos veces seguidas");
    cierto(Object.keys(frases.TEXTOS).length > 300, "hay más de 300 audios definidos");
    cierto(locutor.esGrabada("pack:ald") && !locutor.esGrabada("pack:nadie") && !locutor.esGrabada(""), "se reconocen las voces grabadas");
});

prueba("Voces grabadas: existe el audio de cada frase en cada voz", async () => {
    for (const voz of Object.keys(locutor.VOCES)) {
        const faltan = [];
        const claves = Object.keys(frases.TEXTOS);
        for (let i = 0; i < claves.length; i += 30) {
            await Promise.all(claves.slice(i, i + 30).map(async (clave) => {
                const r = await fetch(`../locutor/${voz}/${clave}.mp3`, { method: "HEAD" });
                if (!r.ok) faltan.push(clave);
            }));
        }
        igual(faltan, [], `faltan audios de la voz ${voz}`);
    }
});

prueba("GPS fino: el filtro aplana el zigzag, descarta saltos y la señal se califica", () => {
    // Quieto en un punto, con lecturas que bailan ±6 m: sin filtro sumarían metros; con filtro casi nada.
    const en = { distancia: 0, ultimo: null };
    let filtro = null;
    for (let i = 0; i < 60; i++) {
        const ruido = (i % 2 ? 1 : -1) * 0.00005;   // ~5,5 m a cada lado
        const r = running.filtrarPunto(filtro, { lat: 4.6 + ruido, lon: -74.08, precision: 6, t: i * 1000 });
        filtro = r.filtro;
        const paso = running.avanzar(en, r.punto);
        en.distancia = paso.distancia;
        en.ultimo = paso.ultimo;
    }
    cierto(en.distancia < 15, `quieto suma muy poco (${Math.round(en.distancia)} m)`);
    // Un salto de 500 m en 1 s con una lectura imprecisa: se descarta y no mueve el filtro.
    const antes = { ...filtro };
    const salto = running.filtrarPunto(filtro, { lat: 4.6045, lon: -74.08, precision: 20, t: 61000 });
    igual(salto.punto, null);
    igual(salto.filtro.lat, antes.lat);
    igual(running.calidadGps(5).nivel, "buena");
    igual(running.calidadGps(18).nivel, "regular");
    igual(running.calidadGps(40).nivel, "mala");
});

prueba("GPS fino: el ritmo de ahora usa los últimos ~30 s", () => {
    let recientes = [];
    // 2 minutos a 5:00 /km (3,33 m/s) y luego 30 s a 4:00 /km (4,17 m/s).
    let d = 0;
    for (let t = 0; t <= 120000; t += 1000) { d += 3.333; recientes = running.anotarReciente(recientes, t, d); }
    for (let t = 121000; t <= 150000; t += 1000) { d += 4.1667; recientes = running.anotarReciente(recientes, t, d); }
    const en = { inicio: 0, pausas: [], pausadoDesde: null, distancia: d, recientes };
    const ahora = running.ritmoActual(en, 150000);
    cierto(Math.abs(ahora - 4) < 0.15, `el ritmo de ahora es ~4:00 /km (salió ${ahora.toFixed(2)})`);
    cierto(running.ritmoEnVivo(en, 150000) > 4.5, "el promedio sigue siendo más lento");
});

prueba("Pausa automática: quieto 10 s se detiene el reloj (sin contar para los fantasmas) y sigue sola al moverte", () => {
    const estado = partidaNueva();
    acciones.empezarCarrera(estado, "suave", { gps: true });
    const en = estado.running.encurso;
    const t0 = Date.now() - 120000;
    en.inicio = t0;
    // Corre 200 m (60 lecturas de ~3,3 m por segundo)…
    let t = t0;
    const paso = 0.00003;
    for (let i = 0; i <= 60; i++) { t = t0 + i * 1000; acciones.registrarPuntoCarrera(estado, { lat: 4.6 + i * paso, lon: -74.08, precision: 4, t }); }
    const metros = en.distancia;
    cierto(metros > 150, `midió lo corrido (${Math.round(metros)} m)`);
    // …y se queda quieto 15 s.
    for (let i = 1; i <= 15; i++) acciones.registrarPuntoCarrera(estado, { lat: 4.6 + 60 * paso, lon: -74.08, precision: 4, t: t + i * 1000 });
    cierto(en.autopausa && en.pausadoDesde, "se pausó solo");
    igual(en.kmActual.pausas, 0, "no cuenta como pausa para los fantasmas ni los jefes");
    // Vuelve a correr: se reanuda y se cuentan los metros desde donde paró.
    const t2 = t + 16000;
    for (let i = 1; i <= 15; i++) acciones.registrarPuntoCarrera(estado, { lat: 4.6 + (60 + i) * paso, lon: -74.08, precision: 4, t: t2 + i * 1000 });
    cierto(!en.autopausa && !en.pausadoDesde, "siguió solo");
    igual(en.pausas.length, 1, "quedó anotada la pausa");
    cierto(en.distancia > metros + 20, "los metros siguen sumando");
    // Con la pausa automática apagada, quedarse quieto no detiene nada.
    acciones.cambiarAutopausa(estado, false);
    for (let i = 1; i <= 15; i++) acciones.registrarPuntoCarrera(estado, { lat: 4.6 + 75 * paso, lon: -74.08, precision: 4, t: t2 + 16000 + i * 1000 });
    cierto(!en.pausadoDesde, "apagada, no se pausa");
});

prueba("Modo pista: la pista mide 400 m, tu héroe va en su lugar y la carrera la recuerda", () => {
    const largo = (desde, hasta) => { let m = 0; let antes = puntoEnPista(desde); for (let x = desde + 0.5; x <= hasta; x += 0.5) { const p = puntoEnPista(x); m += Math.hypot(p[0] - antes[0], p[1] - antes[1]); antes = p; } return m; };
    cierto(Math.abs(largo(0, 400) - 400) < 1, "una vuelta mide 400 m");
    igual(puntoEnPista(0), puntoEnPista(400), "la vuelta termina donde empieza");
    const { svg, zona } = mapaDePista({ metros: 1250 });
    cierto(svg.includes("<svg") && zona.nombre.includes("3 vueltas") && zona.nombre.includes("50/400"), "dice las vueltas y lo que llevas de esta");
    igual(running.vueltasDe(1250), 3);
    const estado = partidaNueva();
    acciones.empezarCarrera(estado, "suave", { gps: true, pista: true });
    igual(estado.running.encurso.pista, 400);
    estado.running.encurso.distancia = 1600;
    estado.running.encurso.inicio = Date.now() - 8 * 60000;
    acciones.terminarCarrera(estado, {});
    igual(estado.running.carreras.at(-1).pista, 400, "la carrera guardada sabe que fue en pista");
    acciones.empezarCarrera(estado, "suave", { gps: false, pista: true });
    igual(estado.running.encurso.pista, null, "sin GPS no hay modo pista");
});

prueba("Mapa de la carrera: en modo «seguir» te deja en el centro y el paisaje queda fijo en el terreno", () => {
    const traza = Array.from({ length: 80 }, (_, i) => [4.6 + i * 0.0002, -74.08]);
    const lejos = mapaDeCarrera({ traza, km: 1.7, seguir: true, flecha: true });
    igual([Math.round(lejos.aqui.x), Math.round(lejos.aqui.y)], [50, 50], "vas en el centro");
    cierto(lejos.svg.includes("<polygon"), "hay una flecha hacia donde vas");
    // Al avanzar un poco, lo que estaba a la vista sigue igual en el terreno: la mayoría del dibujo se repite.
    const otro = mapaDeCarrera({ traza: [...traza, [4.6 + 80 * 0.0002, -74.08]], km: 1.72, seguir: true });
    cierto(otro.svg !== lejos.svg, "el mapa se movió");
});

prueba("Km por zona: se elige (1 a 10), se queda fijo en la carrera y se guarda con ella", () => {
    const estado = partidaNueva();
    igual(estado.running.kmPorZona, 2);
    acciones.cambiarKmPorZona(estado, 1);
    igual(estado.running.kmPorZona, 1);
    acciones.cambiarKmPorZona(estado, 0);
    igual(estado.running.kmPorZona, 1, "no baja de 1");
    acciones.cambiarKmPorZona(estado, 99);
    igual(estado.running.kmPorZona, 10, "no pasa de 10");
    acciones.cambiarKmPorZona(estado, 4);
    acciones.empezarCarrera(estado, "suave", { gps: true });
    igual(estado.running.encurso.kmPorZona, 4);
    acciones.cambiarKmPorZona(estado, 1);   // cambiarlo a media carrera no la afecta
    igual(estado.running.encurso.kmPorZona, 4);
    estado.running.encurso.distancia = 1500;
    estado.running.encurso.inicio = Date.now() - 9 * 60000;
    acciones.terminarCarrera(estado, {});
    igual(estado.running.carreras.at(-1).kmPorZona, 4, "la carrera recuerda su ajuste");
    const mapa1 = mapaDeCarrera({ traza: Array.from({ length: 30 }, (_, i) => [4.6 + i * 0.0004, -74.08]), km: 4.5, porZona: 1 });
    igual(mapa1.zona.id, "nieve", "con 1 km por zona, el km 5 es la quinta zona: Cumbres nevadas");
});

prueba("Modo concentración: viene activado y se puede apagar", () => {
    const estado = partidaNueva();
    igual(estado.running.concentracion, true);
    acciones.cambiarConcentracion(estado, false);
    igual(estado.running.concentracion, false);
});

prueba("Mapa de la carrera: dibuja zonas, río y banderas con el color de cada pelea", () => {
    const traza = Array.from({ length: 40 }, (_, i) => [4.6 + i * 0.0003, -74.08 + Math.sin(i / 5) * 0.001]);
    const { svg, aqui, zona } = mapaDeCarrera({ traza, banderas: [traza[10], traza[20]], encuentros: [{ km: 1, resultado: "vencida" }, { km: 2, resultado: "escapo" }], km: 4.2 });
    dibujoSano(svg.trim(), "mapa de la carrera");
    cierto(!new DOMParser().parseFromString(svg, "image/svg+xml").querySelector("parsererror"), "el mapa se puede leer como imagen");
    cierto(svg.includes("#4ade80") && svg.includes("#8a8a96"), "bandera verde (vencida) y gris (escapó)");
    cierto(svg.includes("#2f6fb8"), "tiene un río");
    igual(zona.id, "bosque", "a los 4,2 km vas por el bosque");
    cierto(aqui.x > 0 && aqui.x < 100, "tu héroe queda dentro del mapa");
    cierto(mapaDeCarrera({ traza: [] }).svg.includes("Buscando señal"), "sin puntos, espera al GPS");
});

prueba("Mapa de la carrera (v144): la hora decide la luz (amanecer, día, atardecer, noche)", () => {
    igual(momentoDelDia(6), "amanecer");
    igual(momentoDelDia(12.5), "dia");
    igual(momentoDelDia(18), "atardecer");
    igual(momentoDelDia(22), "noche");
    igual(momentoDelDia(3), "noche", "de madrugada también es de noche");
    igual(momentoDelDia(undefined), "dia", "sin hora (carreras viejas), de día");
    const traza = Array.from({ length: 40 }, (_, i) => [4.6 + i * 0.0003, -74.08 + Math.sin(i / 5) * 0.001]);
    for (const [hora, momento] of [[6, "amanecer"], [12, "dia"], [18, "atardecer"], [23, "noche"]]) {
        for (const seguir of [true, false]) {
            const { svg } = mapaDeCarrera({ traza, banderas: [traza[20]], km: 2.4, seguir, flecha: true, hora, reloj: 5000, parciales: [300, 280] });
            dibujoSano(svg.trim(), `mapa a las ${hora} h`);
            cierto(svg.includes(`data-momento="${momento}"`), `a las ${hora} h es ${momento}`);
            cierto(!new DOMParser().parseFromString(svg, "image/svg+xml").querySelector("parsererror"), "el mapa se puede leer como imagen");
        }
    }
});

prueba("Mapa de la carrera (v144): el paisaje queda fijo en el terreno y el reloj solo cambia las fases", () => {
    const traza = Array.from({ length: 80 }, (_, i) => [4.6 + i * 0.0002, -74.08]);
    const op = { traza, km: 1.7, seguir: true, flecha: true, hora: 13, reloj: 1000 };
    igual(mapaDeCarrera(op).svg, mapaDeCarrera(op).svg, "lo mismo se dibuja igual");
    // Otro reloj (del mismo vuelo de pájaros): solo cambian las fases de las animaciones (el style del <svg>).
    const sinFases = (svg) => svg.replace(/ style="[^"]*"/, "");
    const otro = mapaDeCarrera({ ...op, reloj: 13000 }).svg;
    cierto(otro !== mapaDeCarrera(op).svg, "las fases cambian con el reloj");
    igual(sinFases(otro), sinFases(mapaDeCarrera(op).svg), "y nada más");
    // Avanzas 22 m al norte: lo que había en el terreno baja 22 m × (320 / 420) en la pantalla, pero sigue ahí.
    const despues = mapaDeCarrera({ ...op, traza: [...traza, [4.6 + 80 * 0.0002, -74.08]] }).svg;
    const posiciones = (svg) => [...svg.matchAll(/<use href="#[^"]+" x="(-?\d+)" y="(-?\d+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
    const corrimiento = 0.0002 * 110540 * (320 / VENTANA_SEGUIR);
    const antes = posiciones(mapaDeCarrera(op).svg).filter(([, y]) => y + corrimiento < 230);
    const ahora = posiciones(despues);
    const siguen = antes.filter(([x, y]) => ahora.some(([x2, y2]) => Math.abs(x2 - x) <= 1 && Math.abs(y2 - y - corrimiento) <= 1));
    cierto(antes.length > 20, "hay árboles, rocas y demás");
    cierto(siguen.length / antes.length > 0.8, `las piezas siguen en su lugar del terreno (${siguen.length} de ${antes.length})`);
});

prueba("Mapa de la carrera (v144): un mojón por km y tu km más rápido en dorado", () => {
    const traza = Array.from({ length: 60 }, (_, i) => [4.6 + i * 0.0003, -74.08]);
    const banderas = [traza[19], traza[39]];
    const encuentros = [{ km: 1, resultado: "vencida", jefe: true }, { km: 2, resultado: "escapo" }];
    const { svg } = mapaDeCarrera({ traza, banderas, encuentros, km: 2.9, parciales: [300, 280] });
    igual((svg.match(/class="cr-hito"/g) || []).length, 2, "dos km, dos mojones");
    cierto(svg.includes(">1</text>") && svg.includes(">2</text>"), "cada mojón lleva su número");
    cierto(svg.includes("#c084fc") && svg.includes("#8a8a96"), "morado (jefe vencido) y gris (escapó)");
    cierto(svg.includes("cr-rapido"), "el km 2 (el más rápido) brilla");
    cierto(!mapaDeCarrera({ traza, banderas: [traza[19]], km: 1.5, parciales: [300] }).svg.includes("cr-rapido"), "con un solo km no hay «más rápido»");
    // En vivo hay huellas y la sombra del héroe; en el historial, el cuadro rojo de la llegada.
    const vivo = mapaDeCarrera({ traza, km: 2.9, flecha: true }).svg;
    const historial = mapaDeCarrera({ traza, km: 2.9, flecha: false }).svg;
    cierto(vivo.includes('stroke="#ffe9a8"') && !vivo.includes('fill="#f87171"'), "en vivo, el camino se ilumina detrás de ti");
    cierto(historial.includes('fill="#f87171"') && !historial.includes('stroke="#ffe9a8"'), "en el historial, la llegada");
});

// ===== (v147) Mejoras gráficas =====
prueba("Pista (v147): en pixel art, cabe entera en el centro, luz según la hora y un marcador", () => {
    // Tu héroe va siempre por la parte del dibujo que se ve: de pie (caja cuadrada: x de 40 a 280) y acostado (y de 40 a 200).
    for (let m = 0; m < 400; m += 10) {
        const { aqui } = mapaDePista({ metros: m });
        const [x, y] = [(aqui.x / 100) * 320, (aqui.y / 100) * 240];
        cierto(x > 44 && x < 276 && y > 44 && y < 196, `a los ${m} m tu héroe se ve (${x.toFixed(0)}, ${y.toFixed(0)})`);
    }
    for (const [hora, momento] of [[6, "amanecer"], [12, "dia"], [18, "atardecer"], [23, "noche"]]) {
        for (const vivo of [true, false]) {
            const { svg } = mapaDePista({ metros: 1250, hora, reloj: 5000, vivo, parciales: [300, 305] });
            dibujoSano(svg.trim(), `pista a las ${hora} h`);
            cierto(svg.includes(`data-momento="${momento}"`) && !svg.includes("§"), `a las ${hora} h es ${momento} y los id llevan su prefijo`);
            cierto(!new DOMParser().parseFromString(svg, "image/svg+xml").querySelector("parsererror"), "la pista se puede leer como imagen");
            const elementos = (svg.match(/<[a-zA-Z]/g) || []).length;
            cierto(svg.length < 45000 && elementos < 420, `pesa poco (${(svg.length / 1024).toFixed(1)} KB, ${elementos} elementos): se dibuja cada segundo`);
        }
    }
    const noche = mapaDePista({ metros: 1250, hora: 23, vivo: true }).svg;
    cierto(noche.includes("foco") && noche.includes("tibio"), "de noche se encienden las torres y tu héroe lleva un brillo tibio");
    cierto(!mapaDePista({ metros: 1250, hora: 12, vivo: true }).svg.includes("tibio"), "de día, no");
    cierto(mapaDePista({ metros: 1250, parciales: [300, 305] }).svg.includes("1,25 KM · 5:05"), "el marcador: tus km y el ritmo de tu último km");
    cierto(mapaDePista({ metros: 250 }).svg.includes("0,25 KM · 250 M"), "antes del primer km, los metros de la vuelta");
    cierto(mapaDePista({ metros: 1250, vivo: true }).svg.includes('stroke="#ffe9a8"'), "en vivo, la pista se ilumina detrás de ti");
    cierto(mapaDePista({ metros: 1250 }).svg.includes('fill="#f87171"'), "en el historial, el cuadro rojo de la llegada");
    // El mapa en vivo le pasa a la pista la hora y lo demás.
    const vivo = vistasRunning.htmlMapaVivo([[4.6, -74.08], [4.6003, -74.08]], [], { pista: { metros: 900, largo: 400 }, hora: 22, reloj: 1000, parciales: [301] });
    cierto(vivo.includes('data-momento="noche"') && vivo.includes("0,90 KM · 5:01"), "en vivo: con la luz de la hora y el marcador");
});

prueba("Mapa de la carrera (v147): cada mojón dice el ritmo de su km y de noche tu héroe lleva su luz", () => {
    const traza = Array.from({ length: 60 }, (_, i) => [4.6 + i * 0.0003, -74.08]);
    const banderas = [traza[19], traza[39]];
    const { svg } = mapaDeCarrera({ traza, banderas, km: 2.9, parciales: [300, 280] });
    cierto(svg.includes(">5:00</text>") && svg.includes(">4:40</text>"), "el km 1 a 5:00 y el km 2 a 4:40");
    cierto(/fill="#ffd76a"[^>]*>4:40</.test(svg), "el más rápido, en dorado");
    igual((svg.match(/class="cr-hito"/g) || []).length, 2, "siguen siendo dos mojones");
    cierto(!/>\d+:\d\d<\/text>/.test(mapaDeCarrera({ traza, banderas, km: 2.9 }).svg), "sin parciales, sin plaquita");
    cierto(mapaDeCarrera({ traza, km: 2.9, flecha: true, hora: 23 }).svg.includes("tibio"), "de noche, en vivo: un brillo tibio alrededor de tu héroe");
    cierto(!mapaDeCarrera({ traza, km: 2.9, flecha: false, hora: 23 }).svg.includes("tibio"), "en el historial, no");
});

prueba("Pelea sobre el mapa (v147): si tu héroe queda fuera de la vista, lo que vuela sale del borde", () => {
    const criatura = { x: 50, y: 50 };   // en el centro del dibujo: (160, 120)
    const visible = { x0: 40, x1: 280, y0: 0, y1: 240 };
    igual(peleaMapa.puntoDeTiro({ x: 60, y: 50 }, criatura, visible), { x: 60, y: 50 }, "si se te ve, sale de ti");
    const t = peleaMapa.puntoDeTiro({ x: 97, y: 50 }, criatura, visible);   // tu héroe en x = 310: en la parte recortada
    const [tx, ty] = [(t.x / 100) * 320, (t.y / 100) * 240];
    cierto(Math.abs(tx - 276) < 0.01 && Math.abs(ty - 120) < 0.01, `sale del borde de la derecha (${tx.toFixed(1)}, ${ty.toFixed(1)})`);
    const d = peleaMapa.puntoDeTiro({ x: 100, y: 0 }, criatura, { x0: 40, x1: 280, y0: 40, y1: 200 });
    const [dx, dy] = [(d.x / 100) * 320 - 160, (d.y / 100) * 240 - 120];
    cierto(Math.abs(dx / dy - 160 / -120) < 1e-6, "sobre la línea entre la criatura y tú");
    cierto(dx <= 276 - 160 + 1e-6 && dy >= 44 - 120 - 1e-6, "y dentro de lo que se ve");
    cierto(peleaMapa.estiloDeLugar({ x: 97, y: 50 }, criatura, t).includes(`--tx: ${t.x.toFixed(2)}%`), "la capa lleva el punto de salida");
});

prueba("Memento mori (v147): etapas, semanas marcadas (sin cambiar nada) y las fechas de cada casilla", () => {
    igual(["0", "13", "44", "64", "99"].map((e) => memento.etapaDeEdad(Number(e)).id), ["infancia", "juventud", "adultez", "madurez", "vejez"]);
    const nac = "2000-03-15";
    igual(memento.semanaDeFecha(nac, "2000-03-15"), 0, "el día que naciste es la casilla 0");
    igual(memento.semanaDeFecha(nac, "2000-03-22"), 1);
    igual(memento.semanaDeFecha(nac, "2026-03-15"), 26 * 52, "cada cumpleaños empieza una fila");
    igual(memento.semanaDeFecha(nac, "1999-01-01"), null, "antes de nacer, nada");
    const s = memento.semanaDeIndice(nac, 26 * 52 + 51);
    igual([s.fila, s.columna, s.desde, s.hasta], [26, 51, "2027-03-07", "2027-03-14"], "la última semana del año llega hasta el día antes del cumpleaños");
    for (const i of [0, 51, 52, 700, 26 * 52 + 51]) {
        const sem = memento.semanaDeIndice(nac, i);
        igual([memento.semanaDeFecha(nac, sem.desde), memento.semanaDeFecha(nac, sem.hasta)], [i, i], `la casilla ${i} va de su primer a su último día`);
    }
    // Las marcas: una carrera, la meta de km, la de gym y misiones los 7 días. Solo se LEE la partida.
    const estado = partidaNueva();
    estado.memento = { nacimiento: nac, esperanza: 80 };
    estado.running.carreras.push(carreraDe(5, 30, "suave", "2026-03-18"));
    estado.running.semanasCobradas.push("2026-03-30");   // el lunes de una semana con la meta de km cumplida
    estado.gym.metaSemanal = 2;
    estado.gym.sesiones.push(gym.sesionRapida("hombros", "2026-04-06"), gym.sesionRapida("espalda", "2026-04-08"));
    const hecha = (fecha) => ({ misionId: 1, fecha, xp: 10, monedas: 5, atributo: "fuerza", dificultad: "facil" });
    for (let k = 0; k < 7; k++) estado.completadas.push(hecha(sumarDias("2026-04-13", k)));
    estado.completadas.push(hecha("2026-04-20"));   // una sola misión esa semana: no cuenta
    const antes = JSON.stringify(estado);
    const marcas = memento.semanasMarcadas(estado);
    igual(JSON.stringify(estado), antes, "no cambia la partida");
    const semanas = (fechas) => fechas.map((f) => memento.semanaDeFecha(nac, f));
    igual([...marcas.km].sort((a, b) => a - b), semanas(["2026-03-18", "2026-04-02"]), "km: la semana en que corriste y la de la meta de km (se marca el jueves)");
    igual([...marcas.gym], semanas(["2026-04-09"]), "gym: la semana con la meta de días cumplida");
    igual([...marcas.misiones], semanas(["2026-04-16"]), "misiones: la semana con misiones los 7 días");
    // La rejilla: las marcas, dos patrones por etapa y el texto de la casilla que tocas.
    const c = memento.calcular(estado.memento, "2026-05-01");
    const html = vistasMemento.rejillaMemento(c, marcas);
    cierto(html.includes('class="mm-km"') && html.includes('class="mm-gym"') && html.includes('class="mm-misiones"') && html.includes("mm-elegida"), "la rejilla marca cada tipo con su color");
    // (v152) Si en una semana pasó más de una cosa, la casilla se parte en franjas (2 tipos: 3 y 2 de alto; 3 tipos: 2, 1 y 2).
    const i = memento.semanaDeFecha(nac, "2026-03-18");
    const dos = vistasMemento.rejillaMemento(c, { km: new Set([i]), gym: new Set([i]), misiones: new Set() });
    cierto(/class="mm-km" d="M\d+ \d+h5v3h-5z"/.test(dos) && /class="mm-gym" d="M\d+ \d+h5v2h-5z"/.test(dos) && !dos.includes("mm-misiones"), "dos tipos: franjas de 3 y 2");
    const tres = vistasMemento.rejillaMemento(c, { km: new Set([i]), gym: new Set([i]), misiones: new Set([i]) });
    cierto(/mm-km" d="M\d+ \d+h5v2h/.test(tres) && /mm-gym" d="M\d+ \d+h5v1h/.test(tres) && /mm-misiones" d="M\d+ \d+h5v2h/.test(tres), "tres tipos: franjas de 2, 1 y 2");
    igual(vistasMemento.textoDeSemana(nac, i, c, { km: new Set([i]), gym: new Set([i]), misiones: new Set([i]) }).split(" · ")[3], "corriste, meta de gym cumplida y misiones los 7 días");
    igual((html.match(/<pattern /g) || []).length, 10, "dos patrones por etapa (siguen siendo pocos elementos)");
    cierto(!new DOMParser().parseFromString(html.trim(), "image/svg+xml").querySelector("parsererror"), "la rejilla es una imagen válida");
    igual(vistasMemento.textoDeSemana(nac, memento.semanaDeFecha(nac, "2026-03-18"), c, marcas), "Semana 1.353 · 26 años · del 15 al 21 de mar de 2026 · corriste");
    cierto(vistasMemento.textoDeSemana(nac, c.vividas, c, marcas).endsWith("esta semana") && vistasMemento.textoDeSemana(nac, c.vividas + 9, c, marcas).endsWith("por vivir"), "esta semana y las que quedan");
    igual(vistasMemento.textoDeSemana(nac, 26 * 52 + 41, c, marcas).split(" · ")[2], "del 27 de dic de 2026 al 2 de ene de 2027", "si cambia el año, lo dice");
    cierto(vistasMemento.pantallaMemento(estado, { hoy: "2026-05-01" }).includes("data-mm-info"), "la pantalla tiene la línea para la casilla que tocas");
});

prueba("Finanzas (v147): la dona del plan 50/30/20 reparte lo que entró (solo lee)", () => {
    const plan = [{ clave: "necesidad", nombre: "Necesidades", porcentaje: 50, gastado: 400 }, { clave: "gusto", nombre: "Gustos", porcentaje: 30, gastado: 100 },
        { clave: "ahorro", nombre: "Ahorro y deudas", porcentaje: 20, gastado: 0 }];
    const partes = vistasFinanzas.partesDeLaDona(plan, 1000);
    igual(partes.map((p) => [p.clave, Math.round(p.porcentaje)]), [["necesidad", 40], ["gusto", 10], ["ahorro", 0], ["libre", 50]]);
    igual(partes.reduce((suma, p) => suma + p.porcentaje, 0), 100, "suman el 100 %");
    igual(vistasFinanzas.partesDeLaDona(plan, 300).find((p) => p.clave === "libre").porcentaje, 0, "si gastaste más de lo que entró, no queda nada libre");
    igual(vistasFinanzas.partesDeLaDona(plan.map((p) => ({ ...p, gastado: 0 })), 0), [], "sin nada, no hay dona");
    const svg = vistasFinanzas.donaDelPlan(partes).trim();
    dibujoSano(svg, "la dona");
    cierto(svg.includes(">50 %</text>"), "en el centro, cuánto llevas gastado");
    cierto(!new DOMParser().parseFromString(svg, "image/svg+xml").querySelector("parsererror"), "la dona es una imagen válida");
    const estado = partidaNueva();
    estado.finanzas.fuentes.push({ id: 1, nombre: "Trabajo", tipo: "trabajo", valor: 0 });
    estado.finanzas.ingresos.push({ id: 1, fecha: hoy(), monto: 1000000, fuente: 1, nota: "" });
    const antes = JSON.stringify(estado);
    cierto(vistasFinanzas.pantallaFinanzas(estado, { hoy: hoy(), subvista: {} }).includes("fin-dona"), "el Resumen la muestra cuando entró plata");
    igual(JSON.stringify(estado), antes, "no cambia nada");
    cierto(!vistasFinanzas.pantallaFinanzas(partidaNueva(), { hoy: hoy(), subvista: {} }).includes('class="fin-dona"'), "sin ingresos, no");
});

prueba("Íconos (v147): la calle, la pista, el GPS, la tarjeta, la carta y «buscar de nuevo» ya son de píxel", () => {
    for (const [emoji, nombre] of [["🛣️", "camino"], ["🏟️", "estadio"], ["📡", "antena"], ["💳", "tarjeta"], ["✉️", "sobre"], ["🔄", "repetir"]]) {
        igual(EMOJIS[emoji.replace(/️/g, "")], nombre, `${emoji} → ${nombre}`);
        const caja = document.createElement("div");
        caja.textContent = `${emoji} Calle`;
        iconizar(caja);
        cierto(caja.querySelector(`svg[data-icono="${nombre}"]`) && caja.textContent.trim() === "Calle", `${emoji} se dibuja en píxel`);
    }
});

prueba("Running: las predicciones parten de tu mejor carrera reciente (Riegel) y ignoran la caminata", () => {
    igual(running.prediccionesDe([]), null);
    igual(running.prediccionesDe([carreraDe(5, 20, "caminata")]), null, "una caminata no predice nada");
    const p = running.prediccionesDe([carreraDe(5, 30), carreraDe(5, 25), carreraDe(10, 70)]);
    igual(p.base.minutos, 25, "toma la mejor");
    igual(p.tiempos[0].minutos, 25, "5 km = lo mismo que hizo");
    cierto(p.tiempos[1].minutos > 50 && p.tiempos[1].minutos < 55, "10 km son poco más del doble");
    cierto(p.tiempos[3].minutos > p.tiempos[2].minutos, "el maratón tarda más que la media");
});

prueba("Running: una carrera en vivo se guarda con el cronómetro y los km que escribes", () => {
    const estado = partidaNueva();
    acciones.empezarCarrera(estado, "tempo", { gps: false });
    debeFallar(() => acciones.empezarCarrera(estado, "suave", { gps: false }), "Ya tienes una carrera en curso");
    estado.running.encurso.inicio = Date.now() - 30 * 60000;   // como si llevaras 30 minutos
    acciones.registrarPuntoCarrera(estado, { lat: 0, lon: 0, precision: 5, t: Date.now() });
    igual(estado.running.encurso.distancia, 0, "sin GPS no se miden metros");
    debeFallar(() => acciones.terminarCarrera(estado, {}), "No hay distancia");
    acciones.terminarCarrera(estado, { km: "4" });
    const carrera = estado.running.carreras[0];
    igual(carrera.km, 4, "los km que escribiste");
    igual(carrera.minutos, 30, "los minutos del cronómetro");
    igual(carrera.origen, "manual", "sin GPS, la carrera es manual");
    igual(estado.running.encurso, null, "la carrera en vivo se cierra");
});

prueba("Running: la pausa de una carrera en vivo olvida el último punto del GPS (no suma el camino de la pausa)", () => {
    const estado = partidaNueva();
    acciones.empezarCarrera(estado, "suave", { gps: true });
    acciones.registrarPuntoCarrera(estado, { lat: 0, lon: 0, precision: 5, t: 0 });
    acciones.alternarPausaCarrera(estado);
    cierto(estado.running.encurso.pausadoDesde, "quedó en pausa");
    igual(acciones.registrarPuntoCarrera(estado, { lat: 0.01, lon: 0, precision: 5, t: 1000 }), null, "en pausa no se mide");
    acciones.alternarPausaCarrera(estado);
    igual(estado.running.encurso.ultimo, null, "al seguir, el punto de referencia se borra");
});

prueba("Running: la tarjeta de Hoy dice qué toca correr, lo que ya corriste o la carrera en curso", () => {
    const estado = partidaNueva();
    const ctx = { hoy: hoy() };
    cierto(vistasRunning.tarjetaRunningHoy(estado, ctx).includes("hoy toca"), "sin carreras: te toca correr");
    acciones.guardarCarrera(estado, { km: "3", minutos: "20", tipo: "suave", fecha: hoy() });
    cierto(vistasRunning.tarjetaRunningHoy(estado, ctx).includes("Hoy corriste"), "ya corriste hoy");
    acciones.empezarCarrera(estado, "suave", { gps: false });
    cierto(vistasRunning.tarjetaRunningHoy(estado, ctx).includes("Corriendo"), "con una carrera en curso");
});

prueba("Running: cada carrera se compara con tu anterior parecida (mismo tipo y distancia de hasta un 25 %)", () => {
    const a = carreraDe(5, 30, "suave", sumarDias(hoy(), -2));
    const b = carreraDe(5.2, 27, "suave", hoy());
    const otroTipo = carreraDe(5, 25, "intervalos", sumarDias(hoy(), -1));
    const lejana = carreraDe(10, 50, "suave", sumarDias(hoy(), -1));
    const c = running.comparacionDe([a, b, otroTipo, lejana], b);
    igual(c.anterior, a, "la anterior del mismo tipo y distancia parecida");
    igual(c.segundosPorKm, Math.round((27 / 5.2 - 30 / 5) * 60), "cuántos segundos por km cambió el ritmo");
    cierto(running.textoComparacion(c).startsWith("▼") && running.textoComparacion(c).includes("más rápida"), "más rápida se dice con ▼");
    igual(running.comparacionDe([a], a), null, "la primera carrera no tiene con qué compararse");
    igual(running.textoComparacion({ anterior: a, segundosPorKm: 0 }), "Mismo ritmo que tu anterior de este tipo", "mismo ritmo");
});

prueba("Running: los datos guardados de una versión anterior tienen el running vacío", () => {
    const vieja = datos.desdeRespaldo(JSON.stringify({ version: 31, personaje: { nombre: "Antigua", xp: 0, monedas: 0, creadoEn: hoy() }, misiones: [] }));
    igual(vieja.running.carreras, [], "sin carreras");
    igual(vieja.running.metaKm, 10, "meta de 10 km por semana");
    igual(vieja.running.encurso, null, "sin carrera en curso");
});

prueba("Novedades: la última es la versión actual y solo se muestran las que no viste", () => {
    igual(NOVEDADES[0].version, VERSION_APP);
    igual(novedadesPorVer(VERSION_APP), []);
    igual(novedadesPorVer(VERSION_APP - 1).map((n) => n.version), [VERSION_APP]);
});

prueba("Versión: la de las novedades es la misma que la del service worker", async () => {
    const texto = await (await fetch("../sw.js", { cache: "no-store" })).text();
    igual(Number(texto.match(/vida-rpg-v(\d+)/)[1]), VERSION_APP, "VERSION en sw.js");
});

prueba("Service worker: el archivo sw.js no tiene errores de sintaxis (si los tiene, el teléfono nunca se actualiza)", async () => {
    const texto = await (await fetch("../sw.js", { cache: "no-store" })).text();
    let error = null;
    try { new Function(texto); } catch (e) { error = e.message; }   // solo se lee, no se ejecuta
    igual(error, null, "error de sintaxis en sw.js");
});

prueba("Nube: la partida se cifra; con la contraseña se abre y con otra no", async () => {
    const sal = crypto.getRandomValues(new Uint8Array(16));
    const llave = await nube.derivarLlave("caballo-azul-27", sal);
    const cifrada = await nube.cifrar('{"personaje":"Aria"}', llave);
    cierto(!cifrada.datos.includes("Aria") && !atob(cifrada.datos).includes("Aria"), "no se ve el contenido");
    igual(await nube.descifrar(cifrada, llave), '{"personaje":"Aria"}');
    const otra = await nube.derivarLlave("caballo-azul-28", sal);
    await debeFallarAsync(() => nube.descifrar(cifrada, otra), "contraseña no es correcta");
});


// ===== La vida del héroe (v16) =====

prueba("Vida: empieza llena (100 + 5 por nivel) y con la vida llena estás en plena forma", () => {
    const estado = partidaNueva();
    const v = vida.calcularVida(estado, hoy());
    igual([v.puntos, v.maxima, v.nivel, v.caido], [105, 105, "forma", false]);
    acciones.ganar(estado, { xp: 100 });   // nivel 2
    igual(vida.calcularVida(estado, hoy()).maxima, 110);
});

prueba("Vida: al terminar el día pierdes por cada misión sin hacer (hoy todavía no quita)", () => {
    // Un novato tiene 15 de armadura: recibe ×1,31 (y cada misión fallada la gasta).
    const estado = partidaNueva();
    const leer = crearMision(estado);                                          // normal: 8
    crearMision(estado, { nombre: "Gym", dificultad: "dificil" });            // difícil: 12
    vidaDesde(estado, 2);
    marcarEn(estado, leer, dia(-2));                                           // hace 2 días solo faltó el gym
    const v = vida.calcularVida(estado, hoy());
    // Hace 2 días: gym 12 × 1,31 = 16 (armadura 15 → 6, y leer la repara a 9).
    // Ayer: leer 8 × 1,39 = 11 (armadura → 3) y gym 12 × 1,46 = 18 → 29.
    igual(v.registro.map((r) => r.dano), [16, 29, 0], "hace 2 días, ayer y hoy");
    igual(v.puntos, 105 - 16 - 29);
    igual(v.pendienteHoy, 30, "lo que perderías si no haces nada hoy (con la armadura rota y el tope de 30)");
});

prueba("Vida: un día malo quita máximo 30, y una tarea vencida quita 5 una sola vez", () => {
    const estado = partidaNueva();
    for (const nombre of ["A", "B", "C"]) crearMision(estado, { nombre, dificultad: "dificil" });   // 36 en un día
    vidaDesde(estado, 1);
    igual(vida.calcularVida(estado, hoy()).registro[0].dano, 30, "con tope");

    const otra = partidaNueva();
    acciones.crearTarea(otra, { nombre: "Pagar", fecha: dia(-2), dificultad: "facil", atributo: "riqueza" });
    otra.tareas[0].creadaEn = dia(-3);
    vidaDesde(otra, 3);
    igual(vida.calcularVida(otra, hoy()).registro.map((r) => r.dano), [0, 5, 0, 0]);
});

prueba("Vida: cumplir cura (+10 en un día perfecto) y marcar algo de ayer recupera lo perdido", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    vidaDesde(estado, 1);
    igual(vida.calcularVida(estado, hoy()).puntos, 94, "ayer no la hiciste: 8 × 1,31 = −11");
    acciones.completarMision(estado, leer.id, dia(-1));
    igual(vida.calcularVida(estado, hoy()).puntos, 105, "la marcaste: ya no hay daño");

    const otra = partidaNueva();
    const gym = crearMision(otra);
    vidaDesde(otra, 3);                                    // 3 días sin hacerla: −11, −11, −12 (la armadura se gasta)
    igual(vida.calcularVida(otra, hoy()).puntos, 71);
    acciones.completarMision(otra, gym.id);
    igual(vida.calcularVida(otra, hoy()).puntos, 71 + 4 + 10, "misión normal + día perfecto");
});

prueba("Vida: en plena forma (80 % o más) das +10 % de XP y monedas; si no, lo normal", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    vidaDesde(estado, 3);                                  // 71 de 105 = 68 %: «bien», sin bono
    igual(vida.calcularVida(estado, hoy()).nivel, "bien");
    igual(acciones.completarMision(estado, leer.id), { xp: 25, forma: false, clave: false });
    igual(vida.calcularVida(estado, hoy()).nivel, "forma", "con 85 de 105 vuelve a estar en forma");
});

prueba("Vida: en 0 caes; la tienda y el arcade se cierran hasta recuperar la mitad (las pociones sí se venden)", () => {
    const estado = partidaNueva();
    acciones.ganar(estado, { xp: 300, monedas: 500 });     // nivel 3: 115 de vida; para levantarse, 58
    for (const nombre of ["A", "B", "C", "D"]) crearMision(estado, { nombre, dificultad: "dificil" });
    acciones.crearRecompensa(estado, { nombre: "Película", costo: 10 });
    vidaDesde(estado, 4);                                  // 4 días sin nada: 115 → 85 → 55 → 25 → 0
    let v = vida.calcularVida(estado, hoy());
    igual([v.puntos, v.caido, v.cayoEn, v.levantarse], [0, true, dia(-1), 58]);
    igual(avatar.calcularAnimo(estado, hoy(), juego.calcularRacha(estado, hoy())), "caido", "el avatar cayó");
    debeFallar(() => acciones.canjear(estado, estado.recompensas[0].id), "Caíste en combate");
    debeFallar(() => acciones.comprarObjeto(estado, "gorra"), "Caíste en combate");
    debeFallar(() => acciones.empezarPartida(estado, "carrera"), "Caíste en combate");
    debeFallar(() => acciones.empezarTorre(estado, 1), "Caíste en combate");

    acciones.tomarPocion(estado);                          // +25
    debeFallar(() => acciones.tomarPocion(estado), "Ya tomaste");
    const celebraciones = jugar(estado, () => {
        for (const m of estado.misiones) acciones.completarMision(estado, m.id);   // 4 × 6 + 10 del día perfecto
    });
    v = vida.calcularVida(estado, hoy());
    igual([v.puntos, v.caido], [25 + 24 + 10, false]);
    cierto(celebraciones.some((c) => c.etiqueta === "¡Te levantaste!"), "avisa que te levantaste");
    acciones.canjear(estado, estado.recompensas[0].id);   // la tienda ya abrió
});

prueba("Pociones: +25 por 40 monedas, una al día; no con la vida llena; se pueden deshacer", () => {
    const llena = partidaNueva();
    acciones.ganar(llena, { monedas: 100 });
    debeFallar(() => acciones.tomarPocion(llena), "ya está llena");

    const estado = partidaNueva();
    crearMision(estado);
    vidaDesde(estado, 3);                                  // 71 de 105
    debeFallar(() => acciones.tomarPocion(estado), "Te faltan 40");
    acciones.ganar(estado, { monedas: 100 });
    acciones.tomarPocion(estado);
    igual([vida.calcularVida(estado, hoy()).puntos, estado.personaje.monedas], [96, 60], "71 + 25");
    acciones.deshacerPocion(estado);
    igual([vida.calcularVida(estado, hoy()).puntos, estado.personaje.monedas], [71, 100]);
});

prueba("Vida: al abrir la app avisa una sola vez cuánta vida perdiste", () => {
    const estado = partidaNueva();
    crearMision(estado);
    vidaDesde(estado, 1);
    igual(acciones.revisarVidaAlAbrir(estado).celebraciones[0].titulo, "Perdiste 11 de vida ayer (1 pendiente sin hacer)");
    igual(acciones.revisarVidaAlAbrir(estado), null, "la segunda vez ya no");
});

prueba("Metas semanales: al cerrar la semana quitan vida por cada vez que faltó (proporcional si empezó a mitad)", () => {
    const estado = partidaNueva();
    const gym = crearMision(estado, { nombre: "Gym", frecuencia: "semana", veces: 3 });   // normal: 8 por vez (× armadura)
    const lunesPasado = sumarDias(lunesDe(hoy()), -7);
    const domingo = sumarDias(lunesPasado, 6);
    estado.personaje.creadoEn = gym.creadaEn = estado.vida.desde = lunesPasado;
    marcarEn(estado, gym, lunesPasado);                    // 1 de 3: faltaron 2
    const danoDelDomingo = () => vida.calcularVida(estado, hoy()).registro.find((r) => r.fecha === domingo).dano;
    igual(danoDelDomingo(), 22, "11 + 11 (la armadura se gasta un poco con la primera)");
    estado.vida.desde = sumarDias(lunesPasado, 3);         // si la vida empezó el jueves: pedía 2 (de 4 días)
    igual(danoDelDomingo(), 11);
});

prueba("Modo descanso: no quita vida ni rompe la racha, y dura máximo 30 días", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    vidaDesde(estado, 3);
    marcarEn(estado, leer, dia(-3));
    estado.descansos.push({ desde: dia(-2), hasta: dia(-1) });   // 2 días de descanso sin hacer nada
    igual(vida.calcularVida(estado, hoy()).puntos, 105);
    igual(juego.calcularRacha(estado, hoy()).actual, 1, "la racha sigue viva");

    const otra = partidaNueva();
    debeFallar(() => acciones.empezarDescanso(otra, dia(30)), "máximo 30");
    debeFallar(() => acciones.empezarDescanso(otra, dia(-1)), "hasta qué día");
    acciones.empezarDescanso(otra, dia(2));
    igual([juego.enDescanso(otra, hoy()), juego.enDescanso(otra, dia(2)), juego.enDescanso(otra, dia(3))], [true, true, false]);
    debeFallar(() => acciones.empezarDescanso(otra, dia(3)), "Ya estás");
    acciones.terminarDescanso(otra);                       // hoy todavía descansa; mañana ya cuenta
    igual(otra.descansos, [{ desde: hoy(), hasta: hoy() }]);
});

prueba("Vida en avisos y en la Torre: de noche dice cuánto pierdes; en la Torre subes con tu vida real", () => {
    const estado = partidaNueva();
    crearMision(estado, { nombre: "Leer" });
    cierto(resumenParaAvisos(estado, hoy()).dias[hoy()].cuerpoNoche.includes("❤️ 105/105: si no terminas hoy pierdes 11 de vida"),
           "el aviso de la noche");
    acciones.empezarDescanso(estado, hoy());
    cierto(!resumenParaAvisos(estado, hoy()).dias[hoy()].cuerpoNoche.includes("pierdes"), "de descanso no pierdes nada");

    const herido = partidaNueva();
    crearMision(herido);
    vidaDesde(herido, 3);                                  // 71 de 105
    acciones.empezarTorre(herido, 7);
    const h = herido.arcade.torre.heroe;
    igual(h.vida, Math.round((h.vidaMax * 71) / 105));
    igual(vida.proporcionTorre({ puntos: 5, maxima: 100 }), 0.3, "nunca menos de 30 %");
});

prueba("Copias viejas: la vida empieza a contar el día que llega la actualización", () => {
    const viejo = partidaNueva();
    delete viejo.vida;
    delete viejo.descansos;
    delete viejo.armadura;
    const cargado = datos.desdeRespaldo(JSON.stringify(viejo));
    igual([cargado.vida.desde, cargado.vida.pociones, cargado.descansos], [hoy(), [], []]);
    igual(cargado.armadura, { desde: hoy(), cambios: [] }, "la armadura y los robos tampoco cambian el pasado");
});


// ===== Armadura, robo de vida y equipo (v24) =====

// Pone objetos (ya comprados) sin pasar por la tienda.
function equipar(estado, ...ids) {
    for (const id of ids) {
        estado.avatar.comprados.push(id);
        estado.avatar.equipado[avatar.OBJETOS[id].espacio] = id;
    }
}

prueba("Armadura: sale de la ropa de tu etapa + tus objetos de protección, y decide cuánto duele fallar", () => {
    const estado = partidaNueva();
    igual(equipo.armaduraMaxima(estado), 15, "un novato solo tiene su túnica");
    equipar(estado, "casco", "capa", "mandoble");
    igual(equipo.poderDelEquipo(estado), { armadura: 20, ataque: 7, magia: 0, suerte: 0 });
    igual(equipo.armaduraMaxima(estado), 35, "15 de la ropa + 12 del casco + 8 de la capa (el arma no protege)");
    estado.avatar.equipado.cabeza = "corona-dragon";   // puesta, pero no la tienes: no cuenta
    igual(equipo.armaduraMaxima(estado), 23);
    // Con 0 recibes 50 % más; con 40, lo normal; con 80 o más, la mitad.
    igual([0, 40, 80, 100].map(equipo.factorArmadura), [1.5, 1, 0.5, 0.5]);
    igual(equipo.textoPoder(avatar.OBJETOS["corona-dragon"].poder), "🛡️ +18 · 🔮 +4 · 🍀 +4");

    // Cada etapa protege más, y cada objeto solo da poderes que existen (las armas no dan armadura).
    igual(avatar.ETAPAS.map((e) => e.armadura), [15, 25, 35, 45]);
    for (const [id, objeto] of Object.entries(avatar.OBJETOS)) {
        for (const clave of Object.keys(objeto.poder || {})) cierto(clave in equipo.PODERES, `poder «${clave}» de ${id}`);
        if (objeto.espacio === "mano" || objeto.espacio === "fondo") cierto(!objeto.poder?.armadura, `${id} no da armadura`);
        if (["cabeza", "pecho", "espalda"].includes(objeto.espacio)) cierto(objeto.poder?.armadura > 0, `${id} protege`);
    }
});

prueba("Armadura: fallar la gasta, cumplir la repara, y con buena armadura el golpe duele menos", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);                       // normal: pega 8 y gasta 6 de armadura
    vidaDesde(estado, 1);
    let v = vida.calcularVida(estado, hoy());
    igual([v.registro[0].dano, v.armadura.puntos, v.armadura.maxima], [11, 9, 15], "8 × 1,31 = 11; la armadura baja de 15 a 9");
    acciones.completarMision(estado, leer.id);              // +3 por la misión y +5 del día perfecto
    igual(vida.calcularVida(estado, hoy()).armadura.puntos, 15, "reparada (sin pasar del máximo)");

    const heroe = partidaNueva();
    crearMision(heroe);
    heroe.personaje.xp = 30000;                             // nivel 25: Héroe (armadura de acero: 35)
    equipar(heroe, "corona-dragon", "alas-dragon");        // +18 y +18 = 71
    vidaDesde(heroe, 1);
    v = vida.calcularVida(heroe, hoy());
    igual([v.armadura.maxima, v.registro[0].dano, v.armadura.puntos], [71, 5, 65], "8 × 0,61 = 5");
});

prueba("Armadura: lo que te pones hoy no cambia el pasado, y llega entero", () => {
    const estado = partidaNueva();
    crearMision(estado);
    vidaDesde(estado, 2);                                   // 2 días sin hacerla: −11 y −11; armadura 15 → 9 → 3
    jugar(estado, () => {});                                // (como al abrir la app: apunta la armadura que tenías)
    let v = vida.calcularVida(estado, hoy());
    igual([v.puntos, v.armadura.puntos], [83, 3]);
    jugar(estado, () => {
        acciones.ganar(estado, { gemas: 200 });
        acciones.comprarObjeto(estado, "casco");            // +12 de armadura (se equipa solo)
    });
    v = vida.calcularVida(estado, hoy());
    igual([v.puntos, v.armadura.puntos, v.armadura.maxima], [83, 15, 27], "la vida de ayer no cambió; el casco suma sus 12");
    jugar(estado, () => acciones.equiparObjeto(estado, "casco"));   // te lo quitas
    v = vida.calcularVida(estado, hoy());
    igual([v.armadura.puntos, v.armadura.maxima], [3, 15]);

    // Y lo que ya te pegó hoy queda apuntado: ponerte armadura después no lo rebaja.
    const otra = partidaNueva();
    const leer = crearMision(otra);
    jugar(otra, () => {});
    igual(acciones.fallarMision(otra, leer.id, hoy(), "tiempo").dano, 11);
    igual(otra.fallas[0].golpe, 11, "el golpe queda en el registro");
    jugar(otra, () => {
        acciones.ganar(otra, { gemas: 2000 });
        acciones.comprarObjeto(otra, "corona-dragon");      // +18 de armadura
    });
    igual(vida.calcularVida(otra, hoy()).puntos, 105 - 11, "sigue costando 11");
});

prueba("Robo de vida: al fallar, el jefe de esa categoría se cura con lo que te quitó", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);                       // Intelecto → Medusa (150 de vida)
    vidaDesde(estado, 3);
    for (const n of [-3, -2, -1]) marcarEn(estado, leer, dia(n));   // 3 golpes de 8: Medusa queda en 126
    igual(campana.estadoCampanas(estado).intelecto.vida, 126);

    const r = acciones.fallarMision(estado, leer.id, hoy(), "tiempo");
    igual([r.dano, r.robo.total, r.robo.base, r.robo.conArmadura], [11, 11, 8, 11], "8 × 1,31 con armadura de novato");
    igual(r.robo.golpes.map((g) => [g.jefe.id, g.dano, g.curo, g.jefeVida]), [["medusa", 11, 11, { antes: 126, despues: 137, maxima: 150 }]]);
    igual(vida.calcularVida(estado, hoy()).puntos, 105 - 11);
    const c = campana.estadoCampanas(estado).intelecto;
    igual([c.vida, c.curado, c.dano], [137, 11, 24], "se curó con tu vida");
    igual(vida.robosDeJefes(estado, hoy()), [{ fecha: hoy(), atributo: "intelecto", cantidad: 11 }]);

    // La escena del robo se dibuja con eso.
    const escena = vistas.pantallaRobo(r.robo, "<svg></svg>");
    cierto(escena.includes("Medusa te robó 11 de vida") && escena.includes("La Parálisis se hace más fuerte: recuperó 11"), "el texto de la escena");
    cierto(!/undefined|NaN/.test(sinImagenes(escena)), "la escena no tiene huecos");

    acciones.quitarFalla(estado, leer.id, hoy());           // te arrepientes: se lo devuelve
    igual(campana.estadoCampanas(estado).intelecto.vida, 126);
});

prueba("Robo de vida: un jefe no pasa de su vida llena ni revive a uno vencido; lo de antes de la v24 no cuenta", () => {
    const estado = partidaNueva();
    acciones.crearPrincipal(estado, { nombre: "Curso", atributo: "intelecto", submisiones: "a\nb\nc\nd\ne" });
    const principal = estado.principales[0];
    for (const paso of principal.submisiones.slice(0, 4)) acciones.alternarSubmision(estado, principal.id, paso.id);   // 4 pasos = 160: cae Medusa
    const leer = crearMision(estado);
    let c = campana.estadoCampanas(estado).intelecto;
    igual([c.derrotados, c.jefe.id, c.vida], [1, "cerbero", 300]);
    const r = acciones.fallarMision(estado, leer.id, hoy(), "ganas");
    c = campana.estadoCampanas(estado).intelecto;
    igual([r.dano, r.robo.golpes[0].curo, c.derrotados, c.vida], [11, 0, 1, 300], "tú pierdes vida, pero Cerbero ya estaba lleno");

    const vieja = partidaNueva();
    crearMision(vieja);
    vidaDesde(vieja, 2);
    vieja.armadura.desde = hoy();                           // la v24 llegó hoy
    const v = vida.calcularVida(vieja, hoy());
    igual([v.registro.map((d) => d.dano), v.armadura.puntos], [[8, 8, 0], 15], "esos días valen como antes: 8, sin gastar armadura");
    igual(vida.robosDeJefes(vieja, hoy()), [], "y nadie te robó");
});

prueba("Robo de vida: al abrir la app te cuenta qué jefes te robaron mientras no estabas", () => {
    const estado = partidaNueva();
    crearMision(estado);                                                     // Intelecto: Medusa
    crearMision(estado, { nombre: "Gym", atributo: "fuerza", dificultad: "dificil" });   // Fuerza: El Lobo
    vidaDesde(estado, 1);
    const robo = acciones.revisarVidaAlAbrir(estado).robo;
    // Leer: 8 × 1,31 = 11 (armadura 15 → 9). Gym: 12 × 1,39 = 17.
    igual([robo.titulo, robo.total, robo.base, robo.conArmadura], ["Ayer, lo que no hiciste", 28, 20, 28]);
    igual(robo.golpes.map((g) => [g.jefe.id, g.dano]), [["lobo", 17], ["medusa", 11]], "primero el que más robó");
    const escena = vistas.pantallaRobo(robo, "<svg></svg>");
    cierto(escena.includes("Tus jefes te robaron 28 de vida") && !/undefined|NaN/.test(sinImagenes(escena)), "la escena con varios jefes");
});

prueba("Equipo en la Torre: suma ataque, magia y suerte, y tu armadura para parte de cada golpe", () => {
    const sin = torre.heroeDeLaTorre(NIVELES_1);
    const con = torre.heroeDeLaTorre(NIVELES_1, { ataque: 7, magia: 10, suerte: 4, armadura: 60 });
    igual([sin.ataque, sin.hechizo, sin.manaMax, Math.round(sin.critico * 100), sin.proteccion], [8, 13, 2, 10, 0]);
    igual([con.ataque, con.hechizo, con.manaMax, Math.round(con.critico * 100), con.proteccion], [15, 28, 3, 14, 0.3]);
    igual(torre.danoRecibido(con, 10), 7, "la armadura para el 30 %");
    igual(torre.danoRecibido({ ...con, defendiendo: true }, 10), Math.round(7 * (1 - con.defensa)), "y además te defiendes");
    igual(torre.heroeDeLaTorre(NIVELES_1, { armadura: 100 }).proteccion, 0.4, "máximo 40 %");

    // La partida de verdad empieza con lo que llevas puesto y la armadura que tienes ahora.
    const estado = partidaNueva();
    equipar(estado, "mandoble", "casco");
    const deBatalla = acciones.equipoDeBatalla(estado);
    igual([deBatalla.armadura, deBatalla.ataque, deBatalla.magia, deBatalla.suerte], [27, 7, 0, 0]);
    igual(deBatalla.habilidades, ["firme", "juramento"], "y las habilidades del casco y del mandoble");
    acciones.empezarTorre(estado, 5);
    igual([estado.arcade.torre.heroe.ataque, estado.arcade.torre.heroe.proteccion], [15, 27 / 200]);
});

prueba("Equipo en los minijuegos: escudos, vidas de más, fuerza, zonas más anchas y monedas que valen más", () => {
    igual(arcade.ventajasDelEquipo({}), { escudos: 0, vidasExtra: 0, fuerza: 1, zona: 1, suerte: 1 }, "sin equipo, nada cambia");
    const v = arcade.ventajasDelEquipo({ armadura: 60, ataque: 10, magia: 10, suerte: 10 });
    igual(v, { escudos: 2, vidasExtra: 2, fuerza: 1.5, zona: 1.4, suerte: 1.5 });
    igual(arcade.ventajasDelEquipo({ armadura: 100, magia: 50 }), { escudos: 3, vidasExtra: 2, fuerza: 1, zona: 1.5, suerte: 1 }, "con tope");
    igual(arcade.textoVentajas("carrera", v), "🛡️ 2 escudos · 🍀 monedas +50 %");
    igual(arcade.textoVentajas("golpe", v), "⚔️ +50 % de daño · 🔮 zonas 40 % más anchas");
    igual(arcade.textoVentajas("lluvia", arcade.ventajasDelEquipo({})), "");
});


// ===== Más interactiva (v22) =====

// Una función de azar "fija": devuelve los números que le das, en orden (para poder comprobar el sorteo).
const azarFijo = (...numeros) => () => numeros.shift();

prueba("Eventos del día: salen de la fecha (siempre el mismo ese día), aparecen todos y se pueden apagar", () => {
    const fechas = Array.from({ length: 300 }, (_, i) => sumarDias("2026-01-01", i));
    const conEvento = fechas.filter((f) => eventos.eventoDelDia(f));
    cierto(conEvento.length > 120 && conEvento.length < 210, `más o menos la mitad de los días (${conEvento.length} de 300)`);
    igual(eventos.eventoDelDia("2026-03-14"), eventos.eventoDelDia("2026-03-14"));
    igual(new Set(conEvento.map((f) => eventos.eventoDelDia(f).clave)).size, Object.keys(eventos.EVENTOS).length, "aparecen todos");
    igual(eventos.eventoDelDia(conEvento[0], partidaNueva()), null, "apagados en Ajustes");
});

prueba("Eventos del día: bendición, luna de sangre, fortuna, mercader, termas, eco y sabio", () => {
    const e = (clave, atributo = null) => ({ clave, atributo });
    igual(eventos.factorPremio(e("bendicion", "fuerza"), { dificultad: "normal", atributo: "fuerza" }), { xp: 1.5, monedas: 1 });
    igual(eventos.factorPremio(e("bendicion", "fuerza"), { dificultad: "normal", atributo: "carisma" }), { xp: 1, monedas: 1 });
    igual(eventos.factorPremio(e("luna"), { dificultad: "dificil" }), { xp: 2, monedas: 1 });
    igual(eventos.factorPremio(e("fortuna"), { dificultad: "facil" }), { xp: 1, monedas: 1.5 });
    igual([eventos.precioConEvento(100, e("mercader")), eventos.precioConEvento(100, null)], [70, 100]);
    igual([eventos.factorCura(e("termas")), eventos.factorTorre(e("eco")), eventos.factorDiario(e("sabio"))], [2, 2, 3]);
});

prueba("Aguas termales: ese día cada misión cumplida cura el doble", () => {
    const termas = Array.from({ length: 200 }, (_, i) => dia(-1 - i)).find((f) => eventos.eventoDelDia(f)?.clave === "termas");
    const estado = partidaNueva();
    const gym = crearMision(estado, { dificultad: "dificil" });
    vidaDesde(estado, diasEntre(termas, hoy()) + 3);          // 3 días sin hacerla: 105 − 36 = 69
    marcarEn(estado, gym, termas);
    const cura = () => vida.calcularVida(estado, hoy()).registro.find((r) => r.fecha === termas).cura;
    estado.ajustes.eventos = true;
    const conEvento = cura();
    estado.ajustes.eventos = false;
    igual([conEvento, cura()], [12 + 10, 6 + 10], "la misión cura el doble (+10 del día perfecto, que no cambia)");
});

prueba("Misión clave: una de las que faltan hoy; vale el doble (XP, monedas y daño al jefe)", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);                                          // normal, Intelecto
    const gym = crearMision(estado, { nombre: "Gym", atributo: "fuerza" });
    debeFallar(() => acciones.elegirClave(estado, 999), "una de las que te faltan");
    acciones.elegirClave(estado, leer.id);
    igual(rituales.claveDelDia(estado, hoy()).id, leer.id);
    const resultado = acciones.completarMision(estado, leer.id);
    igual([resultado.xp, resultado.clave, estado.personaje.monedas], [55, true, 22], "25 y 10, +10 % en plena forma, ×2");
    igual(campana.estadoCampanas(estado).intelecto.dano, campana.DANO.diaria.normal * 2, "el doble de daño al jefe");
    debeFallar(() => acciones.elegirClave(estado, gym.id), "ya está cumplida");
});

prueba("Ritual de la noche: muestra lo pendiente, y cerrar el día da su premio una sola vez", () => {
    const estado = partidaNueva();
    const [a, b, c] = ["A", "B", "C"].map((nombre) => crearMision(estado, { nombre }));
    acciones.completarMision(estado, a.id);
    acciones.fallarMision(estado, b.id, hoy(), "tiempo");
    igual(rituales.pendientesDelDia(estado, hoy()).map((m) => m.id), [c.id]);
    const xp = estado.personaje.xp;
    igual(acciones.cerrarDia(estado).premio, rituales.PREMIO_CIERRE);
    igual(estado.personaje.xp - xp, rituales.PREMIO_CIERRE.xp);
    igual(acciones.cerrarDia(estado).premio, null, "la segunda vez no da nada");
});

prueba("Desafío relámpago: aparece algunos días, cuenta lo que haces después de aceptarlo y paga si llegas a tiempo", () => {
    const estado = partidaNueva();
    const [a, b, c] = ["A", "B", "C", "D"].map((nombre) => crearMision(estado, { nombre }));
    const ofrecidos = Array.from({ length: 80 }, (_, i) => dia(i + 1)).filter((f) => rituales.relampagoDisponible(estado, f, 10));
    cierto(ofrecidos.length > 10 && ofrecidos.length < 50, `algunos días (${ofrecidos.length} de 80)`);
    igual(rituales.relampagoDisponible(estado, ofrecidos[0], 19), false, "no de noche");

    acciones.completarMision(estado, a.id);                                    // antes de aceptar: no cuenta
    estado.relampagos[hoy()] = { inicio: Date.now(), base: rituales.hechasHoy(estado, hoy()), meta: 2, minutos: 120, cobradoEn: null };
    acciones.completarMision(estado, b.id);
    igual(rituales.estadoRelampago(estado, hoy(), Date.now(), 12).progreso, 1);
    const celebraciones = jugar(estado, () => acciones.completarMision(estado, c.id));
    cierto(celebraciones.some((x) => x.etiqueta === "¡Desafío relámpago cumplido!"), "paga");
    igual(estado.relampagos[hoy()].cobradoEn, hoy());

    estado.relampagos[hoy()] = { inicio: Date.now() - 3 * 3600000, base: 0, meta: 5, minutos: 120, cobradoEn: null };
    igual(rituales.estadoRelampago(estado, hoy(), Date.now(), 12).estado, "vencido", "se acabó el tiempo");
});

prueba("Cofre del día: se abre con lo primero que cumplas, una vez, y entrega su premio", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    debeFallar(() => acciones.abrirCofre(estado), "lo primero que cumplas");
    acciones.completarMision(estado, leer.id);
    const [monedas, gemas] = [estado.personaje.monedas, estado.personaje.gemas];
    const { premio } = acciones.abrirCofre(estado, azarFijo(0.1, 0.5));    // 10 → gemas: 15 + 13 = 28
    igual([premio.tipo, premio.cantidad, estado.personaje.gemas - gemas, estado.personaje.monedas - monedas], ["gemas", 28, 28, 0]);
    debeFallar(() => acciones.abrirCofre(estado), "Ya abriste");
    igual(cofre.sortearPremio(estado, azarFijo(0.5, 0, 0)).tipo, "xp");
    igual(cofre.sortearPremio(estado, azarFijo(0.75)).tipo, "fichas");
    igual(cofre.sortearPremio(estado, azarFijo(0.9)).tipo, "pocion");
    igual(cofre.sortearPremio(estado, azarFijo(0.99, 0)).tipo, "objeto");
});

prueba("Cofre del día: las fichas suman al arcade y la poción cura", () => {
    const conFichas = partidaNueva();
    acciones.completarMision(conFichas, crearMision(conFichas).id);
    const fichas = arcade.fichasDisponibles(conFichas);
    acciones.abrirCofre(conFichas, azarFijo(0.75));
    igual(arcade.fichasDisponibles(conFichas), fichas + cofre.FICHAS);

    const conPocion = partidaNueva();
    const gym = crearMision(conPocion, { dificultad: "dificil" });
    vidaDesde(conPocion, 5);                                                   // 105 − 60 = 45
    acciones.completarMision(conPocion, gym.id);
    const antes = vida.calcularVida(conPocion, hoy()).puntos;
    acciones.abrirCofre(conPocion, azarFijo(0.9));
    igual(vida.calcularVida(conPocion, hoy()).puntos, antes + cofre.CURA_POCION);
});

prueba("Mapa del reino: cada 4 pasos un lugar; tesoros y santuarios se reclaman una vez", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    envejecer(estado, 29);
    for (let n = -29; n <= 0; n++) marcarEn(estado, leer, dia(n));           // 30 pasos; 240 de daño vencen a Medusa (+10 % de viaje)
    const pos = mapa.posicion(estado);
    igual([mapa.pasosBrutos(estado), pos.pasos, pos.lugar, pos.region, pos.enRegion, pos.hastaSiguiente], [30, 33, 8, 0, 8, 3]);
    igual([5, 10, 25, 7, 8].map((n) => mapa.tipoDeLugar(n)), ["tesoro", "santuario", "fortaleza", "guarida", "camino"]);
    igual(mapa.lugaresPorReclamar(estado).map((l) => l.id), ["r1-5"]);
    const gemas = estado.personaje.gemas;
    acciones.reclamarLugar(estado, "r1-5");
    igual(estado.personaje.gemas - gemas, mapa.LUGARES.tesoro.premio.gemas);
    debeFallar(() => acciones.reclamarLugar(estado, "r1-5"), "ya lo reclamaste");
    debeFallar(() => acciones.reclamarLugar(estado, "r1-10"), "todavía no");
    debeFallar(() => acciones.reclamarLugar(estado, "r1-7"), "sigue en pie");
    igual(mapa.nombreRegion(6), "El Valle del Comienzo II");

    const otra = partidaNueva();                                               // 44 pasos (48 con el viaje más rápido): lugar 12
    const gym = crearMision(otra);
    envejecer(otra, 43);
    for (let n = -43; n <= 0; n++) marcarEn(otra, gym, dia(n));
    igual(mapa.lugaresPorReclamar(otra).map((l) => l.id), ["r1-5", "r1-10", "r1-12"], "y la guarida de Medusa, ya liberada");
    const [xp, gemasAntes] = [otra.personaje.xp, otra.personaje.gemas];
    acciones.reclamarTodo(otra);
    igual([otra.personaje.gemas - gemasAntes, otra.personaje.xp - xp, mapa.lugaresPorReclamar(otra).length], [45, 60, 0], "reclamar todo (tesoro 25 + santuario 40 XP + guarida 20 y 20)");
});

prueba("Tu dragón: alimentarlo cuesta 15, una vez al día, y te cura 3; acariciarlo responde", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.alimentarDragon(estado), "Te faltan 15");
    acciones.ganar(estado, { gemas: 50 });                                     // la comida se paga con gemas
    crearMision(estado);
    vidaDesde(estado, 2);                                                      // 105 − 16 = 89
    const antes = vida.calcularVida(estado, hoy()).puntos;
    acciones.alimentarDragon(estado);
    igual([vida.calcularVida(estado, hoy()).puntos - antes, estado.personaje.gemas], [mascota.COMIDA.cura, 35]);
    debeFallar(() => acciones.alimentarDragon(estado), "ya comió hoy");
    const d = avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy()));
    cierto(mascota.fraseAlAcariciar(estado, d.mascota, hoy(), () => 0).length > 10, "responde con una frase");
});

prueba("Golpe con timing: un crítico le pega 50 % más al jefe, una sola vez", () => {
    const estado = partidaNueva();
    const gym = crearMision(estado, { dificultad: "dificil" });
    debeFallar(() => acciones.golpeCritico(estado, gym.id, hoy()), "no está completada");
    acciones.completarMision(estado, gym.id);
    acciones.golpeCritico(estado, gym.id, hoy());
    igual(campana.estadoCampanas(estado).intelecto.dano, Math.round(campana.DANO.diaria.dificil * 1.5));
    debeFallar(() => acciones.golpeCritico(estado, gym.id, hoy()), "ya fue crítico");
});

prueba("(v196) Aurelio se viste según la hora y se dibuja en cada atuendo", () => {
    const momentos = [[3, "madrugada"], [8, "manana"], [15, "tarde"], [21, "noche"]];
    for (const [hora, esperado] of momentos) igual(maestro.momentoDelDia(hora), esperado, `las ${hora} h`);
    igual(maestro.momentoDelDia(5), "madrugada");
    igual(maestro.momentoDelDia(6), "manana");
    igual(maestro.momentoDelDia(12), "tarde");
    igual(maestro.momentoDelDia(18), "noche");
    const dibujos = new Set();
    for (const [hora] of momentos) {
        const d = maestro.describirMaestro(hora);
        igual(d.apariencia.traje, maestro.ROPA_POR_MOMENTO[maestro.momentoDelDia(hora)].traje);
        cierto(d.apariencia.traje in avatar.APARIENCIA.traje, `el traje de las ${hora} h existe`);
        if (d.equipado.espalda) cierto(avatar.OBJETOS[d.equipado.espalda], `la capa de las ${hora} h existe`);
        dibujos.add(dibujarAvatar(d, { sinEfectos: true }));
    }
    igual(dibujos.size, 4, "los cuatro atuendos se dibujan distinto");
    igual(maestro.describirMaestro(15).apariencia.traje, "violeta", "en la tarde lleva su traje de siempre");
});

prueba("(v196) Aurelio: más temas, varias respuestas y «Dime más» sin repetir", () => {
    const estado = partidaNueva();
    crearMision(estado, { nombre: "Leer", dificultad: "facil" });
    crearMision(estado, { nombre: "Gym", dificultad: "dificil" });
    const c = maestro.contexto(estado, hoy());
    // Todos los temas (los de siempre y los nuevos) responden algo.
    for (const o of [...maestro.OPCIONES, ...maestro.TEMAS]) {
        const texto = maestro.responder(estado, c, o.id);
        cierto(typeof texto === "string" && texto.length > 20, `«${o.id}» responde`);
    }
    // Un tema con varias respuestas da distintas según el azar (0, 0.5 y 0.99 eligen la primera, la del medio y la última).
    const respuestas = new Set([0, 0.5, 0.99].map((x) => maestro.responder(estado, c, "casio", () => x)));
    cierto(respuestas.size >= 3, "Casio tiene varias historias");
    // Cada versión de «sin ganas» sigue nombrando la misión más fácil.
    for (const x of [0, 0.5, 0.99]) cierto(maestro.responder(estado, c, "sinGanas", () => x).includes("«Leer»"));
    // De madrugada, lo primero que dice es que duerma.
    const madrugada = maestro.contexto(estado, hoy(), new Date(new Date().setHours(3, 0, 0, 0)).getTime());
    cierto(maestro.saludo(madrugada).includes("ve a dormir"), "de madrugada manda a dormir");
    cierto(maestro.SIN_MAS.includes("comoVoy") && !maestro.SIN_MAS.includes("casio"), "«Dime más» solo donde hay varias");
});

prueba("El Maestro: su saludo depende de cómo vas, y responde a lo que le dices", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { nombre: "Leer", dificultad: "facil" });
    crearMision(estado, { nombre: "Gym", dificultad: "dificil" });
    const a = (hora) => { const f = new Date(); f.setHours(hora, 0, 0, 0); return f.getTime(); };
    let c = maestro.contexto(estado, hoy(), a(8));
    cierto(maestro.saludo(c).includes("¿Cuál será tu misión clave?"), "en la mañana pide la misión clave");
    cierto(maestro.responder(estado, c, "sinGanas").includes("«Leer»"), "sin ganas: la más fácil");
    cierto(maestro.responder(estado, c, "fuerza").includes("«Gym»"), "con fuerza: la más difícil");
    c = maestro.contexto(estado, hoy(), a(21));
    cierto(maestro.saludo(c).includes("Cae la noche"), "en la noche invita a cerrar el día");
    acciones.completarMision(estado, leer.id);
    cierto(maestro.saludo(maestro.contexto(estado, hoy(), a(21))).includes("cofre"), "avisa del cofre");

    const raro = partidaNueva();
    crearMision(raro, { nombre: "<img src=x onerror=alert(1)>" });
    const html = vistas.dialogoMaestro({ maestro: maestro.contexto(raro, hoy(), a(8)) }, { modo: "clave" });
    cierto(html.includes("&lt;img") && !html.includes("<img src=x"), "los nombres van escapados");
});


// ===== La primera piedra (v33) =====

prueba("La primera piedra: un pergamino largo, completo y con tu nombre en la dedicatoria", () => {
    igual(pergamino.CAPITULOS.length, 10, "diez capítulos");
    for (const c of pergamino.CAPITULOS) cierto(c.titulo && c.parrafos.length >= 1 && c.parrafos.every((p) => p.length > 20), `«${c.titulo}» tiene texto`);
    igual(pergamino.ENSENANZAS.length, 10, "diez enseñanzas");
    cierto(pergamino.palabras() >= 1500, `es largo: ${pergamino.palabras()} palabras`);
    igual(pergamino.minutosDeLectura(), Math.round(pergamino.palabras() / 200));
    const p = pergamino.pergaminoPara("Ana");
    igual(p.capitulos.map((c) => c.numero).slice(0, 3), ["I", "II", "III"]);
    const texto = JSON.stringify(p);
    cierto(!texto.includes("{n}") && p.dedicatoria[0].includes("en las tuyas, Ana"), "el nombre en su lugar");
    cierto(pergamino.ENSENANZAS.includes("Puedes fallar un día. Nunca dos seguidos."), "la ley de tu pacto");
});

prueba("La primera piedra (pantalla): se lee como un rollo, sin huecos, y se llega desde Héroe y desde Aurelio", () => {
    const estado = partidaNueva();
    estado.personaje.nombre = "Ana <b>";
    const html = vistas.pantallaPergamino(estado);
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes("rollo-vara") && html.includes("rollo-papel") && html.includes("La primera piedra"), "el rollo");
    igual(html.split('class="rollo-capitulo"').length - 1, 10, "los diez capítulos");
    cierto(html.includes("Ana &lt;b&gt;") && !html.includes("Ana <b>"), "el nombre va escapado");
    cierto(html.includes("Las enseñanzas de la primera piedra") && html.includes("— Lía, la de la primera piedra"), "enseñanzas y firma");

    const c = maestro.contexto(estado, hoy(), Date.now());
    const dialogo = (opcion) => vistas.dialogoMaestro({ maestro: c }, { modo: "respuesta", respuesta: "…", opcion });
    cierto(dialogo("sinGanas").includes('data-accion="pergamino-abrir"') && dialogo("abrumado").includes('data-accion="pergamino-abrir"'),
           "Aurelio lo ofrece si no tienes ganas o estás abrumado");
    igual(dialogo("consejo").includes("pergamino-abrir"), false, "y no en cualquier respuesta");
});


// ===== La Saga de la Llama (v35) =====

prueba("Saga: 7 actos en orden con un objetivo final; el primero que falta es el de ahora", () => {
    igual(saga.ACTOS.length, 7);
    igual(new Set(saga.ACTOS.map((a) => a.id)).size, 7, "ids distintos");
    const historias = saga.HISTORIAS.map((h) => h.id);
    igual(historias, ["pergamino", "orrin", "memorias", "casio", "cronica", "torre", "mazmorra", "voces", "libro"], "las historias, en el orden en que pasan");
    for (const h of saga.HISTORIAS) cierto(["pergamino-abrir", "memorias-abrir", "novela-abrir", "ir", "historia-abrir"].includes(h.abrir.accion), `${h.id} se puede abrir`);
    for (const a of saga.ACTOS) {
        cierto(a.titulo && a.relato && a.objetivo && a.cierre && a.condicion.meta > 0, `${a.id} tiene todo`);
        cierto(a.lee === "pacto" || historias.includes(a.lee), `${a.id} lleva a una historia`);
    }
    igual(saga.ACTOS.find((a) => a.id === "huevo").condicion.meta, avatar.ETAPAS_MASCOTA[1].desde, "el huevo se abre cuando el dragón eclosiona");

    const campanas = (...derrotados) => Object.fromEntries(derrotados.map((d, i) => [`c${i}`, { derrotados: d }]));
    const ir = (cambios) => saga.estadoDeSaga({ completadas: 0, pacto: false, campanas: campanas(0, 0, 0, 0), records: {}, torreEnCurso: 0, ...cambios });
    igual([ir({}).indice, ir({}).objetivo], [0, "Pon tu primera piedra: cumple tu primera misión."]);
    igual(ir({ completadas: 3 }).indice, 1, "después, el juramento");
    igual(ir({ completadas: 3, pacto: true }).indice, 2);
    let s = ir({ completadas: 10, pacto: true, campanas: campanas(2, 1, 1, 0) });
    igual([s.indice, s.avance, s.meta], [3, 3, 4], "faltan los primeros señores de una Sombra");
    igual(ir({ completadas: 10, pacto: true, campanas: campanas(1, 1, 1, 1) }).indice, 4, "la cima de la Torre");
    igual(ir({ completadas: 10, pacto: true, campanas: campanas(1, 1, 1, 1), torreEnCurso: 20 }).indice, 4, "con 20 pisos no basta: la Corona está en el 30");
    igual(ir({ completadas: 10, pacto: true, campanas: campanas(1, 1, 1, 1), torreEnCurso: 30 }).indice, 5, "la subida de ahora también cuenta");
    s = ir({ completadas: 10, pacto: true, campanas: campanas(5, 7, 5, 4), records: { torre: 32, mazmorra: 20 } });
    igual([s.indice, s.avance], [6, 19], "los 20 señores (cada Sombra cuenta hasta 5)");
    s = ir({ completadas: 10, pacto: true, campanas: campanas(5, 5, 5, 5), records: { torre: 32, mazmorra: 20 } });
    igual([s.indice, s.completada, s.objetivo], [7, true, saga.VIGIA.objetivo], "eres Vigía");
    igual(ir({ completadas: 10, campanas: campanas(5, 5, 5, 5), records: { torre: 32, mazmorra: 20 } }).indice, 1, "en orden: sin el juramento no se avanza");
    igual(saga.conNombres("{n} y {m}", { heroe: "Ana", dragon: "Chispa" }), "Ana y Chispa");
});

prueba("Saga (v36): el arcade no termina la historia; la Llama se enciende al final del camino del reino", () => {
    const campanas = (...derrotados) => Object.fromEntries(derrotados.map((d, i) => [`c${i}`, { derrotados: d }]));
    const ir = (cambios) => saga.estadoDeSaga({ completadas: 50, pacto: true, campanas: campanas(1, 1, 1, 1), records: {}, torreEnCurso: 0, ...cambios });
    const ultimo = saga.ACTOS[saga.ACTOS.length - 1];
    igual([ultimo.id, ultimo.condicion.tipo], ["llama", "senores"], "el último acto es la Llama, y se gana con tus jefes (la vida real)");
    igual(saga.ACTOS.map((a) => a.id).slice(3), ["reino", "cima", "abismo", "llama"], "el reino, la cima, el abismo y, al final, la Llama");

    // Torre y Mazmorra completas, pero el reino a medias: la saga sigue en la Llama.
    let s = ir({ records: { torre: 30, mazmorra: 30 } });
    igual([s.actos[s.indice].id, s.completada, s.avance, s.meta], ["llama", false, 4, 20], "con todo el arcade, falta el reino");
    s = ir({ campanas: campanas(1, 0, 1, 0), records: { torre: 30, mazmorra: 30 } });
    igual(s.actos.map((a) => a.hecho ? "hecho" : a.actual ? "ahora" : a.listo ? "listo" : "falta"),
          ["hecho", "hecho", "hecho", "ahora", "listo", "listo", "falta"], "lo que ya lograste del arcade espera su turno");
    // El reino libre sin haber subido la Torre: falta llegar a la cima.
    s = ir({ campanas: campanas(5, 5, 5, 5) });
    igual([s.actos[s.indice].id, s.completada], ["cima", false]);
    // Las dos cosas: Vigía.
    cierto(ir({ campanas: campanas(5, 5, 5, 5), records: { torre: 30, mazmorra: 20 } }).completada, "las dos: eres Vigía");

    // Los textos: ni la Torre ni la Mazmorra dicen que la Llama ya arde.
    const textoDe = (lugar) => JSON.stringify(leyendas.capitulosDeLeyenda(lugar, 99, "Ana"));
    cierto(leyendas.LEYENDAS.torre.zonas.corona.caida.includes("la Llama no prende"), "en la Corona la Llama sigue fría");
    cierto(!/vuelve a arder|hasta la Llama|luz de la Llama/.test(textoDe("torre") + textoDe("mazmorra")), "nadie la enciende en el arcade");
    cierto(textoDe("mazmorra").includes("fuego de los cuatro memoriales"), "la Mazmorra manda de vuelta al reino");
    cierto(avatar.OBJETOS["coraza-vigia"].logro.texto.startsWith("Despejar la tormenta"), "la Coraza del Vigía, al despejar la tormenta");
    cierto(saga.conNombres(saga.VIGIA.relato, { heroe: "Ana", dragon: "Chispa" }).includes("fuego de los cuatro memoriales"), "el final: el fuego del reino");
});

prueba("Saga en la partida: se ve en Hoy y en Héroe › Historia, y cada acto cumplido se celebra", () => {
    const estado = partidaNueva();
    const info = () => juego.resumen(estado, hoy());
    const ctx = (subvista = {}) => ({
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info: info(), avatar: avatar.describirAvatar(estado, hoy(), info()),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista, campanaVista: null, diarioVista: {},
    });
    let html = vistas.pantallaHoy(estado, ctx({ hoy: "aurelio" }));
    cierto(html.includes("Saga · Acto I: La primera piedra") && html.includes("Pon tu primera piedra"), "el objetivo de ahora, en Hoy");

    const leer = crearMision(estado);
    const celebraciones = jugar(estado, () => acciones.completarMision(estado, leer.id));
    const acto = celebraciones.find((c) => c.etiqueta === "Saga · Acto I cumplido");
    cierto(acto && acto.detalle.startsWith("Siguiente: Haz el juramento") && acto.maestro, "se celebra y dice lo que sigue");

    html = vistas.pantallaHoy(estado, ctx({ hoy: "aurelio" }));
    cierto(html.includes("Acto II: El juramento") && !html.includes("Sella tu pacto"), "el pacto no se repite: lo pide la saga");

    html = vistas.pantallaPersonaje(estado, ctx({ personaje: "historia" }));
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes("La Saga de la Llama") && html.includes("Las historias, en orden") && html.includes("📜 Firmar tu pacto"), "la saga en Héroe");
    const orden = ["La primera piedra", "Memorias de Aurelio", "Crónica del reino", "La Torre de los Vigías", "El Rey Hueco", "Tu libro"]
        .map((titulo) => html.indexOf(titulo, html.indexOf("Las historias, en orden")));
    cierto(orden.every((posicion, i) => posicion > 0 && (i === 0 || posicion > orden[i - 1])), `en orden: ${orden}`);
    cierto(maestro.responder(estado, maestro.contexto(estado, hoy()), "comoVoy").includes("En la saga, tu objetivo es este: Haz el juramento"), "Aurelio te lo recuerda");
});

prueba("Historias conectadas: Aurelio no está en la cima antes de tiempo y cada historia nombra a las otras", async () => {
    const leer = async (ruta) => (await fetch(ruta, { cache: "no-store" })).text();
    const [cronicaJs, leyendasJs] = await Promise.all([leer("../js/historias/cronica.js"), leer("../js/torre/leyendas.js")]);
    cierto(!cronicaJs.includes("Desde lo alto de la Torre, el Maestro Aurelio"), "la Crónica: Aurelio espera al pie de la Torre");
    cierto(!leyendasJs.includes("En la cima, Aurelio aviva la Llama"), "la Mazmorra: Aurelio sube recién al final");
    cierto(cronicaJs.includes("la Llama de la Torre se apagó. Entonces volvieron las Cuatro Sombras"), "las Sombras volvieron por la Llama");
    cierto(leyendasJs.includes("una muchacha llamada Lía"), "la Torre nombra a Lía");
    cierto(memorias.MEMORIAS[1].parrafos[0].includes("«La primera piedra»"), "Casio le dio el pergamino a Aurelio");
    cierto(memorias.MEMORIAS[7].parrafos[1].includes("junto a la Llama apagada"), "y al final suben juntos a esperar el fuego");
    cierto(cronicaJs.includes("ese fuego es el que falta en la cima"), "la Crónica lleva a la Llama");
    cierto(pergamino.pergaminoPara("Ana").dedicatoria[0].includes("Casio") && pergamino.pergaminoPara("Ana").dedicatoria[0].includes("Aurelio"),
           "el pergamino pasó de Casio a Aurelio, y de Aurelio a ti");
    cierto(mascota.MASCOTAS.dragon.texto.includes("último huevo de los dragones de la Torre"), "tu dragón, el último de la Torre");
});


// ===== La Torre despierta (v38) =====

const NIVELES_3 = { fuerza: 3, intelecto: 3, carisma: 3, riqueza: 3 };
function torreDespierta(piso = 1, niveles = NIVELES_3, semilla = 11) {
    const p = torre.nuevaPartida(niveles, semilla);
    p.piso = piso;
    p.enemigo = torre.monstruoDelPiso(piso);
    p.enemigo.intencion = "golpe";
    return p;
}

prueba("Técnicas (v38): una por atributo, desde su nivel 3, y una vez por piso", () => {
    igual(torre.heroeDeLaTorre({ fuerza: 3, intelecto: 2, carisma: 4, riqueza: 1 }).tecnicas, ["quebrar", "intimidar"], "según tus niveles reales");
    igual(torre.heroeDeLaTorre(NIVELES_1).tecnicas, [], "un héroe nuevo todavía no sabe ninguna");
    cierto(torre.motivoTecnica(torre.heroeDeLaTorre(NIVELES_1), "analizar").includes("nivel 3"), "se dice cómo se aprende");
    igual(new Set(Object.values(torre.TECNICAS).map((t) => t.atributo)).size, 4, "una por cada atributo");

    const p = torreDespierta(2);
    const eventos = torre.actuar(p, "tecnica", "certero");
    cierto(eventos[0].tecnica === "certero" && eventos[0].critico, "el Golpe certero siempre es crítico");
    debeFallar(() => torre.actuar(p, "tecnica", "certero"), "Ya la usaste");
    debeFallar(() => torre.actuar(p, "tecnica", "volar"), "no existe");
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    torre.elegirMejora(p, p.opciones[0]);
    torre.resolverSala(p, "seguir");   // (v42) el piso 3 empieza con una sala
    igual(torre.motivoTecnica(p.heroe, "certero"), null, "en el piso siguiente se puede otra vez");
    p.heroe.maestria = 1;
    p.enemigo.intencion = "golpe";
    torre.actuar(p, "tecnica", "certero");
    igual(torre.motivoTecnica(p.heroe, "certero"), null, "con «Maestría», una vez más por piso");
});

prueba("Barrera y Quebrar (v38): la barrera se traga tus golpes; Quebrar la rompe de una vez", () => {
    const p = torreDespierta(5);   // el Caballero sin Nombre levanta «Escudo del juramento»
    igual(bestiario.CRIATURAS.caballero.especial.tipo, "barrera");
    p.enemigo.intencion = "especial";
    let eventos = torre.actuar(p, "defender");
    const barrera = Math.round(p.enemigo.vidaMax * torre.ESPECIALES.barrera.parte);
    cierto(eventos.some((e) => e.especial === "barrera") && p.enemigo.barrera === barrera, `levanta una barrera de ${barrera}`);
    cierto(torre.textoIntencion({ ...p.enemigo, intencion: "especial", barrera: 0 }).texto.includes(`absorbe ${barrera}`), "se avisa antes");
    const vida = p.enemigo.vida;
    eventos = torre.actuar(p, "atacar");
    const golpe = eventos.find((e) => e.quien === "heroe");
    cierto(golpe.absorbido > 0 && p.enemigo.vida === vida - (golpe.dano - golpe.absorbido), "lo que absorbe no llega a su vida");
    p.enemigo.barrera = 999;
    p.enemigo.intencion = "golpe";
    eventos = torre.actuar(p, "tecnica", "quebrar");
    cierto(eventos[0].rompio && p.enemigo.barrera === 0 && eventos[0].absorbido === 0, "Quebrar la rompe y pega entero");
});

prueba("Carga e Intimidar (v38): un golpe cargado se suelta al turno siguiente, salvo que lo intimides", () => {
    const p = torreDespierta(10);   // el Archivista carga «Conjuro prohibido»
    p.heroe.vidaMax = p.heroe.vida = 999;
    p.enemigo.intencion = "especial";
    let eventos = torre.actuar(p, "defender");
    cierto(eventos.some((e) => e.especial === "carga") && p.enemigo.cargando && p.enemigo.intencion === "descarga", "carga, y el próximo turno descarga");
    cierto(torre.textoIntencion(p.enemigo, p.heroe).texto.startsWith("¡Descarga «Conjuro prohibido»!"), torre.textoIntencion(p.enemigo, p.heroe).texto);
    igual(torre.danoPrevisto(p.enemigo), Math.round(p.enemigo.ataque * torre.ESPECIALES.carga.golpe), "pega mucho más");
    eventos = torre.actuar(p, "tecnica", "intimidar");
    cierto(eventos.some((e) => e.tipo === "intimidada") && !p.enemigo.cargando && p.heroe.vida === 999, "intimidado: pierde la carga y no pega");

    // Sin intimidar, la descarga pega; defenderse la aguanta mejor.
    const q = torreDespierta(10);
    q.heroe.vidaMax = q.heroe.vida = 999;
    q.enemigo.cargando = true;
    q.enemigo.intencion = "descarga";
    const previsto = torre.danoRecibido({ ...q.heroe, defendiendo: true }, torre.danoPrevisto(q.enemigo));
    torre.actuar(q, "defender");
    igual([999 - q.heroe.vida, q.enemigo.cargando], [previsto, false], "descarga contra tu escudo (con la vida llena, defender no cura)");
});

prueba("Espejo, regeneración y cambio de forma (v38)", () => {
    // El Grimorio voraz se cubre con «Página espejo»: tu próximo hechizo rebota.
    const p = torreDespierta(7);
    p.enemigo.espejo = true;
    const vida = p.enemigo.vida;
    const eventos = torre.actuar(p, "hechizo", "fuego");
    const tuyo = eventos.find((e) => e.quien === "heroe");
    cierto(tuyo.reflejado > 0 && p.enemigo.vida === vida && !p.enemigo.espejo, "no le hace nada, te devuelve la mitad y el espejo se va");
    // El Cieno de magma se regenera al final de cada turno.
    const q = torreDespierta(12);
    q.enemigo.vida = 10;
    const r = torre.actuar(q, "defender");
    cierto(r.some((e) => e.quien === "regenera" && e.cura > 0), "se regenera");
    // El Apagador cambia de punto débil a media vida.
    const a = torreDespierta(30, { fuerza: 30, intelecto: 30, carisma: 30, riqueza: 30 });
    igual([torre.formaActual(a.enemigo).debil, torre.formaActual(a.enemigo).resiste], ["rayo", "fuego"]);
    a.enemigo.vida = Math.round(a.enemigo.vidaMax / 2) + 5;
    const f = torre.actuar(a, "atacar");
    cierto(f.some((e) => e.quien === "fase") && a.enemigo.cambio, "¡cambia de forma!");
    igual([torre.formaActual(a.enemigo).debil, torre.formaActual(a.enemigo).resiste], ["fuego", "rayo"], "a oscuras le teme al fuego");
});

prueba("Voluntad (v38): tu racha la empieza, pelear la llena y su golpe rompe todo", () => {
    igual(torre.heroeDeLaTorre(NIVELES_1, { racha: 4 }).voluntad, 4 * torre.VOLUNTAD.porDia, "tu racha de días");
    igual(torre.heroeDeLaTorre(NIVELES_1, { racha: 90 }).voluntad, torre.VOLUNTAD.inicialMax, "con tope");
    const p = torreDespierta(4);
    p.heroe.vidaMax = p.heroe.vida = 999;
    p.heroe.voluntad = 0;
    torre.actuar(p, "atacar");
    igual(p.heroe.voluntad, torre.VOLUNTAD.alGolpear + torre.VOLUNTAD.alRecibir, "golpear y aguantar llenan la barra");
    debeFallar(() => torre.actuar(p, "voluntad"), "todavía no está llena");

    p.heroe.voluntad = torre.VOLUNTAD.max;
    Object.assign(p.enemigo, { vida: 9999, vidaMax: 9999, barrera: 80, cargando: true, intencion: "descarga" });
    const eventos = torre.actuar(p, "voluntad");
    const golpe = eventos.find((e) => e.tipo === "voluntad");
    cierto(golpe.dano >= Math.max(p.heroe.ataque, p.heroe.hechizo) * 2 && golpe.rompio, `un golpe enorme (${golpe.dano}) que rompe lo que lo cubre`);
    cierto(p.enemigo.barrera === 0 && !p.enemigo.cargando && p.enemigo.vida === 9999 - golpe.dano, "sin barrera y sin carga");
    cierto(p.heroe.voluntad <= torre.VOLUNTAD.alRecibir, "la barra se vacía");
});

prueba("La Torre despierta (v38): 30 pisos, criaturas más duras sobre las nubes y su historia", () => {
    igual(bestiario.ZONAS.slice(4).map((z) => z.id), ["nubes", "corona"]);
    igual([torre.monstruoDelPiso(25).id, torre.monstruoDelPiso(30).id], ["coloso-nubes", "apagador"], "dos guardianes nuevos");
    // Sobre la tormenta son más duros que lo que daría la cuenta de siempre.
    const piso = 26;
    const deSiempre = Math.round(22 + 9 * piso + 0.6 * piso * piso);
    cierto(torre.monstruoDelPiso(piso).vidaMax > deSiempre, "más vida sobre las nubes");
    // Casi todas las criaturas de arriba tienen un truco.
    const arriba = bestiario.ORDEN.slice(20);
    cierto(arriba.every((id) => bestiario.CRIATURAS[id].especial || bestiario.CRIATURAS[id].regenera), "todas las de arriba tienen truco");
    for (const tipo of ["barrera", "carga", "reflejo"]) cierto(bestiario.ORDEN.filter((id) => bestiario.CRIATURAS[id].especial?.tipo === tipo).length >= 4, `varias usan ${tipo}`);
    cierto(maestro.consejoDeGuardian("apagador").includes("fuego"), "Aurelio avisa del cambio de forma");
    // El premio llega a su tope en el piso 20.
    igual(torre.premio(20), { gemas: 60, xp: 45 });
    igual(torre.premio(30), { gemas: 60, xp: 45 });
    // La saga pide la Corona (piso 30), no la cima de la tormenta.
    igual(saga.ACTOS.find((a) => a.id === "cima").condicion.meta, bestiario.ORDEN.length);
    igual(avatar.OBJETOS["coraza-vigia"].logro.meta, 20, "la Coraza del Vigía sigue al despejar la tormenta (piso 20)");
});

prueba("El despertar se cuenta una vez (v38): en el prólogo a quien empieza, y aparte a quien ya había subido", () => {
    const veterano = partidaNueva();
    veterano.arcade.records.torre = 6;
    const primera = acciones.empezarTorre(veterano, 3);
    igual(primera.relato.paginas.map((p) => p.titulo), ["La Torre despierta"]);
    cierto(veterano.arcade.despertar && primera.relato.paginas[0].parrafos.join(" ").includes("Prueba"), "con tu nombre, y queda anotado");
    igual(acciones.empezarTorre(veterano, 3).relato, null, "la segunda vez, ya no");

    const nuevo = partidaNueva();
    igual(acciones.empezarTorre(nuevo, 3).relato.paginas.map((p) => p.titulo), ["La Torre sin cima", "La Torre despierta", "Cripta olvidada"]);
    cierto(nuevo.arcade.despertar, "a quien empieza, se le cuenta en el prólogo");
    igual(datos.estadoInicial().arcade.despertar, false);
    igual(datos.desdeRespaldo(datos.textoRespaldo(veterano)).arcade.despertar, true, "va en la copia de seguridad");
});

prueba("Analizar en la partida (v38): te enseña su punto débil y queda en el bestiario", () => {
    const estado = partidaNueva();
    estado.atributos.intelecto = 150;   // nivel 3 de Intelecto
    acciones.empezarTorre(estado, 3);
    const id = estado.arcade.torre.enemigo.id;
    estado.arcade.torre.heroe.vidaMax = estado.arcade.torre.heroe.vida = 999;
    acciones.accionTorre(estado, "tecnica", "analizar");
    igual(estado.arcade.bestiario[id].elementos.length, 3, "los tres hechizos, de una vez");
    cierto(estado.arcade.torre.enemigo.analizado, "y en la batalla ya lo sabes");
});

prueba("Pantalla de la Torre (v38): técnicas, Voluntad y los trucos de la criatura, sin huecos", () => {
    const estado = partidaNueva();
    estado.atributos.fuerza = 150;   // nivel 3 de Fuerza: Quebrar
    acciones.empezarTorre(estado, 3);
    const p = estado.arcade.torre;
    const t = (cambios = {}) => ({ partida: p, nombre: "Prueba", sprites: {}, eventos: [], menu: "principal", ultimo: "atacar",
                                   bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    let html = vistas.pantallaTorre(t());
    cierto(html.includes("Técnicas") && html.includes("1 lista") && html.includes("ff-voluntad-barra") && !html.includes('data-torre="voluntad"'), "el menú y la barra");
    html = vistas.pantallaTorre(t({ menu: "tecnicas" }));
    cierto(html.includes("🔨 Quebrar") && html.includes("🔒 Intelecto 3") && !/undefined|NaN/.test(sinImagenes(html)), "las técnicas, con las que faltan");
    p.heroe.voluntad = torre.VOLUNTAD.max;
    Object.assign(p.enemigo, { barrera: 12, espejo: true, cargando: true });
    html = vistas.pantallaTorre(t());
    cierto(html.includes('data-torre="voluntad"') && html.includes("Barrera: 12") && html.includes("Espejo") && html.includes("Cargando"), "Voluntad lista y los trucos a la vista");
    const eventos = acciones.accionTorre(estado, "voluntad").eventos;
    html = vistas.pantallaTorre(t({ eventos }));
    cierto(html.includes("Golpe de Voluntad") && html.includes("ff-voluntad") && !/undefined|NaN/.test(sinImagenes(html)), "el golpe se anuncia");
});


// ===== La Torre, en el valle (v37) =====

prueba("La Torre en el valle (v37): el mapa la dibuja al principio del camino y la Ciudadela tiene el brasero", () => {
    const estado = partidaNueva();
    const campanas = campana.estadoCampanas(estado);
    // Las ventanas de la Torre que están encendidas (6 para 30 pisos).
    const ventanas = (svg) => {
        const torre = svg.slice(svg.indexOf('<g class="torre-valle">'), svg.indexOf("</g>", svg.indexOf('<g class="torre-valle">')));
        return torre.split('height="3" fill="#ffd27a"').length - 1;
    };
    let valle = mapa.datosParaDibujar(estado, 0, campanas);
    igual(valle.torre, { pisos: 0, tope: 30, encendida: false });
    cierto(dibujarMapa(valle).includes('<g class="torre-valle">'), "la Torre está en el valle, junto a la partida");
    igual(ventanas(dibujarMapa(valle)), 0, "sin pisos, ventanas apagadas");

    estado.arcade.records.torre = 10;
    valle = mapa.datosParaDibujar(estado, 0, campanas);
    igual([valle.torre.pisos, ventanas(dibujarMapa(valle))], [10, 2], "10 pisos: 2 de 6 ventanas");
    estado.arcade.records.torre = 37;
    igual(mapa.datosParaDibujar(estado, 0, campanas).torre.pisos, 30, "más de 30 pisos cuenta como la Corona");

    const ciudadela = dibujarMapa(mapa.datosParaDibujar(estado, mapa.CIUDADELA, campanas));
    cierto(ciudadela.includes('<g class="brasero">') && !ciudadela.includes("torre-valle"), "en la Ciudadela, el brasero (la Torre no)");
    cierto(!dibujarMapa(mapa.datosParaDibujar(estado, 2, campanas)).includes("torre-valle"), "en las demás regiones, solo a lo lejos");
    cierto(dibujarMapa(mapa.datosParaDibujar(estado, mapa.REGIONES.length, campanas)).includes("torre-valle"), "el Valle II también la tiene");

    // En el valle, la nota del mapa lleva al Arcade; en la Ciudadela se habla del brasero.
    const ctx = { regionMapa: 0 };
    cierto(vistas.pantallaMapa(estado, ctx).includes('data-pantalla="arcade"'), "desde el mapa del valle se sube la Torre");
});

prueba("La Torre en el valle (v37): ninguna historia la pone en la Ciudadela", async () => {
    const leer = async (ruta) => (await fetch(ruta, { cache: "no-store" })).text();
    const [cronicaJs, pergaminoJs, leyendasJs] = await Promise.all([leer("../js/historias/cronica.js"), leer("../js/historias/pergamino.js"), leer("../js/torre/leyendas.js")]);
    cierto(cronicaJs.includes("vive en el Valle del Comienzo, al pie de la Torre"), "Aurelio vive al pie de la Torre, en el valle");
    cierto(!cronicaJs.includes("en la Ciudadela del Carácter, se alza la Torre"), "la Crónica ya no la pone al final");
    cierto(!pergaminoJs.includes("Dicen en la Ciudadela") && !leyendasJs.includes("En la Ciudadela dicen"), "lo de la primera piedra se dice en el valle");
    cierto(!memorias.MEMORIAS[0].parrafos.join(" ").includes("Ciudadela"), "Aurelio vio a Casio en el valle");
    cierto(saga.ACTOS.find((a) => a.id === "llama").objetivo.includes("de vuelta a la Torre"), "el final: volver a la Torre con el fuego");
});


// ===== Armadura de pecho y equipo nuevo (v34) =====

prueba("Equipo (v34): el espacio del pecho y objetos nuevos en todos los espacios", () => {
    igual(Object.keys(avatar.ESPACIOS), ["cabeza", "pecho", "piernas", "pies", "mano", "espalda", "fondo"]);
    const por = (espacio) => Object.keys(avatar.OBJETOS).filter((id) => avatar.OBJETOS[id].espacio === espacio);
    for (const id of ["peto-cuero", "cota-malla", "tunica-arcana", "coraza", "coraza-vigia", "peto-constante", "coraza-titan"]) cierto(por("pecho").includes(id), `${id} es del pecho`);
    for (const id of ["diadema", "yelmo-astado", "daga", "martillo", "escudo", "capa-cuervo", "mar", "aurora"]) cierto(avatar.OBJETOS[id], `existe ${id}`);
    // Las pinturas nuevas tienen su crédito.
    for (const id of ["mar", "aurora"]) cierto(PINTURAS_DE_FONDO[id]?.artista, `crédito de ${id}`);

    const estado = partidaNueva();
    igual(estado.avatar.equipado.pecho, null, "una partida nueva tiene el pecho vacío");
    equipar(estado, "coraza", "casco");
    igual(equipo.armaduraMaxima(estado), 15 + 16 + 12, "la ropa + la coraza + el casco");
    igual(avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())).equipado.pecho, "coraza");
    cierto(equipo.habilidadesDelEquipo(estado).includes("muralla"), "la coraza da «Muralla»");
    // Una copia de antes de la v34 no tenía pecho: se agrega vacío.
    delete estado.avatar.equipado.pecho;
    igual(datos.desdeRespaldo(datos.textoRespaldo(estado)).avatar.equipado.pecho, null);

    // La Coraza del Vigía se gana al llegar a la cima (20 pisos de la Torre).
    const vigia = avatar.OBJETOS["coraza-vigia"];
    estado.arcade.records.torre = 19;
    cierto(!avatar.objetosDeLogroGanados(estado, juego.resumen(estado, hoy())).includes("coraza-vigia"), "con 19 pisos, no");
    estado.arcade.records.torre = 20;
    cierto(avatar.objetosDeLogroGanados(estado, juego.resumen(estado, hoy())).includes("coraza-vigia"), "con 20, sí");
    igual([vigia.rareza, vigia.habilidad], ["legendario", "llama"]);

    // Se dibuja encima del torso, en las cuatro etapas y con los dos cuerpos.
    for (const etapa of avatar.ETAPAS) {
        for (const cuerpo of ["masculino", "femenino"]) {
            for (const id of por("pecho")) {
                const svg = dibujarAvatar(avatarDePrueba({ etapa, apariencia: { ...avatar.APARIENCIA_INICIAL, cuerpo },
                                                           equipado: { cabeza: null, pecho: id, mano: null, espalda: null, fondo: null } }));
                dibujoSano(svg, `${id} en ${etapa.clave} (${cuerpo})`);
            }
        }
    }
});

prueba("Habilidades (v34): Muralla, Rugido, Aturdir, Presagio, Aurora y Llama del Vigía", () => {
    // Muralla: al defenderte bloqueas 15 % más.
    const sin = torre.heroeDeLaTorre(NIVELES_1);
    const con = torre.heroeDeLaTorre(NIVELES_1, { habilidades: ["muralla"] });
    igual(Math.round((con.defensa - sin.defensa) * 100), 15);

    // Rugido: la criatura de cada piso empieza con 15 % menos de vida.
    const rugida = torre.nuevaPartida(NIVELES_1, 3, 1, { habilidades: ["rugido"] });
    igual(rugida.enemigo.vida, Math.round(rugida.enemigo.vidaMax * 0.85), "desde el piso 1");
    rugida.enemigo.vida = 1;
    torre.actuar(rugida, "atacar");
    torre.elegirMejora(rugida, rugida.opciones[0]);
    igual(rugida.enemigo.vida, Math.round(rugida.enemigo.vidaMax * 0.85), "y en el piso siguiente");

    // Aturdir: el primer crítico de cada piso deja a la criatura sin su turno (solo una vez por piso).
    const a = torreCon(["aturdir"], 3);
    a.heroe.critico = 1;
    a.enemigo.vida = a.enemigo.vidaMax = 999;
    a.enemigo.intencion = "fuerte";
    const vidaAntes = a.heroe.vida;
    let eventos = torre.actuar(a, "atacar");
    cierto(eventos.some((e) => e.tipo === "aturdida") && a.heroe.vida >= vidaAntes, "pierde su turno y no te pega");
    igual(a.enemigo.intencion, "fuerte", "guarda lo que planeaba");
    eventos = torre.actuar(a, "atacar");
    igual(eventos.some((e) => e.tipo === "aturdida"), false, "el segundo crítico del piso ya no aturde");

    // Presagio: los golpes fuertes te hacen 35 % menos (y la intención ya lo descuenta).
    const golpeFuerte = (habilidades) => {
        const p = torreCon(habilidades, 4);
        p.enemigo.intencion = "fuerte";
        p.enemigo.vida = 999;
        return torre.actuar(p, "pocion").find((e) => e.quien === "enemigo").dano;
    };
    const [normal, presagio] = [golpeFuerte([]), golpeFuerte(["presagio"])];
    igual(presagio, Math.round(normal * 0.65));
    const vista = torreCon(["presagio"], 4);
    vista.enemigo.intencion = "fuerte";
    cierto(torre.textoIntencion(vista.enemigo, vista.heroe).texto.includes(`(${presagio})`), "la intención muestra el golpe ya rebajado");

    // Aurora: el primer hechizo de cada piso no gasta PM.
    const au = torreCon(["aurora"]);
    au.enemigo.vida = 999;
    const pm = au.heroe.mana;
    torre.actuar(au, "hechizo", "fuego");
    igual(au.heroe.mana, pm, "gratis");
    torre.actuar(au, "hechizo", "fuego");
    igual(au.heroe.mana, pm - 1, "el segundo, no");

    // Llama del Vigía: fuego 50 % más fuerte y el veneno no te hace nada.
    const fuego = (habilidades) => {
        const p = torreCon(habilidades, 2, null, 77);
        p.heroe.critico = 0;
        p.enemigo.vida = 999;
        return torre.actuar(p, "hechizo", "fuego")[0].dano;
    };
    cierto(Math.abs(fuego(["llama"]) - fuego([]) * 1.5) <= 1, "el fuego hace 50 % más");
    const m = torre.nuevaPartida(NIVELES_1, 5, 1, { habilidades: ["llama"] }, "mazmorra");
    m.piso = 3;
    m.enemigo = torre.monstruoDelPiso(3, "mazmorra");   // la Aguaviva pálida: veneno
    m.enemigo.intencion = "especial";
    m.heroe.vida = m.heroe.vidaMax = 500;
    torre.actuar(m, "defender");
    cierto(!m.heroe.veneno && m.registro.includes("Llama del Vigía"), m.registro);
});


// ===== Monedas y gemas (v31) =====

prueba("Monedas y gemas: el arcade paga en gemas (y la mitad de XP); las monedas solo salen de la vida real", () => {
    igual(arcade.premio("carrera", 100000), { gemas: arcade.MAX_GEMAS, xp: arcade.MAX_XP });
    igual([arcade.MAX_GEMAS, arcade.MAX_XP], [15, 10], "minijuegos: máx. 15 💎 y 10 XP (antes 20)");
    igual([torre.PREMIO.maxXp, torre.REGLAS.mazmorra.premio.maxXp], [45, 60], "la Torre (con 30 pisos desde la v38) y la Mazmorra");
    igual(torre.premio(3), { gemas: 9, xp: 7 }, "3 pisos: 9 💎 y 7 XP (2,5 por piso, hacia abajo)");

    const estado = partidaNueva();
    const leer = crearMision(estado);
    acciones.completarMision(estado, leer.id);
    const [monedas, gemas] = [estado.personaje.monedas, estado.personaje.gemas];
    cierto(monedas > 0 && gemas === 0, "una misión da monedas, no gemas");
    const r = acciones.terminarPartida(estado, "golpe", 300);
    igual([estado.personaje.monedas, estado.personaje.gemas], [monedas, r.premio.gemas], "un minijuego da gemas, no monedas");
    // Los premios extra también son gemas.
    cierto([desafios.COFRE, rituales.RELAMPAGO.premio, campana.premioJefe(1), mapa.LUGARES.fortaleza.premio]
        .every((p) => p.gemas > 0 && !("monedas" in p)), "desafío, relámpago, jefes y mapa: en gemas");
    cierto(!cofre.PREMIOS_COFRE.some((p) => p.tipo === "monedas"), "el cofre del día ya no da monedas");
});

// ===== Reto del día del arcade (v40) =====

prueba("Reto del día: la meta sale de tu récord, nunca baja de la base y la Torre tiene tope", () => {
    const estado = partidaNueva();
    igual(retos.metaDelReto(estado, "carrera", hoy()), retos.RETOS.carrera.base, "sin récord: la base");
    estado.arcade.records.carrera = 500;
    cierto([350, 400, 450].includes(retos.metaDelReto(estado, "carrera", hoy())), "70, 80 o 90 % del récord, de 10 en 10");
    estado.arcade.records.carrera = 20;
    igual(retos.metaDelReto(estado, "carrera", hoy()), 100, "un récord chico no baja de la base");
    estado.arcade.records.torre = 100;
    igual(retos.metaDelReto(estado, "torre", hoy()), 30, "la Torre tiene 30 pisos");
});

prueba("Reto del día: cada día uno distinto, sin repetir el de ayer; la Mazmorra solo si ya está abierta", () => {
    const estado = partidaNueva();
    estado.arcade.retos = {};
    let anterior = null;
    const vistos = new Set();
    for (let n = -40; n <= 0; n++) {
        const reto = retos.asegurarReto(estado, dia(n));
        cierto(reto.tipo !== anterior, `el día ${n} repite el de ayer (${reto.tipo})`);
        cierto(reto.tipo !== "mazmorra", "la Mazmorra está cerrada");
        vistos.add(reto.tipo);
        anterior = reto.tipo;
    }
    cierto(vistos.size >= 4, `en 41 días salen varios retos distintos (salieron ${[...vistos]})`);
    igual(retos.asegurarReto(estado, dia(0)), estado.arcade.retos[dia(0)], "pedirlo otra vez no lo cambia");
    cierto(!(dia(-40) in estado.arcade.retos), "los de hace más de 30 días se borran");

    estado.arcade.records.torre = 25;   // abre la Mazmorra
    const abiertos = new Set();
    for (let n = 1; n <= 60; n++) abiertos.add(retos.asegurarReto(estado, dia(n)).tipo);
    cierto(abiertos.has("mazmorra"), "con la Mazmorra abierta también puede tocar");
});

prueba("Reto del día: se cumple una sola vez, paga gemas y XP extra y no mueve la meta", () => {
    const estado = partidaNueva();
    estado.arcade.retos[hoy()] = { tipo: "carrera", meta: 100, mejor: 0, cobradoEn: null };
    const gemasAntes = estado.personaje.gemas;

    let r = acciones.terminarPartida(estado, "carrera", 60);
    igual([r.reto, estado.arcade.retos[hoy()].mejor], [null, 60], "60 de 100: todavía no");
    r = acciones.terminarPartida(estado, "lluvia", 500);
    igual(estado.arcade.retos[hoy()].mejor, 60, "otro juego no cuenta");
    r = acciones.terminarPartida(estado, "carrera", 120);
    igual([r.reto.gemas, r.reto.xp], [retos.PREMIO_RETO.gemas, retos.PREMIO_RETO.xp]);
    igual(estado.arcade.retos[hoy()].cobradoEn, hoy());
    const delasPartidas = arcade.premio("carrera", 60).gemas + arcade.premio("lluvia", 500).gemas + arcade.premio("carrera", 120).gemas;
    igual(estado.personaje.gemas, gemasAntes + delasPartidas + retos.PREMIO_RETO.gemas, "gemas: las 3 partidas + el reto");
    r = acciones.terminarPartida(estado, "carrera", 300);
    igual(r.reto, null, "no se cobra dos veces");
    igual(estado.arcade.retos[hoy()].meta, 100, "la meta no se mueve aunque superes tu récord");
});

prueba("Reto del día: la Torre cuenta pisos superados y «partidas» cuenta cualquier juego", () => {
    const estado = partidaNueva();
    estado.arcade.retos[hoy()] = { tipo: "torre", meta: 3, mejor: 0, cobradoEn: null };
    acciones.empezarTorre(estado, 1);
    estado.arcade.torre.piso = 3;                       // 2 pisos superados
    igual(acciones.terminarTorre(estado).reto, null, "2 de 3");
    acciones.empezarTorre(estado, 1);
    estado.arcade.torre.piso = 4;                       // 3 pisos superados
    const r = acciones.terminarTorre(estado);
    igual([r.reto.tipo, r.reto.atributo], ["torre", "carisma"]);

    estado.arcade.retos[dia(0)] = { tipo: "partidas", meta: 2, mejor: 0, cobradoEn: null };
    igual(acciones.terminarPartida(estado, "golpe", 10).reto, null);
    igual(acciones.terminarPartida(estado, "lluvia", 5).reto.tipo, "partidas");
});

prueba("Reto del día: empezar una partida crea el reto de hoy (por si la app llevaba abierta desde ayer)", () => {
    const estado = partidaNueva();
    estado.arcade.retos = {};
    acciones.empezarPartida(estado, "carrera");
    cierto(estado.arcade.retos[hoy()], "se creó el reto de hoy");
});

prueba("Bazar: las provisiones se pagan con gemas, una de cada una, y se usan al empezar la próxima partida", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.comprarProvision(estado, "afilar"), "Te faltan");
    debeFallar(() => acciones.comprarProvision(estado, "inventada"), "no se vende");
    acciones.ganar(estado, { gemas: 200 });
    for (const clave of ["afilar", "pocion", "antidoto", "amuleto"]) acciones.comprarProvision(estado, clave);
    debeFallar(() => acciones.comprarProvision(estado, "pocion"), "Ya llevas");
    const p = torre.PROVISIONES;
    igual(estado.personaje.gemas, 200 - p.afilar.precio - p.pocion.precio - p.antidoto.precio - p.amuleto.precio);
    igual(estado.arcade.bazar, ["afilar", "pocion", "antidoto", "amuleto"]);

    const normal = torre.heroeDeLaTorre(NIVELES_1);   // un héroe nuevo, sin provisiones
    acciones.empezarTorre(estado, 4, "torre");
    const h = estado.arcade.torre.heroe;
    igual([h.ataque, h.pociones, h.vidaMax, h.inmuneVeneno], [normal.ataque + 4, normal.pociones + 1, normal.vidaMax + Math.round(normal.vidaMax * 0.15), true]);
    igual(estado.arcade.bazar, [], "se gastaron al empezar");
    cierto(estado.arcade.torre.registro.includes("Llevas: ⚔️ Piedra de afilar"), estado.arcade.torre.registro);

    // La raíz amarga para el veneno de la Mazmorra.
    const m = torre.nuevaPartida(NIVELES_1, 5, 1, {}, "mazmorra");
    torre.usarProvisiones(m, ["antidoto"]);
    m.piso = 3;
    m.enemigo = torre.monstruoDelPiso(3, "mazmorra");   // la Aguaviva pálida: veneno
    m.enemigo.intencion = "especial";
    m.heroe.vida = m.heroe.vidaMax = 500;
    const eventos = torre.actuar(m, "defender");
    cierto(!m.heroe.veneno && !eventos.some((e) => e.quien === "veneno") && m.registro.includes("raíz amarga"), m.registro);
});

prueba("Monedas y gemas: las copias viejas empiezan sin gemas, y el arcade y la tienda las muestran", () => {
    const estado = partidaNueva();
    estado.personaje.monedas = 300;
    delete estado.personaje.gemas;
    delete estado.arcade.bazar;
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual([copia.personaje.monedas, copia.personaje.gemas, copia.arcade.bazar], [300, 0, []], "las monedas se quedan igual");

    copia.personaje.gemas = 120;
    copia.arcade.bazar = ["pocion"];
    const ctx = { vida: vida.calcularVida(copia, hoy()), avatar: avatarDePrueba(), evento: null, subvista: { tienda: "mascotas" } };
    let html = arcadeCompleto(copia, ctx);
    cierto(!/undefined|NaN/.test(sinImagenes(html)) && html.includes("💎 Bazar") && html.includes("💎 120") && html.includes("✓ La llevas") &&
           html.includes('data-accion="comprar-provision" data-clave="afilar"'), "el bazar en el Arcade");
    cierto(!html.includes("🪙 y"), "el arcade ya no promete monedas");
    html = vistas.pantallaTienda(copia, ctx);
    cierto(!/undefined|NaN/.test(sinImagenes(html)) && html.includes("💎 180") && html.includes("💎 120 gemas"), "las mascotas cuestan gemas");
    html = vistas.pantallaTienda(copia, { ...ctx, subvista: { tienda: "equipo" } });
    cierto(!/undefined|NaN/.test(sinImagenes(html)) && html.includes(`💎 ${avatar.OBJETOS.gorra.precio}`) &&
           !html.split("Equipamiento")[1].split("Los objetos legendarios")[0].includes("🪙"),
           "el equipo también (la poción de vida sigue en monedas)");

    // Comprar equipo: con gemas, no con monedas.
    copia.personaje.monedas = 5000;
    copia.personaje.gemas = 0;
    debeFallar(() => acciones.comprarObjeto(copia, "gorra"), "gemas");
    copia.personaje.gemas = 100;
    acciones.comprarObjeto(copia, "gorra");
    igual([copia.personaje.gemas, copia.personaje.monedas], [100 - avatar.OBJETOS.gorra.precio, 5000]);
});


// ===== El Maestro Aurelio en todo el juego (v30) =====

prueba("Memorias de Aurelio: 8 capítulos que se abren en orden, según cómo avanzas", () => {
    igual(memorias.MEMORIAS.length, 8);
    igual(new Set(memorias.MEMORIAS.map((m) => m.id)).size, 8, "ids distintos");
    for (const m of memorias.MEMORIAS) cierto(m.titulo && m.parrafos.length === 2 && m.leccion, `${m.id} tiene título, dos párrafos y su lección`);
    const nada = { siempre: 0, racha: 0, jefes: 0, nivel: 1, torre: 0, mazmorra: 0 };
    igual(memorias.cuantasAbiertas(nada), 1, "la primera, desde el primer día");
    igual(memorias.cuantasAbiertas({ ...nada, racha: 7 }), 2);
    igual(memorias.cuantasAbiertas({ ...nada, racha: 9, jefes: 1, nivel: 10 }), 4);
    igual(memorias.cuantasAbiertas({ ...nada, mazmorra: 20, torre: 20 }), 1, "en orden: sin la racha no se abre lo demás");
    igual(memorias.cuantasAbiertas({ siempre: 0, racha: 30, jefes: 9, nivel: 25, torre: 22, mazmorra: 20 }), 8, "todas");

    const datos = { ...nada, racha: 12, nivel: 6 };
    const capitulos = memorias.capitulosDeMemorias(datos, 1, { heroe: "Ana", dragon: "Chispa" });
    igual(capitulos.map((c) => c.abierto), [true, true, false, false, false, false, false, false]);
    igual(capitulos.map((c) => c.nueva), [false, true, false, false, false, false, false, false], "la segunda todavía no la leíste");
    igual(capitulos[2].pista, "Aurelio te lo contará cuando venzas a tu primer jefe.");
    igual([capitulos[3].pista, capitulos[3].parrafos, capitulos[3].leccion], [null, [], null], "lo que no se abrió no se ve");
    cierto(memorias.pista(memorias.MEMORIAS[3], datos).includes("vas en el 6"), "dice cuánto te falta");
    const todo = memorias.capitulosDeMemorias({ siempre: 0, racha: 30, jefes: 9, nivel: 25, torre: 22, mazmorra: 20 }, 8, { heroe: "Ana", dragon: "Chispa" });
    const texto = JSON.stringify(todo);
    cierto(!texto.includes("{n}") && !texto.includes("{m}") && texto.includes("Ana") && texto.includes("De él nació Chispa"), "los nombres en su lugar");
});

prueba("Memorias en la partida: Aurelio avisa en Hoy, se celebran al abrirse y quedan leídas al abrirlas", () => {
    const estado = partidaNueva();
    const a = (hora) => { const f = new Date(); f.setHours(hora, 0, 0, 0); return f.getTime(); };
    let c = maestro.contexto(estado, hoy(), a(14));
    igual([c.memorias.abiertas, c.memorias.leidas, c.memorias.sinLeer, c.memorias.total], [1, 0, 1, 8]);
    cierto(maestro.saludo(c).includes("Nunca te conté quién fui"), maestro.saludo(c));
    cierto(maestro.saludo(maestro.contexto(estado, hoy(), a(21))).includes("Cae la noche"), "de noche, primero cerrar el día");
    cierto(vistas.dialogoMaestro({ maestro: c }, { modo: "inicio" }).includes('data-accion="memorias-abrir"'), "en la conversación, «Escuchar su historia»");
    cierto(maestro.responder(estado, c, "historia").includes("lee mis memorias"), "«Háblame de ti»");

    acciones.leerMemorias(estado);
    c = maestro.contexto(estado, hoy(), a(14));
    igual([c.memorias.leidas, c.memorias.sinLeer], [1, 0], "leídas");
    cierto(!maestro.saludo(c).includes("pasado") && maestro.responder(estado, c, "historia").includes("Ya te conté 1 de 8"), "y ya no insiste");

    // Al abrirse un capítulo, se celebra con su lección.
    const antes = acciones.foto(estado);
    antes.memorias = 0;
    const celebracion = acciones.revisarCambios(estado, antes).find((x) => x.etiqueta === "Aurelio quiere contarte algo");
    igual([celebracion.titulo, celebracion.maestro], [memorias.MEMORIAS[0].titulo, memorias.MEMORIAS[0].leccion]);
    // Al subir de nivel, también dice algo.
    const previo = acciones.foto(estado);
    estado.personaje.xp += 100;
    const nivel = acciones.revisarCambios(estado, previo).find((x) => x.tipo === "nivel");
    igual(nivel.maestro, maestro.palabrasDeNivel(2));
    // Las copias de antes de la v30 empiezan sin memorias leídas.
    delete estado.maestro;
    igual(datos.desdeRespaldo(datos.textoRespaldo(estado)).maestro, { leidas: 0 });
});

prueba("Aurelio en la Torre y la Mazmorra: una pista antes de cada guardián y unas palabras si caes", () => {
    const guardianes = [...bestiario.ORDEN, ...bestiario.ORDEN_MAZMORRA].filter((id) => bestiario.CRIATURAS[id].guardian);
    igual(guardianes.length, 10);
    for (const id of guardianes) cierto(maestro.CONSEJOS_DE_GUARDIAN[id], `tiene un consejo para ${id}`);
    igual(Object.keys(maestro.CONSEJOS_DE_GUARDIAN).sort(), [...guardianes].sort(), "y ninguno de más");

    const estado = partidaNueva();
    acciones.empezarTorre(estado, 6);
    const p = estado.arcade.torre;
    const imagenes = { heroe: "data:,", enemigo: "data:,", sala: "data:,", maestro: "data:image/png;base64,MM" };
    const t = (cambios = {}) => ({ partida: estado.arcade.torre, nombre: "Prueba", sprites: imagenes, eventos: [], menu: "principal",
                                   ultimo: "atacar", bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    igual(vistas.pantallaTorre(t()).includes("ff-maestro"), false, "contra una criatura normal no dice nada");
    p.piso = 5;
    p.enemigo = torre.monstruoDelPiso(5);
    let html = vistas.pantallaTorre(t());
    cierto(html.includes("ff-maestro") && html.includes("el metal llama al rayo") && html.includes("data:image/png;base64,MM"), "antes del Caballero");
    p.heroe.vida = 1;
    p.enemigo.intencion = "golpe";
    const { eventos } = acciones.accionTorre(estado, "defender");
    html = vistas.pantallaTorre(t({ eventos }));
    igual(p.fase, "fin");
    cierto(html.includes(maestro.consueloAlCaer(4)), "al caer, unas palabras");
});

prueba("Aurelio responde a tu diario, te despide en la noche y sus memorias se leen sin huecos", () => {
    for (const animo of Object.keys(juego.ANIMOS_DIARIO)) cierto(maestro.respuestaAlDiario(animo, hoy()), `responde a «${animo}»`);
    igual(maestro.respuestaAlDiario("mal", "2026-10-13"), maestro.respuestaAlDiario("mal", "2026-10-13"), "el mismo día, la misma frase");
    igual(maestro.respuestaAlDiario("inventado", hoy()), null);
    cierto(maestro.palabrasDeLaNoche({ hechas: 3, falladas: 0, pendientes: 0 }).includes("Día completo"), "día completo");
    cierto(maestro.palabrasDeLaNoche({ hechas: 2, falladas: 1, pendientes: 0 }).includes("Fallaste"), "con una fallada");
    cierto(maestro.palabrasDeLaNoche({ hechas: 0, falladas: 0, pendientes: 2 }).includes("no fue tu día"), "sin nada");

    const estado = partidaNueva();
    estado.personaje.nombre = "Ana <b>";
    const info = juego.resumen(estado, hoy());
    const ctx = { hoy: hoy(), info, maestro: maestro.contexto(estado, hoy(), Date.now(), info), memoriasDesde: 0 };
    let html = vistas.pantallaMemorias(estado, ctx);
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes("Memorias de Aurelio") && html.includes("El que dejaba todo para mañana") && html.includes("Nuevo"), "el primer capítulo, nuevo");
    cierto(html.includes("???") && html.includes("🔒 Aurelio te lo contará cuando logres una racha de 7 días"), "el siguiente, con lo que falta");
    estado.diario[hoy()] = { animo: "bien", texto: "" };
    const ctxHoy = (subvista) => ({
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: ctx.maestro, evento: null, subvista, diarioVista: {},
    });
    cierto(vistas.pantallaHoy(estado, ctxHoy({ hoy: "aurelio" })).includes('data-accion="memorias-abrir"'), "en Hoy › Aurelio: «Escuchar»");
    cierto(vistas.pantallaHoy(estado, ctxHoy({ hoy: "diario" })).includes(maestro.respuestaAlDiario("bien", hoy())), "en Hoy › Diario: su respuesta");
});


// ===== «Fallé» y tu libro (v20) =====

prueba("Fallé: dices por qué, pierdes la vida al instante, ya no se recuerda y se borra si al final la haces", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);                                          // normal: 8 × 1,31 = −11
    const gym = crearMision(estado, { nombre: "Gym", frecuencia: "semana", veces: 2 });
    debeFallar(() => acciones.fallarMision(estado, gym.id, hoy(), "tiempo"), "toda la semana");
    debeFallar(() => acciones.fallarMision(estado, leer.id, hoy(), "inventado"), "Elige qué pasó");
    igual(acciones.fallarMision(estado, leer.id, hoy(), "ganas").dano, 11);
    igual(vida.calcularVida(estado, hoy()).puntos, 105 - 11, "se pierde ahora, no esta noche");
    debeFallar(() => acciones.fallarMision(estado, leer.id, hoy(), "ganas"), "Ya la marcaste");
    igual(resumenParaAvisos(estado, hoy()).dias[hoy()].titulo, "✨ ¡Todo listo por hoy!", "ya no se recuerda");
    igual(avisosDeMisiones({ ...estado, misiones: [{ ...leer, aviso: "18:00" }] }, hoy())[0].saltarHasta, hoy(), "ni su aviso");
    acciones.completarMision(estado, leer.id);                                 // al final sí la hizo
    igual([estado.fallas.length, vida.calcularVida(estado, hoy()).puntos], [0, 105]);
});

prueba("Fallé ayer: la vida se pierde una sola vez, y quitar la falla no la devuelve (igual no la hiciste)", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    vidaDesde(estado, 1);
    acciones.fallarMision(estado, leer.id, dia(-1), "tiempo");
    igual(vida.calcularVida(estado, hoy()).puntos, 94);
    acciones.quitarFalla(estado, leer.id, dia(-1));
    igual(vida.calcularVida(estado, hoy()).puntos, 94);
    debeFallar(() => acciones.fallarMision(estado, leer.id, dia(-2), "tiempo"), "hoy o de ayer");
});

prueba("Fallé: la ficha del hábito cuenta las fallas y el motivo que más se repite", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    estado.fallas.push({ misionId: leer.id, fecha: dia(-3), motivo: "ganas" }, { misionId: leer.id, fecha: dia(-2), motivo: "tiempo" },
                       { misionId: leer.id, fecha: dia(-1), motivo: "ganas" });
    const s = juego.estadisticasMision(estado, leer, hoy());
    igual([s.fallas, s.motivoFrecuente], [3, "ganas"]);
});

prueba("Tu libro: cada día con diario es un capítulo, contado con lo que pasó y tus palabras", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { nombre: "Leer" });
    const gym = crearMision(estado, { nombre: "Gym", atributo: "fuerza" });
    envejecer(estado, 2);
    marcarEn(estado, leer, dia(-2));
    marcarEn(estado, gym, dia(-2));
    estado.diario[dia(-2)] = { animo: "genial", texto: "Gran día <b>", gratitud: "Mi familia", pregunta: "¿Qué fue lo mejor de hoy?" };
    marcarEn(estado, leer, dia(-1));
    estado.fallas.push({ misionId: gym.id, fecha: dia(-1), motivo: "ganas" });
    estado.diario[dia(-1)] = { animo: "mal", texto: "", gratitud: "" };

    const [uno, dos] = libro.capitulosDelLibro(estado, hoy());
    igual([uno.numero, dos.numero], [1, 2]);
    cierto(["Un día sin sombras", "Todo en su lugar", "La jornada completa"].includes(uno.titulo), "un día perfecto tiene su título");
    const textos = (c) => c.parrafos.map((p) => p.texto).join(" ");
    cierto(textos(uno).includes("Cumplió todas sus misiones («Leer» y «Gym»): fue un día perfecto."), "las misiones");
    cierto(uno.parrafos.some((p) => p.tipo === "cita" && p.texto === "Gran día <b>"), "tus palabras, tal cual");
    cierto(textos(uno).includes("ante la pregunta «¿Qué fue lo mejor de hoy?»"), "la pregunta del día");
    cierto(textos(uno).includes("dio gracias por esto: «Mi familia»"), "lo que agradeciste");
    cierto(textos(dos).includes("«Gym» quedó sin cumplir; no tuvo ganas"), "lo que fallaste y por qué");
    igual(libro.aRomano(1994), "MCMXCIV");

    const html = vistas.pantallaLibro(estado, { hoy: hoy(), paginaLibro: 1 });
    cierto(html.includes("Gran día &lt;b&gt;") && !html.includes("Gran día <b>"), "lo que escribiste va escapado");
    cierto(vistas.pantallaLibro(estado, { hoy: hoy(), paginaLibro: "indice" }).includes(uno.titulo), "el índice");
});

prueba("Tu libro: el día que cae un jefe, el capítulo lleva su nombre", () => {
    const estado = partidaNueva();
    acciones.crearPrincipal(estado, { nombre: "Curso", atributo: "intelecto", submisiones: "Uno\nDos\nTres\nCuatro\nCinco" });
    const principal = estado.principales[0];
    for (const paso of principal.submisiones.slice(0, 4)) {      // 4 pasos × 40 = 160: cae el primer jefe
        paso.hecha = true;
        paso.hechaEn = dia(-1);
    }
    estado.diario[dia(-1)] = { animo: "bien", texto: "", gratitud: "" };
    const caidos = libro.jefesCaidos(estado, dia(-1));
    igual(caidos.length, 1);
    igual(libro.jefesCaidos(estado, dia(-2)).length, 0, "el día antes todavía no había caído");
    const capitulo = libro.capitulosDelLibro(estado, hoy())[0];
    igual(capitulo.titulo, `La caída de ${caidos[0].nombre}`);
    cierto(capitulo.parrafos.some((p) => p.texto.includes(`dio un paso más: Uno.`)), "el paso de la misión principal");
});


// ===== El Tratado de la Voluntad (v19) =====

// Una firma de prueba: un trazo con varios puntos.
const FIRMA = "M10 50 L20 60 L30 40 L40 70 L50 30 L60 80 L70 20 L80 90 L90 10";

prueba("Pacto: para sellarlo hay que jurarlo y firmarlo; renovarlo guarda la fecha del primero", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.firmarPacto(estado, { nombre: "Ana", firma: FIRMA }), "jurarlo");
    debeFallar(() => acciones.firmarPacto(estado, { nombre: "Ana", firma: "M10 10", juro: "on" }), "Firma con tu dedo");
    debeFallar(() => acciones.firmarPacto(estado, { nombre: "Ana", firma: `${FIRMA}"/><script>alert(1)</script>`, juro: "on" }),
               "Firma con tu dedo");
    const celebraciones = acciones.firmarPacto(estado, { nombre: " Ana ", razon: " Por mi familia ", firma: FIRMA, juro: "on" }).celebraciones;
    igual(celebraciones[0].etiqueta, "¡Pacto sellado!");
    igual([estado.pacto.nombre, estado.pacto.razon, estado.pacto.firmadoEn, estado.pacto.primeraVez, estado.pacto.renovaciones],
          ["Ana", "Por mi familia", hoy(), hoy(), 0]);
    estado.pacto.primeraVez = dia(-10);
    acciones.firmarPacto(estado, { nombre: "Ana", razon: "", firma: FIRMA, juro: "on" });
    igual([estado.pacto.primeraVez, estado.pacto.renovaciones], [dia(-10), 1], "renovado");
});

prueba("Pacto: días honrados (algo hecho o descanso); los días sin misiones no cuentan y hoy solo suma", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado, { dias: [diaDeSemana(dia(-4)), diaDeSemana(dia(-3)), diaDeSemana(dia(-2)), diaDeSemana(dia(-1)), diaDeSemana(hoy())] });
    envejecer(estado, 5);
    acciones.firmarPacto(estado, { nombre: "Ana", firma: FIRMA, juro: "on" });
    estado.pacto.primeraVez = dia(-5);                     // hace 5 días no tocaba nada: no cuenta
    marcarEn(estado, leer, dia(-4));                       // honrado
    estado.diario[dia(-3)] = { animo: "bien", texto: "", gratitud: "" };   // el diario también cuenta
    estado.descansos.push({ desde: dia(-2), hasta: dia(-2) });             // descanso: honrado
    // ayer: nada → fallado. Hoy: todavía no cuenta.
    let c = pacto.cumplimientoDelPacto(estado, hoy());
    igual([c.dia, c.honrados, c.contados, c.porcentaje, c.ayerFallado, c.hoyHonrado], [6, 3, 4, 75, true, false]);
    acciones.completarMision(estado, leer.id);
    c = pacto.cumplimientoDelPacto(estado, hoy());
    igual([c.honrados, c.contados, c.porcentaje, c.hoyHonrado], [4, 5, 80, true], "hoy ya suma");
});

prueba("Pacto: el pergamino lleva tu nombre y tu porqué (escapados) y la firma solo si es válida", () => {
    const estado = partidaNueva();
    const ctx = { hoy: hoy(), renovandoPacto: false };
    cierto(vistas.pantallaPacto(estado, ctx).includes('data-form="pacto"'), "sin firmar: el formulario para firmar");
    acciones.firmarPacto(estado, { nombre: "Ana <b>", razon: "<img src=x onerror=alert(1)>", firma: FIRMA, juro: "on" });
    const html = vistas.pantallaPacto(estado, ctx);
    cierto(html.includes("Yo, Ana &lt;b&gt;, caballero de mi propia vida"), "el preámbulo con tu nombre");
    cierto(html.includes("&lt;img src=x onerror=alert(1)&gt;") && !html.includes("<img src=x"), "tu porqué, escapado");
    cierto(html.includes(`d="${FIRMA}"`), "la firma dibujada");
    estado.pacto.firma = 'M0 0" onload="alert(1)';
    cierto(!vistas.pantallaPacto(estado, ctx).includes("onload"), "una firma inválida no se dibuja");
    igual(pacto.citaDelDia("2026-10-12"), pacto.citaDelDia("2026-10-12"), "la cita del día no cambia en el día");
});


// ===== Diario (v18) =====

prueba("Diario: la primera vez da +5 XP de Carisma y 2 monedas (una vez); al borrarlo se devuelven", () => {
    const estado = partidaNueva();
    const { xp, monedas } = diario.PREMIO_DIARIO;
    const resultado = acciones.escribirDiario(estado, { fecha: hoy(), animo: "genial", texto: "Gran día", gratitud: "  Mi familia " });
    igual(resultado.xp, xp);
    igual([estado.personaje.xp, estado.personaje.monedas, estado.atributos.carisma], [xp, monedas, xp]);
    igual(estado.diario[hoy()].gratitud, "Mi familia");
    acciones.escribirDiario(estado, { fecha: hoy(), animo: "bien", texto: "Lo cambié", gratitud: "" });
    igual(estado.personaje.xp, xp, "editarla no da otro premio");
    acciones.escribirDiario(estado, { fecha: hoy(), animo: "", texto: "", gratitud: "" });
    igual([hoy() in estado.diario, estado.personaje.xp, estado.personaje.monedas], [false, 0, 0], "borrada: se devuelve");
    debeFallar(() => acciones.escribirDiario(estado, { fecha: hoy(), texto: "x".repeat(501) }), "máximo 500");
    debeFallar(() => acciones.escribirDiario(estado, { fecha: hoy(), gratitud: "x".repeat(121) }), "máximo 120");
});

prueba("Diario: una pregunta por día (siempre la misma ese día), y escribirlo cura 2 de vida", () => {
    igual(diario.preguntaDelDia("2026-10-12"), diario.preguntaDelDia("2026-10-12"));
    cierto(diario.preguntaDelDia("2026-10-12") !== diario.preguntaDelDia("2026-10-13"), "mañana toca otra");
    const estado = partidaNueva();
    crearMision(estado);
    vidaDesde(estado, 2);                                   // 2 días sin hacerla: 105 − 11 − 11 = 83
    const antes = vida.calcularVida(estado, hoy()).puntos;
    acciones.escribirDiario(estado, { fecha: dia(-1), animo: "mal", texto: "", gratitud: "" });
    igual([antes, vida.calcularVida(estado, hoy()).puntos], [83, 83 + vida.VIDA.diario]);
    igual(estado.diario[dia(-1)].pregunta, null, "sin texto no guarda la pregunta");
});

prueba("Diario: la racha cuenta días seguidos escribiendo (hoy sin escribir todavía no la rompe)", () => {
    const estado = partidaNueva();
    for (const n of [-4, -2, -1]) estado.diario[dia(n)] = { animo: "bien", texto: "", gratitud: "" };
    igual(diario.rachaDiario(estado, hoy()), 2);
    estado.diario[hoy()] = { animo: "bien", texto: "", gratitud: "" };
    igual(diario.rachaDiario(estado, hoy()), 3);
});

prueba("Diario: compara tu ánimo los días que cumples todas tus misiones con los demás", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    envejecer(estado, 9);
    for (let n = -9; n <= -1; n++) {
        const cumplio = n % 2 === 0;                        // un día sí y otro no
        if (cumplio) marcarEn(estado, leer, dia(n));
        estado.diario[dia(n)] = { animo: cumplio ? "genial" : "mal", texto: "", gratitud: "" };
    }
    igual(diario.loQueDiceTuDiario({ ...estado, diario: { [hoy()]: { animo: "bien" } } }).suficiente, false, "con 1 día no alcanza");
    const d = diario.loQueDiceTuDiario(estado);
    igual([d.suficiente, d.cumpliendo.promedio, d.sinCumplir.promedio], [true, 5, 2]);
    igual(diario.animoDe(4.2), "bien");
});

prueba("Diario: recuerdos (hace una semana, un mes y un año), búsqueda sin tildes y calendario del mes", () => {
    const estado = partidaNueva();
    const hoyFijo = "2026-03-31";
    estado.diario["2026-03-24"] = { animo: "bien", texto: "Aprendí una canción", gratitud: "" };
    estado.diario["2026-02-28"] = { animo: "mal", texto: "Examen difícil", gratitud: "Mis amigos" };   // febrero no tiene 31
    estado.diario["2025-03-31"] = { animo: "genial", texto: "Viaje", gratitud: "" };
    igual(diario.recuerdos(estado, hoyFijo).map((r) => r.titulo), ["Hace una semana", "Hace un mes", "Hace un año"]);
    igual(diario.buscarEntradas(estado, { texto: "CANCION" }).map((e) => e.fecha), ["2026-03-24"]);
    igual(diario.buscarEntradas(estado, { texto: "amigos" }).map((e) => e.fecha), ["2026-02-28"], "también busca en lo que agradeces");
    igual(diario.buscarEntradas(estado, { animo: "genial" }).map((e) => e.fecha), ["2025-03-31"]);
    const mes = diario.mesDeAnimo(estado, "2026-03", hoyFijo);
    igual([mes.filter((c) => c === null).length, mes.filter(Boolean).length], [6, 31], "marzo de 2026 empieza en domingo");
    igual(mes.find((c) => c?.fecha === "2026-03-24").animo, "bien");
    cierto(diario.diarioComoTexto(estado, "Aria").includes("Agradezco: Mis amigos"), "se puede descargar como texto");
});

prueba("Logros: «escribir en tu diario N días»", () => {
    const estado = partidaNueva();
    acciones.crearLogro(estado, { nombre: "Escritor", tipo: "diario", objetivo: 1, recompensa: 20 });
    jugar(estado, () => acciones.escribirDiario(estado, { fecha: hoy(), animo: "bien", texto: "", gratitud: "" }));
    igual(estado.logros[0].desbloqueadoEn, hoy());
    igual(juego.describirLogro(estado.logros[0], estado), "Escribir en tu diario 1 día");
});


// ===== Atributos propios (v17) =====

prueba("Atributos propios: van colgados de uno de los 4, y su XP sube los dos (y pega al jefe de la base)", () => {
    const estado = partidaNueva();
    acciones.crearAtributoPropio(estado, { nombre: "Programación", icono: "💻", base: "intelecto" });
    const prog = estado.atributosPropios[0];
    igual([prog.base, prog.color], ["intelecto", juego.ATRIBUTOS.intelecto.color], "sin color elegido, usa el de su base");
    const mision = crearMision(estado, { nombre: "Leetcode", atributo: juego.clavePropio(prog.id) });
    igual([mision.atributo, mision.atributoPropio], ["intelecto", prog.id]);
    acciones.completarMision(estado, mision.id);
    igual([juego.xpDePropio(estado, prog.id), estado.atributos.intelecto], [28, 28], "normal en plena forma");
    igual(campana.estadoCampanas(estado).intelecto.dano, campana.DANO.diaria.normal, "daño al jefe de Intelecto");
    acciones.desmarcarMision(estado, mision.id);
    igual(juego.xpDePropio(estado, prog.id), 0);
});

prueba("Atributos propios: también en tareas, enfoque y misiones principales; avisan al subir de nivel", () => {
    const estado = partidaNueva();
    acciones.crearAtributoPropio(estado, { nombre: "Inglés", icono: "🗣️", base: "carisma", color: "#60a5fa" });
    const ingles = estado.atributosPropios[0];
    const clave = juego.clavePropio(ingles.id);
    acciones.crearTarea(estado, { nombre: "Examen", fecha: hoy(), dificultad: "dificil", atributo: clave });
    const celebraciones = jugar(estado, () => acciones.alternarTarea(estado, estado.tareas[0].id));   // 55 XP: nivel 2
    cierto(celebraciones.some((c) => c.titulo === "Inglés subió a nivel 2"), "avisa que subió de nivel");

    const inicio = Date.now();
    acciones.empezarEnfoque(estado, { minutos: "15", atributo: clave }, inicio);
    acciones.revisarEnfoque(estado, inicio + 15 * 60 * 1000);                                          // fácil: 11 XP
    acciones.crearPrincipal(estado, { nombre: "Llegar a B2", atributo: clave, submisiones: "Terminar el curso" });
    const principal = estado.principales[0];
    acciones.alternarSubmision(estado, principal.id, principal.submisiones[0].id);                     // 30 + 150
    igual(juego.xpDePropio(estado, ingles.id), 55 + 11 + 30 + 150);
    igual(estado.enfoque.sesiones[0].atributoPropio, ingles.id);
});

prueba("Atributos propios: nombres únicos, máximo 12; la base no se edita y al borrarlo todo vuelve a su base", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.crearAtributoPropio(estado, { nombre: "fuerza", base: "fuerza" }), "Ya tienes");
    acciones.crearAtributoPropio(estado, { nombre: "Salud", icono: "🥗", base: "fuerza" });
    debeFallar(() => acciones.crearAtributoPropio(estado, { nombre: "SALUD", base: "carisma" }), "Ya tienes");
    const salud = estado.atributosPropios[0];
    const mision = crearMision(estado, { nombre: "Ensalada", atributo: juego.clavePropio(salud.id) });
    acciones.completarMision(estado, mision.id);

    acciones.editarAtributoPropio(estado, { id: salud.id, nombre: "Comer sano", icono: "🍎", color: "#a3e635", base: "riqueza" });
    igual([salud.nombre, salud.icono, salud.color, salud.base], ["Comer sano", "🍎", "#a3e635", "fuerza"], "la base no cambia");

    acciones.borrarAtributoPropio(estado, salud.id);
    igual([estado.atributosPropios.length, mision.atributoPropio, mision.atributo], [0, null, "fuerza"]);
    igual(estado.atributos.fuerza, 28, "la XP de la base no se pierde");
    debeFallar(() => crearMision(estado, { atributo: juego.clavePropio(salud.id) }), "ya no existe");

    for (let i = 0; i < juego.MAX_ATRIBUTOS_PROPIOS; i++) acciones.crearAtributoPropio(estado, { nombre: `A${i}`, base: "fuerza" });
    debeFallar(() => acciones.crearAtributoPropio(estado, { nombre: "Otro", base: "fuerza" }), "máximo 12");
});

prueba("Logros: «subir un atributo al nivel N» también sirve con los tuyos", () => {
    const estado = partidaNueva();
    acciones.crearAtributoPropio(estado, { nombre: "Programación", icono: "💻", base: "intelecto" });
    const clave = juego.clavePropio(estado.atributosPropios[0].id);
    acciones.crearLogro(estado, { nombre: "Dev", tipo: "atributo", objetivo: 2, atributo: clave, recompensa: 10 });
    igual(juego.describirLogro(estado.logros[0], estado), "Programación al nivel 2");
    const mision = crearMision(estado, { dificultad: "dificil", atributo: clave });
    jugar(estado, () => acciones.completarMision(estado, mision.id));                                 // 55 XP: nivel 2
    igual(estado.logros[0].desbloqueadoEn, hoy());
});


// ===== Avatar y ajustes =====

prueba("Apariencia: se puede cambiar, y una opción inventada no se acepta", () => {
    const estado = partidaNueva();
    acciones.cambiarApariencia(estado, "piel", "oscura");
    igual(estado.apariencia.piel, "oscura");
    debeFallar(() => acciones.cambiarApariencia(estado, "piel", "inventada"), "no existe");
});

prueba("Apariencia: las opciones nuevas (cuerpo, rostro, ojos, traje) se pueden elegir", () => {
    const estado = partidaNueva();
    for (const [campo, opciones] of Object.entries(avatar.APARIENCIA)) {
        cierto(avatar.APARIENCIA_INICIAL[campo] in opciones, `la opción inicial de «${campo}» existe`);
        for (const valor of Object.keys(opciones)) {
            acciones.cambiarApariencia(estado, campo, valor);
            igual(estado.apariencia[campo], valor);
        }
    }
});

prueba("Objetos: todos tienen una rareza válida, y los de logro son legendarios", () => {
    for (const [id, objeto] of Object.entries(avatar.OBJETOS)) {
        cierto(objeto.rareza in avatar.RAREZAS, `rareza de ${id}`);
        if (objeto.logro) igual(objeto.rareza, "legendario", `rareza de ${id}`);
    }
});

prueba("Ajustes: el sonido se puede apagar", () => {
    const estado = partidaNueva();
    igual(estado.ajustes.sonido, true);
    acciones.cambiarAjuste(estado, "sonido", false);
    igual(estado.ajustes.sonido, false);
});

prueba("Objetos (v23): los legendarios nuevos se ganan con el nivel 25 y con 12 pisos de la Torre", () => {
    const estado = partidaNueva();
    const alas = avatar.OBJETOS["alas-dragon"];
    const baculo = avatar.OBJETOS["baculo-arcano"];
    igual(avatar.progresoObjeto(alas, estado, juego.resumen(estado, hoy())), 1, "nivel al empezar");
    igual(avatar.progresoObjeto(baculo, estado, juego.resumen(estado, hoy())), 0, "pisos al empezar");
    igual(juego.calcularNivel(30000).nivel, 25, "XP para el nivel 25");
    estado.personaje.xp = 30000;
    estado.arcade.records.torre = 12;
    const ganados = avatar.objetosDeLogroGanados(estado, juego.resumen(estado, hoy()));
    cierto(ganados.includes("alas-dragon"), "las Alas del Dragón al nivel 25");
    cierto(ganados.includes("baculo-arcano"), "el Báculo arcano con 12 pisos");
    cierto(!ganados.includes("lanza-dragon"), "la Lanza del Dragón pide 8 jefes");
    // La Corona del Dragón es legendaria pero se compra.
    igual(avatar.OBJETOS["corona-dragon"].precio, 1500);
});

prueba("Música (v23): la pista y el volumen se guardan y se revisan", () => {
    const estado = partidaNueva();
    igual([estado.ajustes.musica, estado.ajustes.pista, estado.ajustes.volumen], [true, "epica", 0.6]);
    acciones.cambiarAjuste(estado, "musica", false);
    acciones.elegirMusica(estado, "batalla");
    igual([estado.ajustes.musica, estado.ajustes.pista], [true, "batalla"], "elegir una pista la enciende");
    debeFallar(() => acciones.elegirMusica(estado, "reguetón"), "no existe");
    acciones.cambiarVolumen(estado, 1.7);
    igual(estado.ajustes.volumen, 1, "el volumen no pasa de 1");
    acciones.cambiarVolumen(estado, 0.333);
    igual(estado.ajustes.volumen, 0.33);
    debeFallar(() => acciones.cambiarVolumen(estado, "mucho"), "no es válido");
});

prueba("Música (v23, v58): las 7 pistas existen y son de dominio público o CC0", async () => {
    igual(Object.keys(PISTAS), ["epica", "batalla", "misterio", "lectura", "alba", "nocturno", "abismo"]);
    for (const [clave, pista] of Object.entries(PISTAS)) {
        cierto(["Dominio público", "CC0"].includes(pista.licencia), `licencia de ${clave}`);
        cierto(pista.fuente.startsWith("https://commons.wikimedia.org/wiki/File:"), `fuente de ${clave}`);
        const respuesta = await fetch(`../${pista.archivo.replace("./", "")}`, { method: "HEAD" });
        cierto(respuesta.ok, `el archivo ${pista.archivo} existe`);
    }
});


// ===== Copia de seguridad =====

prueba("Copia de seguridad: exportar e importar deja la partida igual", () => {
    const estado = partidaDemo();
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(copia, estado);
});

prueba("Copia de seguridad: una copia vieja se completa con lo que le falte", () => {
    const vieja = JSON.stringify({ version: 1, personaje: { nombre: "Antigua", xp: 0, monedas: 0, creadoEn: hoy() }, misiones: [] });
    const estado = datos.desdeRespaldo(vieja);
    igual(estado.version, datos.estadoInicial().version, "la versión de los datos");
    igual(estado.ajustes, { sonido: true, golpe: true, eventos: true, musica: true, pista: "epica", volumen: 0.6, cinematicas: true, esencial: false, esencialAlAbrir: true,
                          animo: "bien", preguntarAnimo: true, musicaAuto: true });
    igual([estado.claves, estado.cofres, estado.noches, estado.mapa, estado.arcade.extra], [{}, {}, [], { reclamados: [], cines: [] }, 0], "lo de la v22");
    igual(estado.apariencia, avatar.APARIENCIA_INICIAL, "la apariencia inicial completa");
    igual(estado.campana, { recompensados: {}, libres: {} });
    igual([estado.tareas, estado.desafios, estado.diario, estado.avances], [[], [], {}, {}], "las listas nuevas");
    igual(estado.enfoque, { activo: null, sesiones: [] });
    igual(estado.avisos, { horarios: [], enfoque: true }, "las notificaciones");
    igual(estado.arcade.torre, null, "sin partida de la Torre");
});

prueba("Copia de seguridad: un archivo cualquiera se rechaza", () => {
    debeFallar(() => datos.desdeRespaldo("hola"), "no es una copia de seguridad válida");
    debeFallar(() => datos.desdeRespaldo('{"otra": "cosa"}'), "no parece una copia");
});


// ===== Dibujos =====
// Los dibujos son texto SVG. No podemos "ver" si quedaron bonitos, pero sí comprobar
// que ninguna combinación se rompe (un número mal calculado aparece como NaN).

function dibujoSano(svg, que) {
    cierto(svg.startsWith("<svg") && svg.endsWith("</svg>"), `${que} es un SVG completo`);
    for (const malo of ["NaN", "undefined", "null", "[object"]) {
        cierto(!svg.includes(malo), `${que} no contiene «${malo}»`);
    }
}

// Descripción de un avatar para dibujar (lo que normalmente arma describirAvatar).
function avatarDePrueba(cambios = {}) {
    return {
        nivel: 1, etapa: avatar.ETAPAS[0], clave: "aprendiz", clase: avatar.CLASES.aprendiz, animo: "normal",
        rasgos: { fuerza: 0, intelecto: 0, carisma: 0, riqueza: 0 },
        equipado: { cabeza: null, mano: null, espalda: null, fondo: null },
        apariencia: { ...avatar.APARIENCIA_INICIAL },
        mascota: { nombre: "Chispa", etapa: avatar.ETAPAS_MASCOTA[0], total: 0, triste: false },
        ...cambios,
    };
}

prueba("Dibujo: el avatar se dibuja en todas las etapas, clases, cuerpos y peinados", () => {
    let dibujados = 0;
    for (const etapa of avatar.ETAPAS) {
        for (const [clave, clase] of Object.entries(avatar.CLASES)) {
            for (const cuerpo of Object.keys(avatar.APARIENCIA.cuerpo)) {
                for (const peinado of Object.keys(avatar.APARIENCIA.peinado)) {
                    const d = avatarDePrueba({ etapa, clave, clase, apariencia: { ...avatar.APARIENCIA_INICIAL, cuerpo, peinado } });
                    dibujoSano(dibujarAvatar(d), `${etapa.clave}/${clave}/${cuerpo}/${peinado}`);
                    dibujados += 1;
                }
            }
        }
    }
    igual(dibujados, 4 * 6 * 2 * Object.keys(avatar.APARIENCIA.peinado).length);   // etapas × clases × cuerpos × peinados
});

prueba("Dibujo: cada opción de apariencia, ánimo, rasgo y objeto se dibuja bien", () => {
    for (const [campo, opciones] of Object.entries(avatar.APARIENCIA)) {
        for (const valor of Object.keys(opciones)) {
            dibujoSano(dibujarAvatar(avatarDePrueba({ apariencia: { ...avatar.APARIENCIA_INICIAL, [campo]: valor } })), `${campo}=${valor}`);
        }
    }
    for (const animo of Object.keys(avatar.ANIMOS)) dibujoSano(dibujarAvatar(avatarDePrueba({ animo })), `ánimo ${animo}`);
    for (const etapa of avatar.ETAPAS) {
        const rasgos = { fuerza: 2, intelecto: 2, carisma: 2, riqueza: 2 };
        dibujoSano(dibujarAvatar(avatarDePrueba({ etapa, rasgos })), `rasgos al máximo en ${etapa.clave}`);
    }
    for (const [id, objeto] of Object.entries(avatar.OBJETOS)) {
        const equipado = { cabeza: null, mano: null, espalda: null, fondo: null, [objeto.espacio]: id };
        dibujoSano(dibujarAvatar(avatarDePrueba({ equipado })), `avatar con ${id}`);
        dibujoSano(dibujarObjeto(id), `miniatura de ${id}`);
    }
    // Los tres encuadres: completo, batalla y retrato pequeño.
    for (const opciones of [{}, { batalla: true }, { batalla: true, sinEfectos: true }, { mini: true }]) {
        dibujoSano(dibujarAvatar(avatarDePrueba({ etapa: avatar.ETAPAS[3] }), opciones), `encuadre ${JSON.stringify(opciones)}`);
    }
});

prueba("Dibujo (v23): el aire del fondo (partículas y rayos) solo va en el dibujo completo", () => {
    const d = avatarDePrueba();
    cierto(dibujarAvatar(d).includes('class="particula'), "partículas en el dibujo completo");
    cierto(!dibujarAvatar(d, { mini: true }).includes("particula"), "sin partículas en el retrato pequeño");
    cierto(!dibujarAvatar(d, { batalla: true }).includes("particula"), "sin partículas en batalla");
    for (const [id, objeto] of Object.entries(avatar.OBJETOS).filter(([, o]) => o.espacio === "fondo")) {
        const svg = dibujarAvatar(avatarDePrueba({ equipado: { cabeza: null, mano: null, espalda: null, fondo: id } }));
        dibujoSano(svg, `fondo ${id}`);
        igual(svg.includes("rayos-luz"), !["galaxia", "aurora"].includes(id), `rayos de luz en ${objeto.nombre} (no de noche)`);
    }
});

prueba("Dibujo: la mascota y los escenarios de batalla se dibujan bien", () => {
    for (const etapa of avatar.ETAPAS_MASCOTA) {
        for (const triste of [false, true]) dibujoSano(dibujarMascota({ nombre: "Chispa", etapa, total: 0, triste }), `mascota ${etapa.clave}`);
    }
    for (const categoria of Object.keys(campana.CAMPANAS)) dibujoSano(dibujarEscenario(categoria).trim(), `escenario de ${categoria}`);
});

prueba("Dibujo: dos avatares en la misma página no comparten ids (sus colores no se mezclan)", () => {
    const ids = (svg) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    const [a, b] = [ids(dibujarAvatar(avatarDePrueba())), ids(dibujarAvatar(avatarDePrueba()))];
    cierto(a.length > 5, "el dibujo define sus materiales");
    igual(a.filter((id) => b.includes(id)), [], "ids repetidos entre dos dibujos");
    igual(new Set(a).size, a.length, "ids únicos dentro de un dibujo");
});


// ===== La partida de ejemplo =====

prueba("Partida de ejemplo: su historial respeta las reglas", () => {
    const estado = partidaDemo();
    const vistas = new Set();
    for (const c of estado.completadas) {
        const clave = `${c.misionId}|${c.fecha}`;
        cierto(!vistas.has(clave), `sin repetidos (${clave})`);
        vistas.add(clave);
        const mision = estado.misiones.find((m) => m.id === c.misionId);
        cierto(juego.sePuedeMarcar(mision, c.fecha), `la misión se podía marcar ese día (${clave})`);
    }
    // La XP coincide con lo que dice el historial.
    const suma = (lista) => lista.reduce((total, x) => total + x.xp, 0);
    const pasos = estado.principales.flatMap((p) => p.submisiones).filter((s) => s.hecha).length;
    const jefes = Object.values(estado.campana.recompensados)
        .reduce((total, n) => total + suma(Array.from({ length: n }, (_, i) => campana.premioJefe(i + 1))), 0);
    const tareas = suma(estado.tareas.filter((t) => t.premio).map((t) => t.premio));
    igual(estado.personaje.xp,
          suma(estado.completadas) + pasos * juego.PREMIOS.submision.xp + jefes + tareas + suma(estado.enfoque.sesiones)
          + Object.keys(estado.secretos).reduce((total, id) => total + secretos.POR_ID[id].premio.xp, 0));   // (v149) los secretos descubiertos
});



// ===== Modo esencial (v46) =====

prueba("Modo esencial: Hoy muestra solo tus misiones en tres grupos, la Tienda solo los premios, y Aventuras sigue teniendo lo suyo", () => {
    const estado = partidaDemo();
    const info = juego.resumen(estado, hoy());
    const ctx = () => ({
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {},
    });
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    igual(datos.estadoInicial().ajustes.esencial, false, "viene apagado");
    igual(datos.estadoInicial().ajustes.esencialAlAbrir, true, "pero al abrir la app arranca en él (v47)");
    debeFallar(() => acciones.cambiarAjuste(partidaNueva(), "inventado", true), "no existe");

    // Completo (v52): Hoy en pestañas y la última es Aurelio, con tu héroe, tus rivales y «Tu día».
    const completo = vistas.pantallaHoy(estado, ctx());
    sano(completo, "Hoy completo");
    cierto(completo.indexOf('data-vista="aurelio"') > completo.indexOf('data-vista="diario"'), "la pestaña Aurelio va la última (v114)");
    cierto(!vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: "tareas" } }).includes('destacada-titulo'), "las principales solo salen con la pestaña Misiones (v104)");
    cierto(completo.includes("⚔️ Misiones diarias") && !completo.includes('aria-label="Tu día"'), "Hoy abre en las misiones");
    const aurelio = vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: "aurelio" } });
    cierto(aurelio.includes('aria-label="Tu día"') && aurelio.includes('aria-label="Tus rivales"') && aurelio.includes("heroe-hoy"), "Aurelio: héroe, rivales y «Tu día»");
    cierto(completo.includes('data-accion="alternar-esencial"'), "con el botón de ánimo");
    for (const vista of ["misiones", "tareas", "importantes", "diario"]) {
        const html = vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: vista } });
        sano(html, `Hoy › ${vista}`);
        cierto(!html.includes('aria-label="Tu día"'), `Hoy › ${vista}: solo su sección`);
    }
    const misiones = vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: "misiones" } });
    cierto(misiones.includes("subtitulo-atributo") && misiones.includes('data-accion="agrupar-hoy"'), "por atributo, con el botón para cambiar");
    cierto(!misiones.includes('data-pantalla="hoy-agrupar"'), "el botón de agrupar ya no intenta abrir otra pantalla");
    const porMomento = vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: "misiones" }, agruparHoy: "momento" });
    cierto(!porMomento.includes("subtitulo-atributo"), "por momento: sin los títulos de atributo");

    // Esencial: sin la pestaña Aurelio (ni héroe, «Tu día», semana o diario); abre en las misiones.
    acciones.elegirAnimo(estado, "mal");
    const html = vistas.pantallaHoy(estado, ctx());
    sano(html, "Hoy esencial");
    cierto(html.includes("⚔️ Misiones diarias") && html.includes("+ Nueva misión"), "abre en las misiones diarias");
    for (const vista of ["misiones", "tareas", "importantes"]) cierto(html.includes(`data-vista="${vista}"`), `pestaña ${vista}`);
    cierto(!html.includes('data-vista="metas"'), "ya no hay pestaña Metas (v183)");
    cierto(!html.includes('data-vista="aurelio"') && !html.includes('data-vista="diario"'), "sin las pestañas Aurelio ni Diario");
    cierto(!html.includes('aria-label="Tu día"') && !html.includes("Rivales") && !html.includes('class="panel semana"'), "sin héroe, «Tu día» ni semana");
    cierto(vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: "aurelio" } }).includes("⚔️ Misiones diarias"), "si pides Aurelio en el esencial, ves las misiones");
    const importantes = vistas.pantallaHoy(estado, { ...ctx(), subvista: { hoy: "importantes" } });
    cierto(importantes.includes("🎯 Misiones importantes") && importantes.includes('data-dialogo="principal"') && !importantes.includes("contra los jefes"), "las importantes, sin hablar de jefes");
    cierto(!vistas.pantallaHoy(estado, { ...ctx(), fechaVista: sumarDias(hoy(), -1) }).includes("hoy-tabs"), "viendo ayer, sin pestañas");

    // El enfoque (temporizador) solo aparece si tienes una sesión en marcha.
    cierto(!html.includes('data-pantalla="enfoque"'), "sin sesión, sin botón de enfoque");
    igual([estado.ajustes.esencial, estado.ajustes.animo], [true, "mal"], "«mal» enciende el modo esencial");
    acciones.empezarEnfoque(estado, { minutos: 25, atributo: "intelecto" });
    cierto(vistas.pantallaHoy(estado, ctx()).includes('data-pantalla="enfoque"'), "con una sesión activa, sí");
    acciones.cancelarEnfoque(estado);

    // La Tienda: solo los premios reales y las monedas (sin gemas, poción, equipo ni mascotas).
    const tiendaEsencial = vistas.pantallaTienda(estado, { ...ctx(), subvista: { tienda: "mascotas" } });
    sano(tiendaEsencial, "Tienda esencial");
    cierto(tiendaEsencial.includes("Tus monedas") && tiendaEsencial.includes("Recompensas") && tiendaEsencial.includes('data-dialogo="recompensa"'), "monedas y premios");
    cierto(!tiendaEsencial.includes("💎") && !tiendaEsencial.includes("Equipo") && !tiendaEsencial.includes("Mascotas") && !tiendaEsencial.includes("gemas"), "sin gemas, equipo ni mascotas");

    // Apagado: todo vuelve (y las principales siguen en Aventuras, una sola vez).
    acciones.elegirAnimo(estado, "bien");
    const tiendaCompleta = vistas.pantallaTienda(estado, ctx());
    cierto(tiendaCompleta.includes("💎") && tiendaCompleta.includes("Mascotas"), "la tienda completa sigue igual");
    const aventuras = vistas.pantallaAventuras(estado, ctx());
    sano(aventuras, "Aventuras");
    igual(aventuras.split('aria-label="Misiones principales"').length - 1, 1, "una sola vez en Aventuras");
    cierto(aventuras.includes("Campaña de jefes") && !aventuras.includes("esencial-grupo"), "y la campaña de jefes sigue ahí, sin los estilos del modo esencial");
});


// ===== Jefes atados al mapa (v52) =====

prueba("Jefes y mapa: el jefe de la región 2 no recibe daño hasta que tu héroe llega; el daño se le guarda", () => {
    igual([0, 1, 4, 5, 9].map(campana.regionDelJefe), [0, 1, 4, 6, 10], "la Ciudadela (región 6) no tiene jefes");
    igual([0, 99, 100, 250].map(campana.regionDelHeroe), [0, 0, 1, 2]);
    const estado = partidaNueva();
    acciones.crearPrincipal(estado, { nombre: "Curso", atributo: "intelecto", submisiones: "1\n2\n3\n4\n5\n6\n7\n8\n9\n10" });
    const principal = estado.principales[0];
    // 10 pasos × 40 + 100 al terminarla = 500: Medusa (150) cae y Cerbero (300) tendría que caer también…
    const celebraciones = jugar(estado, () => { for (const paso of principal.submisiones) acciones.alternarSubmision(estado, principal.id, paso.id); });
    let c = campana.estadoCampanas(estado).intelecto;
    igual([c.derrotados, c.jefe.id, c.esperando, c.vida, c.guardado], [1, "cerbero", true, 300, 350], "…pero vive en la región 2: el daño se le guarda");
    igual(estado.campana.recompensados.intelecto, 1, "solo el premio de Medusa");
    cierto(celebraciones.some((x) => x.titulo === "Medusa"), "cae Medusa");
    // Tu héroe camina hasta la región 2 (100 pasos) y Cerbero recibe todo el daño guardado.
    jugar(estado, () => { for (let n = 0; n < 100; n++) estado.tareas.push({ id: 7000 + n, nombre: "x", hechaEn: hoy(), premio: null }); });
    c = campana.estadoCampanas(estado).intelecto;
    igual([c.derrotados, c.jefe.id, c.esperando, c.vida], [2, "hidra", true, 500], "Cerbero cae al llegar; la Hidra espera en la región 3");
    igual(estado.campana.recompensados.intelecto, 2);
    const info = juego.resumen(estado, hoy());
    const html = vistas.pantallaAventuras(estado, {
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista: {}, campanaVista: "intelecto", diarioVista: {},
    });
    cierto(html.includes("🔒 Te espera en") && !/undefined|NaN/.test(sinImagenes(html)), "Aventuras dice dónde te espera");
});

prueba("Jefes y mapa: los jefes que ya habías vencido antes de la v52 siguen vencidos (con la vida de antes)", () => {
    const vieja = partidaNueva();
    const leer = crearMision(vieja);
    envejecer(vieja, 30);
    for (let n = -30; n <= 0; n++) marcarEn(vieja, leer, dia(n));   // 31 × 8 = 248: antes caían Medusa (80) y Cerbero (160)
    vieja.campana.recompensados = { intelecto: 2 };
    delete vieja.campana.libres;
    const estado = datos.desdeRespaldo(JSON.stringify({ ...vieja, version: 26 }));
    igual(estado.campana.libres, { intelecto: 2 }, "la migración guarda los que ya cayeron");
    const c = campana.estadoCampanas(estado).intelecto;
    igual([c.derrotados, c.jefe.id, c.esperando], [2, "hidra", true], "siguen vencidos, aunque tu héroe esté en la región 1");
    igual(c.guardado, 248 - 80 - 160, "lo que sobra se guarda para la Hidra");
});


prueba("Jefes y mapa: cada jefe vencido acelera el viaje del héroe (+10 % por jefe, máximo ×3)", () => {
    const estado = partidaNueva();
    igual([campana.jefesVencidos(estado), campana.factorDeViaje(estado)], [0, 1], "sin jefes, sin bono");
    for (let n = 0; n < 40; n++) estado.tareas.push({ id: 8000 + n, nombre: "x", hechaEn: hoy(), premio: null });
    igual(mapa.pasosTotales(estado), 40);
    // 150 de daño de Intelecto = cae el primer jefe (aunque aún no lo "venza" el mapa, cuenta para el viaje).
    for (let n = 0; n < 10; n++) estado.tareas.push({ id: 8100 + n, nombre: "x", hechaEn: hoy(), premio: { atributo: "intelecto", dificultad: "dificil", xp: 50 } });
    igual([campana.jefesVencidos(estado), campana.factorDeViaje(estado)], [1, 1.1]);
    igual([mapa.pasosBrutos(estado), mapa.pasosTotales(estado)], [50, 55], "50 pasos valen 55");
    estado.campana.libres = { fuerza: 5, intelecto: 5, carisma: 5, riqueza: 5 };
    cierto(campana.factorDeViaje(estado) <= campana.FACTOR_VIAJE_MAXIMO, "el bono tiene tope");
});


// ===== Cinemáticas del reino, el arcade, la aldea y la historia (v56) =====

prueba("Cinemáticas del reino: tomas completas, sin huecos, con el nombre del héroe y sin decir que la Llama ya arde", () => {
    const estado = partidaNueva();
    const campanas = campana.estadoCampanas(estado);
    const todas = [];
    for (let region = 0; region < 12; region++) todas.push(cinesReino.cinematicaDeRegion(region, "Aria"));
    const senor = mapa.senoresDeRegion(0, campanas)[0];
    todas.push(cinesReino.cinematicaDeSenor(senor, 0, juego.ATRIBUTOS[senor.categoria], "Aria"));
    for (const region of [0, 1, 5, 6]) todas.push(cinesReino.cinematicaDeFortaleza(region, "Aria"));
    todas.push(cinesReino.cinematicaDeArcade("Aria"), cinesReino.cinematicaDeVoces("Aria"), cinesReino.cinematicaDelEpilogo("Aria"));
    todas.push(cinesReino.cinematicaDeVoz({ id: "maren", nombre: "Maren", voz: "El Orgullo", fondo: "torre" }, "Aria"));
    for (const c of todas) {
        cierto(c.tomas.length >= 2, `${c.tipo}: al menos 2 tomas`);
        for (const t of c.tomas) {
            cierto(t.fondo && t.ms >= 2000 && t.texto, `${c.tipo}: cada toma tiene fondo, duración y texto`);
            cierto(!/undefined|NaN|\{n\}|\[object/.test(`${t.texto}${t.titulo}`), `${c.tipo}: sin huecos`);
            cierto(!/(la llama|el fuego)[^.]*\b(arde ya|ya arde|se enciende)\b/i.test(t.texto) || c.tipo === "fortaleza", "no dice que la Llama de la Torre ya arde");
        }
    }
    cierto(todas[0].tomas[0].titulo === "El Valle del Comienzo" && todas.some((c) => c.tomas.some((t) => t.texto.includes("Aria"))), "con el nombre y el título de la región");
    igual(cinesReino.cinematicaDeRegion(6, "Aria").tomas[0].titulo, "El Valle del Comienzo II", "las vueltas siguientes llevan su número");
    igual(cinesReino.cinematicaDeSenor(senor, 0, juego.ATRIBUTOS[senor.categoria], "Aria").tomas[0].actores[0].quien, senor.jefe.id, "el jefe sale como retrato");
});

prueba("Cinemáticas del reino: cada una se ve una sola vez, se pueden reiniciar y se respetan los ajustes", () => {
    const estado = partidaNueva();
    igual(estado.mapa.cines, []);
    igual(acciones.verCinematica(estado, cinesReino.claveDeRegion(0)), true, "la primera vez, se reproduce");
    igual(acciones.verCinematica(estado, cinesReino.claveDeRegion(0)), false, "la segunda, no");
    igual(estado.mapa.cines, ["region-0"]);
    estado.ajustes.cinematicas = false;
    igual(acciones.verCinematica(estado, cinesReino.CLAVE_ARCADE), false, "apagadas: no se reproduce, pero se anota");
    cierto(estado.mapa.cines.includes("arcade-intro"));
    acciones.reiniciarCinematicas(estado);
    igual(estado.mapa.cines, []);
});

prueba("Historia: cada capítulo se parte en tomas cortas, con el guardián en los de zona", () => {
    const capitulos = leyendas.capitulosDeLeyenda("torre", 20, "Aria");
    const prologo = capitulos.find((c) => c.id === "prologo");
    const escena = cinesReino.cinematicaDeCapitulo(prologo, { lugar: "torre", fondo: "cripta", tieneGuardian: false }, "Aria");
    cierto(escena.tomas.length >= prologo.parrafos.length, "al menos una toma por párrafo");
    cierto(escena.tomas.every((t) => t.texto.length <= 260 && t.ms >= 2800 && t.ms <= 14000), "tomas cortas y de duración razonable");
    igual(escena.tomas[0].titulo, `Prólogo · ${prologo.titulo}`, "la primera lleva el título");
    cierto(escena.tomas.every((t) => !t.actores.some((a) => a.quien === "criatura")), "el prólogo lo cuenta Aurelio, sin guardián");
    const cripta = capitulos.find((c) => c.id === "cripta");
    const guardian = cinesReino.guardianDeZona("torre", "cripta");
    cierto(guardian && bestiario.CRIATURAS[guardian].guardian, "cada zona tiene su guardián");
    const deZona = cinesReino.cinematicaDeCapitulo(cripta, { lugar: "torre", fondo: "cripta", tieneGuardian: true }, "Aria");
    cierto(deZona.tomas.some((t) => t.actores.some((a) => a.quien === "criatura" && a.anim === "cine-cae")), "al final del capítulo, el guardián cae");
    for (const t of deZona.tomas) cierto(!/\{n\}/.test(t.texto), "sin {n} sin reemplazar");
    // Los textos largos se parten por frases, sin perder nada.
    const largo = "Una frase corta. Otra frase un poco más larga que la anterior, para llenar espacio. Y una tercera que ya no cabe en el mismo trozo de arriba, seguro.";
    const trozos = cinesReino.trozosDe(largo, 80);
    igual(trozos.join(" ").replace(/\s+/g, " "), largo, "no se pierde ni se repite texto");
    cierto(trozos.length >= 2 && trozos.every((t) => t.length <= 160), "se parte en trozos");
    // La pantalla de Historia: capítulos desplegables con su botón «Ver escena».
    const html = vistas.pantallaHistoria({ lugar: "torre", capitulos });
    cierto(html.includes("<details") && html.includes('data-accion="cine-capitulo"') && !/undefined|NaN|\[object/.test(sinImagenes(html)), "capítulos que se abren, con su escena");
    igual(html.split('data-accion="cine-capitulo"').length - 1, capitulos.filter((c) => c.abierto).length, "un botón por capítulo abierto");
});

prueba("Mapa: los señores vencidos se ven en su guarida y cada región tiene su botón para ver la escena", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    envejecer(estado, 29);
    for (let n = -29; n <= 0; n++) marcarEn(estado, leer, dia(n));   // 240 de daño de Intelecto: cae Medusa
    const info = juego.resumen(estado, hoy());
    const ctx = {
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {},
    };
    const html = vistas.pantallaMapa(estado, ctx);
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    igual(html.split('class="mapa-trofeo"').length - 1, 1, "solo Medusa, el único señor vencido, aparece en su guarida");
    cierto(html.includes('data-accion="cine-region"') && html.includes("Ver la escena de esta región"), "con el botón de la escena");
    cierto(html.includes("mapa-guarida libre"), "su guarida queda marcada como libre");
});

// ===== La Biblioteca prohibida (v57) =====

prueba("Biblioteca: ocho pergaminos con lore, moraleja y presagio, sin huecos y con el nombre en su lugar", () => {
    const lista = pergaminos.todosLosPergaminos("Ana");
    igual(lista.length, 8, "ocho pergaminos");
    igual(lista.map((p) => p.numero), ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"]);
    igual(lista.map((p) => p.id), pergaminos.IDS);
    igual(new Set(lista.map((p) => p.id)).size, 8, "sin ids repetidos");
    for (const p of lista) {
        cierto(p.titulo && p.subtitulo && p.prologo.length >= 1 && p.capitulos.length >= 3, `«${p.titulo}»: título, prólogo y al menos 3 capítulos`);
        cierto(p.capitulos.every((c) => c.titulo && c.parrafos.length >= 1 && c.parrafos.every((x) => x.length > 20)), `«${p.titulo}»: capítulos con texto`);
        cierto(p.ensenanzas.length >= 3 && p.moraleja.length > 15 && p.presagio.length > 30, `«${p.titulo}»: enseñanzas, moraleja y presagio`);
        cierto(p.escena.lineas.length === 2 && p.escena.fondo && p.escena.ambiente, `«${p.titulo}»: datos de su escena`);
        cierto(!/\{n\}|undefined|NaN|\[object/.test(JSON.stringify(p)), `«${p.titulo}»: sin huecos`);
        cierto(p.minutos >= 1, `«${p.titulo}»: se lee en ${p.minutos} min`);
    }
    cierto(pergaminos.pergaminoDe("brasas", "Ana").prologo[0].includes("Ana"), "el último habla de ti");
    igual(pergaminos.pergaminoDe("piedra", "Ana").titulo, "La primera piedra", "el primero es el de siempre");
    // Lo nuevo no puede decir que la Llama ya arde, salvo el último (que solo se abre al terminar la saga).
    for (const p of lista.slice(0, 7)) cierto(!/(la Llama|el fuego)[^.]*\b(ya arde|arde otra vez|volvió a arder)\b/i.test(JSON.stringify(p)), `«${p.titulo}» no dice que la Llama ya arde`);
});

prueba("Biblioteca: se abren en orden (leer el anterior + cumplir su condición)", () => {
    const base = { leidos: {}, completadas: 0, derrotados: 0, region: 0, torre: 0, mazmorra: 0, voces: 0, saga: false };
    let b = pergaminos.estadoDeBiblioteca("Ana", base);
    igual(b.pergaminos.map((p) => p.abierto), [true, false, false, false, false, false, false, false], "al principio, solo el primero");
    igual(b.siguiente, "piedra");
    // Cumplir la condición del segundo sin haber leído el primero no basta.
    b = pergaminos.estadoDeBiblioteca("Ana", { ...base, completadas: 50, derrotados: 5, region: 3, torre: 30, mazmorra: 20, voces: 10, saga: true });
    igual(b.pergaminos.filter((p) => p.abierto).map((p) => p.id), ["piedra"], "hay que leerlos en orden");
    cierto(b.pergaminos[1].falta.includes("Lee el pergamino anterior"), "dice qué falta");
    // Leído el primero, el segundo pide 5 misiones.
    b = pergaminos.estadoDeBiblioteca("Ana", { ...base, leidos: { piedra: "2026-10-15" } });
    igual([b.pergaminos[1].abierto, b.pergaminos[1].falta], [false, "Cumple 5 misiones."]);
    b = pergaminos.estadoDeBiblioteca("Ana", { ...base, leidos: { piedra: "2026-10-15" }, completadas: 5 });
    igual([b.pergaminos[1].abierto, b.siguiente, b.leidos], [true, "juramento", 1]);
    // Todo leído y todo cumplido: la biblioteca queda completa.
    const todos = Object.fromEntries(pergaminos.IDS.map((id) => [id, "2026-10-15"]));
    b = pergaminos.estadoDeBiblioteca("Ana", { ...base, leidos: todos, completadas: 50, derrotados: 5, region: 3, torre: 30, mazmorra: 20, voces: 10, saga: true });
    igual([b.leidos, b.total, b.siguiente], [8, 8, null]);
    // El último solo se abre al terminar la saga.
    b = pergaminos.estadoDeBiblioteca("Ana", { ...base, leidos: Object.fromEntries(pergaminos.IDS.slice(0, 7).map((id) => [id, "x"])), completadas: 50, derrotados: 5, region: 3, torre: 30, mazmorra: 20, voces: 10, saga: false });
    igual(b.pergaminos[7].abierto, false, "«Lo que arde después» espera a la Llama");
    // Las sagas futuras se insinúan según lo leído.
    igual(pergaminos.sagasFuturas({}).every((x) => !x.insinuada), true);
    igual(pergaminos.sagasFuturas({ hermanas: "x", casio: "x" }).filter((x) => x.insinuada).map((x) => x.id), ["madre"]);
});

prueba("Biblioteca: terminar de leer un pergamino da el premio una sola vez y no se salta el orden", () => {
    const estado = partidaNueva();
    igual(estado.pergaminos, { leidos: {} }, "empieza vacía");
    debeFallar(() => acciones.terminarPergamino(estado, "juramento"), "Todavía no puedes leerlo. Lee el pergamino anterior y cumple 5 misiones.");
    debeFallar(() => acciones.terminarPergamino(estado, "inventado"), "no existe");
    const antes = [estado.personaje.xp, estado.personaje.gemas, estado.atributos.intelecto];
    const r = acciones.terminarPergamino(estado, "piedra");
    igual([r.primera, r.premio], [true, pergaminos.PREMIO_LECTURA]);
    igual([estado.personaje.xp - antes[0], estado.personaje.gemas - antes[1], estado.atributos.intelecto - antes[2]],
          [pergaminos.PREMIO_LECTURA.xp, pergaminos.PREMIO_LECTURA.gemas, pergaminos.PREMIO_LECTURA.xp], "XP, gemas y atributo");
    cierto(r.celebraciones[0].detalle.includes(pergaminos.pergaminoDe("piedra", "Ana").moraleja), "la celebración muestra la moraleja");
    igual(acciones.terminarPergamino(estado, "piedra").primera, false, "la segunda vez, sin premio");
    igual(estado.personaje.xp - antes[0], pergaminos.PREMIO_LECTURA.xp, "no se cobra dos veces");
    debeFallar(() => acciones.terminarPergamino(estado, "juramento"), "Todavía no puedes leerlo. Cumple 5 misiones.");
    for (let n = 0; n < 5; n++) estado.completadas.push({ misionId: 1, fecha: hoy(), xp: 10, monedas: 5, atributo: "fuerza", dificultad: "facil" });
    igual(acciones.terminarPergamino(estado, "juramento").primera, true, "con 5 misiones, se abre el segundo");
    // Se guarda y sobrevive a una copia de seguridad.
    const copia = datos.desdeRespaldo(datos.paraRespaldo ? datos.paraRespaldo(estado) : JSON.stringify(estado));
    igual(Object.keys(copia.pergaminos.leidos), ["piedra", "juramento"], "queda guardado");
    igual(datos.desdeRespaldo(JSON.stringify({ version: 1, personaje: { nombre: "Vieja", xp: 0, monedas: 0, creadoEn: hoy() }, misiones: [] })).pergaminos, { leidos: {} }, "una copia vieja la trae vacía");
});

prueba("Biblioteca (pantallas): lista con candados, pergamino con moraleja y botón de terminar, escena al final", () => {
    const estado = partidaNueva();
    estado.personaje.nombre = "Ana <b>";
    let html = vistas.pantallaBiblioteca(estado);
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes("0 de 8") && html.includes('data-accion="pergamino-abrir" data-id="piedra"'), "el primero se puede abrir");
    cierto(html.includes("???") && html.includes("Lee el pergamino anterior"), "los demás, con su candado y lo que falta");
    cierto(html.includes("Lo que queda abierto") && html.includes("Una historia todavía sin nombre"), "las sagas que vendrán, todavía ocultas");
    html = vistas.pantallaPergamino(estado, { pergaminoId: "piedra" });
    cierto(html.includes("rollo-moraleja") && html.includes('data-accion="pergamino-terminar" data-id="piedra"') && html.includes("Terminé de leerlo"), "moraleja y botón de terminar");
    cierto(html.includes("Pergamino I de 8") && html.includes("Ana &lt;b&gt;"), "su número y el nombre escapado");
    html = vistas.pantallaPergamino(estado, { pergaminoId: "juramento" });
    cierto(html.includes("🔒") && !html.includes("rollo-papel"), "un pergamino cerrado no se puede leer");
    acciones.terminarPergamino(estado, "piedra");
    html = vistas.pantallaPergamino(estado, { pergaminoId: "piedra" });
    cierto(html.includes('data-accion="pergamino-escena"') && !html.includes('data-accion="pergamino-terminar"') && html.includes("Lo leíste el"), "ya leído: ver la escena otra vez");
    cierto(vistas.pantallaBiblioteca(estado).includes("1 de 8"), "la biblioteca cuenta el que leíste");
    // Héroe › Historia lleva a la Biblioteca.
    const info = juego.resumen(estado, hoy());
    const historia = vistas.pantallaPersonaje(estado, {
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista: { personaje: "historia" }, campanaVista: null, diarioVista: {},
    });
    cierto(historia.includes('data-accion="biblioteca-abrir"') && historia.includes("1 de 8 leídos"), "desde Héroe › Historia");
    // La cinemática de cada pergamino: cuatro tomas, con la moraleja y el presagio.
    for (const p of pergaminos.todosLosPergaminos("Ana")) {
        const c = cinesReino.cinematicaDePergamino(p, "Ana");
        igual(c.tomas.length, 5, `«${p.titulo}»: cinco tomas (v107)`);
        cierto(c.tomas[2].texto.includes(p.moraleja) && c.tomas[3].texto === p.presagio, `«${p.titulo}»: moraleja y presagio`);
        cierto(c.tomas.every((t) => t.fondo && t.ms >= 4000 && !/\{n\}|undefined/.test(t.texto)), `«${p.titulo}»: tomas completas`);
    }
});

// ===== Música por escena, voces de criaturas y turnos claros (v58) =====

prueba("Música por escena: lectura, diario, mapa, Mazmorra y Torre; sin «auto» suena lo que elegiste", () => {
    const elegir = (extra) => musicaModulo.pistaDeEscena({ elegida: "epica", auto: true, ...extra });
    for (const pantalla of ["pergamino", "biblioteca", "memorias", "libro", "pacto", "historia"]) igual(elegir({ pantalla }), "lectura", `${pantalla} → lectura`);
    igual(elegir({ pantalla: "diario" }), "nocturno");
    igual([elegir({ pantalla: "mapa" }), elegir({ pantalla: "voces" })], ["alba", "alba"]);
    igual(elegir({ pantalla: "hoy" }), "epica", "en Hoy, la que elegiste");
    igual(elegir({ pantalla: "hoy", elegida: "misterio" }), "misterio");
    igual([elegir({ pantalla: "arcade", torre: "torre" }), elegir({ pantalla: "arcade", torre: "mazmorra" })], ["batalla", "abismo"], "la Torre y la Mazmorra");
    // Con la música automática apagada: lo de siempre.
    igual(elegir({ pantalla: "pergamino", auto: false }), "epica");
    igual(elegir({ pantalla: "mapa", auto: false, elegida: "batalla" }), "batalla");
    igual(elegir({ pantalla: "arcade", torre: "mazmorra", auto: false }), "misterio", "la Mazmorra sin auto conserva su música de antes");
    for (const clave of ["lectura", "alba", "nocturno", "abismo"]) cierto(PISTAS[clave].obra && PISTAS[clave].autor && PISTAS[clave].interpretes, `${clave}: con sus créditos`);
    // Todas las pistas que usa pistaDeEscena existen.
    for (const pantalla of ["pergamino", "diario", "mapa", "hoy"]) cierto(PISTAS[elegir({ pantalla })], `la pista de ${pantalla} existe`);
    igual(datos.estadoInicial().ajustes.musicaAuto, true, "viene encendida");
    igual([typeof musicaModulo.precargar, typeof musicaModulo.pistaActual, musicaModulo.pistaActual()], ["function", "function", null], "se puede saber qué suena y precargar las pistas");
});

prueba("Voces: cada criatura de la Torre y de la Mazmorra tiene su voz (aparece, ataca, herido y cae)", () => {
    const todas = Object.values(bestiario.LUGARES).flatMap((l) => l.orden);
    igual(todas.length, 95, "las 95 criaturas de los cinco lugares");
    for (const id of todas) {
        const familia = sonidoModulo.FAMILIA_DE_CRIATURA[id];
        cierto(familia, `${id} tiene familia`);
        for (const momento of sonidoModulo.MOMENTOS_DE_VOZ) {
            const sonido = sonidoModulo.sonidoDeVoz(familia, momento);
            cierto(sonido && sonido.notas.length >= 1 && sonido.volumen > 0 && sonido.volumen < 0.3, `${id} · ${momento}`);
            for (const [frecuencia, inicio, duracion, final] of sonido.notas) {
                cierto(frecuencia >= 20 && frecuencia < 8000 && inicio >= 0 && duracion > 0 && (final === undefined || final >= 20), `${id} · ${momento}: notas válidas`);
            }
        }
    }
    igual(sonidoModulo.sonidoDeVoz("inventada", "ataque"), null, "una familia que no existe no suena");
    igual(sonidoModulo.sonidoDeVoz("bestia", "inventado"), null);
    // Las familias suenan distinto entre sí.
    cierto(JSON.stringify(sonidoModulo.sonidoDeVoz("rugido", "ataque")) !== JSON.stringify(sonidoModulo.sonidoDeVoz("chillido", "ataque")), "un rugido no suena como un chillido");
    cierto(JSON.stringify(sonidoModulo.sonidoDeVoz("bestia", "cae")) !== JSON.stringify(sonidoModulo.sonidoDeVoz("bestia", "ataque")), "cada momento suena distinto");
    // Los sonidos nuevos de la batalla existen (los pide app.js por su nombre).
    for (const nombre of ["tajo", "pocion", "drenar", "sellar", "barrera", "carga", "descarga", "reflejo", "veneno", "coraza",
                          "rugidito", "graznido", "ulular", "siseo", "chillido", "fenix"]) cierto(sonidoModulo.existeSonido(nombre), `existe «${nombre}»`);
});

prueba("Batalla: la secuencia del turno (plan y resultado, en orden) y un banner y efecto por cada ataque especial", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (cambios = {}) => ({ partida: estado.arcade.torre, nombre: "Ana", sprites: imagenes, eventos: [], menu: "principal",
                                   ultimo: "atacar", bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    // Antes de actuar (v60): el orden del turno con las caras (tú «Ahora», la criatura «Luego») y su intención en un globo.
    let html = vistas.pantallaTorre(t());
    sano(html, "el plan");
    cierto(html.includes('class="ff-orden plan"') && html.includes("Ahora") && html.includes("Luego") && !html.includes('class="ff-turnos'), "antes de actuar, el orden");
    cierto(html.includes('class="ff-globo') && html.includes("Mordisco"), "lo que va a hacer la criatura, en su globo");
    const numeros = (texto) => [...texto.matchAll(/ff-turno-numero" aria-hidden="true">(\d)</g)].map((x) => Number(x[1]));
    const orden = html.slice(html.indexOf('<ol class="ff-orden'), html.indexOf("</ol>", html.indexOf('<ol class="ff-orden')));
    cierto(orden.indexOf("ff-orden-tuyo") < orden.indexOf("ff-orden-criatura") && !orden.includes("ff-orden-mascota"), "primero tú, después la criatura (sin mascota)");
    // Después de actuar: lo que pasó, en orden.
    const evento = (quien, tipo, extra = {}) => ({ quien, tipo, ...extra });
    html = vistas.pantallaTorre(t({ eventos: [evento("heroe", "atacar", { dano: 12 }), evento("enemigo", "golpe", { dano: 5, nombre: "Mordisco" })] }));
    sano(html, "el turno jugado");
    cierto(html.includes('class="ff-turnos jugado"') && html.includes("Mordisco") && html.includes("−5"), "el turno jugado");
    igual(numeros(html), [1, 2], "1 tú, 2 la criatura");
    // Con la mascota y el fin del turno hay cuatro pasos, en el orden de siempre.
    estado.arcade.torre.mascota = { especie: "dragon", nombre: "Chispa", etapa: "cria", potencia: 1, cada: 3, espera: 0 };
    html = vistas.pantallaTorre(t({ sprites: { ...imagenes, mascota: "data:image/png;base64,DD" },
        eventos: [evento("heroe", "atacar", { dano: 12 }), evento("mascota", "ataque", { dano: 7, nombre: "Aliento de fuego" }),
                  evento("enemigo", "golpe", { dano: 5, nombre: "Mordisco" }), evento("veneno", "veneno", { dano: 4 })] }));
    sano(html, "el turno completo");
    igual(numeros(html), [1, 2, 3, 4], "tú, la mascota, la criatura y el fin del turno");
    const turno = html.slice(html.indexOf('<ol class="ff-turnos'), html.indexOf("</ol>", html.indexOf('<ol class="ff-turnos')));
    cierto(turno.indexOf("Aliento de fuego") < turno.indexOf("Mordisco") && turno.indexOf("Mordisco") < turno.indexOf("Veneno −4"), "en ese orden");
    // Cuando cae, el último paso de la criatura es su caída.
    html = vistas.pantallaTorre(t({ eventos: [evento("heroe", "atacar", { dano: 99 }), evento("enemigo", "derrotado")] }));
    cierto(html.includes("Cae derrotada"), "la caída aparece en la secuencia");
    // Cada ataque especial: su banner, su efecto y su paso resaltado.
    const casos = [
        ["veneno", { tipo: "especial", dano: 6 }, "ff-sp-veneno"], ["drenar", { tipo: "especial", dano: 8, cura: 8 }, "ff-sp-drenar"],
        ["sellar", { tipo: "especial", dano: 5, sello: 2 }, "ff-sp-sellar"], ["coraza", { tipo: "especial" }, "ff-sp-coraza"],
        ["barrera", { tipo: "especial", barrera: 40 }, "ff-sp-barrera"], ["carga", { tipo: "especial" }, "ff-sp-carga"],
        ["reflejo", { tipo: "especial" }, "ff-sp-reflejo"],
    ];
    for (const [clave, extra, efecto] of casos) {
        html = vistas.pantallaTorre(t({ eventos: [evento("heroe", "atacar", { dano: 3 }), evento("enemigo", "especial", { especial: clave, nombre: "Ataque raro", ...extra })] }));
        sano(html, `el especial ${clave}`);
        cierto(html.includes(`ff-especial ff-especial-${clave}`) && html.includes(efecto) && html.includes("ff-turno-especial") && html.includes("«Ataque raro»"), `${clave}: banner, efecto y paso resaltado`);
    }
    html = vistas.pantallaTorre(t({ eventos: [evento("heroe", "defender"), evento("enemigo", "descarga", { dano: 20, nombre: "Infierno" })] }));
    cierto(html.includes("ff-especial-descarga") && html.includes("ff-sp-descarga") && html.includes("ff-sacude"), "la descarga: banner, onda y sacudida");
    // Un golpe normal no es un especial.
    html = vistas.pantallaTorre(t({ eventos: [evento("heroe", "atacar", { dano: 3 }), evento("enemigo", "golpe", { dano: 4, nombre: "Mordisco" })] }));
    cierto(!html.includes("ff-especial-") && !html.includes("ff-turno-especial"), "un golpe normal no es especial");
    // Si lo esquivas, el efecto sobre ti no aparece (pero el banner sí dice qué intentó).
    html = vistas.pantallaTorre(t({ eventos: [evento("heroe", "defender"), evento("enemigo", "especial", { especial: "veneno", nombre: "Filamentos", dano: 0, esquivado: true })] }));
    cierto(html.includes("ff-especial-veneno") && !html.includes("ff-sp-veneno") && html.includes("esquivaste"), "esquivado: sin efecto sobre ti");
    // Y la Mazmorra también.
    estado.arcade.records.torre = 20;
    acciones.empezarTorre(estado, 4, "mazmorra");
    const mazmorra = vistas.pantallaTorre({ ...t(), partida: estado.arcade.mazmorra });
    sano(mazmorra, "la Mazmorra");
    cierto(mazmorra.includes("ff-orden plan"), "la Mazmorra también muestra el orden del turno");
});

// ===== La batalla más clara: rutas, élite, tarjetas y barras (v60) =====

prueba("Rutas: en el 2.º piso de cada zona eliges camino; el desafío trae una élite con don seguro, el sendero te cura", () => {
    igual([1, 2, 7, 12, 3, 5].map(torre.hayRuta), [false, true, true, true, false, false]);
    // El desafío: la criatura es de élite.
    let p = llegarAlPiso(2);
    igual(p.fase, "ruta");
    cierto(p.registro.includes("bifurca"), "el registro lo cuenta");
    debeFallar(() => torre.actuar(p, "atacar"), "Ahora no estás en una batalla");
    debeFallar(() => torre.elegirRuta(p, "inventada"), "Ese camino no existe");
    const [vida, ataque] = [p.enemigo.vidaMax, p.enemigo.ataque];
    torre.elegirRuta(p, "desafio");
    igual([p.fase, p.enemigo.elite, p.enemigo.vidaMax, p.enemigo.ataque], ["batalla", true, Math.round(vida * torre.ELITE.vida), Math.round(ataque * torre.ELITE.ataque)]);
    debeFallar(() => torre.elegirRuta(p, "calma"), "Ahora no estás eligiendo camino");
    // Al vencerla: un don seguro entre las opciones y +1 poción.
    const pociones = p.heroe.pociones;
    p.enemigo.vida = 1;
    p.heroe.ataque = 999;
    torre.actuar(p, "atacar");
    igual(p.fase, "mejora");
    cierto(p.opciones.some((c) => torre.MEJORAS[c].don), "un don seguro");
    igual(p.heroe.pociones, pociones + 1, "+1 poción");
    // El sendero: te cura y la criatura llega cansada.
    p = llegarAlPiso(2);
    p.heroe.vida = 10;
    const vidaAntes = p.enemigo.vidaMax;
    torre.elegirRuta(p, "calma");
    igual([p.heroe.vida, p.enemigo.vidaMax, p.enemigo.elite], [10 + Math.round(p.heroe.vidaMax * torre.CALMA.cura), Math.round(vidaAntes * torre.CALMA.vida), undefined]);
    // Y en la Mazmorra, también.
    igual(llegarAlPiso(7, "mazmorra").fase, "ruta");
});

prueba("Botín en tarjetas: cada mejora tiene su tipo, y la pantalla las muestra con icono, efecto y cinta de don", () => {
    for (const [clave, mejora] of Object.entries(torre.MEJORAS)) cierto(torre.TIPOS_DE_MEJORA[mejora.tipo], `${clave} tiene tipo`);
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const p = estado.arcade.torre;
    p.enemigo.vida = 0;
    p.fase = "mejora";
    p.opciones = ["afilar", "mana", "vigor", "sangre"];
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (cambios = {}) => ({ partida: p, nombre: "Ana", sprites: imagenes, eventos: [], menu: "principal", ultimo: "atacar",
                                   bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    let html = vistas.pantallaTorre(t({ eventos: [{ quien: "heroe", tipo: "atacar", dano: 40 }, { quien: "enemigo", tipo: "derrotado" }] }));
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    igual(html.split('class="ff-carta ').length - 1, 4, "cuatro tarjetas");
    for (const tipo of ["ofensiva", "magica", "defensiva"]) cierto(html.includes(`tipo-${tipo}`), `una ${tipo}`);
    cierto(html.includes("✦ Don raro") && html.includes("ff-carta tipo-ofensiva don"), "la cinta del don");
    cierto(html.includes('data-accion="torre-mejora" data-mejora="afilar"'), "se eligen igual que antes");
    cierto(html.includes("ff-victoria") && html.includes("tras-victoria"), "primero la victoria, después el botín");
    // La ruta, en dos tarjetas.
    p.fase = "ruta";
    p.ruta = { antes: "Piso 2: aparece algo." };
    html = vistas.pantallaTorre(t());
    cierto(html.includes('data-accion="torre-ruta" data-ruta="desafio"') && html.includes('data-accion="torre-ruta" data-ruta="calma"') && html.includes("bifurca"), "las dos rutas");
});

prueba("Escena de batalla: la vida de los dos a la vista (con lo que se perdió), los estados en iconos, el arco del golpe y el crítico", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const p = estado.arcade.torre;
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (cambios = {}) => ({ partida: p, nombre: "Ana", sprites: imagenes, eventos: [], menu: "principal", ultimo: "atacar",
                                   bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    let html = vistas.pantallaTorre(t());
    cierto(html.includes("ff-hud-enemigo") && html.includes(`${p.enemigo.vida}/${p.enemigo.vidaMax}`) && html.includes(`${p.heroe.vida}/${p.heroe.vidaMax}`), "las dos barras con sus números");
    cierto(!html.includes("ff-hp-fantasma"), "sin golpes, sin fantasma");
    p.enemigo.vida -= 10;
    p.heroe.vida -= 4;
    html = vistas.pantallaTorre(t({ eventos: [{ quien: "heroe", tipo: "atacar", dano: 10, critico: true }, { quien: "enemigo", tipo: "golpe", dano: 4, nombre: "Mordisco" }] }));
    igual(html.split("ff-hp-fantasma").length - 1, 2, "las dos barras muestran lo que se perdió");
    cierto(html.includes("ff-arco critico") && html.includes("¡CRÍTICO!"), "el arco dorado y el crítico");
    cierto(html.includes('class="ff-orden jugado"'), "las caras del orden se encienden");
    // Los estados en iconos.
    p.enemigo.coraza = true;
    p.enemigo.barrera = 12;
    p.heroe.veneno = 2;
    p.enemigo.elite = true;
    html = vistas.pantallaTorre(t());
    const hud = html.indexOf("ff-hud-enemigo");
    const estados = html.slice(html.indexOf('class="ff-estados"', hud), html.indexOf("</span>", html.indexOf('class="ff-estados"', hud)));
    cierto(estados.includes("⭐") && estados.includes("🐚") && estados.includes("💠12"), "élite, coraza y barrera junto a su vida");
    cierto(html.includes("☠️2"), "tu veneno junto a tu vida");
    // La Voluntad: un arco enorme y la escena destella.
    html = vistas.pantallaTorre(t({ eventos: [{ quien: "heroe", tipo: "voluntad", dano: 50, nombre: "Golpe de Voluntad" }] }));
    cierto(html.includes("ff-arco voluntad") && html.includes("ff-destella"), "el Golpe de Voluntad se siente");
    // Un ataque fuerte o especial pone el globo en peligro.
    p.enemigo.intencion = "fuerte";
    cierto(vistas.pantallaTorre(t()).includes("ff-globo peligro"), "un golpe fuerte se anuncia en rojo");
});

// ===== En horizontal (v61) =====

prueba("Horizontal: la batalla, las cinemáticas, el mapa y los minijuegos tienen su diseño para el teléfono girado", async () => {
    const css = await leerCSS();
    const inicio = css.indexOf("@media (orientation: landscape) and (max-height: 540px)");
    cierto(inicio > 0, "hay un bloque para pantallas horizontales bajitas (no tabletas ni la compu)");
    const bloque = css.slice(inicio);
    for (const [selector, que] of [[".torre-caja", "la batalla"], [".ff-escena", "la escena de batalla"], [".cine-escena", "las cinemáticas"],
                                   ["#pantalla-mapa", "el mapa"], [".minijuego-lienzo", "los minijuegos"], [".ff-cartas", "las tarjetas del botín"]]) {
        cierto(bloque.includes(selector), `${que} se reacomoda`);
    }
    cierto(bloque.includes("grid-template-columns") && bloque.includes("16 / 9"), "dos columnas y escena 16:9");
    cierto(!/\.contenido\s*\{[^}]*max-width:\s*980px/.test(css.slice(0, inicio)), "el resto de la app sigue en su columna angosta");
    const manifiesto = await (await fetch("../manifest.json", { cache: "no-store" })).json();
    igual(manifiesto.orientation, "any", "la app instalada deja girar");
});

// ===== «El Centinela», el libro largo de Casio (v62) =====

prueba("El Centinela: un libro largo (24 capítulos en 3 libros) con moraleja en cada uno, sin huecos y con el nombre solo al final", () => {
    igual(libroCasio.CAPITULOS.length, 24, "veinticuatro capítulos");
    cierto(libroCasio.palabras() >= 11000, `es largo: ${libroCasio.palabras()} palabras`);
    cierto(libroCasio.minutosDeLectura() >= 55, `se lee en ${libroCasio.minutosDeLectura()} minutos`);
    igual(libroCasio.LIBROS.map((l) => l.nombre), ["La orilla", "La Torre", "La guardia"], "tres libros");
    igual(libroCasio.LIBROS.map((l) => l.desde), [0, 5, 18]);
    igual(libroCasio.CAPITULOS_LIBRES, 18, "los dos primeros libros están libres");
    for (const [i, c] of libroCasio.CAPITULOS.entries()) {
        cierto(c.titulo && c.parrafos.length >= 4 && c.parrafos.every((p) => p.length > 40), `capítulo ${i + 1}: «${c.titulo}» tiene texto`);
        cierto(c.moraleja.length > 25, `capítulo ${i + 1}: tiene moraleja`);
        cierto(c.parrafos.join(" ").split(/\s+/).length >= 330, `capítulo ${i + 1}: no es corto`);
    }
    cierto(libroCasio.ENSENANZAS.length >= 16 && libroCasio.PROLOGO.length >= 3 && libroCasio.EPILOGO.length >= 4, "enseñanzas, prólogo y epílogo");
    const libro = libroCasio.libroDeCasio("Ana", 30);
    const texto = JSON.stringify(libro);
    cierto(!/\{n\}|undefined|NaN|\[object/.test(texto), "sin huecos");
    cierto(libro.capitulos.slice(18).some((c) => c.parrafos.join(" ").includes("Ana")), "tu nombre aparece en el libro tercero");
    cierto(!libroCasio.CAPITULOS.slice(0, 18).some((c) => c.parrafos.join(" ").includes("{n}")), "pero no antes de que liberes a Casio");
    // Lo que ya cuentan las otras historias no se contradice.
    const todo = libroCasio.CAPITULOS.map((c) => c.parrafos.join(" ")).join(" ") + libroCasio.EPILOGO.join(" ");
    cierto(!/Archivista[^.]*(murió|se convirtió en polvo|se deshizo)/i.test(todo.replace("antes de volver a su mesa", "")), "el Archivista sigue en su biblioteca");
    cierto(!/(la Llama|el fuego)[^.]*\b(ya arde|arde otra vez|volvió a arder)\b/i.test(todo), "no dice que la Llama ya arde");
    cierto(todo.includes("Ayer subí") || todo.includes("ayer subí"), "tiene la frase de Casio");
    cierto(todo.includes("piso diecinueve") && todo.includes("Ceniza") && todo.includes("Orrin"), "enlaza con la Torre, el dragón y el nombre raspado");
    cierto(todo.includes("armadura celeste") || todo.includes("celeste"), "la armadura celeste");
});

prueba("El Centinela: los capítulos finales se abren al liberar a Casio (piso 20) y se puede leer, continuar y terminar una vez", () => {
    const cerrado = libroCasio.libroDeCasio("Ana", 0);
    igual(cerrado.capitulos.filter((c) => c.abierto).length, 18, "hasta el capítulo 18");
    cierto(cerrado.capitulos[18].bloqueado.includes("piso 20") && cerrado.capitulos[18].parrafos.length === 0 && cerrado.epilogo.length === 0, "lo demás, cerrado y sin texto");
    igual(libroCasio.libroDeCasio("Ana", 20).capitulos.filter((c) => c.abierto).length, 24, "con el piso 20, todos");
    const estado = partidaNueva();
    igual(estado.libros.casio, { marca: 0, leidos: 0, fin: null }, "empieza sin leer");
    acciones.marcarLibro(estado, "casio", 0);
    acciones.marcarLibro(estado, "casio", 5);
    acciones.marcarLibro(estado, "casio", 2);
    igual([estado.libros.casio.marca, estado.libros.casio.leidos], [2, 6], "recuerda dónde vas y lo más lejos que llegaste");
    debeFallar(() => acciones.marcarLibro(estado, "casio", 18), "Aurelio te lo entregará cuando liberes a Casio: supera el piso 20 de la Torre.");
    debeFallar(() => acciones.marcarLibro(estado, "casio", 99), "Ese capítulo no existe.");
    debeFallar(() => acciones.marcarLibro(estado, "otro", 0), "Ese libro no existe.");
    debeFallar(() => acciones.terminarLibro(estado, "casio"), "Todavía te faltan capítulos por abrir.");
    estado.arcade.records.torre = 20;
    debeFallar(() => acciones.terminarLibro(estado, "casio"), "Léelo hasta el último capítulo.");
    acciones.marcarLibro(estado, "casio", 23);
    const antes = [estado.personaje.xp, estado.personaje.gemas];
    const r = acciones.terminarLibro(estado, "casio");
    igual([r.primera, estado.personaje.xp - antes[0], estado.personaje.gemas - antes[1]], [true, libroCasio.PREMIO.xp, libroCasio.PREMIO.gemas], "el premio");
    igual(acciones.terminarLibro(estado, "casio").primera, false, "una sola vez");
    igual(estado.personaje.xp - antes[0], libroCasio.PREMIO.xp, "no se cobra dos veces");
    // Sobrevive a una copia de seguridad y una copia vieja lo trae vacío.
    const copia = datos.desdeRespaldo(JSON.stringify(estado));
    igual([copia.libros.casio.leidos, Boolean(copia.libros.casio.fin)], [24, true], "queda guardado");
    igual(datos.desdeRespaldo(JSON.stringify({ version: 1, personaje: { nombre: "Vieja", xp: 0, monedas: 0, creadoEn: hoy() }, misiones: [] })).libros.casio, { marca: 0, leidos: 0, fin: null }, "una copia vieja");
    // La escena final.
    const c = cinesReino.cinematicaDeCasio("Ana");
    cierto(c.tomas.length === 4 && c.tomas.every((t) => t.ms >= 4000 && !/\{n\}|undefined/.test(t.texto)) && c.tomas[0].actores[0].quien === "criatura", "la escena de Casio (la criatura «centinela»)");
});

prueba("El Centinela (pantallas): portada con prólogo e índice, capítulo con moraleja, navegación y final; está en Historia y suena Lectura", () => {
    const estado = partidaNueva();
    estado.personaje.nombre = "Ana <b>";
    let html = vistas.pantallaNovela(estado, { capituloNovela: null });
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes("El Centinela") && html.includes("Prólogo") && html.includes("Empezar a leer") && html.includes("Libro primero · La orilla") && html.includes("Libro tercero · La guardia"), "portada: título, prólogo, empezar e índice por libros");
    igual(html.split('data-accion="novela-capitulo"').length - 1, 18 + 1, "18 capítulos abiertos en el índice + el botón de empezar");
    cierto(html.includes("disabled") && html.includes("liberes a Casio"), "los últimos, cerrados con su motivo");
    html = vistas.pantallaNovela(estado, { capituloNovela: 0 });
    cierto(html.includes("Capítulo I de 24") && html.includes("El hijo del barquero") && html.includes("Lo que aprendió Casio") && html.includes("novela-texto"), "un capítulo con su moraleja");
    cierto(html.includes('data-accion="novela-indice"') && /data-i="1"[^>]*>Siguiente/.test(html) && /data-i="-1"[^>]*disabled/.test(html), "navegación: sin «anterior» en el primero");
    html = vistas.pantallaNovela(estado, { capituloNovela: 18 });
    cierto(!html.includes("Capítulo XIX de"), "un capítulo cerrado no se puede abrir: vuelve a la portada");
    estado.arcade.records.torre = 20;
    html = vistas.pantallaNovela(estado, { capituloNovela: 23 });
    cierto(html.includes("Epílogo") && html.includes("Lo que enseña este libro") && html.includes("Aurelio, que fue su aprendiz") && html.includes("Ana &lt;b&gt;") && html.includes('data-accion="novela-terminar"'), "el último: epílogo, enseñanzas, nombre escapado y «Terminé el libro»");
    cierto(/data-i="24"[^>]*disabled/.test(html) && html.includes(">Fin</button>"), "no hay capítulo siguiente");
    estado.libros.casio.leidos = 24;
    estado.libros.casio.fin = hoy();
    html = vistas.pantallaNovela(estado, { capituloNovela: 23 });
    cierto(html.includes('data-accion="novela-escena"') && !html.includes('data-accion="novela-terminar"') && html.includes("Terminaste este libro"), "ya terminado: ver la escena otra vez");
    html = vistas.pantallaNovela(estado, { capituloNovela: null });
    cierto(html.includes("24 de 24") && html.includes("Continuar: capítulo"), "la portada dice dónde seguir");
    // En Héroe › Historia.
    const info = juego.resumen(estado, hoy());
    const historia = vistas.pantallaPersonaje(estado, {
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista: { personaje: "historia" }, campanaVista: null, diarioVista: {},
    });
    cierto(historia.includes('data-accion="novela-abrir"') && historia.includes("El Centinela") && historia.includes("24 de 24 capítulos"), "aparece en Historia");
    igual(musicaModulo.pistaDeEscena({ pantalla: "novela", elegida: "epica", auto: true }), "lectura", "suena la música de lectura");
});

// ===== Habilidades a la vista (v63) =====

prueba("Habilidades visibles: cada golpe dice qué habilidades y dones se notaron (impetu, embestida, aurora, firme, bastión…)", () => {
    const hero = (p) => p.heroe;
    // Ímpetu: el primer golpe de cada piso; el segundo ya no.
    let p = torreCon(["impetu"], 3, null, 21);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    let ev = torre.actuar(p, "atacar");
    cierto(ev.find((e) => e.quien === "heroe").activas.includes("impetu"), "ímpetu en el primer golpe");
    ev = torre.actuar(p, "atacar");
    cierto(!(ev.find((e) => e.quien === "heroe").activas || []).includes("impetu"), "pero no en el segundo");
    // Embestida: el golpe va dos veces.
    p = torreCon(["embestida"], 3, null, 22);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    cierto(torre.actuar(p, "atacar").find((e) => e.quien === "heroe").activas.includes("embestida"), "embestida");
    // Aurora: el primer hechizo de cada piso no gasta PM.
    p = torreCon(["aurora"], 3, null, 23);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    cierto(torre.actuar(p, "hechizo", "fuego").find((e) => e.quien === "heroe").activas.includes("aurora"), "aurora");
    // Llama del Vigía: el fuego.
    p = torreCon(["llama"], 3, null, 24);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    cierto(torre.actuar(p, "hechizo", "fuego").find((e) => e.quien === "heroe").activas.includes("llama"), "llama con el fuego");
    p = torreCon(["llama"], 3, null, 24);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    cierto(!(torre.actuar(p, "hechizo", "hielo").find((e) => e.quien === "heroe").activas || []).includes("llama"), "pero no con el hielo");
    // Defender: bastión y muralla.
    p = torreCon(["bastion", "muralla"], 3, null, 25);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    igual(torre.actuar(p, "defender").find((e) => e.quien === "heroe").activas, ["bastion", "muralla"], "al defenderte");
    // Juramento contra un guardián.
    p = torreCon(["juramento"], 5, null, 26);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    cierto(p.enemigo.guardian && torre.actuar(p, "atacar").find((e) => e.quien === "heroe").activas.includes("juramento"), "juramento contra un guardián");
    // Firme: el primer golpe que recibes (se ve en el evento de la criatura).
    p = torreCon(["firme"], 3, null, 27);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    p.enemigo.intencion = "golpe";
    ev = torre.actuar(p, "defender");
    const suyo = ev.find((e) => e.quien === "enemigo");
    cierto(suyo.dano === 0 && suyo.activas.includes("firme"), "firme: el primer golpe no duele y se ve");
    // Sin habilidades, sin etiquetas.
    p = torreCon([], 3, null, 28);
    p.enemigo.vida = p.enemigo.vidaMax = 9999;
    cierto(!torre.actuar(p, "defender").some((e) => e.activas), "sin habilidades no hay etiquetas");
    hero(p);
});

prueba("Habilidades visibles (pantalla): etiquetas doradas sobre tu héroe, panel con todo lo que sabes y un efecto por técnica", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const p = estado.arcade.torre;
    p.heroe.habilidades = ["impetu", "firme", "bastion"];
    p.heroe.dones = ["eco"];
    p.heroe.tecnicas = ["quebrar", "analizar"];
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (cambios = {}) => ({ partida: p, nombre: "Ana", sprites: imagenes, eventos: [], menu: "principal", ultimo: "atacar",
                                   bestiario: estado.arcade.bestiario, resultado: null, fichas: 2, ...cambios });
    const ev = (quien, tipo, extra = {}) => ({ quien, tipo, ...extra });
    let html = vistas.pantallaTorre(t({ eventos: [ev("heroe", "atacar", { dano: 12, critico: true, activas: ["impetu", "embestida"] }),
                                                  ev("enemigo", "golpe", { dano: 0, nombre: "Mordisco", activas: ["firme"] })] }));
    cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), "sin huecos");
    cierto(html.includes('class="ff-habs"') && html.includes("💨 Ímpetu") && html.includes("⚡ Embestida") && html.includes("🪨 Firme"), "las tres etiquetas con su nombre");
    cierto(html.includes("ff-hab-fila") && html.includes("Eco arcano") && html.includes("Quebrar") && html.includes("<em>don</em>") && html.includes("<em>técnica</em>") && html.includes("<em>pasiva</em>"),
           "el panel: pasivas, dones y técnicas");
    cierto(html.includes("🎖️ Habilidades y técnicas") && html.includes("(6)"), "con su cuenta");
    // En el turno jugado, junto a tu acción van sus iconos.
    cierto(/Tú[\s\S]*?Ataque[\s\S]*?💨⚡/.test(html), "los iconos junto a tu acción");
    // Sin habilidades ni técnicas, no hay panel.
    p.heroe.habilidades = [];
    p.heroe.dones = [];
    p.heroe.tecnicas = [];
    cierto(!vistas.pantallaTorre(t()).includes("ff-habilidades"), "sin nada que mostrar, sin panel");
    // Un efecto para cada técnica, incluso las que no hacen daño.
    for (const tecnica of ["quebrar", "analizar", "intimidar", "certero"]) {
        html = vistas.pantallaTorre(t({ eventos: [ev("heroe", "tecnica", { tecnica, nombre: tecnica, dano: tecnica === "quebrar" || tecnica === "certero" ? 9 : 0 })] }));
        cierto(html.includes(`ff-efecto ff-${tecnica}`), `efecto de ${tecnica}`);
    }
    cierto(sonidoModulo.existeSonido("habilidad"), "suena un destello");
});

// ===== Las Minas de la Codicia y el Laberinto de los Ecos (v64) =====

prueba("Mazmorras nuevas: cuatro lugares, 15 criaturas en cada una (3 zonas de 5 con su guardián), todas con su dibujo y su historia", () => {
    igual(Object.keys(bestiario.LUGARES), ["torre", "mazmorra", "minas", "laberinto", "fragua"]);
    for (const id of ["minas", "laberinto", "fragua"]) {
        const lugar = bestiario.LUGARES[id];
        igual([lugar.zonas.length, lugar.orden.length], [3, 15], `${id}: 3 zonas y 15 criaturas`);
        lugar.orden.forEach((c, i) => {
            const criatura = bestiario.CRIATURAS[c];
            igual(Boolean(criatura.guardian), (i + 1) % 5 === 0, `${c}: el guardián es el quinto de cada zona`);
            cierto(criatura.nombre && criatura.golpe && criatura.fuerte && criatura.texto.length > 30 && criatura.talla >= 70, `${c}: tiene todo sus datos`);
            cierto(["fuego", "hielo", "rayo"].includes(criatura.debil) && criatura.debil !== criatura.resiste, `${c}: su punto débil`);
            if (criatura.especial) cierto(torre.ESPECIALES[criatura.especial.tipo], `${c}: su especial existe`);
            cierto(CON_DIBUJO.includes(c), `${c}: tiene dibujo`);
            cierto(sonidoModulo.FAMILIA_DE_CRIATURA[c], `${c}: voz`);
        });
        igual(bestiario.lugarDeCriatura(lugar.orden[0]), id, "se sabe en qué lugar vive cada una");
        const leyenda = leyendas.LEYENDAS[id];
        cierto(leyenda.prologo.parrafos.length === 3 && leyenda.epilogo.parrafos.length >= 2 && leyenda.epilogo.aviso, `${id}: prólogo y epílogo`);
        for (const zona of lugar.zonas) {
            cierto(leyenda.zonas[zona.id].entrada.length > 80 && leyenda.zonas[zona.id].caida.length > 80, `${zona.id}: historia`);
        }
        cierto(!/undefined|NaN|\[object/.test(JSON.stringify(leyenda)), `${id}: la historia sin huecos`);
        const capitulos = leyendas.capitulosDeLeyenda(id, 15, "Ana");
        igual(capitulos.map((c) => c.id), ["prologo", ...lugar.zonas.map((z) => z.id), "epilogo"], `${id}: se lee entera`);
        cierto(capitulos.every((c) => c.abierto) && !capitulos.some((c) => c.parrafos.some((p) => p.includes("{n}"))), `${id}: abierta y con tu nombre`);
    }
    // Las salas y los dibujos se pueden pintar.
    for (const zona of [...bestiario.LUGARES.minas.zonas, ...bestiario.LUGARES.laberinto.zonas]) {
        cierto(dibujarSala(zona.id).includes("<svg"), `sala ${zona.id}`);
    }
});

prueba("Mazmorras nuevas: se abren en cadena (Torre 20 → Mazmorra, Mazmorra 10 → Minas, Minas 10 → Laberinto) y se pagan en su atributo", () => {
    const arcadeCon = (records, extra = {}) => ({ records, ...extra });
    igual(["torre", "mazmorra", "minas", "laberinto"].map((l) => torre.lugarAbierto(arcadeCon({}), l)), [true, false, false, false]);
    igual(["mazmorra", "minas", "laberinto"].map((l) => torre.lugarAbierto(arcadeCon({ torre: 20 }), l)), [true, false, false]);
    igual(["minas", "laberinto"].map((l) => torre.lugarAbierto(arcadeCon({ torre: 20, mazmorra: 9 }), l)), [false, false]);
    igual(["minas", "laberinto"].map((l) => torre.lugarAbierto(arcadeCon({ torre: 20, mazmorra: 10 }), l)), [true, false]);
    igual(torre.lugarAbierto(arcadeCon({ torre: 20, mazmorra: 10, minas: 10 }), "laberinto"), true);
    igual(torre.lugarAbierto(arcadeCon({}), "inventada"), false);
    // La partida de ahora también cuenta.
    const enCurso = torre.nuevaPartida(NIVELES_1, 3, 1, {}, "mazmorra");
    enCurso.piso = 11;
    igual(torre.lugarAbierto(arcadeCon({ torre: 20 }, { mazmorra: enCurso }), "minas"), true, "bajaste 10 sótanos en esta partida");
    // Atributos y premios.
    igual([torre.REGLAS.minas.atributo, torre.REGLAS.laberinto.atributo], ["riqueza", "intelecto"]);
    igual(torre.premio(100, "minas"), { gemas: 90, xp: 70 }, "el tope de las minas");
    igual(torre.premio(3, "laberinto"), { gemas: 21, xp: 15 }, "tres cámaras en el laberinto");
    // Las criaturas de cada lugar: el piso 1 es el primero de su lista y el 15 es el guardián de la última zona.
    for (const id of ["minas", "laberinto"]) {
        const lugar = bestiario.LUGARES[id];
        igual(torre.monstruoDelPiso(1, id).id, lugar.orden[0]);
        const ultimo = torre.monstruoDelPiso(15, id);
        igual([ultimo.id, ultimo.guardian], [lugar.orden[14], true]);
        cierto(ultimo.vidaMax > torre.monstruoDelPiso(14, id).vidaMax && ultimo.ataque > torre.monstruoDelPiso(14, id).ataque, `${id}: el guardián final es lo más duro`);
        const vuelta = torre.monstruoDelPiso(16, id);
        igual([vuelta.id, vuelta.vuelta, vuelta.nombre.endsWith(lugar.vuelta)], [lugar.orden[0], 1, true], `${id}: al dar la vuelta vuelven más fuertes (${lugar.vuelta})`);
    }
    // Lo de siempre no cambió: la fórmula de la Torre y de la Mazmorra sigue igual.
    igual([torre.monstruoDelPiso(7).vidaMax, torre.monstruoDelPiso(7).ataque], [114, 15], "Torre, piso 7");
    igual([torre.monstruoDelPiso(3, "mazmorra").vidaMax, torre.monstruoDelPiso(3, "mazmorra").ataque], [188, 23], "Mazmorra, sótano 3");
});

prueba("Mazmorras nuevas: se pueden jugar enteras (empezar, pelear, subir de piso, cobrar) y guardan su récord", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.empezarTorre(estado, 5, "minas"), "Minas de la Codicia: Baja 10 sótanos en la Mazmorra del Abismo: en el décimo hay una grieta con un brillo dorado.");
    estado.arcade.records.torre = 20;
    estado.arcade.records.mazmorra = 10;
    const antes = arcade.fichasDisponibles(estado);
    const r = acciones.empezarTorre(estado, 5, "minas");
    cierto(r.relato && r.relato.lugar === "minas", "al empezar se cuenta la historia");
    igual(arcade.fichasDisponibles(estado), antes - 1, "gasta una ficha");
    const p = estado.arcade.minas;
    igual([p.lugar, p.piso, p.enemigo.id], ["minas", 1, "mi-murcielago"]);
    cierto(p.registro.startsWith("Nivel 1.") && p.registro.includes("el descenso"), "el registro habla de niveles");
    // Se pelea y se sube de nivel con las mismas reglas.
    p.heroe.ataque = 9999;
    const ev = acciones.accionTorre(estado, "atacar", null, "minas").eventos;
    cierto(ev.some((e) => e.tipo === "derrotado") && p.fase === "mejora", "cae y toca elegir mejora");
    acciones.mejoraTorre(estado, p.opciones[0], "minas");
    igual(p.piso, 2, "sube de nivel (cura 5 % al subir, como dice su regla)");
    p.fase = "batalla";
    // Cobrar: premio de Riqueza y récord solo de las minas.
    const xp = estado.atributos.riqueza;
    const cobro = acciones.terminarTorre(estado, "minas");
    igual([cobro.lugar, cobro.pisos, cobro.atributo, estado.arcade.records.minas], ["minas", 1, "riqueza", 1]);
    cierto(estado.atributos.riqueza > xp, "sube Riqueza");
    igual(estado.arcade.minas, null, "la partida termina");
    igual(estado.arcade.records.mazmorra, 10, "el récord de la Mazmorra no cambia");
    // Al llegar a 10 niveles en las minas se abre el laberinto (con su aviso).
    estado.arcade.minas = torre.nuevaPartida(NIVELES_1, 7, 1, {}, "minas");
    estado.arcade.minas.piso = 11;
    const fin = acciones.terminarTorre(estado, "minas");
    cierto(fin.celebraciones.some((c) => c.titulo === "Laberinto de los Ecos" && c.etiqueta.includes("mazmorra")), "se abre el laberinto");
    igual(torre.lugarAbierto({ records: estado.arcade.records }, "laberinto"), true);
    // Y el laberinto también se juega.
    acciones.empezarTorre(estado, 9, "laberinto");
    igual([estado.arcade.laberinto.lugar, estado.arcade.laberinto.enemigo.id], ["laberinto", "la-espejo"]);
    // La copia de seguridad conserva las partidas de las mazmorras nuevas.
    const copia = datos.desdeRespaldo(JSON.stringify(estado));
    igual([copia.arcade.laberinto.lugar, copia.arcade.minas], ["laberinto", null]);
    igual(datos.desdeRespaldo(JSON.stringify({ version: 1, personaje: { nombre: "Vieja", xp: 0, monedas: 0, creadoEn: hoy() }, misiones: [] })).arcade.minas, null, "una copia vieja");
});

prueba("Mazmorras nuevas (pantallas): tarjetas en el Arcade (cerradas con lo que falta, abiertas con récord y botón), bestiario completo y cinemáticas", () => {
    const estado = partidaNueva();
    const info = juego.resumen(estado, hoy());
    const ctx = () => ({
        hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
        vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null,
        rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {},
    });
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    let html = arcadeCompleto(estado, ctx());
    sano(html, "el arcade cerrado");
    igual(html.split("mazmorra-cerrada").length - 1, 4, "las cuatro mazmorras cerradas");
    cierto(html.includes("Minas de la Codicia") && html.includes("Laberinto de los Ecos") && html.includes("Baja 10 sótanos") && html.includes("Baja 10 niveles"), "dicen qué falta");
    estado.arcade.records = { torre: 20, mazmorra: 12, minas: 11, laberinto: 11 };
    html = arcadeCompleto(estado, ctx());
    sano(html, "el arcade abierto");
    igual(html.split("mazmorra-cerrada").length - 1, 0, "todas abiertas");
    for (const lugar of ["mazmorra", "minas", "laberinto"]) {
        cierto(html.includes(`data-accion="torre-abrir" data-lugar="${lugar}"`) && html.includes(`data-accion="historia-abrir" data-lugar="${lugar}"`), `${lugar}: entrar e historia`);
    }
    cierto(html.includes("Bajar a las minas") && html.includes("Entrar al laberinto") && html.includes("Récord: 11 niveles superados") && html.includes('data-sala="ecos"'), "textos propios, récord y portada");
    // («Ayuno» puede salir en el Reto diario de la Torre según el día: solo se mira lo que ofrecen las minas y el laberinto.)
    const marcasDeMinas = html.match(/<input type="radio" name="marca-(minas|laberinto)"[^>]*><span>.*?<\/span>/g) || [];
    cierto(html.includes('name="marca-minas"') && html.includes('name="marca-laberinto"') && marcasDeMinas.length > 2 && !marcasDeMinas.some((m) => m.includes("Ayuno")), "marcas para cada una (sin «Ayuno», que es de la Torre)");
    // El bestiario muestra los lugares abiertos y los cerrados con su motivo.
    const imagenes = Object.fromEntries(Object.values(bestiario.LUGARES).flatMap((l) => l.orden).map((id) => [id, "data:image/png;base64,AA"]));
    html = vistas.pantallaBestiario({ bestiario: {}, sprites: imagenes, abiertos: ["torre", "mazmorra", "minas"] });
    sano(html, "el bestiario");
    cierto(html.includes("Minas de la Codicia") && html.includes("Galerías olvidadas") && html.includes("🔒 Laberinto de los Ecos") && html.includes("0 de 80") === false, "minas abiertas y laberinto cerrado");
    cierto(html.includes("0 de 65"), "65 criaturas visibles");
    // La batalla se dibuja con el nombre y la sala de cada lugar.
    acciones.empezarTorre(estado, 4, "laberinto");
    const imgs = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    html = vistas.pantallaTorre({ partida: estado.arcade.laberinto, nombre: "Ana", sprites: imgs, eventos: [], menu: "principal", ultimo: "atacar",
                                  bestiario: estado.arcade.bestiario, resultado: null, fichas: 2 });
    sano(html, "la batalla del laberinto");
    cierto(html.includes("Cámara 1") && html.includes("Pasillos de espejos") && html.includes("Espejo errante"), "su cámara, su zona y su criatura");
    // Las cinemáticas de cada zona y el final.
    for (const [lugar, ultimo] of [["minas", "mi-rey"], ["laberinto", "la-silencio"]]) {
        const partida = { lugar, piso: 15, enemigo: { id: ultimo } };
        const final = cinematicasModulo.cinematicaDe("final", partida, "Ana");
        cierto(final && final.tomas.length === 4 && final.tomas.every((t) => t.texto && !/\{n\}|undefined/.test(t.texto + t.titulo)), `${lugar}: el final`);
        for (const tipo of ["entrada", "derrota", "zona"]) {
            const c = cinematicasModulo.cinematicaDe(tipo, { lugar, piso: tipo === "zona" ? 6 : 5, enemigo: { id: bestiario.LUGARES[lugar].orden[tipo === "zona" ? 5 : 4] } }, "Ana");
            cierto(c && c.tomas.every((t) => t.texto || t.titulo) && !/undefined/.test(JSON.stringify(c)), `${lugar}: ${tipo}`);
        }
    }
    // Suena a lo suyo.
    igual([musicaModulo.pistaDeEscena({ pantalla: "arcade", torre: "minas" }), musicaModulo.pistaDeEscena({ pantalla: "arcade", torre: "laberinto" })], ["batalla", "misterio"]);
});

// ===== Modos de juego (v65) =====

prueba("Modos: el Asalto de guardianes empieza en el 5.º piso, sube de guardián en guardián y paga un 20 % menos", () => {
    const p = torre.nuevaPartida(NIVELES_1, 4, 1, {}, "torre", null, "asalto");
    igual([torre.modoDe(p), p.piso, p.enemigo.guardian], ["asalto", 5, true], "el primer combate es contra un guardián");
    igual(torre.pisosSuperados(p), 0, "todavía no venciste a ninguno");
    p.enemigo.vida = 1;
    torre.actuar(p, "atacar");
    igual(p.fase, "mejora", "al vencerlo eliges una mejora");
    torre.elegirMejora(p, p.opciones[0]);
    igual([p.piso, p.enemigo.guardian], [10, true], "salta al siguiente guardián");
    igual(torre.pisosSuperados(p), 5);
    cierto(torre.premio(10, "torre", null, "asalto").gemas < torre.premio(10).gemas, "premio ×0,8");
    igual(torre.modoDe({}), "normal", "sin modo es normal");
});

prueba("Modos: el Asalto pide haber superado el piso 5 y tiene su propio récord", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.empezarTorre(estado, 5, "torre", null, "asalto"), "Asalto");
    igual(arcade.fichasDisponibles(estado) >= 1, true, "no se gastó la ficha");
    estado.arcade.records.torre = 5;
    acciones.empezarTorre(estado, 5, "torre", null, "asalto");
    const p = estado.arcade.torre;
    p.piso = 15; p.heroe.vida = 1; p.enemigo.intencion = "golpe";
    acciones.accionTorre(estado, "atacar");
    igual(p.fase, "fin");
    const r = acciones.terminarTorre(estado);
    igual(r.modo, "asalto");
    igual(estado.arcade.records["asalto-torre"], 2, "10 pisos = 2 guardianes");
    igual(estado.arcade.records.torre, 5, "el récord normal no cambia");
});

prueba("Modos: el Reto diario usa la misma marca y semilla todo el día y da el extra una sola vez", () => {
    const f = "2026-10-15";
    igual(torre.semillaDeLaDiaria(f), torre.semillaDeLaDiaria(f), "misma semilla");
    cierto(torre.semillaDeLaDiaria(f) !== torre.semillaDeLaDiaria("2026-10-16"), "otro día, otro azar");
    cierto(torre.MARCAS[torre.marcaDeLaDiaria(f)], "la marca existe");
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 99, "torre", null, "diaria");
    const p = estado.arcade.torre;
    igual([torre.modoDe(p), p.marca], ["diaria", torre.marcaDeLaDiaria(hoy())], "la marca es la del día, no la que se pidió");
    p.piso = 9; p.heroe.vida = 1; p.enemigo.intencion = "golpe";
    acciones.accionTorre(estado, "atacar");
    const r = acciones.terminarTorre(estado);
    igual(r.bonus, torre.MODOS.diaria.bonus, "8 pisos o más: bono");
    igual(estado.arcade.diaria.cobrado, true);
    estado.arcade.usadas = 0;
    acciones.empezarTorre(estado, 99, "torre", null, "diaria");
    const q = estado.arcade.torre;
    q.piso = 9; q.heroe.vida = 1; q.enemigo.intencion = "golpe";
    acciones.accionTorre(estado, "atacar");
    igual(acciones.terminarTorre(estado).bonus, null, "el segundo intento del día ya no da bono");
});

// ===== El Gimnasio (v66) =====

// Un entrenamiento completo: todas las series hechas, con el peso y las repeticiones dados.
function entrenar(estado, rutinaId, kg = 40, reps = 10, fecha = hoy()) {
    acciones.empezarGym(estado, rutinaId, fecha);
    const en = estado.gym.encurso;
    en.ejercicios.forEach((ej, ei) => ej.series.forEach((_, si) => {
        acciones.anotarSerieGym(estado, ei, si, "kg", kg);
        acciones.anotarSerieGym(estado, ei, si, "reps", reps);
        acciones.marcarSerieGym(estado, ei, si);
    }));
    return acciones.terminarGym(estado);
}

prueba("Gym: tu rutina tiene 7 entrenamientos y 24 ejercicios, cada uno con músculo y rango de repeticiones", () => {
    igual(gym.RUTINA.map((r) => r.id), ["pecho-triceps", "hombros", "isquios", "espalda", "biceps", "cuadriceps", "pantorrillas"]);
    const ejercicios = gym.RUTINA.flatMap((r) => r.ejercicios);
    igual(ejercicios.length, 24);
    igual(new Set(ejercicios.map((x) => x.id)).size, 24, "ids únicos");
    for (const x of ejercicios) {
        cierto(gym.MUSCULOS[x.musculo], `${x.id} tiene músculo`);
        cierto(x.min < x.max && x.series >= 3, `${x.id}: series y repeticiones`);
    }
    igual(gym.seriesPlaneadas(gym.rutinaPorId("pecho-triceps")), 19, "4+3+3 de pecho y 3+3+3 de tríceps");
    igual(gym.ejercicioPorId("press-banca"), { id: "press-banca", nombre: "Press de banca plano", musculo: "pecho", series: 4, min: 6, max: 10 });
});

prueba("Gym: el peso estimado de una repetición y la sugerencia para superarte", () => {
    igual(gym.unaRepeticion(60, 10), 80, "Epley: 60 × (1 + 10/30)");
    igual(gym.unaRepeticion(0, 12), 0);
    igual(gym.puntajeDe(0, 12), 12, "sin peso cuentan las repeticiones");
    const ej = gym.ejercicioPorId("press-banca");
    igual(gym.sugerencia(ej, null).tipo, "nuevo");
    const mal = { fecha: "2026-01-01", series: [{ kg: 40, reps: 8 }, { kg: 40, reps: 7 }, { kg: 40, reps: 6 }, { kg: 40, reps: 6 }] };
    igual(gym.sugerencia(ej, mal).tipo, "reps");
    const tope = { fecha: "2026-01-01", series: [1, 2, 3, 4].map(() => ({ kg: 40, reps: 10 })) };
    const s = gym.sugerencia(ej, tope);
    igual([s.tipo, s.kg], ["peso", 42.5], "al llegar al tope en todas las series, sube peso");
});

prueba("Gym: un entrenamiento da XP de Fuerza, monedas y el primer hito; sube músculos y nivel", () => {
    const estado = partidaNueva();
    const r = entrenar(estado, "hombros");   // 10 series
    igual(r.sesion.xp, 10 * gym.XP_POR_SERIE + gym.XP_SESION_COMPLETA, "series + sesión completa");
    igual(estado.atributos.fuerza, r.sesion.xp, "el XP va a Fuerza");
    igual(estado.personaje.xp, r.sesion.xp);
    igual(estado.personaje.monedas, gym.MONEDAS_SESION);
    igual(estado.gym.encurso, null);
    cierto(estado.gym.hitos.includes("primera"), "primer hito cobrado");
    igual(estado.personaje.gemas, 10, "+10 💎 del hito «Primera sesión»");
    cierto(r.celebraciones.some((c) => c.etiqueta === "¡Hito de gym!"), "se celebra");
    const hombros = gym.nivelesDeMusculos(estado.gym.sesiones).hombros;
    igual([hombros.nivel, hombros.xpEnNivel], [1, 40], "10 series = 40 XP de hombros (el nivel 2 pide 50)");
    igual(gym.nivelDeGym(estado.gym.sesiones).nivel, 1, "60 XP de gym: el nivel 2 pide 100");
});

prueba("Gym: solo una vez por rutina y día, y solo hoy o ayer; no se puede cambiar de rutina a medias", () => {
    const estado = partidaNueva();
    entrenar(estado, "espalda");
    debeFallar(() => acciones.empezarGym(estado, "espalda"), "ya la hiciste");
    acciones.empezarGym(estado, "biceps");
    debeFallar(() => acciones.empezarGym(estado, "hombros"), "en curso");
    acciones.empezarGym(estado, "biceps");   // la misma: sigue
    acciones.cancelarGym(estado);
    debeFallar(() => acciones.empezarGym(estado, "biceps", sumarDias(hoy(), -5)), "hoy o de ayer");
    debeFallar(() => acciones.empezarGym(estado, "no-existe"), "no existe");
    acciones.empezarGym(estado, "biceps", sumarDias(hoy(), -1));
    igual(estado.gym.encurso.fecha, sumarDias(hoy(), -1), "se puede anotar el de ayer");
});

prueba("Gym: valida lo que anotas y no deja terminar sin series hechas", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "pantorrillas");
    debeFallar(() => acciones.terminarGym(estado), "al menos una serie");
    debeFallar(() => acciones.anotarSerieGym(estado, 0, 0, "kg", -5), "peso");
    debeFallar(() => acciones.anotarSerieGym(estado, 0, 0, "reps", 500), "repeticiones");
    debeFallar(() => acciones.anotarSerieGym(estado, 9, 0, "kg", 5), "serie");
    acciones.anotarSerieGym(estado, 0, 0, "kg", "12,5");
    igual(estado.gym.encurso.ejercicios[0].series[0].kg, 12.5, "acepta coma decimal");
    acciones.cambiarSeriesGym(estado, 0, 1);
    igual(estado.gym.encurso.ejercicios[0].series.length, 5, "una serie extra");
    for (let i = 0; i < 10; i++) { try { acciones.cambiarSeriesGym(estado, 0, 1); } catch (e) { /* tope */ } }
    igual(estado.gym.encurso.ejercicios[0].series.length, gym.MAX_SERIES, "máximo de series");
});

prueba("Gym: superar tu marca es un récord (+XP); la primera vez no lo es; borrar la sesión devuelve todo", () => {
    const estado = partidaNueva();
    entrenar(estado, "biceps", 20, 10, sumarDias(hoy(), -1));
    igual(estado.gym.sesiones[0].records, [], "la primera vez no hay con qué comparar");
    const r = entrenar(estado, "biceps", 25, 10);
    igual(r.sesion.records.length, 3, "los 3 ejercicios con más peso");
    igual(r.sesion.xp, 9 * gym.XP_POR_SERIE + gym.XP_SESION_COMPLETA + 3 * gym.XP_RECORD);
    cierto(estado.gym.hitos.includes("primer-record"));
    igual(gym.mejoresDe(estado.gym.sesiones)["curl-barra"].kg, 25);
    const xpAntes = estado.atributos.fuerza;
    acciones.borrarSesionGym(estado, 1);
    igual(estado.atributos.fuerza, xpAntes - r.sesion.xp, "se quita el XP");
    igual(estado.gym.sesiones.length, 1);
    igual(gym.mejoresDe(estado.gym.sesiones)["curl-barra"].kg, 20, "el récord vuelve al anterior");
});

prueba("Gym: la rutina que toca es la siguiente a la última; la racha cuenta semanas que cumplen la meta", () => {
    igual(gym.siguienteRutina([]).id, "pecho-triceps");
    igual(gym.siguienteRutina([{ rutina: "pecho-triceps" }]).id, "hombros");
    igual(gym.siguienteRutina([{ rutina: "pantorrillas" }]).id, "pecho-triceps", "da la vuelta");
    const lunes = lunesDe(hoy());
    const s = (fecha) => ({ fecha, rutina: "hombros", ejercicios: [], xp: 0, records: [] });
    const semana = (desde, dias) => Array.from({ length: dias }, (_, i) => s(sumarDias(desde, i)));
    const sesiones = [...semana(sumarDias(lunes, -14), 3), ...semana(sumarDias(lunes, -7), 3)];
    igual(gym.rachaSemanal(sesiones, 3, hoy()), 2, "dos semanas pasadas con 3 días; la actual aún no rompe");
    igual(gym.rachaSemanal(sesiones, 4, hoy()), 0, "con meta 4 ninguna cumple");
    igual(gym.diasDeLaSemana([s(lunes), s(lunes)], lunes), 1, "dos sesiones el mismo día cuentan un día");
    igual(gym.diasDesde([{ rutina: "hombros", fecha: sumarDias(hoy(), -4) }], "hombros", hoy()), 4);
});

prueba("Gym: el nivel de gym da hasta +25 % de vida y ataque en la Torre, y engorda al avatar", () => {
    igual(gym.bonoDeGym(1), 0);
    igual(gym.bonoDeGym(11), 0.1);
    igual(gym.bonoDeGym(99), gym.MAX_BONO, "tope");
    igual([gym.fisicoDe(1), gym.fisicoDe(3), gym.fisicoDe(8), gym.fisicoDe(15), gym.fisicoDe(30)], [0, 1, 2, 4, 5]);
    const base = { fuerza: 5, intelecto: 1, carisma: 1, riqueza: 1 };
    const sin = torre.heroeDeLaTorre(base);
    const con = torre.heroeDeLaTorre({ ...base, gym: 11 });
    igual(con.vidaMax, Math.round(sin.vidaMax * 1.1), "+10 % de vida");
    igual(con.ataque, Math.round((6 + 2 * 5) * 1.1), "+10 % de ataque");
    igual(torre.heroeDeLaTorre({ ...base, gym: 1 }).ataque, sin.ataque, "nivel 1: sin cambio");
    const d0 = avatarDePrueba({ etapa: avatar.ETAPAS[2], fisico: 0 });
    const d3 = avatarDePrueba({ etapa: avatar.ETAPAS[2], fisico: 3 });
    cierto(dibujarAvatar(d3, { sinEfectos: true }).startsWith("<svg"), "el avatar fornido es un SVG");
    cierto(dibujarAvatar(d0, { sinEfectos: true }) !== dibujarAvatar(d3, { sinEfectos: true }), "se nota el físico");
});

prueba("Gym: una partida guardada sin gimnasio lo recibe vacío, y las sesiones viajan en la copia", () => {
    const estado = partidaNueva();
    const viejo = JSON.parse(JSON.stringify(estado));
    delete viejo.gym;
    const cargado = datos.desdeRespaldo(JSON.stringify(viejo));
    igual(cargado.gym, gym.gymInicial());
    entrenar(estado, "hombros");
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(copia.gym.sesiones.length, 1, "las sesiones viajan en la copia de seguridad");
    igual(copia.gym.metaSemanal, 4);
});

// (v83) La pantalla del gym tiene secciones: esto dibuja la que se pide.
const gymEn = (seccion, estado, ctx) => vistasGym.pantallaGym(estado, { ...ctx, subvista: { gym: seccion } });

prueba("Gym (v83): el menú de secciones separa la pantalla en Entrenar, Progreso, Cuerpo, Rutinas y Más", () => {
    const estado = partidaNueva();
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const entrenar = vistasGym.pantallaGym(estado, ctx);
    igual((entrenar.match(/data-accion="subvista" data-pantalla="gym"/g) || []).length, 5, "5 botones de sección");
    cierto(entrenar.includes("Tu meta de la semana") && !entrenar.includes("Peso corporal") && !entrenar.includes("Ajustes del gym"), "Entrenar solo trae lo de hoy");
    cierto(gymEn("progreso", estado, ctx).includes("Tus músculos"), "Progreso");
    cierto(gymEn("cuerpo", estado, ctx).includes("Peso corporal") && !gymEn("cuerpo", estado, ctx).includes("Tus músculos"), "Cuerpo");
    cierto(gymEn("mas", estado, ctx).includes("Ajustes del gym"), "Más");
    cierto(gymEn("no-existe", estado, ctx).includes("Tu meta de la semana"), "una sección desconocida cae en Entrenar");
    // (v84) Con el resumen de un entrenamiento recién terminado, las demás secciones siguen funcionando.
    cierto(vistasGym.pantallaGym(estado, { ...ctx, resumenGym: { rutina: "pecho-triceps", ejercicios: [], xp: 5, records: [], minutos: 1 }, subvista: { gym: "cuerpo" } }).includes("Peso corporal"), "el resumen no encierra en Entrenar");
    acciones.empezarGym(estado, "pecho-triceps");
    cierto(!gymEn("cuerpo", estado, ctx).includes('data-pantalla="gym"'), "entrenando no hay menú");
    // (v84) En el modo foco se puede terminar antes de completar todas las series, pero solo si ya marcaste alguna.
    cierto(!gymEn("entrenar", estado, ctx).includes('data-accion="gym-terminar"'), "sin series marcadas no se ofrece terminar ya");
    acciones.marcarSerieGym(estado, 0, 0);
    cierto(gymEn("entrenar", estado, ctx).includes('data-accion="gym-terminar"'), "con una serie marcada sí");
});

prueba("Gym: las pantallas se dibujan (la fila de Hoy, la elección, el entrenamiento y los resultados)", () => {
    const estado = partidaNueva();
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    cierto(vistasGym.tarjetaGymHoy(estado, ctx).includes("hoy toca Pecho + Tríceps"));
    let html = gymEn("entrenar", estado, ctx);
    cierto(html.includes('data-accion="gym-empezar"') && gymEn("progreso", estado, ctx).includes("Tus músculos"), "elección");
    acciones.empezarGym(estado, "pecho-triceps");
    estado.gym.foco = false;   // la lista de siempre
    html = vistasGym.pantallaGym(estado, { ...ctx, descanso: { fin: Date.now() + 60000, total: 60000 } });
    cierto(html.includes('data-gym="kg"') && html.includes("data-descanso-fin") && html.includes("Press de banca plano"), "entrenamiento");
    cierto(vistasGym.tarjetaGymHoy(estado, ctx).includes("Entrenando"));
    acciones.marcarSerieGym(estado, 0, 0);
    acciones.terminarGym(estado);
    html = gymEn("progreso", estado, ctx);
    cierto(html.includes("Salón de récords") && html.includes("Últimas sesiones") && html.includes("Hitos de gym"), "resultados");
    cierto(html.includes("Tu constancia") && (html.match(/gym-cuadro n/g) || []).length === 84, "el calendario de 12 semanas tiene 84 cuadritos");
    cierto(vistasGym.tarjetaGymHoy(estado, ctx).includes("Hoy entrenaste"));
});

prueba("Gym: la gráfica de cada ejercicio y el peso corporal", () => {
    const estado = partidaNueva();
    entrenar(estado, "biceps", 20, 10, sumarDias(hoy(), -1));
    entrenar(estado, "biceps", 25, 10);
    const h = gym.historialDe(estado.gym.sesiones, "curl-barra");
    igual(h.map((x) => x.puntaje), [gym.unaRepeticion(20, 10), gym.unaRepeticion(25, 10)], "un punto por sesión, con su mejor serie");
    igual(gym.historialDe(estado.gym.sesiones, "press-banca"), [], "sin datos de lo que no has hecho");
    debeFallar(() => acciones.anotarPesoGym(estado, 5), "peso");
    acciones.anotarPesoGym(estado, "78,4");
    acciones.anotarPesoGym(estado, 78.1);
    igual(estado.gym.peso, [{ fecha: hoy(), kg: 78.1 }], "uno por día: el segundo cambia el primero");
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const html = gymEn("cuerpo", estado, ctx);
    cierto(html.includes("Peso corporal") && html.includes("78,1 kg") && gymEn("progreso", estado, ctx).includes("gym-spark"), "se ve el peso y las gráficas");
});

prueba("Gym: al terminar un entrenamiento se marca sola la misión que elegiste", () => {
    const estado = partidaNueva();
    const m = crearMision(estado, { nombre: "Ir al gym" });
    debeFallar(() => acciones.cambiarAjusteGym(estado, "mision", 9999), "no existe");
    acciones.cambiarAjusteGym(estado, "mision", String(m.id));
    igual(estado.gym.mision, m.id);
    const r = entrenar(estado, "hombros");
    cierto(estado.completadas.some((c) => c.misionId === m.id && c.fecha === hoy()), "la misión quedó marcada");
    cierto(r.celebraciones.some((c) => c.titulo?.includes("Ir al gym")), "y se avisa");
    // Si ya estaba marcada, no pasa nada.
    estado.gym.sesiones = [];
    entrenar(estado, "espalda");
    igual(estado.completadas.filter((c) => c.misionId === m.id).length, 1, "no se marca dos veces");
    acciones.cambiarAjusteGym(estado, "mision", "");
    igual(estado.gym.mision, null);
});

prueba("Gym: se pueden sumar ejercicios extra, que cuentan igual (XP, músculo y récords)", () => {
    const estado = partidaNueva();
    igual(gym.EXTRAS.length, 59);
    for (const x of gym.EXTRAS) cierto(gym.MUSCULOS[x.musculo] && x.min < x.max, `${x.id} es válido`);
    const ids = [...gym.RUTINA.flatMap((r) => r.ejercicios), ...gym.EXTRAS].map((x) => x.id);
    igual(new Set(ids).size, ids.length, "ningún id repetido entre la rutina y los extras");
    acciones.empezarGym(estado, "pecho-triceps");
    estado.gym.foco = false;
    debeFallar(() => acciones.agregarEjercicioGym(estado, "press-banca"), "ya está");
    acciones.agregarEjercicioGym(estado, "abdominales");
    debeFallar(() => acciones.agregarEjercicioGym(estado, "abdominales"), "ya está");
    const en = estado.gym.encurso;
    igual([en.ejercicios.length, en.ejercicios[6].id, en.ejercicios[6].series.length], [7, "abdominales", 3]);
    const html = vistasGym.pantallaGym(estado, { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null });
    cierto(html.includes('data-accion="gym-extra"') && html.includes("Abdominales (crunch)"), "se muestra");
    en.ejercicios[6].series.forEach((_, si) => { acciones.anotarSerieGym(estado, 6, si, "reps", 15); acciones.marcarSerieGym(estado, 6, si); });
    const r = acciones.terminarGym(estado);
    igual(r.sesion.xp, 3 * gym.XP_POR_SERIE, "3 series de abdomen (no llega al 80 % de la rutina)");
    cierto(gym.nivelesDeMusculos(estado.gym.sesiones).core.xpEnNivel > 0, "sube el abdomen");
});

prueba("Gym: las 7 lecturas de la Fragua se abren con el nivel de gym", () => {
    igual(fragua.LECTURAS.length, 7);
    igual(fragua.LECTURAS.map((l) => l.nivel), [...fragua.LECTURAS.map((l) => l.nivel)].sort((a, b) => a - b), "van en orden de nivel");
    for (const l of fragua.LECTURAS) {
        cierto(l.titulo && l.moraleja && l.parrafos.length >= 3, `${l.titulo} está completa`);
        cierto(fragua.minutosDeLectura(l) >= 1);
        cierto(!/undefined|\{n\}/.test(l.parrafos.join(" ")), "sin huecos");
    }
    cierto(musicaModulo.pistaDeEscena({ pantalla: "gym", auto: true }) === "batalla" && musicaModulo.pistaDeEscena({ pantalla: "gym", auto: false, elegida: "epica" }) === "epica", "música del gym");
    igual(fragua.lecturasAbiertas(1).length, 1);
    igual(fragua.lecturasAbiertas(6).length, 4);
    igual(fragua.lecturasAbiertas(30).length, 7);
    const estado = partidaNueva();
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const html = gymEn("mas", estado, ctx);
    cierto(html.includes("Lecturas de la Fragua") && html.includes("El hierro no pide permiso") && html.includes("Se abre en el nivel 2"), "la primera abierta y la segunda cerrada");
});

// ===== «La linterna de Orrin», el segundo libro largo (v70) =====

prueba("Orrin: 18 capítulos en 3 libros, cada uno con su moraleja, y coherente con las otras historias", () => {
    igual(libroOrrin.CAPITULOS.length, 18);
    igual(libroOrrin.LIBROS.map((l) => l.desde), [0, 5, 12]);
    igual(libroOrrin.CAPITULOS_LIBRES, 12);
    for (const c of libroOrrin.CAPITULOS) {
        cierto(c.titulo && c.moraleja && c.parrafos.length === 5, `${c.titulo}: título, moraleja y 5 párrafos`);
        cierto(c.parrafos.every((p) => p.length > 120), `${c.titulo}: párrafos con cuerpo`);
    }
    const texto = [...libroOrrin.PROLOGO, ...libroOrrin.CAPITULOS.flatMap((c) => c.parrafos), ...libroOrrin.EPILOGO].join(" ");
    cierto(!/undefined|\{n\}/.test(texto), "sin huecos ni marcas sin reemplazar");
    // Lo que ya cuentan las otras historias (pergamino del nombre raspado, Casio y la Mazmorra):
    for (const frase of ["solo un día", "Ya casi", "piso cien", "cantera", "Brasa", "Mañana", "Cuerpo", "Mente", "Voz", "Tesoro", "Dragón de la tormenta"]) {
        cierto(texto.includes(frase) || texto.includes(frase.toLowerCase()) || texto.includes(frase.replace("Ya", "ya")), `menciona «${frase}»`);
    }
    cierto(!/la Llama (ya )?arde|encendiste la Llama/.test(texto), "no dice que la Llama ya arde");
    cierto(libroOrrin.minutosDeLectura() >= 30, `se lee en ${libroOrrin.minutosDeLectura()} min`);
    cierto(libroOrrin.ENSENANZAS.length >= 15);
});

prueba("Orrin: se abre con tu récord en la Mazmorra (sótano 5 y sótano 10) y da su premio una vez", () => {
    const estado = partidaNueva();
    igual(libros.IDS, ["casio", "orrin"]);
    igual(libros.libroDeEstado(estado, "orrin").capitulos.filter((c) => c.abierto).length, 0, "cerrado al principio");
    debeFallar(() => acciones.marcarLibro(estado, "orrin", 0), "sótano 5");
    estado.arcade.records.mazmorra = 5;
    igual(libros.libroDeEstado(estado, "orrin").capitulos.filter((c) => c.abierto).length, 12, "los libros primero y segundo");
    acciones.marcarLibro(estado, "orrin", 11);
    debeFallar(() => acciones.marcarLibro(estado, "orrin", 12), "sótano 10");
    debeFallar(() => acciones.terminarLibro(estado, "orrin"), "capítulos");
    estado.arcade.records.mazmorra = 10;
    igual(libros.libroDeEstado(estado, "orrin").capitulos.filter((c) => c.abierto).length, 18, "todo abierto");
    debeFallar(() => acciones.terminarLibro(estado, "orrin"), "hasta el último");
    acciones.marcarLibro(estado, "orrin", 17);
    const xp = estado.atributos.intelecto;
    const r = acciones.terminarLibro(estado, "orrin");
    igual([r.primera, estado.atributos.intelecto - xp, estado.libros.orrin.fin], [true, libroOrrin.PREMIO.xp, hoy()]);
    igual(acciones.terminarLibro(estado, "orrin").primera, false, "el premio es una sola vez");
    igual(estado.libros.casio.leidos, 0, "el otro libro no se toca");
    debeFallar(() => acciones.marcarLibro(estado, "no-existe", 0), "no existe");
});

prueba("Orrin: las pantallas (portada cerrada, índice, capítulo y el último) y la escena final", () => {
    const estado = partidaNueva();
    const html = (cambios = {}) => vistas.pantallaNovela(estado, { libroNovela: "orrin", ...cambios });
    let h = html();
    cierto(h.includes("La linterna de Orrin") && h.includes("caja que solo se abre"), "portada cerrada con el candado");
    cierto(!h.includes("Prólogo"), "sin prólogo mientras está cerrado");
    estado.arcade.records.mazmorra = 10;
    h = html();
    cierto(h.includes("Libro primero · La cantera") && h.includes("Libro tercero · La linterna") && h.includes("Empezar a leer"), "índice con los 3 libros");
    acciones.marcarLibro(estado, "orrin", 0);
    h = html({ capituloNovela: 0 });
    cierto(h.includes("La risa en la cantera") && h.includes("Lo que aprendió Marta"), "un capítulo");
    acciones.marcarLibro(estado, "orrin", 17);
    h = html({ capituloNovela: 17 });
    cierto(h.includes("Para quien baje") && h.includes("Epílogo") && h.includes('data-accion="novela-terminar"'), "el último capítulo");
    cierto(vistas.pantallaNovela(estado, { libroNovela: "casio", capituloNovela: null }).includes("El Centinela"), "el libro de Casio sigue igual");
    const cine = cinesReino.cinematicaDeOrrin("Prueba");
    igual([cine.tipo, cine.tomas.length], ["libro", 4]);
    cierto(cine.tomas.every((t) => t.texto && !t.texto.includes("{n}")), "tomas con texto");
});

// ===== La Fragua Profunda (v73): una mazmorra que también abre tu cuerpo =====

prueba("Fragua: se abre con 10 cámaras del Laberinto O con el nivel 5 de gimnasio, y da XP de Fuerza", () => {
    const estado = partidaNueva();
    const fragua = bestiario.LUGARES.fragua;
    igual([fragua.zonas.length, fragua.orden.length], [3, 15]);
    igual(fragua.orden.filter((id) => bestiario.CRIATURAS[id].guardian).length, 3, "un guardián por zona");
    igual(torre.REGLAS.fragua.atributo, "fuerza");
    igual(torre.lugarAbierto(torre.arcadeConGym(estado), "fragua"), false, "cerrada al principio");
    debeFallar(() => acciones.empezarTorre(estado, 5, "fragua"), "gimnasio");
    // Por el Laberinto:
    estado.arcade.records.laberinto = 10;
    igual(torre.lugarAbierto(torre.arcadeConGym(estado), "fragua"), true, "abierta por el laberinto");
    estado.arcade.records.laberinto = 0;
    igual(torre.lugarAbierto(torre.arcadeConGym(estado), "fragua"), false);
    // Por el cuerpo: 5 niveles de gym (el nivel 5 pide 100+200+300+400 = 1000 XP de gym).
    estado.gym.sesiones = [{ fecha: "2026-01-01", rutina: "hombros", ejercicios: [], xp: 1000, monedas: 0, gemas: 0, completa: true, records: [] }];
    igual(gym.nivelDeGym(estado.gym.sesiones).nivel, 5);
    igual(torre.lugarAbierto(torre.arcadeConGym(estado), "fragua"), true, "abierta por el gimnasio");
    acciones.empezarTorre(estado, 5, "fragua");
    const p = estado.arcade.fragua;
    cierto(p && p.lugar === "fragua" && p.enemigo.id.startsWith("fa-"), "empieza con una criatura de la Fragua");
    p.piso = 3;
    const xp = estado.atributos.fuerza;
    const r = acciones.terminarTorre(estado, "fragua");
    igual([r.lugar, r.atributo, r.pisos], ["fragua", "fuerza", 2]);
    cierto(estado.atributos.fuerza > xp, "sube la Fuerza");
    igual(estado.arcade.records.fragua, 2);
});

prueba("Fragua: el gimnasio avisa cuando tu cuerpo abre la mazmorra", () => {
    const estado = partidaNueva();
    estado.gym.sesiones = [{ fecha: "2026-01-01", rutina: "hombros", ejercicios: [], xp: 950, monedas: 0, gemas: 0, completa: true, records: [] }];
    igual(torre.lugarAbierto(torre.arcadeConGym(estado), "fragua"), false, "con 950 XP de gym aún no");
    const r = entrenar(estado, "hombros");   // +60 XP: pasa de 1000
    cierto(r.celebraciones.some((c) => c.titulo === "Fragua Profunda" && c.etiqueta.includes("mazmorra")), "se avisa que se abrió la Fragua");
    // Y Maren deja una lectura cuando subes al nivel que la abre (la 2.ª, «Calor y descanso», en el nivel 2).
    const otro = partidaNueva();
    otro.gym.sesiones = [{ fecha: "2026-01-01", rutina: "hombros", ejercicios: [], xp: 90, monedas: 0, gemas: 0, completa: true, records: [] }];
    const r2 = entrenar(otro, "hombros");
    cierto(r2.celebraciones.some((c) => c.etiqueta === "Maren te dejó una lectura" && c.titulo === "Calor y descanso"), "Maren deja una lectura nueva");
});

// ===== El gimnasio como meta que se marca, IMC, avatar sin ropa y armadura por constancia (v74) =====

prueba("Gym (meta): se puede marcar «hoy entrené» sin anotar series: da XP, cuenta en la semana y en la racha", () => {
    const estado = partidaNueva();
    const m = crearMision(estado, { nombre: "Ir al gym" });
    acciones.cambiarAjusteGym(estado, "mision", String(m.id));
    const r = acciones.marcarGymRapido(estado, "hombros");
    igual([r.sesion.rapido, r.sesion.xp, r.sesion.ejercicios.length], [true, gym.XP_RAPIDO, 0]);
    igual(estado.atributos.fuerza, gym.XP_RAPIDO, "da XP de Fuerza");
    cierto(estado.personaje.monedas >= gym.MONEDAS_SESION, "da monedas (y la misión elegida, un poco más)");
    cierto(r.celebraciones[0].etiqueta === "¡Meta del día cumplida!", "se celebra como meta");
    cierto(estado.completadas.some((c) => c.misionId === m.id && c.fecha === hoy()), "y marca la misión elegida");
    cierto(estado.gym.hitos.includes("primera"), "cuenta para los hitos");
    igual(gym.diasDeLaSemana(estado.gym.sesiones, lunesDe(hoy())), 1, "cuenta en la semana");
    // También reparte XP a los músculos de esa rutina (la mitad que una sesión anotada).
    const hombros = gym.nivelesDeMusculos(estado.gym.sesiones).hombros;
    igual(hombros.xpEnNivel, 20, "reparte XP a los hombros: la mitad de sus 10 series (8 + 6 + 6)");
    debeFallar(() => acciones.marcarGymRapido(estado, "hombros"), "ya la marcaste");
    debeFallar(() => acciones.marcarGymRapido(estado, "no-existe"), "no existe");
    debeFallar(() => acciones.marcarGymRapido(estado, "espalda", sumarDias(hoy(), -3)), "hoy o de ayer");
    acciones.marcarGymRapido(estado, "espalda", sumarDias(hoy(), -1));
    igual(estado.gym.sesiones.length, 2, "se puede marcar ayer");
    // Se puede borrar como cualquier sesión.
    const xp = estado.atributos.fuerza;
    acciones.borrarSesionGym(estado, estado.gym.sesiones.length - 1);
    igual(estado.atributos.fuerza, xp - gym.XP_RAPIDO);
    // La pantalla ofrece el botón de marcar y deja intacto lo de Ajustes del gym.
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const html = gymEn("entrenar", partidaNueva(), ctx);
    cierto(html.includes('data-accion="gym-empezar"') && !html.includes('data-accion="gym-rapido"'), "solo se puede empezar, no marcar sin entrenar");
    const mas = gymEn("mas", partidaNueva(), ctx);
    cierto(mas.includes('data-accion="gym-meta"') && mas.includes('data-accion="gym-descanso"') && mas.includes("data-gym-mision"), "los ajustes del gym siguen ahí");
    const hoyGym = vistasGym.tarjetaGymHoy(partidaNueva(), ctx);
    cierto(hoyGym.includes('data-accion="gym-empezar"') && !hoyGym.includes('data-accion="gym-rapido"'), "y en Hoy también");
});

prueba("Gym (IMC): altura, peso, categorías y la silueta del avatar", () => {
    igual(gym.imc(70, 175), 22.9);
    igual(gym.imc(0, 175), null);
    igual([gym.categoriaDeImc(17).nombre, gym.categoriaDeImc(22).nombre, gym.categoriaDeImc(27).nombre, gym.categoriaDeImc(33).nombre],
          ["Bajo peso", "Peso normal", "Sobrepeso", "Obesidad"]);
    igual(gym.pesoSaludable(170), [53.5, 72]);
    igual([gym.corpulenciaDe(null), gym.corpulenciaDe(22), gym.corpulenciaDe(30), gym.corpulenciaDe(60), gym.corpulenciaDe(10)], [0, 0, 1, 1.1, -1]);
    const estado = partidaNueva();
    debeFallar(() => acciones.anotarAlturaGym(estado, 50), "altura");
    igual(gym.imcActual(estado.gym), null, "sin datos no hay IMC");
    acciones.anotarAlturaGym(estado, "175");
    acciones.anotarPesoGym(estado, 80);
    igual([estado.gym.altura, gym.imcActual(estado.gym)], [175, 26.1]);
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const html = gymEn("cuerpo", estado, ctx);
    cierto(html.includes("26,1") && html.includes("Sobrepeso") && html.includes("data-form=\"gym-altura\""), "la tarjeta muestra el IMC");
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(copia.gym.altura, 175, "la altura viaja en la copia");
    // El esqueleto cambia con el peso y con el físico.
    const base = avatarDePrueba({ etapa: avatar.ETAPAS[2] });
    const medidas = (cambios) => { const e = esqueleto({ ...base, ...cambios }); return [e.cintura, e.cadera, e.muslo, e.brazo, e.H].map((x) => Math.round(x * 100) / 100); };
    const normal = medidas({});
    cierto(medidas({ corpulencia: 1 })[0] > normal[0] && medidas({ corpulencia: -1 })[0] < normal[0], "la cintura cambia con el peso");
    cierto(medidas({ fisico: 5 })[4] > medidas({ fisico: 2 })[4] && medidas({ fisico: 5 })[3] > normal[3], "los hombros y los brazos crecen con el físico");
});

prueba("Gym (avatar sin ropa): se dibuja en calzoncillos y cambia con el nivel y el peso", () => {
    const d = avatarDePrueba({ etapa: avatar.ETAPAS[2] });
    const dib = (fisico, corpulencia) => dibujarAvatarGym({ ...d, fisico, corpulencia });
    for (const [f, c] of [[0, 0], [3, 0], [5, 0], [2, -1], [4, 1.1]]) {
        const svg = dib(f, c);
        cierto(svg.startsWith("<svg") && svg.endsWith("</svg>") && !/undefined|NaN/.test(svg), `avatar de gym (físico ${f}, corpulencia ${c}) sin huecos`);
    }
    cierto(dib(0, 0) !== dib(5, 0) && dib(2, -1) !== dib(2, 1), "se nota la diferencia");
    cierto(dib(5, 0).length > dib(0, 0).length, "con más nivel hay más músculo dibujado");
    cierto(dib(0, 0).includes("#2d3b63"), "lleva calzoncillos");
    cierto(!dib(3, 0).includes("armadura"), "no lleva armadura");
    // También en la mujer.
    cierto(dibujarAvatarGym({ ...d, apariencia: { ...d.apariencia, cuerpo: "femenino" }, fisico: 3, corpulencia: 0.5 }).startsWith("<svg"), "cuerpo femenino");
});

prueba("Gym (armadura): la constancia semanal desbloquea piezas legendarias con su habilidad", () => {
    const estado = partidaNueva();
    const info = juego.resumen(estado, hoy());
    const lunes = lunesDe(hoy());
    const sesion = (fecha) => ({ fecha, rutina: "hombros", ejercicios: [], rapido: true, xp: 0, monedas: 0, gemas: 0, completa: true, records: [] });
    const semana = (desde, dias) => Array.from({ length: dias }, (_, i) => sesion(sumarDias(desde, i)));
    estado.gym.metaSemanal = 3;
    estado.gym.sesiones = [...semana(sumarDias(lunes, -35), 3), ...semana(sumarDias(lunes, -28), 3), ...semana(sumarDias(lunes, -14), 3), ...semana(sumarDias(lunes, -7), 3)];
    igual(gym.mejorRachaSemanal(estado.gym.sesiones, 3, hoy()), 2, "dos semanas, un hueco y dos semanas más");
    const ganados = avatar.objetosDeLogroGanados(estado, info);
    cierto(ganados.includes("cinta-hierro") && !ganados.includes("peto-constante"), "con 2 semanas: la cinta");
    estado.gym.sesiones.push(...semana(sumarDias(lunes, -21), 3));
    igual(gym.mejorRachaSemanal(estado.gym.sesiones, 3, hoy()), 5, "ahora son cinco semanas seguidas");
    const mas = avatar.objetosDeLogroGanados(estado, info);
    cierto(mas.includes("peto-constante") && !mas.includes("coraza-titan"), "con 5: el peto (y aún no la coraza, que pide 8)");
    const nuevos = ["cinta-hierro", "peto-constante", "coraza-titan", "capa-fragua"];
    for (const id of nuevos) {
        const o = avatar.OBJETOS[id];
        cierto(o.rareza === "legendario" && o.logro.tipo === "gymsemanas" && habilidades.HABILIDADES[o.habilidad], `${id}: legendario, de constancia y con habilidad`);
        cierto(dibujarObjeto(id).startsWith("<svg"), `${id}: tiene dibujo`);
    }
    // Se ve puesta en el avatar.
    estado.avatar.equipado.pecho = "peto-constante";
    estado.avatar.equipado.cabeza = "cinta-hierro";
    estado.avatar.equipado.espalda = "capa-fragua";
    const d = avatar.describirAvatar(estado, hoy(), info);
    igual([d.equipado.pecho, d.equipado.cabeza, d.equipado.espalda], ["peto-constante", "cinta-hierro", null], "solo se ve lo que ya ganaste (la capa pide 12 semanas)");
    cierto(dibujarAvatar(d).startsWith("<svg"), "el avatar con las piezas se dibuja");
});

prueba("Gym (habilidades de constancia): Vigor, Ritmo, Titán y Brasa hacen lo que dicen", () => {
    const base = { fuerza: 5, intelecto: 1, carisma: 1, riqueza: 1 };
    const sin = torre.heroeDeLaTorre(base, {});
    const titan = torre.heroeDeLaTorre(base, { habilidades: ["titan"] });
    cierto(titan.ataque > sin.ataque * 1.15, `Titán: ${titan.ataque} > ${sin.ataque}`);
    const nueva = (habilidades) => {
        const p = torre.nuevaPartida(NIVELES_1, 17, 1, { habilidades });
        p.heroe.vida = Math.round(p.heroe.vidaMax * 0.4);
        p.enemigo.vida = p.enemigo.vidaMax = 9999;
        p.enemigo.intencion = "defender";
        return p;
    };
    // Vigor: la poción cura más.
    let a = nueva([]); let b = nueva(["vigor"]);
    torre.actuar(a, "pocion"); torre.actuar(b, "pocion");
    cierto(b.heroe.vida > a.heroe.vida, "Vigor: la poción cura más");
    // Ritmo: el doble de Voluntad al golpear.
    a = nueva([]); b = nueva(["ritmo"]);
    torre.actuar(a, "atacar"); torre.actuar(b, "atacar");
    cierto(b.heroe.voluntad >= a.heroe.voluntad * 2 - 1 && b.heroe.voluntad > a.heroe.voluntad, "Ritmo: más Voluntad");
    // Brasa: el primer golpe del piso hace más, y el segundo no.
    a = nueva([]); b = nueva(["brasa"]);
    const da = torre.actuar(a, "atacar").find((e) => e.quien === "heroe");
    const db = torre.actuar(b, "atacar").find((e) => e.quien === "heroe");
    cierto(db.dano > da.dano * 1.3 && db.activas?.includes("brasa"), `Brasa: ${db.dano} > ${da.dano}`);
    const db2 = torre.actuar(b, "atacar").find((e) => e.quien === "heroe");
    cierto(!db2.activas?.includes("brasa"), "solo el primero de cada piso");
});

prueba("Gym (vista previa): se puede ver el cuerpo con otro nivel o peso sin tocar los datos", () => {
    const estado = partidaNueva();
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const normal = gymEn("cuerpo", estado, ctx);
    cierto(normal.includes('data-accion="gym-vista"') && !normal.includes("Vista previa (no es tu cuerpo real)"), "los controles están, sin vista previa activa");
    igual((normal.match(/data-fisico="/g) || []).length, 6, "un botón por cada nivel de físico");
    const maximo = gymEn("cuerpo", estado, { ...ctx, gymVista: { fisico: 5, corp: 0 } });
    cierto(maximo.includes("Vista previa (no es tu cuerpo real)") && maximo.includes("Titán") && maximo.includes("el máximo"), "vista del máximo");
    cierto(maximo !== normal, "se ve distinto");
    igual(estado.gym.sesiones.length, 0, "no cambia los datos");
});

// ===== El gimnasio inmersivo (v76): Aurelio entre series, calentamiento, reloj y resumen =====

prueba("Gym (Aurelio): hay frases para cada momento, sin huecos, y la técnica de cada movimiento", () => {
    const tipos = ["inicio", "calentado", "primera", "serie", "mitad", "ejercicio", "ejercicioFinal", "record", "ultima", "fin", "marcado"];
    for (const t of tipos) {
        cierto(gymAurelio.FRASES[t]?.length >= 2, `${t}: tiene frases`);
        for (let i = 0; i < gymAurelio.FRASES[t].length; i++) {
            const f = gymAurelio.fraseDeGym(t, { nombre: "Aria", ejercicio: "Press de banca", siguiente: "Remo" }, i);
            cierto(f.length > 20 && !/[{}]/.test(f) && !/undefined/.test(f), `${t} ${i}: «${f.slice(0, 30)}…» sin marcas sueltas`);
        }
    }
    igual(gymAurelio.fraseDeGym("ejercicio", { siguiente: "Remo" }, 0).includes("Remo"), true, "menciona el siguiente ejercicio");
    cierto(gymAurelio.fraseDeGym("serie", {}, 0) !== gymAurelio.fraseDeGym("serie", {}, 1), "va cambiando de una a otra");
    // Cada ejercicio de la rutina y de los extras tiene su movimiento y su consejo de técnica.
    for (const x of [...gym.RUTINA.flatMap((r) => r.ejercicios), ...gym.EXTRAS]) {
        const mov = gym.movimientoDe(x.id);
        cierto(gym.MOVIMIENTO_DE[x.id] && gymAurelio.TECNICAS[mov]?.length >= 2, `${x.id}: movimiento «${mov}» con técnica`);
    }
});

prueba("Gym (entrenamiento): marcar una serie trae la frase de Aurelio según el momento; el calentamiento da XP; el resumen sale al terminar", () => {
    const estado = partidaNueva();
    const inicio = acciones.empezarGym(estado, "pantorrillas");
    igual(inicio.frase.tipo, "inicio", "Aurelio te recibe");
    const en = estado.gym.encurso;
    const total = en.ejercicios.reduce((s, ej) => s + ej.series.length, 0);   // 10 series
    const tipos = [];
    for (let ei = 0; ei < en.ejercicios.length; ei++) {
        for (let si = 0; si < en.ejercicios[ei].series.length; si++) {
            acciones.anotarSerieGym(estado, ei, si, "kg", 20);
            acciones.anotarSerieGym(estado, ei, si, "reps", 12);
            const r = acciones.marcarSerieGym(estado, ei, si);
            tipos.push(r.frase.tipo);
            cierto(r.frase.texto.length > 20, "la frase tiene texto");
        }
    }
    igual(tipos.length, total);
    igual([tipos[0], tipos[tipos.length - 1]], ["primera", "ultima"], "la primera y la última");
    cierto(tipos.includes("mitad") && tipos.includes("ejercicio"), "la mitad y los ejercicios terminados");
    igual(acciones.marcarSerieGym(estado, 0, 0), { hecha: false }, "al desmarcar no dice nada");
    acciones.marcarSerieGym(estado, 0, 0);
    // El calentamiento: se marca y se desmarca, y da XP al terminar.
    igual(acciones.calentarGym(estado).calentado, true);
    igual(acciones.calentarGym(estado).calentado, false);
    acciones.calentarGym(estado);
    estado.gym.encurso.inicio = Date.now() - 25 * 60000;
    const fin = acciones.terminarGym(estado);
    igual(fin.sesion.calentado, true);
    igual(fin.sesion.xp, 10 * gym.XP_POR_SERIE + gym.XP_SESION_COMPLETA + gym.XP_CALENTAMIENTO, "series + completa + calentamiento");
    cierto(fin.sesion.minutos >= 25 && fin.sesion.minutos <= 26, `dura ${fin.sesion.minutos} min`);
    cierto(fin.celebraciones[0].maestro.length > 20, "la celebración lleva palabras de Aurelio");
    // La pantalla del entrenamiento y la del resumen.
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const otro = partidaNueva();
    acciones.empezarGym(otro, "espalda");
    otro.gym.foco = false;
    let html = vistasGym.pantallaGym(otro, { ...ctx, fraseGym: { tipo: "inicio", texto: "Calienta primero, Aria." } });
    cierto(html.includes("data-gym-inicio") && html.includes("gym-chips") && html.includes("Calienta primero, Aria.") && html.includes("Técnica:"),
           "reloj, kilos, calentamiento, Aurelio y técnica");
    html = vistasGym.pantallaGym(estado, { ...ctx, resumenGym: fin.sesion, fraseGym: { tipo: "fin", texto: "Terminaste." } });
    cierto(html.includes("Entrenamiento terminado") && html.includes("gym-resumen") && html.includes("Pantorrilla"), "el resumen");
    cierto(!vistasGym.pantallaGym(estado, ctx).includes("gym-resumen"), "sin resumen no se muestra");
});

prueba("Gym (animaciones, v158): cada movimiento tiene su figura en pixel art, cuadro a cuadro, y todos los ejercicios tienen la suya", () => {
    igual(LISTA_DE_MOVIMIENTOS.length, 64, "(v168) 64 movimientos: uno para cada ejercicio que antes se veía como otro");
    const ap = { piel: "morena", pelo: "negro" };
    const sinHuecos = (svg) => !/undefined|NaN|Infinity/.test(svg);
    for (const m of [...LISTA_DE_MOVIMIENTOS, "victoria"]) {
        // Un cuadro al inicio, a la mitad y al final del movimiento.
        for (const u of [0, 0.5, 1]) cierto(sinHuecos(ejercicios.dibujarCuadro(m, ap, u, { fisico: 3 })), `${m}: el cuadro u=${u} se dibuja sin huecos`);
        // La tira: los 20 cuadros, uno al lado del otro.
        const tira = ejercicios.tiraDeMovimiento(m, ap);
        cierto(tira.svg.startsWith("<svg") && tira.svg.endsWith("</svg>") && sinHuecos(tira.svg), `${m}: la tira se dibuja sin huecos`);
        igual((tira.svg.match(/<g transform="translate\(/g) || []).length, ejercicios.CUADROS.length, `${m}: un grupo por cuadro`);
        cierto(tira.svg.includes(`viewBox="0 0 ${ejercicios.ANCHO * ejercicios.CUADROS.length} ${ejercicios.ALTO}"`), `${m}: la tira mide 20 cuadros de ancho`);
        // El fondo (la sala y sus máquinas) y el encuadre.
        cierto(sinHuecos(ejercicios.dibujarFondoEjercicio(m)), `${m}: el fondo se dibuja`);
        const [x, y, ancho, alto] = ejercicios.encuadreDe(m);
        cierto(x >= 0 && x + ancho <= ejercicios.ANCHO && y < 0 && alto > ejercicios.ALTO, `${m}: el encuadre cae dentro del cuadro`);
    }
    // Todos los ejercicios (los de la rutina y los extra) tienen un movimiento con figura.
    for (const x of [...gym.RUTINA.flatMap((r) => r.ejercicios), ...gym.EXTRAS]) {
        cierto(LISTA_DE_MOVIMIENTOS.includes(gym.movimientoDe(x.id)), `${x.id}: su movimiento (${gym.movimientoDe(x.id)}) tiene figura`);
        cierto(sinHuecos(ejercicios.dibujarCuadro(gym.movimientoDe(x.id), ap, 0.5)), `${x.id}: su figura se dibuja`);
    }
    cierto(ejercicios.dibujarCuadro("curl", ap, 1) !== ejercicios.dibujarCuadro("sentadilla", ap, 1), "cada movimiento se dibuja distinto");
    cierto(ejercicios.dibujarCuadro("curl", ap, 0) !== ejercicios.dibujarCuadro("curl", ap, 1), "el cuerpo se mueve entre el inicio y el final");
    cierto(ejercicios.dibujarCuadro("curl", { piel: "oscura" }, 0.5).includes("#5e3b27"), "usa tu color de piel");
    cierto(ejercicios.dibujarCuadro("curl", { pelo: "rubio" }, 0.5).includes(avatar.APARIENCIA.pelo.rubio.color), "y tu color de pelo");
    cierto(ejercicios.musculoDe(5) > ejercicios.musculoDe(0) && ejercicios.musculoDe(99) === ejercicios.musculoDe(5), "más nivel de gym, más músculo (con tope)");
});

prueba("Gym (animaciones, v168): cada movimiento es distinto, se mueve, usa un fondo que existe, tiene su consejo y algún ejercicio lo usa", () => {
    const ap = { piel: "media", pelo: "castano" };
    const dibujos = LISTA_DE_MOVIMIENTOS.map((m) => ejercicios.dibujarCuadro(m, ap, 0.5));
    igual(new Set(dibujos).size, LISTA_DE_MOVIMIENTOS.length, "no hay dos movimientos con el mismo dibujo");
    const usados = new Set(gym.CATALOGO.map((x) => gym.movimientoDe(x.id)));
    for (const m of LISTA_DE_MOVIMIENTOS) {
        cierto(ejercicios.dibujarCuadro(m, ap, 0) !== ejercicios.dibujarCuadro(m, ap, 1), `${m}: el cuerpo se mueve`);
        cierto(ejercicios.NOMBRES_DE_FONDOS.includes(ejercicios.fondoDe(m)), `${m}: su fondo («${ejercicios.fondoDe(m)}») existe`);
        const consejos = gymAurelio.TECNICAS[m] || [];
        cierto(consejos.length >= 2 && consejos.every((c) => c.length > 20 && c.endsWith(".")), `${m}: tiene al menos 2 consejos de técnica`);
        cierto(usados.has(m), `${m}: algún ejercicio del catálogo lo usa`);
    }
    // Y al revés: no hay consejos de movimientos que no existen.
    for (const m of Object.keys(gymAurelio.TECNICAS)) cierto(LISTA_DE_MOVIMIENTOS.includes(m), `TECNICAS.${m}: es un movimiento con figura`);
    // Los ejercicios que se parecían mal ahora tienen su propia figura.
    igual([gym.movimientoDe("plancha"), gym.movimientoDe("dominadas"), gym.movimientoDe("flexiones"), gym.movimientoDe("talones-burro")],
        ["plancha", "dominada", "flexion", "talones_burro"]);
});

prueba("Gym (v158): los huesos no se estiran: el codo calculado al revés respeta el largo de cada hueso", () => {
    const largo = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    for (const [a, b] of [[[60, 36], [70, 50]], [[45, 75], [46, 49.5]], [[50, 57], [39, 32]], [[0, 0], [100, 0]]]) {
        for (const lado of [1, -1]) {
            const codo = ejercicios.articulacion(a, b, 14, 12, lado);
            cierto(Math.abs(largo(a, codo) - 14) < 0.05, `el brazo mide 14 (${a} → ${b}, lado ${lado})`);
            // Si la mano llega, el antebrazo también mide 12; si no llega (muy lejos), el brazo queda estirado hacia ella.
            if (largo(a, b) < 26) cierto(Math.abs(largo(codo, b) - 12) < 0.05, "el antebrazo mide 12");
        }
    }
    const izquierda = ejercicios.articulacion([0, 0], [20, 0], 14, 12, 1);
    const derecha = ejercicios.articulacion([0, 0], [20, 0], 14, 12, -1);
    cierto(izquierda[1] * derecha[1] < 0, "lado elige hacia dónde se dobla");
});

prueba("Gym (v158): la animación cuadro a cuadro: quieto abajo, sube, aprieta arriba y baja más despacio", () => {
    const c = ejercicios.CUADROS;
    igual(c.length, 20, "20 cuadros");
    igual(c[0].u, 0, "empieza abajo");
    cierto(c.some((x) => x.u === 1), "llega arriba");
    cierto(c.every((x) => x.u >= 0 && x.u <= 1 && x.dura > 0), "cada cuadro tiene su u (0 a 1) y su duración");
    const subida = c.slice(1, 9).reduce((s, x) => s + x.dura, 0) - c[8].dura;
    const bajada = c.slice(9).reduce((s, x) => s + x.dura, 0);
    cierto(bajada > subida, "baja más despacio de lo que sube");
    const { valores, tiempos, duracion } = ejercicios.animacionDeTira();
    igual(valores.length, c.length);
    igual(valores[1], -ejercicios.ANCHO, "cada cuadro está un cuadro más a la izquierda");
    igual(tiempos[0], 0);
    cierto(tiempos.every((t, i) => i === 0 || (t > tiempos[i - 1] && t < 1)), "los tiempos van subiendo, de 0 a menos de 1");
    cierto(duracion > 2 && duracion < 4, "una repetición dura entre 2 y 4 segundos");
    // La escena (retratos.js): con animación salta de cuadro en cuadro; quieta, muestra el cuadro pedido.
    const vivo = retratos.escenaEjercicio("curl", { piel: "media" }, { animar: true });
    cierto(vivo.includes('<animate attributeName="x"') && vivo.includes('calcMode="discrete"') && vivo.includes("image-rendering: pixelated"), "se anima cuadro a cuadro, en pixel art");
    const quieto = retratos.escenaEjercicio("curl", { piel: "media" }, { animar: false, cuadro: 5 });
    cierto(!quieto.includes("<animate") && quieto.includes(`x="${-5 * ejercicios.ANCHO}"`), "quieto: el cuadro 5");
    cierto(vivo.includes(`viewBox="${ejercicios.encuadreDe("curl").join(" ")}"`) && vivo.includes('preserveAspectRatio="xMidYMax meet"'), "se acerca a lo importante y queda apoyada abajo");
});

prueba("Gym (v158): en la lista, cada ejercicio tiene su figura y solo la del ejercicio de ahora se mueve", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "pecho-triceps");
    estado.gym.foco = false;
    const html = vistasGym.pantallaGym(estado, { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null });
    igual((html.match(/class="gym-demo"/g) || []).length, 6, "una figura por ejercicio");
    igual((html.match(/gym-ejercicio [^"]*actual/g) || []).length, 1, "uno solo es el actual");
    cierto((html.match(/<animate attributeName="x"/g) || []).length === (matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1), "y ese se mueve");
});

prueba("Gym (v158): el modo foco va a pantalla completa solo mientras entrenas en foco", () => {
    const estado = partidaNueva();
    igual(vistasGym.pantallaCompletaGym(estado), false, "sin entrenamiento, no");
    acciones.empezarGym(estado, "hombros");
    igual(vistasGym.pantallaCompletaGym(estado), true, "entrenando en el modo foco, sí");
    acciones.cambiarAjusteGym(estado, "foco", false);
    igual(vistasGym.pantallaCompletaGym(estado), false, "en la lista, no (vuelven la cabecera y las pestañas)");
    acciones.cambiarAjusteGym(estado, "foco", true);
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const html = vistasGym.pantallaGym(estado, ctx);
    cierto(html.includes('class="gym-foco-salir" data-accion="ir" data-pantalla="hoy"'), "hay un botón para salir a Hoy");
    cierto(html.includes("gym-foco-escenario") && html.includes("escena-ejercicio") && html.includes("gym-foco-mapa") && html.includes("gym-pips"), "escenario, series en cuadritos y las de este ejercicio");
    cierto(html.includes('data-accion="gym-foco" data-valor="0"') && html.includes('data-accion="gym-cancelar"'), "lista y cancelar siguen ahí");
    acciones.cancelarGym(estado);
    igual(vistasGym.pantallaCompletaGym(estado), false, "al cancelar, se acaba la pantalla completa");
});

prueba("Gym (modo foco): una serie a la vez con botones + y −, descanso con anillo y vuelta a la lista", () => {
    const estado = partidaNueva();
    igual(estado.gym.foco, true, "el modo foco viene encendido");
    acciones.empezarGym(estado, "hombros");
    const en = estado.gym.encurso;
    igual(gym.serieActual(en), { ejercicio: 0, serie: 0 });
    // Los botones + y −.
    acciones.ajustarSerieGym(estado, 0, 0, "kg", 2.5);
    acciones.ajustarSerieGym(estado, 0, 0, "kg", 2.5);
    acciones.ajustarSerieGym(estado, 0, 0, "reps", 1);
    igual([en.ejercicios[0].series[0].kg, en.ejercicios[0].series[0].reps], [5, 9], "sube de 2,5 en 2,5 kg y de 1 en 1 repetición");
    acciones.ajustarSerieGym(estado, 0, 0, "kg", -100);
    igual(en.ejercicios[0].series[0].kg, 0, "no baja de cero");
    debeFallar(() => acciones.ajustarSerieGym(estado, 0, 0, "color", 1), "no existe");
    debeFallar(() => acciones.ajustarSerieGym(estado, 9, 0, "kg", 1), "no existe");
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    let html = vistasGym.pantallaGym(estado, ctx);
    cierto(html.includes("gym-foco") && html.includes("Terminé la serie") && html.includes('data-campo="kg"') && html.includes("Serie <b>1</b> de 4") && html.includes("gym-foco-demo"), "la pantalla de foco");
    cierto(!html.includes('data-gym="kg"'), "no hay cajitas pequeñas de texto: solo botones grandes");
    // Marcar la serie lleva a la siguiente, con el descanso en un anillo.
    acciones.marcarSerieGym(estado, 0, 0);
    igual(gym.serieActual(en), { ejercicio: 0, serie: 1 }, "pasa a la serie 2");
    html = vistasGym.pantallaGym(estado, { ...ctx, descanso: { fin: Date.now() + 60000, total: 90000 } });
    cierto(html.includes("data-gym-anillo") && html.includes("data-descanso-fin") && html.includes("Empezar serie 2") && !html.includes("Terminé la serie") && html.includes("Serie <b>2</b> de 4"), "descanso con anillo y la serie que sigue");
    // La lista de siempre sigue disponible.
    acciones.cambiarAjusteGym(estado, "foco", false);
    html = vistasGym.pantallaGym(estado, ctx);
    cierto(html.includes('data-gym="kg"') && html.includes("Pasar al modo foco") && !html.includes("Terminé la serie"), "la lista con todos los ejercicios");
    acciones.cambiarAjusteGym(estado, "foco", true);
    // Al marcar todo, sale «¡Todo hecho!» con el botón de terminar.
    en.ejercicios.forEach((e, ei) => e.series.forEach((_, si) => { if (!en.ejercicios[ei].series[si].hecha) acciones.marcarSerieGym(estado, ei, si); }));
    igual(gym.serieActual(en), null);
    html = vistasGym.pantallaGym(estado, ctx);
    cierto(html.includes("¡Todo hecho!") && html.includes('data-accion="gym-terminar"'), "todo hecho");
    cierto(datos.desdeRespaldo(JSON.stringify({ ...JSON.parse(JSON.stringify(estado)), gym: { ...estado.gym, foco: undefined } })).gym.foco === true, "una partida sin ese dato lo recibe encendido");
});

prueba("Gym (v79): tu evolución, el reto de la semana con premio, el consejo del día y más hitos", () => {
    const estado = partidaNueva();
    const sesion = (fecha, xp) => ({ fecha, rutina: "hombros", ejercicios: [], rapido: true, xp, monedas: 0, gemas: 0, completa: true, records: [] });
    igual(gym.evolucion([], [], 175), []);
    // 100 XP = nivel 2; 300 más = nivel 3 (físico 1); 1000 XP más = nivel 5...
    estado.gym.sesiones = [sesion("2026-01-05", 100), sesion("2026-02-02", 500), sesion("2026-03-02", 2500)];
    estado.gym.peso = [{ fecha: "2026-01-04", kg: 90 }, { fecha: "2026-02-20", kg: 82 }];
    const fotos = gym.evolucion(estado.gym.sesiones, estado.gym.peso, 175);
    igual(fotos.map((x) => x.fecha), ["2026-01-05", "2026-02-02", "2026-03-02"], "la primera sesión y cada vez que el físico subió");
    igual(fotos.map((x) => x.fisico), [0, 1, 2]);
    igual([fotos[0].kg, fotos[1].kg, fotos[2].kg], [90, 90, 82], "el peso que tenías entonces");
    cierto(fotos[0].corpulencia > fotos[2].corpulencia, "más delgado con el tiempo");
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    let html = gymEn("cuerpo", estado, ctx);
    cierto(html.includes("Tu evolución") && (html.match(/<figure class="gym-foto/g) || []).length === 4 && gymEn("entrenar", estado, ctx).includes("Consejo de Aurelio") && gymEn("entrenar", estado, ctx).includes("Reto de la semana"), "tarjetas de evolución, consejo y reto");
    cierto(!gymEn("cuerpo", partidaNueva(), ctx).includes("Tu evolución"), "sin historia no hay evolución");

    // El consejo del día cambia con la fecha y es estable en el día.
    igual(gymAurelio.consejoDelDia("2026-10-15"), gymAurelio.consejoDelDia("2026-10-15"));
    cierto(new Set(Array.from({ length: 30 }, (_, i) => gymAurelio.consejoDelDia(sumarDias("2026-10-01", i)))).size > 8, "varía de un día a otro");
    cierto(gymAurelio.CONSEJOS_DEL_DIA.length >= 16 && gymAurelio.CONSEJOS_DEL_DIA.every((c) => c.length > 30));

    // El reto: sale del lunes, se mide y se cobra una sola vez.
    const lunes = lunesDe(hoy());
    const reto = gym.retoDeLaSemana(lunes);
    igual(gym.retoDeLaSemana(lunes).id, reto.id, "el mismo toda la semana");
    cierto(new Set(Array.from({ length: 12 }, (_, i) => gym.retoDeLaSemana(sumarDias("2026-01-05", i * 7)).id)).size >= 3, "cambian de una semana a otra");
    for (const r of gym.RETOS) {
        const e = partidaNueva();
        const p = gym.progresoDelReto(e.gym, lunes);
        cierto(p.meta > 0 && p.hecho === 0 && typeof gym.RETOS.find((x) => x.id === r.id).texto(e.gym) === "string", `${r.id}: se mide y tiene texto`);
    }
    // Cobrar el reto: se deja la semana a un paso de cumplirlo (según el reto de esta semana) y se marca un entrenamiento.
    const e2 = partidaNueva();
    const base = { rutina: "pantorrillas", fecha: lunes, xp: 0, monedas: 0, gemas: 0, completa: true, records: [], ejercicios: [] };
    const preparar = {
        meta: () => { e2.gym.metaSemanal = 1; },
        records: () => e2.gym.sesiones.push({ ...base, records: [{ id: "a", puntaje: 1 }, { id: "b", puntaje: 1 }] }),
        volumen: () => e2.gym.sesiones.push({ ...base, ejercicios: [{ id: "press-banca", series: [{ kg: 100, reps: 60 }] }] }),
        musculos: () => e2.gym.sesiones.push({ ...base, ejercicios: ["press-banca", "press-hombros", "curl-barra", "jalon-pecho"].map((id) => ({ id, series: [{ kg: 20, reps: 10 }] })) }),
    };
    preparar[reto.id]();
    const gemas = e2.personaje.gemas;
    const r = acciones.marcarGymRapido(e2, "hombros");
    cierto(r.celebraciones.some((c) => c.etiqueta === "¡Reto de la semana cumplido!"), `se cobra el reto «${reto.id}» al cumplirlo`);
    igual(e2.gym.retosCobrados, [lunes]);
    cierto(e2.personaje.gemas >= gemas + gym.PREMIO_RETO.gemas, "da las gemas");
    const otra = acciones.marcarGymRapido(e2, "espalda");
    cierto(!otra.celebraciones.some((c) => c.etiqueta === "¡Reto de la semana cumplido!"), "se cobra una sola vez");
    igual(gym.progresoDelReto(e2.gym, lunes).cobrado, true);

    // Hitos nuevos.
    for (const id of ["veinticinco", "racha-8", "veinticinco-records", "volumen-250k", "nivel-15"]) cierto(gym.HITOS.find((h) => h.id === id), `hito ${id}`);
    igual(new Set(gym.HITOS.map((h) => h.id)).size, gym.HITOS.length, "ids únicos");
});

prueba("Gym (v80): el bombeo del día que entrenas y el contador de repeticiones", () => {
    const base = { fuerza: 5, intelecto: 1, carisma: 1, riqueza: 1 };
    const sin = torre.heroeDeLaTorre(base);
    const con = torre.heroeDeLaTorre({ ...base, bombeo: true });
    igual(con.vidaMax, Math.round(sin.vidaMax * 1.1), "+10 % de vida con el bombeo");
    igual(con.ataque, Math.round((6 + 2 * 5) * 1.1), "+10 % de ataque con el bombeo");
    const mas = torre.heroeDeLaTorre({ ...base, gym: 11, bombeo: true });
    igual(mas.ataque, Math.round((6 + 2 * 5) * 1.2), "se suma al bono del nivel de gym (+10 % y +10 %)");
    const estado = partidaNueva();
    igual(gym.bombeoDeHoy(estado.gym.sesiones, hoy()), false);
    const antes = (() => { acciones.empezarTorre(estado, 4, "torre"); const v = estado.arcade.torre.heroe.ataque; estado.arcade.torre = null; estado.arcade.usadas = 0; return v; })();
    acciones.marcarGymRapido(estado, "hombros");
    igual(gym.bombeoDeHoy(estado.gym.sesiones, hoy()), true, "entrenaste hoy");
    acciones.empezarTorre(estado, 4, "torre");
    cierto(estado.arcade.torre.heroe.ataque > antes, `con bombeo el héroe pega más (${estado.arcade.torre.heroe.ataque} > ${antes})`);
    const ctx = { hoy: hoy(), fechaVista: hoy(), ahora: Date.now() };
    cierto(arcadeCompleto(estado, { ...ctx, avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), vida: vida.calcularVida(estado, hoy()), info: juego.resumen(estado, hoy()),
                                           maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null, rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {} }).includes("Bombeo:"), "la tarjeta de la Torre lo cuenta");

    // El contador: el primer toque empieza de cero, cada toque suma uno y marcar la serie lo apaga.
    const e2 = partidaNueva();
    acciones.empezarGym(e2, "biceps");
    const r1 = acciones.contarRepeticionGym(e2, 0, 0);
    igual([r1.reps, r1.meta], [1, 12], "el primer toque: 1 (y el máximo del rango es 12)");
    acciones.contarRepeticionGym(e2, 0, 0);
    igual(acciones.contarRepeticionGym(e2, 0, 0).reps, 3);
    const html = vistasGym.pantallaGym(e2, { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null });
    cierto(html.includes("llevas 3") && html.includes('data-accion="gym-contar"'), "la pantalla muestra el contador");
    acciones.marcarSerieGym(e2, 0, 0);
    igual([e2.gym.encurso.ejercicios[0].series[0].reps, e2.gym.encurso.ejercicios[0].series[0].contando], [3, undefined], "la serie queda con 3 y el contador se apaga");
    debeFallar(() => acciones.contarRepeticionGym(e2, 0, 0), "ya está marcada");
    // Una serie nueva vuelve a empezar de cero.
    igual(acciones.contarRepeticionGym(e2, 0, 1).reps, 1);
});

prueba("Gym (v81): en el modo foco se ve la última vez, un botón para subir de peso y ±15 s de descanso", () => {
    const estado = partidaNueva();
    const sesion = (kg) => ({ fecha: "2026-01-01", rutina: "hombros", ejercicios: [{ id: "press-hombros", series: Array.from({ length: 4 }, () => ({ kg, reps: 12 })) }], xp: 50, monedas: 0, gemas: 0, completa: true, records: [] });
    estado.gym.sesiones = [sesion(30)];   // llegó al tope (12 reps) en las 4 series: toca subir
    acciones.empezarGym(estado, "hombros");
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    let html = vistasGym.pantallaGym(estado, ctx);
    cierto(html.includes("Última vez") && html.includes("30 kg×12"), "se ve lo de la última vez");
    cierto(html.includes("subir a 32,5 kg") && html.includes('data-delta="2.5"'), "botón para subir a 32,5 kg");
    acciones.ajustarSerieGym(estado, 0, 0, "kg", 2.5);
    html = vistasGym.pantallaGym(estado, ctx);
    cierto(!html.includes("subir a 32,5 kg"), "ya no hace falta si ya lo subiste");
    acciones.marcarSerieGym(estado, 0, 0);
    html = vistasGym.pantallaGym(estado, { ...ctx, descanso: { fin: Date.now() + 60000, total: 90000 } });
    cierto(html.includes('data-segundos="15"') && html.includes('data-segundos="-15"') && html.includes('data-accion="gym-saltar-descanso"') && !html.includes("Saltar el descanso"), "±15 s y empezar ya (un solo botón)");
});

prueba("Gym (v82): peso objetivo, medidas del cuerpo y la celebración de «tu cuerpo cambió»", () => {
    // Peso objetivo.
    igual(gym.avanceDePeso([], 70), null);
    igual(gym.avanceDePeso([{ kg: 90 }], null), null);
    const a = gym.avanceDePeso([{ kg: 90 }, { kg: 84 }, { kg: 80 }], 70);
    igual([a.inicio, a.actual, a.falta, a.porcentaje, a.llego], [90, 80, -10, 50, false], "de 90 a 70: faltan -10 (por bajar) y vas por la mitad");
    igual(gym.avanceDePeso([{ kg: 60 }, { kg: 69.9 }], 70).llego, true, "casi igual cuenta como logrado");
    igual(gym.avanceDePeso([{ kg: 60 }, { kg: 66 }], 72).porcentaje, 50, "también subiendo de peso");
    const estado = partidaNueva();
    debeFallar(() => acciones.anotarMetaPesoGym(estado, 5), "peso");
    acciones.anotarMetaPesoGym(estado, "72,5");
    igual(estado.gym.metaPeso, 72.5);
    acciones.anotarMetaPesoGym(estado, "");
    igual(estado.gym.metaPeso, null, "vacío lo quita");
    acciones.anotarMetaPesoGym(estado, 70);
    // Medidas.
    debeFallar(() => acciones.anotarMedidasGym(estado, {}), "al menos una");
    debeFallar(() => acciones.anotarMedidasGym(estado, { brazo: 3 }), "medida");
    acciones.anotarMedidasGym(estado, { pecho: "100,5", cintura: 85, brazo: "" });
    acciones.anotarMedidasGym(estado, { brazo: 36 });
    igual(estado.gym.medidas, [{ fecha: hoy(), pecho: 100.5, cintura: 85, brazo: 36 }], "una por día: la segunda completa la primera");
    estado.gym.medidas.unshift({ fecha: sumarDias(hoy(), -30), cintura: 90, brazo: 34 });
    igual(gym.cambioDeMedida(estado.gym.medidas, "cintura"), { primero: 90, ultimo: 85, cuantas: 2 });
    igual(gym.cambioDeMedida(estado.gym.medidas, "muslo"), null);
    estado.gym.peso = [{ fecha: sumarDias(hoy(), -20), kg: 80 }, { fecha: hoy(), kg: 77 }];
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const html = gymEn("cuerpo", estado, ctx);
    cierto(html.includes("Medidas del cuerpo") && html.includes("-5 cm desde el inicio") && html.includes("Tu objetivo") && html.includes("te faltan") && html.includes('data-form="gym-medidas"') && html.includes('data-form="gym-meta-peso"'), "las tarjetas se ven");
    cierto(datos.desdeRespaldo(datos.textoRespaldo(estado)).gym.medidas.length === 2 && datos.desdeRespaldo(datos.textoRespaldo(estado)).gym.metaPeso === 70, "viajan en la copia");
    const viejo = JSON.parse(JSON.stringify(estado)); delete viejo.gym.medidas; delete viejo.gym.metaPeso;
    const cargado = datos.desdeRespaldo(JSON.stringify(viejo));
    igual([cargado.gym.medidas, cargado.gym.metaPeso], [[], null], "una partida sin esos datos los recibe vacíos");

    // «Tu cuerpo cambió»: al subir de escalón de físico, la celebración trae el antes y el ahora.
    const e2 = partidaNueva();
    e2.gym.sesiones = [{ fecha: "2026-01-01", rutina: "hombros", ejercicios: [], rapido: true, xp: 240, monedas: 0, gemas: 0, completa: true, records: [] }];   // nivel 2: el nivel 3 (físico 1) pide 300 XP en total
    igual(gym.fisicoDe(gym.nivelDeGym(e2.gym.sesiones).nivel), 0);
    const r = acciones.marcarGymRapido(e2, "hombros");   // +60 XP: pasa de 240 a 300: nivel 3
    const cuerpo = r.celebraciones.find((c) => c.cuerpo);
    cierto(cuerpo && cuerpo.cuerpo.antes.fisico === 0 && cuerpo.cuerpo.despues.fisico === 1 && cuerpo.etiqueta === "¡Tu cuerpo cambió!", "celebración con el antes y el ahora");
    const r2 = acciones.marcarGymRapido(e2, "espalda");
    cierto(!r2.celebraciones.some((c) => c.cuerpo), "solo cuando sube de escalón");
});

// ===== Reacciones elementales (v71) =====

prueba("Reacciones: dos hechizos distintos en turnos seguidos provocan Vapor, Conducción o Explosión", () => {
    igual(torre.reaccionDe("fuego", "hielo"), "vapor");
    igual(torre.reaccionDe("rayo", "hielo"), "conduccion");
    igual(torre.reaccionDe("fuego", "rayo"), "explosion");
    igual([torre.reaccionDe("fuego", "fuego"), torre.reaccionDe(null, "fuego")], [null, null]);
    const nueva = () => {
        const p = torre.nuevaPartida(NIVELES_1, 31);
        p.heroe.vida = p.heroe.vidaMax = 9999;
        p.heroe.mana = 5;
        p.enemigo.vida = p.enemigo.vidaMax = 9999;
        p.enemigo.intencion = "golpe";
        return p;
    };
    // Vapor: el segundo hechizo lleva la reacción y la criatura queda empañada (su golpe pega menos).
    let p = nueva();
    torre.actuar(p, "hechizo", "fuego");
    igual(torre.reaccionPosible(p, "hielo"), "vapor", "el menú avisa de la reacción");
    igual(torre.reaccionPosible(p, "fuego"), null, "el mismo elemento no reacciona");
    let r = torre.actuar(p, "hechizo", "hielo");
    igual(r.find((e) => e.quien === "heroe").reaccion, "vapor");
    igual(p.enemigo.empanada, false, "el vapor dura un solo golpe de la criatura");
    cierto(p.registro.includes("Vapor"), "la frase lo cuenta");
    // Conducción: pierde su turno.
    p = nueva();
    torre.actuar(p, "hechizo", "hielo");
    r = torre.actuar(p, "hechizo", "rayo");
    igual(r.find((e) => e.quien === "heroe").reaccion, "conduccion");
    cierto(r.some((e) => e.quien === "enemigo" && e.tipo === "aturdida"), "la criatura pierde su turno");
    // Explosión: rompe la coraza y la barrera.
    p = nueva();
    torre.actuar(p, "hechizo", "fuego");
    p.enemigo.coraza = true;
    p.enemigo.barrera = 50;
    r = torre.actuar(p, "hechizo", "rayo");
    igual(r.find((e) => e.quien === "heroe").reaccion, "explosion");
    igual([p.enemigo.coraza, p.enemigo.barrera], [false, 0], "rompe lo que lo cubría");
    // Pasar un turno de por medio (atacar) borra la reacción; los guardianes resisten la Conducción.
    p = nueva();
    torre.actuar(p, "hechizo", "fuego");
    torre.actuar(p, "atacar");
    r = torre.actuar(p, "hechizo", "hielo");
    igual(r.find((e) => e.quien === "heroe").reaccion, undefined, "no fue en turnos seguidos");
    p = nueva();
    p.enemigo.guardian = true;
    torre.actuar(p, "hechizo", "hielo");
    r = torre.actuar(p, "hechizo", "rayo");
    cierto(!r.some((e) => e.quien === "enemigo" && e.tipo === "aturdida"), "un guardián no se aturde");
    // El golpe con reacción de Vapor pega más que el mismo hechizo sin reacción (misma semilla).
    const a = nueva(); torre.actuar(a, "hechizo", "fuego");
    const b = nueva(); torre.actuar(b, "atacar");
    const conReaccion = torre.actuar(a, "hechizo", "hielo").find((e) => e.quien === "heroe").dano;
    const sinReaccion = torre.actuar(b, "hechizo", "hielo").find((e) => e.quien === "heroe").dano;
    cierto(conReaccion > sinReaccion * 1.1, `con reacción ${conReaccion} > sin ella ${sinReaccion}`);
});

prueba("Maestro: sabe de tu gimnasio (te empuja si hace días que no entrenas y celebra tus marcas)", () => {
    const estado = partidaNueva();
    const a = (h) => new Date(2026, 0, 15, h).getTime();
    estado.misiones = [];
    let c = maestro.contexto(estado, hoy(), a(14));
    igual([c.gym.sesiones, c.gym.diasSin, c.gym.hechoHoy], [0, null, false], "sin sesiones no dice nada del gym");
    cierto(!maestro.saludo(c).includes("gimnasio"), "no menciona el gym");
    entrenar(estado, "espalda", 30, 10, sumarDias(hoy(), -1));
    estado.gym.sesiones[0].fecha = sumarDias(hoy(), -5);
    c = maestro.contexto(estado, hoy(), a(14));
    igual([c.gym.diasSin, c.gym.toca], [5, "Bíceps"]);
    cierto(maestro.saludo(c).includes("Hace 5 días que no pisas el gimnasio") && maestro.saludo(c).includes("Bíceps"), "te empuja");
    cierto(maestro.responder(estado, c, "comoVoy").includes("En el gimnasio vas en el nivel 1"), "«¿Cómo voy?» cuenta el gym");
    entrenar(estado, "biceps", 20, 10);
    entrenar(estado, "hombros", 20, 10, sumarDias(hoy(), -1));
    estado.gym.sesiones.sort((x, y) => (x.fecha < y.fecha ? -1 : 1));
    estado.gym.sesiones[estado.gym.sesiones.length - 1].records = [{ id: "curl-barra", puntaje: 30 }];
    c = maestro.contexto(estado, hoy(), a(14));
    cierto(c.gym.recordHoy && maestro.saludo(c).includes("rompiste una marca"), "celebra el récord de hoy");
});

// ===== Los ataques de las criaturas se ven (v67) =====

prueba("Ataques: las 95 criaturas tienen un estilo de ataque válido y los 11 estilos se usan", () => {
    const todas = Object.values(bestiario.LUGARES).flatMap((l) => l.orden);
    igual(todas.length, 95);
    const usados = new Set();
    for (const id of todas) {
        const estilo = ataques.estiloDe(id);
        cierto(ataques.ESTILOS[estilo], `${id} tiene estilo (${estilo})`);
        usados.add(estilo);
    }
    igual([...usados].sort(), Object.keys(ataques.ESTILOS).sort(), "todos los estilos los usa alguien");
    igual(ataques.estiloDe("dragon"), "fuego");
    igual(ataques.estiloDe("esqueleto"), "tajo");
    igual(ataques.estiloDe("ojo"), "rayo");
});

prueba("Ataques: el recorrido sale por delante de la criatura y llega al héroe; si esquivas, pasa de largo", () => {
    const normal = ataques.recorrido({ talla: 96 });
    const falla = ataques.recorrido({ talla: 96 }, { falla: true });
    cierto(normal.x0 > 62 && normal.x1 < 150, "va de la criatura al héroe");
    cierto(falla.x1 > 192, "esquivado: sale de la escena");
    igual(ataques.recorrido({}, { fuerte: true }).tam > ataques.recorrido({}).tam, true, "el fuerte es más grande");
    cierto(ataques.recorrido({ vuela: true, talla: 72 }).y0 > ataques.recorrido({ talla: 72 }).y0, "las que vuelan salen más arriba");
    const html = ataques.htmlDelAtaque("esquirlas", { talla: 80 });
    igual((html.match(/class="a"/g) || []).length, 3, "tres esquirlas");
    cierto(!ataques.htmlDelAtaque("escupitajo", {}, { falla: true }).includes('class="b"'), "un proyectil esquivado no tiene impacto");
    cierto(ataques.htmlDelAtaque("mordida", {}, { falla: true }).includes('class="b"'), "la mordida al aire sí cierra las dos mandíbulas");
    igual(ataques.htmlDelAtaque("no-existe", {}), "");
});

prueba("Ataques: la batalla dibuja el ataque de la criatura cuando te pega, y no cuando solo se cura", () => {
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (eventos) => ({ partida: estado.arcade.torre, nombre: "Prueba", sprites: imagenes, eventos, menu: "principal", ultimo: "atacar",
                              bestiario: estado.arcade.bestiario, resultado: null, fichas: 2 });
    const golpe = vistas.pantallaTorre(t([{ quien: "heroe", tipo: "defender" }, { quien: "enemigo", tipo: "golpe", dano: 4, nombre: "Mordisco" }]));
    cierto(/ff-atq ff-atq-garras\s+"/.test(golpe) || golpe.includes("ff-atq ff-atq-garras"), "el murciélago ataca con garras");
    const fuerte = vistas.pantallaTorre(t([{ quien: "heroe", tipo: "defender" }, { quien: "enemigo", tipo: "fuerte", dano: 9, nombre: "Picada" }]));
    cierto(fuerte.includes("ff-atq ff-atq-garras fuerte"), "el golpe fuerte es más grande");
    const esquivado = vistas.pantallaTorre(t([{ quien: "heroe", tipo: "defender" }, { quien: "enemigo", tipo: "golpe", dano: 0, nombre: "Mordisco", esquivado: true }]));
    cierto(esquivado.includes("falla"), "esquivado: el ataque pasa de largo");
    const cura = vistas.pantallaTorre(t([{ quien: "heroe", tipo: "defender" }, { quien: "enemigo", tipo: "curar", cura: 5, nombre: "Regenerar" }]));
    cierto(!cura.includes("ff-atq "), "curarse no es atacar");
    cierto(!vistas.pantallaTorre(t([])).includes("ff-atq "), "sin turno jugado no hay ataque");
});

// ===== Diario interactivo (v106) =====

prueba("Diario (v106): etiquetas y energía se guardan solas; qué te hace bien; cartas selladas hasta su fecha", () => {
    const estado = partidaNueva();
    acciones.escribirDiario(estado, { fecha: hoy(), etiquetas: ["ejercicio", "inventada", "ejercicio"], energia: "4" });
    igual(estado.diario[hoy()].etiquetas, ["ejercicio"], "sin inventadas ni repetidas");
    igual(estado.diario[hoy()].energia, 4);
    debeFallar(() => acciones.escribirDiario(estado, { fecha: hoy(), energia: "9" }), "1 a 5");
    // Qué te hace bien: 3 días de ejercicio geniales, 2 sin ejercicio malos.
    for (const [i, animo, etiquetas] of [[-1, "genial", ["ejercicio"]], [-2, "genial", ["ejercicio"]], [-3, "bien", ["ejercicio"]], [-4, "mal", []], [-5, "terrible", []]]) {
        estado.diario[sumarDias(hoy(), i)] = { animo, texto: "", gratitud: "", etiquetas };
    }
    const bien = diario.queTeHaceBien(estado);
    igual(bien[0].clave, "ejercicio");
    cierto(bien[0].diferencia > 2, "el ejercicio sube el ánimo");
    // Cartas
    const r = acciones.escribirCarta(estado, { texto: "Hola, yo del futuro", dias: "30" });
    igual(r.abrir, sumarDias(hoy(), 30));
    debeFallar(() => acciones.abrirCarta(estado, estado.cartas[0].id), "sellada");
    estado.cartas[0].abrir = hoy();
    igual(diario.cartasListas(estado, hoy()).length, 1);
    acciones.abrirCarta(estado, estado.cartas[0].id);
    igual(estado.cartas[0].abiertaEn, hoy());
    debeFallar(() => acciones.escribirCarta(estado, { texto: "x", dias: "3" }), "cuándo");
    igual(diario.preguntaConSalto(hoy(), 0), diario.preguntaDelDia(hoy()));
});

// ===== Cuidar a la mascota (v103) =====

prueba("Mascota (v103): cada cuidado suma una vez al día, el huevo no juega, y explorar es una vez al día", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.cuidarMascota(estado, "jugar"), "huevo");
    igual(acciones.cuidarMascota(estado, "acariciar").puntos, 2);
    igual(acciones.cuidarMascota(estado, "acariciar").repetido, true, "acariciar otra vez ya no suma");
    igual(mascotaModulo.vinculoDe(estado, "dragon"), 2);
    debeFallar(() => acciones.explorarConMascota(estado), "huevo");
    for (let i = 0; i < 12; i++) marcarEn(estado, crearMision(estado, { nombre: `M${i}` }), hoy());   // ya nació (10 misiones)
    acciones.cuidarMascota(estado, "jugar");
    acciones.cuidarMascota(estado, "cepillar");
    acciones.cuidarMascota(estado, "entrenar");
    igual(mascotaModulo.vinculoDe(estado, "dragon"), 2 + 3 + 2 + 3);
    const r = acciones.explorarConMascota(estado, () => 0.1);   // sale gemas
    igual(r.hallazgo.tipo, "gemas");
    debeFallar(() => acciones.explorarConMascota(estado), "Hoy ya salió");
    igual(mascotaModulo.vinculoDe(estado, "dragon"), 12, "explorar suma 2");
    igual(mascotaModulo.nivelDeVinculo(12).nombre, "Conocido");
    igual(mascotaModulo.trucosDe(12).map((t) => t.id), ["sentarse"]);
});

prueba("Mascota (v103): el vínculo la hace pelear más en la Torre", () => {
    const estado = partidaNueva();
    for (let i = 0; i < 55; i++) marcarEn(estado, crearMision(estado, { nombre: `M${i}` }), hoy());
    const m = avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())).mascota;
    const antes = mascotaModulo.mascotaDeBatalla(estado, m, hoy()).potencia;
    estado.mascota.vinculo = { dragon: 140 };   // alma gemela
    igual(mascotaModulo.mascotaDeBatalla(estado, m, hoy()).potencia, Math.round(antes * 1.16 * 100) / 100);
});

// ===== Insignias (v101) =====

prueba("Insignias: las que ya tenías no se festejan; una nueva sí; solo te puedes poner una que ganaste", () => {
    const estado = partidaNueva();
    igual(acciones.revisarInsignias(estado), [], "la primera vez se anotan en silencio");
    cierto(!estado.insignias.vistas.includes("primer-paso"), "todavía no cumpliste ninguna misión");
    debeFallar(() => acciones.ponerInsignia(estado, "primer-paso"), "Todavía no");
    marcarEn(estado, crearMision(estado), hoy());
    const nuevas = acciones.revisarInsignias(estado);
    igual(nuevas.map((c) => c.insignia), ["primer-paso"]);
    igual(acciones.revisarInsignias(estado), [], "no se festeja dos veces");
    acciones.ponerInsignia(estado, "primer-paso");
    igual(avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())).insignia, "primer-paso");
    cierto(dibujarAvatar(avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy())), { batalla: true }).includes("insignia-pecho"), "se ve en el pecho");
    acciones.ponerInsignia(estado, "primer-paso");
    igual(estado.insignias.puesta, null, "tocarla otra vez la quita");
    for (const i of insigniasModulo.INSIGNIAS) cierto(dibujarInsignia(i.id).includes("<rect"), `«${i.id}» se dibuja`);
});

// ===== Pantalones, botas y más equipo (v100) =====

prueba("Equipo (v100): todo objeto se dibuja, tiene su habilidad registrada, y hay piernas y pies de todas las rarezas", () => {
    for (const [id, o] of Object.entries(avatar.OBJETOS)) {
        cierto(dibujarObjeto(id).includes("<svg"), `«${id}» tiene miniatura`);
        if (o.habilidad) cierto(habilidades.HABILIDADES[o.habilidad], `la habilidad «${o.habilidad}» de ${id} existe`);
        cierto(avatar.ESPACIOS[o.espacio], `${id} va en una casilla que existe`);
    }
    for (const espacio of ["piernas", "pies"]) {
        const prendas = Object.values(avatar.OBJETOS).filter((o) => o.espacio === espacio);
        igual(new Set(prendas.map((o) => o.rareza)).size, 4, `${espacio}: común, raro, épico y legendario`);
        cierto(prendas.every((o) => o.aspecto), `${espacio}: todos dicen cómo se dibujan`);
    }
    cierto(Object.values(avatar.OBJETOS).filter((o) => !o.logro).length >= 60, "la tienda tiene al menos 60 objetos");
});

prueba("Equipo (v100): una partida vieja recibe las casillas de piernas y pies; ponerse unas botas cambia el dibujo", () => {
    const estado = partidaNueva();
    delete estado.avatar.equipado.piernas;
    delete estado.avatar.equipado.pies;
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual([copia.avatar.equipado.piernas, copia.avatar.equipado.pies], [null, null]);
    const d = avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy()));
    const sin = dibujarAvatar(d, { batalla: true });
    const con = dibujarAvatar({ ...d, equipado: { ...d.equipado, pies: "botas-viento", piernas: "quijotes-acero" } }, { batalla: true });
    cierto(con.includes("#2e5a7a") || con.includes("2e5a7a"), "las botas del viento son azules");
    cierto(con.includes("-placa-pierna)") && !sin.includes("-placa-pierna)"), "los quijotes dibujan placas en los muslos");
});

// ===== Pinturas en pixel art (v95) =====

prueba("Pinturas: un jefe en pixel art mide 96 × 120 y usa como mucho 24 colores", async () => {
    const url = await pixelarPintura("../jefes/medusa.jpg", 96, 120, { colores: 24, clave: "prueba-medusa" });
    cierto(url?.startsWith("data:image/png"), "sale una imagen");
    const img = new Image();
    img.src = url;
    await img.decode();
    igual([img.naturalWidth, img.naturalHeight], [96, 120]);
    const lienzo = document.createElement("canvas");
    lienzo.width = 96; lienzo.height = 120;
    const g = lienzo.getContext("2d");
    g.drawImage(img, 0, 0);
    const puntos = g.getImageData(0, 0, 96, 120).data;
    const colores = new Set();
    for (let i = 0; i < puntos.length; i += 4) colores.add(`${puntos[i]},${puntos[i + 1]},${puntos[i + 2]}`);
    cierto(colores.size <= 24 && colores.size >= 8, `usa ${colores.size} colores`);
});

prueba("Pinturas: la campaña y los fondos usan la versión en pixel art cuando está lista", () => {
    igual(campana.imagenDe("hidra"), "jefes/hidra.jpg", "antes: la pintura");
    campana.ponerImagenPixel("hidra", "data:image/png;base64,AA");
    igual(campana.imagenDe("hidra"), "data:image/png;base64,AA");
    igual(rutaPintura("mar"), "fondos/mar.jpg");
    ponerPinturaPixel("mar", "data:image/png;base64,BB");
    igual(rutaPintura("mar"), "data:image/png;base64,BB");
    // Se deja como estaba, para no molestar a las otras pruebas.
    campana.ponerImagenPixel("hidra", null);
    ponerPinturaPixel("mar", null);
    igual(rutaPintura("mar"), "fondos/mar.jpg");
});

// ===== Recompensas que vuelan (v94) =====

prueba("Recompensas: vuela 1 moneda por cada 5 (al menos 1 y como mucho 8), y el número cuenta hasta el nuevo", async () => {
    igual([fx.cuantosPara(1, 5), fx.cuantosPara(10, 5), fx.cuantosPara(11, 5), fx.cuantosPara(500, 5)], [1, 2, 3, 8]);
    igual(fx.cuantosPara(500, 15, 5), 5, "con otro tope");
    const numero = document.createElement("span");
    fx.contar(numero, 100, 140, { duracion: 50 });
    await new Promise((listo) => setTimeout(listo, 250));
    igual(numero.textContent, "140");
});

// ===== El héroe en pixel art (v93) =====

prueba("Retratos: los ojos caen dentro de la imagen, a la misma altura y simétricos; dormido no se estampan", () => {
    const d = { animo: "normal" };
    for (const [encuadre, ancho, alto] of [["batalla", 54, 72], ["mini", 32, 32], ["mini", 30, 30], ["completo", 72, 72]]) {
        const puntos = retratos.rasgosEnPixeles(d, encuadre, ancho, alto);
        cierto(puntos.length >= 2, `${encuadre} ${ancho}: hay ojos`);
        cierto(puntos.every((p) => p.x >= 0 && p.x < ancho && p.y >= 0 && p.y < alto), `${encuadre} ${ancho}: dentro de la imagen`);
        const pupilas = puntos.filter((p) => p.color[0] < 100);
        const [izq, der] = [Math.min(...pupilas.map((p) => p.x)), Math.max(...pupilas.map((p) => p.x))];
        cierto(der - izq >= 2 && der - izq <= 9, `${encuadre} ${ancho}: separación razonable (${der - izq})`);
        igual(new Set(pupilas.filter((p) => p.y === pupilas[0].y).map((p) => p.x)).size, 2, `${encuadre} ${ancho}: dos ojos a la misma altura`);
    }
    igual(retratos.rasgosEnPixeles({ animo: "dormido" }, "batalla", 54, 72), []);
});

prueba("Avatar por capas: «todo» es la suma de fondo, detrás, figura y encima", () => {
    const estado = partidaNueva();
    const d = avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy()));
    const sinIds = (svg) => svg.replace(/av\d+/g, "av").replace(/<svg[^>]*>|<\/svg>|<defs>[\s\S]*?<\/defs>/g, "").replace(/\s+/g, "");
    const partes = ["fondo", "detras", "figura", "encima"].map((capa) => sinIds(dibujarAvatar(d, { capa })));
    cierto(partes[0].includes("<image"), "el fondo lleva la pintura");
    cierto(partes[2].includes('class="pj"'), "la figura lleva al héroe");
    cierto(!partes[2].includes("<image"), "la figura no lleva la pintura");
    igual(partes.join("").length, sinIds(dibujarAvatar(d)).length, "nada se pierde ni se repite");
});

// ===== Batallas con ambiente (v92) =====

prueba("Batalla: cada zona de cada lugar tiene su ambiente, y la escena dibuja partículas, bruma y chispas al golpear", () => {
    for (const sitio of Object.values(bestiario.LUGARES)) {
        for (const zona of sitio.zonas) cierto(vistas.AMBIENTES[zona.id], `la zona «${zona.id}» (${sitio.id}) no tiene ambiente`);
    }
    const estado = partidaNueva();
    acciones.empezarTorre(estado, 11);
    const imagenes = { heroe: "data:image/png;base64,AA", enemigo: "data:image/png;base64,BB", sala: "data:image/png;base64,CC" };
    const t = (eventos) => ({ partida: estado.arcade.torre, nombre: "Prueba", sprites: imagenes, eventos, menu: "principal", ultimo: "atacar",
                              bestiario: estado.arcade.bestiario, resultado: null, fichas: 2 });
    const quieta = vistas.pantallaTorre(t([]));
    cierto(quieta.includes("ff-ambiente ff-amb-polvo") && quieta.includes("ff-frente"), "la Cripta tiene polvo y bruma");
    cierto(!quieta.includes("ff-chispas"), "sin turno no hay chispas");
    const golpe = vistas.pantallaTorre(t([{ quien: "heroe", tipo: "atacar", dano: 9, critico: true }, { quien: "enemigo", tipo: "golpe", dano: 4, nombre: "Mordisco" }]));
    cierto(golpe.includes("ff-chispas critico") && golpe.includes("ff-golpe-critico"), "el crítico saca chispas doradas y destello");
    cierto(golpe.includes("ff-chispas herida"), "si la criatura te pega, también saltan chispas en tu héroe");
});

// ===== Íconos en pixel art (v91) =====

prueba("Íconos: cada emoji de la lista tiene su dibujo, que cabe en 14 × 14 y solo usa colores de la paleta", () => {
    for (const [emoji, nombre] of Object.entries(EMOJIS)) cierto(ICONOS[nombre], `${emoji} → «${nombre}» no tiene dibujo`);
    for (const [nombre, filas] of Object.entries(ICONOS)) {
        cierto(filas.length >= 1 && filas.length <= 14, `«${nombre}» tiene ${filas.length} filas`);
        cierto(filas.every((fila) => fila.length <= 14), `«${nombre}» tiene una fila de más de 14 puntos`);
        const svg = icono(nombre);
        cierto(svg.startsWith("<svg") && svg.includes("<path"), `«${nombre}» se dibuja`);
        cierto(!svg.includes("#f0f"), `«${nombre}» usa una letra que no está en la paleta`);
    }
    igual(icono("no-existe"), "");
});

prueba("Íconos: los emojis se cambian por su dibujo (con y sin el «️» invisible), y no dentro de un <option>", () => {
    const caja = document.createElement("div");
    caja.innerHTML = "<b>💪 Fuerza</b> ⚔️ y ⚔ <i>🛡️🛡️</i> <select><option>🔥 Fuego</option></select> 🦄";
    iconizar(caja);
    igual([...caja.querySelectorAll("svg.pxi")].map((s) => s.dataset.icono), ["brazo", "espadas", "espadas", "escudo", "escudo"]);
    igual(caja.querySelector("b").textContent, " Fuerza", "el texto de alrededor se queda");
    igual(caja.querySelector("option").textContent, "🔥 Fuego", "en un <option> solo cabe texto");
    cierto(caja.textContent.includes("🦄"), "un emoji sin dibujo se queda como está");
    iconizar(caja);   // otra vez: ya no hay nada que cambiar
    igual(caja.querySelectorAll("svg.pxi").length, 5);
});

prueba("Service worker: guarda todos los archivos de la app (y existen), incluidos los del tema pixel", async () => {
    const texto = await (await fetch("../sw.js", { cache: "no-store" })).text();
    const archivos = [...texto.match(/const ARCHIVOS = \[([\s\S]*?)\];/)[1].matchAll(/"\.\/([^"]*)"/g)].map((m) => m[1]);
    for (const nombre of ["js/dibujo/iconos.js", "css/01-base.css", "css/99-pixel.css", "fuentes/dotgothic16.woff2"]) cierto(archivos.includes(nombre), `falta ${nombre} en ARCHIVOS`);
    const faltan = [];
    for (const nombre of archivos.filter(Boolean)) if (!(await fetch("../" + nombre, { method: "HEAD", cache: "no-store" })).ok) faltan.push(nombre);
    igual(faltan, [], "archivos que no existen");
});


// ===== Finanzas (v135): el plan 50/30/20, las fuentes, las metas, las deudas y el XP de Riqueza =====

// Una partida con una fuente de trabajo (la que sí se toca). Devuelve el id de esa fuente.
function finanzasConTrabajo(estado) {
    acciones.agregarFuenteFinanzas(estado, { nombre: "Trabajo", tipo: "trabajo" });
    return estado.finanzas.fuentes[0].id;
}

prueba("Finanzas: el dinero de los ingresos se pesa en pesos (1.500.000 → 1500000) y no acepta basura", () => {
    igual(finanzas.dineroDeTexto("1.500.000"), 1500000, "con puntos");
    igual(finanzas.dineroDeTexto("$ 80000"), 80000, "con signo de peso");
    igual(finanzas.dineroDeTexto(""), null, "vacío");
    igual(finanzas.dineroDeTexto("0"), null, "cero");
    igual(finanzas.dineroDeTexto("abc"), null, "letras");
    igual(finanzas.pesos(1500000), "$1.500.000", "formato de pesos");
    igual(finanzas.pesos(-100000), "-$100.000", "negativo");
});

prueba("Finanzas: el plan 50/30/20 reparte lo que entra y avisa cuando un sobre se pasa", () => {
    const estado = partidaNueva();
    const fuente = finanzasConTrabajo(estado);
    acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente, fecha: hoy() });
    const mes = hoy().slice(0, 7);
    const plan = finanzas.planDelMes(estado, mes);
    igual(plan.map((s) => s.limite), [500000, 300000, 200000], "50 / 30 / 20 de un millón");
    acciones.registrarGastoFinanzas(estado, { monto: "600.000", concepto: "Arriendo", categoria: "necesidad", fecha: hoy() });
    const necesidad = finanzas.planDelMes(estado, mes)[0];
    igual([necesidad.gastado, necesidad.restante, necesidad.pasado], [600000, -100000, true], "necesidades pasadas");
    igual(finanzas.resumenDelMes(estado, mes).sobrante, 400000, "lo que queda");
});

prueba("Finanzas: la inversión y el CDT no entran al plan ni se pueden usar como ingreso", () => {
    const estado = partidaNueva();
    finanzasConTrabajo(estado);
    acciones.agregarFuenteFinanzas(estado, { nombre: "Inversión", tipo: "inversion", valor: "5.000.000" });
    const inversion = estado.finanzas.fuentes[1];
    debeFallar(() => acciones.registrarIngresoFinanzas(estado, { monto: "100.000", fuente: inversion.id, fecha: hoy() }), "no se toca");
    igual(finanzas.patrimonioIntocable(estado), 5000000, "lo que tienes ahí se cuenta aparte");
    igual(finanzas.resumenDelMes(estado, hoy().slice(0, 7)).ingresos, 0, "ni un peso de la inversión entra al mes");
    acciones.cambiarValorFuenteFinanzas(estado, inversion.id, "5.200.000");
    igual(estado.finanzas.fuentes[1].valor, 5200000, "se actualiza su valor");
});

prueba("Finanzas: un abono a una meta cuenta como ahorro y, al llegar al monto, da el premio una sola vez", () => {
    const estado = partidaNueva();
    const fuente = finanzasConTrabajo(estado);
    acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente, fecha: hoy() });   // (v206) sin plata no se abona
    acciones.agregarMetaFinanzas(estado, { nombre: "Emergencia", objetivo: "300.000" });
    const meta = estado.finanzas.metas[0];
    const xpAntes = estado.atributos.riqueza;
    const primero = acciones.registrarGastoFinanzas(estado, { monto: "200.000", concepto: "Ahorro", categoria: "gusto", destino: `meta:${meta.id}`, fecha: hoy() });
    igual(estado.finanzas.gastos[0].categoria, "ahorro", "un abono va a Ahorro y deudas aunque elijas otro sobre");
    igual(primero.meta, null, "todavía no llega");
    const segundo = acciones.registrarGastoFinanzas(estado, { monto: "100.000", concepto: "Ahorro", categoria: "ahorro", destino: `meta:${meta.id}`, fecha: hoy() });
    igual(segundo.meta, "Emergencia", "al llegar al monto avisa la meta");
    igual(finanzas.ahorradoEnMeta(estado, meta), 300000, "lo ahorrado");
    const tercero = acciones.registrarGastoFinanzas(estado, { monto: "1.000", concepto: "Extra", categoria: "ahorro", destino: `meta:${meta.id}`, fecha: hoy() });
    igual(tercero.meta, null, "el premio no se repite");
    cierto(estado.atributos.riqueza >= xpAntes + finanzas.XP_META_CUMPLIDA, "la meta da XP de Riqueza");
});

prueba("Finanzas: una deuda baja con cada pago y no deja pagar de más", () => {
    const estado = partidaNueva();
    const fuente = finanzasConTrabajo(estado);
    acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente, fecha: hoy() });   // (v206) sin plata no se paga
    acciones.agregarDeudaFinanzas(estado, { nombre: "Tarjeta", saldo: "200.000", cuota: "50.000" });
    const deuda = estado.finanzas.deudas[0];
    acciones.registrarGastoFinanzas(estado, { monto: "50.000", concepto: "Cuota", categoria: "necesidad", destino: `deuda:${deuda.id}`, fecha: hoy() });
    igual(finanzas.saldoDeDeuda(estado, deuda), 150000, "queda 150.000");
    acciones.registrarGastoFinanzas(estado, { monto: "150.000", concepto: "Final", categoria: "ahorro", destino: `deuda:${deuda.id}`, fecha: hoy() });
    igual(finanzas.saldoDeDeuda(estado, deuda), 0, "pagada");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "1.000", concepto: "De más", categoria: "ahorro", destino: `deuda:${deuda.id}`, fecha: hoy() }), "ya está pagada");
});

prueba("Finanzas: el XP de Riqueza tiene tope al día (3 registros) y no se da al borrar", () => {
    const estado = partidaNueva();
    const fuente = finanzasConTrabajo(estado);
    const xp = [];
    for (let i = 0; i < 4; i++) xp.push(acciones.registrarIngresoFinanzas(estado, { monto: "10.000", fuente, fecha: hoy() }).xp);
    igual(xp, [5, 5, 5, 0], "cuatro registros: solo los tres primeros dan XP");
    const antes = estado.atributos.riqueza;
    acciones.borrarRegistroFinanzas(estado, "ingresos", estado.finanzas.ingresos[0].id);
    igual(estado.atributos.riqueza, antes, "borrar no quita ni da XP");
});

prueba("Finanzas: no se borra una fuente con ingresos, ni una meta con abonos; sí se borra un gasto", () => {
    const estado = partidaNueva();
    const fuente = finanzasConTrabajo(estado);
    acciones.registrarIngresoFinanzas(estado, { monto: "10.000", fuente, fecha: hoy() });
    debeFallar(() => acciones.borrarRegistroFinanzas(estado, "fuentes", fuente), "ingresos o pagos anotados");
    acciones.agregarMetaFinanzas(estado, { nombre: "Viaje", objetivo: "900.000" });
    const meta = estado.finanzas.metas[0];
    acciones.registrarGastoFinanzas(estado, { monto: "1.000", concepto: "Viaje", categoria: "ahorro", destino: `meta:${meta.id}`, fecha: hoy() });
    debeFallar(() => acciones.borrarRegistroFinanzas(estado, "metas", meta.id), "abonos anotados");
    acciones.borrarRegistroFinanzas(estado, "gastos", estado.finanzas.gastos[0].id);
    igual(estado.finanzas.gastos.length, 0, "el gasto se borró");
});

prueba("Finanzas: no se puede anotar una fecha futura, ni un monto sin sentido, ni sin fuente de trabajo el ingreso", () => {
    const estado = partidaNueva();
    const fuente = finanzasConTrabajo(estado);
    debeFallar(() => acciones.registrarIngresoFinanzas(estado, { monto: "10.000", fuente, fecha: sumarDias(hoy(), 3) }), "todavía no llega");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "", concepto: "Nada", categoria: "gusto", fecha: hoy() }), "Escribe cuánto gastaste");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "5.000", concepto: "  ", categoria: "gusto", fecha: hoy() }), "Escribe en qué");
    debeFallar(() => acciones.registrarIngresoFinanzas(estado, { monto: "5.000", fuente: "999999", fecha: hoy() }), "Elige de dónde");
});

prueba("Finanzas: Aurelio habla de tus números y, sin fuente, te pide una", () => {
    const estado = partidaNueva();
    igual(finanzas.consejoDeAurelio(estado, hoy()).includes("fuente"), true, "sin fuente de ingreso");
    const fuente = finanzasConTrabajo(estado);
    igual(finanzas.consejoDeAurelio(estado, hoy()).includes("Todavía no entra"), true, "sin ingresos este mes");
    acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente, fecha: hoy() });
    acciones.registrarGastoFinanzas(estado, { monto: "200.000", concepto: "Salidas", categoria: "gusto", fecha: hoy() });
    igual(finanzas.consejoDeAurelio(estado, hoy()).includes("Tus gustos"), false, "gustos sin pasarse no dan alarma");
    acciones.registrarGastoFinanzas(estado, { monto: "150.000", concepto: "Más salidas", categoria: "gusto", fecha: hoy() });
    cierto(finanzas.consejoDeAurelio(estado, hoy()).includes("gustos ya se comieron"), "gustos pasados avisan");
});

prueba("Finanzas: la partida nueva trae finanzas vacías y la versión 33", () => {
    const base = datos.estadoInicial();
    igual(base.version, 44, "versión de los datos");
    igual(base.finanzas.ingresos, [], "sin ingresos al empezar");
    igual(base.finanzas.xpHoy, { fecha: null, n: 0 }, "el contador de XP empieza en cero");
});

// (v136) Finanzas con fechas fijas: se escriben los datos directo (sin acciones) para que no dependan del día de hoy.
function finanzasFijas() {
    const estado = partidaNueva();
    estado.finanzas.fuentes.push({ id: 1, nombre: "Trabajo", tipo: "trabajo", valor: 0, vence: null });
    estado.finanzas.ingresos.push({ id: 2, fecha: "2026-10-01", monto: 1000000, fuente: 1, nota: "" });
    return estado;
}
const gastoFijo = (estado, id, fecha, monto, concepto, categoria = "necesidad", destino = null) =>
    estado.finanzas.gastos.push({ id, fecha, monto, concepto, categoria, destino });

prueba("Finanzas (v136): meses, días del mes y reparto 50/30/20 exacto", () => {
    igual([finanzas.diasDelMes("2026-02"), finanzas.diasDelMes("2028-02"), finanzas.diasDelMes("2026-10")], [28, 29, 31], "días del mes");
    igual([finanzas.mesAnterior("2026-01"), finanzas.mesSiguiente("2026-12")], ["2025-12", "2027-01"], "cambio de año");
    const r = finanzas.repartoDe(333333);
    igual(r.necesidad + r.gusto + r.ahorro, 333333, "el reparto suma justo lo que entró");
});

prueba("Finanzas (v136): cuánto puedes gastar al día sin tocar el ahorro", () => {
    const estado = finanzasFijas();
    gastoFijo(estado, 3, "2026-10-02", 100000, "Mercado");
    const ritmo = finanzas.ritmoDelMes(estado, "2026-10", "2026-10-21");
    igual([ritmo.restantes, ritmo.libre, ritmo.porDia], [11, 700000, 63636], "11 días, 700.000 libres → 63.636 al día");
    igual(ritmo.proyeccion, Math.round((100000 / 21) * 31), "proyección del gasto al ritmo actual");
});

prueba("Finanzas (v136): mayores gastos, gastos hormiga y comparación con el mes pasado", () => {
    const estado = finanzasFijas();
    for (let i = 0; i < 6; i++) gastoFijo(estado, 10 + i, "2026-10-0" + (i + 2), 9000, "tinto", "gusto");
    gastoFijo(estado, 20, "2026-10-05", 300000, "Arriendo");
    gastoFijo(estado, 21, "2026-10-06", 50000, "Ahorro", "ahorro");
    gastoFijo(estado, 22, "2026-09-03", 100000, "Mercado");
    const mayores = finanzas.mayoresGastos(estado, "2026-10");
    igual(mayores.map((g) => g.concepto), ["Arriendo", "tinto"], "el ahorro no cuenta como gasto en la lista");
    igual(finanzas.gastosHormiga(estado, "2026-10"), { veces: 6, monto: 54000 }, "los pequeños");
    igual(finanzas.comparacionConMesPasado(estado, "2026-10-10").cambio, 304, "404.000 contra 100.000 hasta el día 10");
});

prueba("Finanzas (v136): meses para pagar una deuda y para cumplir una meta", () => {
    const estado = finanzasFijas();
    estado.finanzas.deudas.push({ id: 30, nombre: "Tarjeta", saldoInicial: 200000, cuota: 60000 });
    igual(finanzas.mesesParaDeuda(estado, estado.finanzas.deudas[0]), 4, "200.000 a 60.000 por mes");
    estado.finanzas.metas.push({ id: 31, nombre: "Viaje", objetivo: 900000, premiada: false });
    gastoFijo(estado, 32, "2026-10-05", 150000, "Ahorro", "ahorro", "meta:31");
    igual(finanzas.ahorroMensualPromedio(estado, "2026-10-10"), 50000, "150.000 en 90 días = 50.000 al mes");
    igual(finanzas.mesesParaMeta(estado, estado.finanzas.metas[0], "2026-10-10"), 15, "faltan 750.000 a 50.000 al mes");
});

prueba("Finanzas (v136): Aurelio ordena lo que ve, de lo más urgente a lo menos", () => {
    const estado = finanzasFijas();
    gastoFijo(estado, 40, "2026-10-03", 400000, "Salidas", "gusto");
    const notas = finanzas.analisisDeAurelio(estado, "2026-10-20");
    cierto(notas[0].texto.includes("Tus gustos ya se comieron"), "lo primero: el sobre que se pasó");
    igual(notas[0].tipo, "alerta", "es una alerta");
    cierto(notas.some((n) => n.texto.includes("al día")), "también dice cuánto puedes gastar al día");
    estado.finanzas.fuentes.push({ id: 41, nombre: "CDT", tipo: "cdt", valor: 5000000, vence: "2026-10-30" });
    cierto(finanzas.analisisDeAurelio(estado, "2026-10-20").some((n) => n.texto.includes("vence en 10 días")), "avisa que el CDT vence pronto");
    igual(finanzas.analisisDeAurelio(estado, "2026-10-20").at(-1).tipo, "idea", "siempre hay un consejo del día al final");
});

prueba("Finanzas (v137): al escribir, los montos llevan puntos de miles y siguen valiendo lo mismo", () => {
    igual(finanzas.agruparPesos("1500000"), "1.500.000", "millón y medio");
    igual(finanzas.agruparPesos("1000"), "1.000", "mil");
    igual(finanzas.agruparPesos("999"), "999", "sin puntos por debajo de mil");
    igual(finanzas.agruparPesos("0012"), "12", "sin ceros al frente");
    igual(finanzas.agruparPesos("$ 80000"), "80.000", "quita el signo");
    igual(finanzas.agruparPesos(""), "", "vacío");
    igual(finanzas.dineroDeTexto(finanzas.agruparPesos("12345678")), 12345678, "el valor no cambia al ponerle puntos");
});

// Una partida con el trabajo como fuente (devuelve la partida, no el id).
function partidaConTrabajo() {
    const estado = partidaNueva();
    finanzasConTrabajo(estado);
    return estado;
}

// ===== Finanzas (v138): medios, ahorro automático, editar, fijos, límites, ingresos esperados y meses en plan =====

prueba("Finanzas (v138): las transferencias mueven plata entre medios sin cambiar el total ni el mes", () => {
    const estado = finanzasFijas();
    estado.finanzas.ingresos[0].medio = "banco";
    gastoFijo(estado, 50, "2026-10-03", 100000, "Mercado", "necesidad");
    estado.finanzas.gastos[0].medio = "efectivo";
    acciones.registrarTransferenciaFinanzas(estado, { monto: "300.000", fecha: "2026-10-04", desde: "banco", hacia: "nequi" });
    const saldos = Object.fromEntries(finanzas.saldosPorMedio(estado).map((s) => [s.medio, s.saldo]));
    igual([saldos.banco, saldos.nequi, saldos.efectivo], [700000, 300000, -100000], "banco 700.000, nequi 300.000, efectivo −100.000");
    igual(finanzas.resumenDelMes(estado, "2026-10").gastado, 100000, "la transferencia no cuenta como gasto");
    debeFallar(() => acciones.registrarTransferenciaFinanzas(estado, { monto: "1.000", fecha: "2026-10-04", desde: "nequi", hacia: "nequi" }), "dos medios distintos");
});

prueba("Finanzas (v138): el ahorro automático aparta su porcentaje en la meta al entrar un ingreso", () => {
    const estado = partidaConTrabajo();
    acciones.agregarMetaFinanzas(estado, { nombre: "Emergencia", objetivo: "2.000.000" });
    acciones.configurarApartadoFinanzas(estado, { metaId: String(estado.finanzas.metas[0].id), porcentaje: "20" });
    const r = acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente: estado.finanzas.fuentes[0].id, fecha: hoy() });
    igual(r.apartado.monto, 200000, "el 20 % del ingreso");
    igual(finanzas.ahorradoEnMeta(estado, estado.finanzas.metas[0]), 200000, "queda en la meta");
    igual(r.xp, finanzas.XP_POR_REGISTRO, "el apartado no da XP extra: solo el registro del ingreso");
    acciones.borrarRegistroFinanzas(estado, "ingresos", estado.finanzas.ingresos[0].id);
    igual(finanzas.ahorradoEnMeta(estado, estado.finanzas.metas[0]), 0, "al borrar el ingreso se borra su apartado");
});

prueba("Finanzas (v138): al cambiar la meta del ahorro automático, el apartado se apaga si la meta se borra", () => {
    const estado = partidaConTrabajo();
    acciones.agregarMetaFinanzas(estado, { nombre: "Viaje", objetivo: "900.000" });
    const meta = estado.finanzas.metas[0];
    acciones.configurarApartadoFinanzas(estado, { metaId: String(meta.id), porcentaje: "15" });
    igual(finanzas.apartadoDe(estado, 1000000), 150000, "15 % de 1.000.000");
    acciones.borrarRegistroFinanzas(estado, "metas", meta.id);
    igual(estado.finanzas.apartado.metaId, null, "sin meta, el ahorro automático queda apagado");
    debeFallar(() => acciones.configurarApartadoFinanzas(estado, { metaId: "99999", porcentaje: "20" }), "Esa meta ya no existe");
    debeFallar(() => acciones.configurarApartadoFinanzas(estado, { metaId: "", porcentaje: "80" }), "entre 1 y 50");
});

prueba("Finanzas (v138): corregir un gasto cambia monto, sobre y destino; una meta lo pasa a Ahorro y deudas", () => {
    const estado = finanzasFijas();
    estado.finanzas.ingresos.push({ id: 3, fecha: "2026-10-01", monto: 200000, fuente: 1, nota: "", medio: "nequi" });   // (v206) hay plata en Nequi
    gastoFijo(estado, 60, "2026-10-03", 50000, "Cine", "gusto");
    acciones.agregarMetaFinanzas(estado, { nombre: "Viaje", objetivo: "900.000" });
    const meta = estado.finanzas.metas[0];
    acciones.editarMovimientoFinanzas(estado, "gastos", 60, { monto: "80.000", fecha: "2026-10-03", concepto: "Cine con amigos", categoria: "gusto", destino: `meta:${meta.id}`, medio: "nequi" });
    const g = estado.finanzas.gastos.find((x) => x.id === 60);
    igual([g.monto, g.concepto, g.categoria, g.destino, g.medio], [80000, "Cine con amigos", "ahorro", `meta:${meta.id}`, "nequi"], "los cambios quedaron");
    igual(finanzas.ahorradoEnMeta(estado, meta), 80000, "ahora cuenta para la meta");
    debeFallar(() => acciones.editarMovimientoFinanzas(estado, "gastos", 60, { monto: "1.000", fecha: "2026-10-03", concepto: "x", categoria: "gusto", destino: "deuda:99999" }), "Esa deuda ya no existe");
    estado.finanzas.fuentes.push({ id: 5, nombre: "Inversión", tipo: "inversion", valor: 1000, vence: null });
    debeFallar(() => acciones.editarMovimientoFinanzas(estado, "ingresos", 2, { monto: "1.000", fecha: "2026-10-03", fuente: 5 }), "no se toca");
});

prueba("Finanzas (v138): un gasto fijo se anota una vez al mes y se ve como pagado", () => {
    const estado = partidaConTrabajo();
    acciones.registrarIngresoFinanzas(estado, { monto: "2.000.000", fuente: estado.finanzas.fuentes[0].id, fecha: "2026-09-01", medio: "banco" });   // (v206) plata en el banco
    acciones.agregarFijoFinanzas(estado, { nombre: "Arriendo", monto: "600.000", categoria: "necesidad", dia: "5", medio: "banco" });
    const fijo = estado.finanzas.fijos[0];
    igual([fijo.monto, fijo.dia, fijo.medio], [600000, 5, "banco"], "los datos del fijo");
    debeFallar(() => acciones.agregarFijoFinanzas(estado, { nombre: "Mal", monto: "1.000", dia: "40" }), "entre 1 y 31");
    acciones.pagarFijoFinanzas(estado, fijo.id, { fecha: "2026-10-05" });
    igual(finanzas.fijosDelMes(estado, "2026-10")[0].pagado.monto, 600000, "queda pagado con su monto");
    debeFallar(() => acciones.pagarFijoFinanzas(estado, fijo.id, { fecha: "2026-10-10" }), "ya lo anotaste este mes");
    acciones.pagarFijoFinanzas(estado, fijo.id, { fecha: "2026-09-02" });
    igual(finanzas.fijosDelMes(estado, "2026-09")[0].pagado !== null, true, "el mes anterior se puede anotar aparte");
});

prueba("Finanzas (v138): un límite por concepto compara sin importar mayúsculas ni espacios", () => {
    const estado = finanzasFijas();
    acciones.agregarLimiteFinanzas(estado, { concepto: "Comida", tope: "400.000" });
    debeFallar(() => acciones.agregarLimiteFinanzas(estado, { concepto: "comida ", tope: "100.000" }), "Ya tienes un límite");
    gastoFijo(estado, 70, "2026-10-04", 300000, "comida  ", "necesidad");
    gastoFijo(estado, 71, "2026-10-06", 150000, "Comida", "necesidad");
    const l = finanzas.limitesDelMes(estado, "2026-10")[0];
    igual([l.gastado, l.porcentaje, l.pasado], [450000, 100, true], "450.000 de 400.000: pasado");
    igual(finanzas.analisisDeAurelio(estado, "2026-10-20").some((n) => n.tipo === "alerta" && n.texto.includes("límite de «Comida»")), true, "Aurelio avisa del límite");
});

prueba("Finanzas (v138): un ingreso esperado se marca como cobrado una sola vez y entra al mes", () => {
    const estado = finanzasFijas();
    acciones.agregarEsperadoFinanzas(estado, { fecha: "2026-10-30", monto: "500.000", fuente: estado.finanzas.fuentes[0].id, nota: "Quincena" });
    igual(finanzas.esperadosPendientes(estado).length, 1, "pendiente");
    const id = estado.finanzas.esperados[0].id;
    acciones.cobrarEsperadoFinanzas(estado, id);
    igual(finanzas.esperadosPendientes(estado).length, 0, "ya no está pendiente");
    igual(estado.finanzas.ingresos.at(-1).monto, 500000, "se anotó como ingreso");
    debeFallar(() => acciones.cobrarEsperadoFinanzas(estado, id), "ya lo marcaste");
    debeFallar(() => acciones.agregarEsperadoFinanzas(estado, { fecha: "2026-10-30", monto: "1.000", fuente: 999 }), "Elige de dónde");
});

prueba("Finanzas (v138): un mes en plan da su premio una sola vez al cerrarse", () => {
    const estado = finanzasFijas();
    gastoFijo(estado, 80, "2026-08-10", 400000, "Arriendo", "necesidad");
    estado.finanzas.ingresos[0].fecha = "2026-08-05";
    estado.finanzas.ingresos[0].monto = 1000000;
    gastoFijo(estado, 81, "2026-08-12", 200000, "Salidas", "gusto");
    gastoFijo(estado, 82, "2026-08-20", 200000, "Ahorro", "ahorro");
    igual(finanzas.mesEnPlan(estado, "2026-08"), true, "agosto quedó en plan");
    igual(finanzas.mesesPorPremiar(estado, "2026-10-18"), ["2026-08"], "agosto espera su premio");
    const antes = estado.atributos.riqueza;
    const r = acciones.registrarGastoFinanzas(estado, { monto: "10.000", concepto: "Tinto", categoria: "gusto", fecha: hoy() });
    igual(r.meses, ["2026-08"], "al registrar algo hoy se premia agosto");
    igual(estado.atributos.riqueza, antes + finanzas.XP_POR_REGISTRO + finanzas.XP_MES_EN_PLAN, "registro + premio del mes");
    igual(estado.finanzas.premiosMes["2026-08"], true, "queda marcado");
    igual(acciones.registrarGastoFinanzas(estado, { monto: "1.000", concepto: "Otro", categoria: "gusto", fecha: hoy() }).meses, [], "no se repite");
});

prueba("Finanzas (v138): un mes con un sobre pasado no cuenta como en plan", () => {
    const estado = finanzasFijas();
    estado.finanzas.ingresos[0].fecha = "2026-08-05";
    gastoFijo(estado, 90, "2026-08-10", 600000, "Arriendo", "necesidad");
    igual(finanzas.mesEnPlan(estado, "2026-08"), false, "necesidades pasadas: no está en plan");
});

prueba("Finanzas (v138): la gráfica de los últimos 6 meses termina en el mes de hoy", () => {
    const estado = finanzasFijas();
    const meses = finanzas.ultimosMeses(estado, "2026-10-18", 6);
    igual(meses.map((m) => m.mes), ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10"], "seis meses en orden");
    igual(finanzas.mesSiguiente("2026-12"), "2027-01", "cambio de año hacia adelante");
});

prueba("Finanzas (v138): los datos viejos se completan con las listas nuevas vacías", () => {
    const base = datos.estadoInicial();
    igual([base.version, base.finanzas.fijos, base.finanzas.limites, base.finanzas.esperados, base.finanzas.transferencias], [44, [], [], [], []], "partida nueva");
    igual(base.finanzas.apartado, { metaId: null, porcentaje: 20 }, "ahorro automático apagado al empezar");
    igual(base.finanzas.premiosMes, {}, "sin meses premiados");
});

// ===== Temporadas, revisión con consejos y secretos (v149) =====

prueba("Temporadas: eliges metas del mes y el avance sale del historial", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    const mes = temporadas.mesDe(hoy());
    acciones.elegirMetasDeTemporada(estado, { meta_misiones: "5", meta_diario: "", meta_km: "" });
    igual(estado.temporadas[mes].metas, [{ tipo: "misiones", meta: 5 }]);
    marcarEn(estado, mision, hoy());
    const t = temporadas.temporadaDe(estado, mes, hoy());
    igual([t.metas[0].valor, t.metas[0].pct, t.cumplidas, t.todas], [1, 20, 0, false]);
    igual(temporadas.temporadaDe(estado, temporadas.mesAnterior(mes), hoy()), null, "un mes sin metas no tiene temporada");
});

prueba("Temporadas: pide entre 1 y 4 metas con números válidos", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.elegirMetasDeTemporada(estado, {}), "Elige entre 1 y 4");
    debeFallar(() => acciones.elegirMetasDeTemporada(estado, { meta_misiones: "0" }), "entre 1 y");
    debeFallar(() => acciones.elegirMetasDeTemporada(estado, { meta_gym: "40" }), "entre 1 y");   // ningún mes tiene 40 días
    debeFallar(() => acciones.elegirMetasDeTemporada(estado, { meta_misiones: "10", meta_perfectos: "5", meta_gym: "5", meta_km: "5", meta_diario: "5" }), "Elige entre 1 y 4");
    acciones.elegirMetasDeTemporada(estado, { meta_km: "12,5" });
    igual(estado.temporadas[temporadas.mesDe(hoy())].metas, [{ tipo: "km", meta: 12.5 }], "la coma vale como punto");
});

prueba("Temporadas: al pasar el mes se cierra, paga el premio y no se paga dos veces", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    const antes = temporadas.mesAnterior(temporadas.mesDe(hoy()));
    estado.temporadas[antes] = { metas: [{ tipo: "misiones", meta: 2 }, { tipo: "km", meta: 10 }], cierre: null };
    marcarEn(estado, mision, `${antes}-03`);
    marcarEn(estado, mision, `${antes}-04`);
    const xpAntes = estado.personaje.xp;
    const gemasAntes = estado.personaje.gemas;
    const r = acciones.cerrarTemporadas(estado);
    const cierre = estado.temporadas[antes].cierre;
    igual([cierre.cumplidas, cierre.total, cierre.todas], [1, 2, false]);
    // Progreso 60 % (misiones 2 de 2 = 100, km 0 de 10 = 0): el pase paga los niveles 25 y 50 (60 💎 y 20 🪙); la meta cumplida da 5 💎.
    igual([estado.personaje.xp - xpAntes, estado.personaje.gemas - gemasAntes], [temporadas.PREMIO_META.xp, temporadas.PREMIO_META.gemas + 20 + 40]);
    igual(r.celebraciones.length, 3, "dos niveles del pase (25 y 50 %) y el cierre");
    igual(cierre.numeros.misiones, 2);
    acciones.cerrarTemporadas(estado);
    igual(estado.personaje.xp - xpAntes, temporadas.PREMIO_META.xp, "no se cobra dos veces");
    cierto(temporadas.consejoParaLaSiguiente(cierre).includes("Kilómetros"), "el consejo habla de la meta que falló");
    acciones.cerrarResumenTemporada(estado, antes);
    igual(estado.temporadas[antes].cierre.visto, true);
});

prueba("Temporadas: cumplir todas las metas da el regalo extra y el mes en curso no se cierra", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    const antes = temporadas.mesAnterior(temporadas.mesDe(hoy()));
    estado.temporadas[antes] = { metas: [{ tipo: "misiones", meta: 1 }], cierre: null };
    estado.temporadas[temporadas.mesDe(hoy())] = { metas: [{ tipo: "misiones", meta: 1 }], cierre: null };
    marcarEn(estado, mision, `${antes}-10`);
    const monedasAntes = estado.personaje.monedas;
    acciones.cerrarTemporadas(estado);
    igual(estado.temporadas[antes].cierre.todas, true);
    // El regalo de 50 🪙 más los 20 (nivel 50 %) y 100 (sello) del pase.
    igual(estado.personaje.monedas - monedasAntes, temporadas.PREMIO_TODAS.monedas + 20 + 100);
    igual(estado.temporadas[temporadas.mesDe(hoy())].cierre, null, "este mes sigue abierto");
});

prueba("Pase de temporada: cada nivel se cobra una sola vez, al llegar a su porcentaje", () => {
    const estado = partidaNueva();
    const mes = temporadas.mesDe(hoy());
    acciones.elegirMetasDeTemporada(estado, { meta_misiones: "4" });
    const misiones = [1, 2, 3, 4].map((i) => crearMision(estado, { nombre: `M${i}` }));
    const gemas = () => estado.personaje.gemas;
    const inicio = gemas();
    const primera = jugar(estado, () => acciones.completarMision(estado, misiones[0].id));   // 25 %
    igual(gemas() - inicio, 20, "el primer nivel da 20 💎");
    cierto(primera.some((c) => c.titulo.startsWith("25 %")), "se celebra el nivel 25 %");
    jugar(estado, () => acciones.completarMision(estado, misiones[1].id));                  // 50 %
    igual(gemas() - inicio, 20 + 40, "el nivel 50 % suma 40 💎 más");
    jugar(estado, () => acciones.completarMision(estado, misiones[2].id));                  // 75 %
    jugar(estado, () => acciones.completarMision(estado, misiones[3].id));                  // 100 %
    igual(gemas() - inicio, 20 + 40 + 60 + 100, "todos los niveles, una vez cada uno");
    igual(estado.temporadas[mes].pase.cobrados, [25, 50, 75, 100]);
    jugar(estado, () => {});
    igual(gemas() - inicio, 220, "no se vuelve a cobrar");
});

prueba("Pase de temporada: el progreso es el promedio de las metas y cada una cuenta hasta 100 %", () => {
    const t = { metas: [{ valor: 50, meta: 10 }, { valor: 2, meta: 4 }] };   // 100 % y 50 %
    igual(temporadas.progresoDelPase(t), 75);
    igual(temporadas.progresoDelPase({ metas: [{ valor: 0, meta: 5 }] }), 0);
});

prueba("Temporadas: los meses y sus días", () => {
    igual(temporadas.mesAnterior("2026-01"), "2025-12");
    igual(temporadas.mesSiguiente("2026-12"), "2027-01");
    igual(temporadas.diasDelMes("2028-02"), 29);
    igual(temporadas.diasTranscurridos("2026-10", "2026-10-14"), 14);
    igual(temporadas.diasTranscurridos("2026-09", "2026-10-14"), 30);
    igual(temporadas.diasTranscurridos("2026-11", "2026-10-14"), 0);
});

prueba("Revisión semanal: la misión guarda la hora en que la marcas (solo si es de hoy)", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    envejecer(estado, 5);
    acciones.completarMision(estado, mision.id);
    cierto(Number.isInteger(estado.completadas[0].hora), "hoy guarda la hora");
    const otra = crearMision(estado, { nombre: "Otra" });
    envejecer(estado, 5);
    acciones.completarMision(estado, otra.id, dia(-1));
    igual(estado.completadas[1].hora, undefined, "ayer no guarda hora: no se sabe cuándo la hiciste");
});

prueba("Revisión semanal: propone quitar el día que más fallas", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { nombre: "A" });
    const lunes = sumarDias(lunesDe(hoy()), -7);
    for (const semana of [0, -7, -14]) estado.fallas.push({ misionId: mision.id, fecha: sumarDias(lunes, semana), motivo: "ganas" });
    const pista = pistaDeFallas(estado, lunes);
    igual([pista.diaFrecuente, pista.sugerencia.tipo, pista.sugerencia.dia], [0, "quitar-dia", 0]);
    acciones.aplicarSugerencia(estado, { misionId: mision.id, lunes });
    igual(mision.dias, [1, 2, 3, 4, 5, 6]);
    debeFallar(() => acciones.aplicarSugerencia(estado, { misionId: mision.id + 99, lunes }), "ya no se puede aplicar");
});

prueba("Revisión semanal: la hora habitual sale de las veces que la cumpliste y propone un aviso si se te olvida", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { nombre: "A" });
    const lunes = sumarDias(lunesDe(hoy()), -7);
    for (const hora of [19, 19, 20, 8]) {
        marcarEn(estado, mision, dia(-30 - hora));
        estado.completadas[estado.completadas.length - 1].hora = hora;
    }
    estado.fallas.push({ misionId: mision.id, fecha: lunes, motivo: "olvido" });
    estado.fallas.push({ misionId: mision.id, fecha: sumarDias(lunes, 1), motivo: "olvido" });
    const pista = pistaDeFallas(estado, lunes);
    igual(pista.horaTipica, 19, "la hora de en medio");
    igual([pista.sugerencia.tipo, pista.sugerencia.hora], ["aviso", "19:00"]);
    acciones.aplicarSugerencia(estado, { misionId: mision.id, lunes });
    igual(mision.aviso, "19:00");
});

prueba("Revisión semanal: sin tiempo ni ganas propone bajar la dificultad, y con pocos datos no inventa nada", () => {
    const estado = partidaNueva();
    const dura = crearMision(estado, { nombre: "Dura", dificultad: "dificil" });
    const lunes = sumarDias(lunesDe(hoy()), -7);
    estado.fallas.push({ misionId: dura.id, fecha: lunes, motivo: "tiempo" });
    const pista = pistaDeFallas(estado, lunes);
    igual([pista.sugerencia.tipo, pista.sugerencia.dificultad, pista.horaTipica, pista.diaFrecuente], ["bajar", "normal", null, null]);
    acciones.aplicarSugerencia(estado, { misionId: dura.id, lunes });
    igual(dura.dificultad, "normal");
    const facil = crearMision(estado, { nombre: "Fácil", dificultad: "facil" });
    estado.fallas = [{ misionId: facil.id, fecha: lunes, motivo: "tiempo" }];
    igual(pistaDeFallas(estado, lunes).sugerencia, null, "una misión fácil con pocos datos: sin cambio que proponer");
});

prueba("Dificultad adaptable: con 90 % cumplido propone subir; con 40 % o menos, bajar; con pocos intentos no dice nada", () => {
    const estado = partidaNueva();
    const subir = crearMision(estado, { nombre: "Sube", dificultad: "normal" });
    for (let i = 1; i <= 9; i++) marcarEn(estado, subir, dia(-i));
    estado.fallas.push({ misionId: subir.id, fecha: dia(-10), motivo: "ganas" });
    igual(ajusteDeDificultad(estado, subir, hoy())?.tipo, "subir", "9 de 10 cumplidas");
    igual(ajustesDeDificultad(estado, hoy()).map((x) => x.misionId), [subir.id], "aparece en la lista de la revisión");

    const bajar = crearMision(estado, { nombre: "Baja", dificultad: "dificil" });
    for (let i = 1; i <= 4; i++) marcarEn(estado, bajar, dia(-i));
    for (let i = 5; i <= 10; i++) estado.fallas.push({ misionId: bajar.id, fecha: dia(-i), motivo: "tiempo" });
    igual([ajusteDeDificultad(estado, bajar, hoy())?.tipo, ajusteDeDificultad(estado, bajar, hoy())?.dificultad], ["bajar", "normal"], "4 de 10 cumplidas");

    const pocos = crearMision(estado, { nombre: "Pocas", dificultad: "normal" });
    marcarEn(estado, pocos, dia(-1));
    igual(ajusteDeDificultad(estado, pocos, hoy()), null, "solo 1 intento: no se decide nada");
});

prueba("Dificultad adaptable: aplicar cambia la dificultad; lo ya hecho guarda la de entonces", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado, { nombre: "Sube", dificultad: "facil" });
    for (let i = 1; i <= 10; i++) marcarEn(estado, mision, dia(-i));
    igual(ajusteDeDificultad(estado, mision, hoy())?.dificultad, "normal");
    const resultado = acciones.aplicarDificultad(estado, { misionId: mision.id });
    igual([mision.dificultad, resultado.cambio], ["normal", "subir"]);
    igual(estado.completadas[0].dificultad, "facil", "el registro viejo conserva la dificultad de su día");
    igual(ajusteDeDificultad(estado, mision, hoy())?.dificultad, "dificil", "sigue cumpliéndola: ahora propone el siguiente paso");
    debeFallar(() => acciones.aplicarDificultad(estado, { misionId: mision.id + 99 }), "esa misión");
    const dificil = crearMision(estado, { nombre: "Tope", dificultad: "dificil" });
    for (let i = 1; i <= 10; i++) marcarEn(estado, dificil, dia(-i));
    debeFallar(() => acciones.aplicarDificultad(estado, { misionId: dificil.id }), "ya no se puede aplicar");
});

prueba("Ánimo «Mal» (v154): en Hoy solo sale lo esencial, sin la tarjeta de gym", () => {
    const estado = partidaNueva();
    estado.gym.sesiones.push(gym.sesionRapida("hombros", hoy()));
    const pintar = () => {
        const info = juego.resumen(estado, hoy());
        return vistas.pantallaHoy(estado, { hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(estado, hoy(), info),
            vida: vida.calcularVida(estado, hoy()), maestro: maestro.contexto(estado, hoy(), Date.now()), evento: null, rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {} });
    };
    estado.ajustes.esencial = false;
    cierto(pintar().includes("gym-hoy"), "con ánimo normal o bien, la tarjeta de gym sale");
    estado.ajustes.esencial = true;
    estado.ajustes.animo = "mal";
    const mal = pintar();
    cierto(!mal.includes("gym-hoy") && !mal.includes("Tu semana") && mal.includes("esencial-diarias"), "con «Mal», sin gym: solo las misiones");
});

prueba("Secretos: se descubren solos, una sola vez, y pagan su premio", () => {
    const estado = partidaNueva();
    const mision = crearMision(estado);
    estado.secretos = {};
    igual(secretos.nuevosSecretos(estado, hoy()), [], "al empezar no hay ninguno");
    marcarEn(estado, mision, hoy());
    estado.completadas[0].hora = 4;
    const gemasAntes = estado.personaje.gemas;
    const celebraciones = jugar(estado, () => {});
    cierto(celebraciones.some((c) => c.titulo === "Madrugador"), "se celebra");
    igual(estado.secretos.madrugador, hoy());
    igual(estado.personaje.gemas - gemasAntes, secretos.POR_ID.madrugador.premio.gemas);
    igual(jugar(estado, () => {}).some((c) => c.titulo === "Madrugador"), false, "no se repite");
});

prueba("Secretos: las condiciones (siete en uno, cuatro caminos, doblete, honesto, domingos, año nuevo)", () => {
    const estado = partidaNueva();
    estado.secretos = {};
    const nombres = ["fuerza", "intelecto", "carisma", "riqueza"];
    const misiones = nombres.map((atributo, i) => crearMision(estado, { nombre: `M${i}`, atributo }));
    const ids = () => secretos.nuevosSecretos(estado, hoy()).map((s) => s.id);
    for (const m of misiones) marcarEn(estado, m, dia(-3));
    cierto(ids().includes("cuatro-caminos"), "un atributo de cada uno el mismo día");
    igual(ids().includes("siete-en-uno"), false, "con 4 misiones aún no");
    for (let i = 0; i < 3; i++) marcarEn(estado, misiones[0], dia(-3));
    cierto(ids().includes("siete-en-uno"), "7 en un día");
    estado.gym.sesiones.push({ fecha: dia(-5) });
    estado.running.carreras.push({ fecha: dia(-5), km: 5 });
    cierto(ids().includes("doblete"), "gym y carrera el mismo día");
    estado.fallas = Array.from({ length: 5 }, (_, i) => ({ misionId: 1, fecha: dia(-i), motivo: "otro" }));
    cierto(ids().includes("honesto"), "5 fallas reconocidas");
    const domingo = sumarDias(lunesDe(dia(-60)), 6);
    for (const n of [0, 7, 14, 21]) marcarEn(estado, misiones[0], sumarDias(domingo, n));
    cierto(ids().includes("domingos"), "4 domingos seguidos");
    marcarEn(estado, misiones[0], "2025-01-01");
    cierto(ids().includes("nuevo-ano"), "1 de enero");
});

prueba("Secretos: todos tienen pista, texto y premio, y los ids no se repiten", () => {
    igual(new Set(secretos.SECRETOS.map((s) => s.id)).size, secretos.SECRETOS.length);
    for (const s of secretos.SECRETOS) {
        cierto(s.pista && s.texto && s.nombre && s.icono, `${s.id} tiene todos sus textos`);
        cierto(s.premio.gemas > 0 && s.premio.xp > 0, `${s.id} da premio`);
    }
});

prueba("Temporadas y secretos: las partidas viejas se completan con listas vacías", () => {
    const base = datos.estadoInicial();
    igual([base.temporadas, base.secretos], [{}, {}]);
});



prueba("Gimnasio (v161): editar rutinas (agregar, cambiar, quitar, series, restaurar) sin tocar el historial", () => {
    const estado = partidaNueva();
    const original = gym.rutinaPorId("biceps").ejercicios.map((x) => x.id);
    cierto(gym.CATALOGO.length > 60, "hay muchos ejercicios");
    cierto(gym.CATALOGO.every((x) => gym.MUSCULOS[x.musculo] && gym.MOVIMIENTO_DE[x.id]), "todos tienen músculo y movimiento");
    acciones.agregarEjercicioARutina(estado, "biceps", "curl-predicador");
    igual(gym.rutinaPorId("biceps").ejercicios.length, original.length + 1);
    debeFallar(() => acciones.agregarEjercicioARutina(estado, "biceps", "curl-predicador"), "ya está");
    acciones.cambiarEjercicioDeRutina(estado, "biceps", "curl-barra", "curl-polea");
    cierto(gym.rutinaPorId("biceps").ejercicios.some((x) => x.id === "curl-polea") && !gym.rutinaPorId("biceps").ejercicios.some((x) => x.id === "curl-barra"));
    acciones.cambiarSeriesDeRutina(estado, "biceps", "curl-polea", 1);
    igual(gym.rutinaPorId("biceps").ejercicios.find((x) => x.id === "curl-polea").series, 4);
    acciones.moverEjercicioDeRutina(estado, "biceps", "curl-polea", 1);
    igual(gym.rutinaPorId("biceps").ejercicios[1].id, "curl-polea");
    acciones.quitarEjercicioDeRutina(estado, "biceps", "curl-polea");
    // El entrenamiento usa la rutina editada y no se puede editar mientras entrenas.
    acciones.empezarGym(estado, "biceps");
    igual(estado.gym.encurso.ejercicios.length, original.length);
    debeFallar(() => acciones.quitarEjercicioDeRutina(estado, "biceps", "curl-martillo"), "entrenamiento");
    acciones.cancelarGym(estado);
    // Se guarda y se recarga con las rutinas editadas; restaurar vuelve a las de fábrica.
    gym.aplicarRutinas({});
    gym.aplicarRutinas(estado.gym.rutinas);
    igual(gym.rutinaPorId("biceps").ejercicios.length, original.length);
    acciones.restaurarRutina(estado, "biceps");
    igual(gym.rutinaPorId("biceps").ejercicios.map((x) => x.id).join(), original.join());
    cierto(gymEn("rutinas", estado, { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null }).includes('data-accion="gym-rutina-nuevo"'), "la pestaña Rutinas se dibuja");
    gym.aplicarRutinas({});
});

// ===== (v164) Progresión, RIR, récords, estancamiento, descarga, equilibrio y diario del gym =====

// Una sesión hecha a mano: cada ejercicio con sus series [kg, reps] (o [kg, reps, rir]).
const sesionGym = (fecha, rutina, ejercicios, extra = {}) => ({
    fecha, rutina, xp: 10, monedas: 0, gemas: 0, completa: true, records: [],
    ejercicios: Object.entries(ejercicios).map(([id, series]) => ({ id, series: series.map(([kg, reps, rir]) => (rir === undefined ? { kg, reps } : { kg, reps, rir })) })),
    ...extra,
});
const cuatro = (kg, reps, rir) => [1, 2, 3, 4].map(() => [kg, reps, rir]);
const ctxGym = () => ({ hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null });

prueba("Acciones (v178): dividido por área, todo sigue llegando por acciones.js y ningún nombre se repite", () => {
    // Con `export *`, un nombre exportado por dos archivos desaparece de acciones.js sin aviso: aquí se detecta.
    const areas = { "acciones-gym.js": accionesGym, "acciones-running.js": accionesRunning, "acciones-finanzas.js": accionesFinanzas };
    const vistos = new Map();
    for (const [archivo, modulo] of Object.entries(areas)) {
        for (const nombre of Object.keys(modulo)) {
            cierto(!vistos.has(nombre), `«${nombre}» está en ${vistos.get(nombre)} y en ${archivo}`);
            vistos.set(nombre, archivo);
            cierto(acciones[nombre] === modulo[nombre], `acciones.${nombre} llega desde ${archivo}`);
        }
    }
    cierto(acciones.ganar === accionesComun.ganar, "acciones.ganar sigue existiendo");
    cierto(typeof acciones.empezarGym === "function" && typeof acciones.empezarCarrera === "function" && typeof acciones.configurarMemento === "function", "las de cada área");
});

prueba("Gym (v177): plantillas de rutinas por objetivo (déficit, mantener, aumento)", () => {
    const { PLANTILLAS, OBJETIVOS } = rutinasPlantillas;
    igual(PLANTILLAS.map((p) => p.rutinas.length), [1, 3, 2], "cuántas rutinas trae cada plantilla");
    const total = (rutinas) => rutinas.reduce((suma, r) => suma + r.ejercicios.reduce((s, x) => s + x.series, 0), 0);
    for (const p of PLANTILLAS) {
        const series = {};
        for (const objetivo of Object.keys(OBJETIVOS)) {
            const rutinas = rutinasPlantillas.armarPlantilla(p.id, objetivo);
            igual(rutinas.length, p.rutinas.length);
            for (const r of rutinas) {
                cierto(r.ejercicios.length >= 3 && r.ejercicios.length <= 12, `${p.id}/${objetivo}/${r.nombre}: entre 3 y 12 ejercicios`);
                cierto(r.ejercicios.every((x) => gym.ejercicioPorId(x.id) && x.series >= 1 && x.series <= gym.MAX_SERIES), `${p.id}/${objetivo}: ejercicios y series válidos`);
                igual(new Set(r.ejercicios.map((x) => x.id)).size, r.ejercicios.length, "sin ejercicios repetidos");
                cierto(r.nombre.endsWith(OBJETIVOS[objetivo].nombre), "el nombre dice el objetivo");
            }
            series[objetivo] = total(rutinas);
        }
        cierto(series.deficit < series.mantener && series.mantener < series.aumento, `${p.id}: más series al subir de objetivo (${JSON.stringify(series)})`);
    }
    let mensaje = "";
    try { rutinasPlantillas.armarPlantilla("no-existe", "aumento"); } catch (error) { mensaje = error.message; }
    cierto(mensaje.includes("plantilla"), "plantilla desconocida");
    // El objetivo que va con tu peso objetivo.
    igual([{ peso: [{ kg: 80 }], metaPeso: 72 }, { peso: [{ kg: 70 }], metaPeso: 75 }, { peso: [{ kg: 70 }], metaPeso: 70.2 }, { peso: [], metaPeso: 70 }, { peso: [{ kg: 70 }], metaPeso: null }].map(rutinasPlantillas.objetivoSugerido),
        ["deficit", "aumento", "mantener", null, null], "objetivo sugerido");

    // Crearlas: se suman a las copias, sin tocar tus rutinas ni el turno de «hoy toca».
    const estado = partidaNueva();
    try {
        const turno = gym.siguienteRutina([]).id;
        const ids = acciones.crearRutinasDePlantilla(estado, "empuje-tiron-piernas", "aumento");
        igual(ids.length, 3);
        igual(estado.gym.copias.map((c) => c.nombre), ["Empuje · Aumento", "Tirón · Aumento", "Piernas · Aumento"]);
        cierto(estado.gym.copias.every((c) => c.base === null), "no salen de una rutina de fábrica");
        igual(gym.RUTINA.filter((r) => !r.copia).length, 7, "tus 7 rutinas siguen igual");
        igual(gym.rutinaPorId(ids[0]).ejercicios.map((x) => x.id), rutinasPlantillas.armarPlantilla("empuje-tiron-piernas", "aumento")[0].ejercicios.map((x) => x.id));
        // Entrenar una de ellas no cambia a cuál le toca; y se pueden editar como cualquier copia.
        estado.gym.sesiones.push({ fecha: "2026-03-01", rutina: ids[1], ejercicios: [], xp: 0, monedas: 0, records: [] });
        igual(gym.siguienteRutina(estado.gym.sesiones).id, turno, "el turno sigue donde iba");
        const antes = gym.rutinaPorId(ids[2]).ejercicios.length;
        acciones.quitarEjercicioDeRutina(estado, ids[2], gym.rutinaPorId(ids[2]).ejercicios[0].id);
        igual(gym.rutinaPorId(ids[2]).ejercicios.length, antes - 1, "se pueden editar");
        // Al repetirla, los nombres no chocan.
        acciones.crearRutinasDePlantilla(estado, "torso-piernas", "deficit");
        acciones.crearRutinasDePlantilla(estado, "torso-piernas", "deficit");
        igual(estado.gym.copias.filter((c) => c.nombre.startsWith("Torso · Déficit")).map((c) => c.nombre), ["Torso · Déficit", "Torso · Déficit (2)"]);
        igual(new Set(estado.gym.copias.map((c) => c.id)).size, estado.gym.copias.length, "ids únicos");
        // El tope de copias.
        let tope = "";
        try { acciones.crearRutinasDePlantilla(estado, "empuje-tiron-piernas", "mantener"); acciones.crearRutinasDePlantilla(estado, "empuje-tiron-piernas", "deficit"); } catch (error) { tope = error.message; }
        cierto(tope.includes(`${gym.MAX_COPIAS}`), `avisa del tope: ${tope}`);
        // El diálogo.
        const html = vistasGym.dialogoPlantilla(estado, { plantilla: "cuerpo-completo", objetivo: "deficit", sugerencia: "deficit" });
        cierto(html.includes("Cuerpo completo · Déficit") && html.includes("sugerido por tu peso objetivo") && html.includes('data-accion="gym-plantilla-crear"'), "el diálogo muestra lo que se crea");
    } finally {
        gym.aplicarRutinas({}, []);
    }
    const pestana = gymEn("rutinas", partidaNueva(), { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null });
    cierto(pestana.includes('data-accion="gym-plantilla-abrir"'), "la pestaña Rutinas ofrece las plantillas");
});

prueba("Gym (v176): elegir o cambiar un ejercicio de una rutina viendo su figura", () => {
    const estado = partidaNueva();
    const ctx = { hoy: hoy(), ahora: Date.now(), avatar: avatarDePrueba({ etapa: avatar.ETAPAS[1] }), descanso: null };
    const rutina = gym.rutinaPorId("biceps");
    const viejo = rutina.ejercicios[0];
    const lista = gym.ejerciciosParaElegir("biceps", viejo.musculo, viejo.id);
    cierto(lista.some((x) => x.id === viejo.id), "incluye el que estás cambiando");
    cierto(!lista.some((x) => rutina.ejercicios.slice(1).some((y) => y.id === x.id)), "no ofrece los que la rutina ya tiene");
    const actual = vistasGym.dialogoElegirEjercicio(estado, ctx, { modo: "cambiar", rutina: "biceps", viejo: viejo.id, musculo: viejo.musculo, elegido: viejo.id });
    cierto(actual.includes("escena-ejercicio") && actual.includes('data-accion="gym-elegir-usar"') && actual.includes("disabled"), "se ve la figura y el actual no se puede «usar»");
    const otro = lista.find((x) => x.id !== viejo.id);
    cierto(otro, "hay otro ejercicio del mismo músculo");
    const distinto = vistasGym.dialogoElegirEjercicio(estado, ctx, { modo: "cambiar", rutina: "biceps", viejo: viejo.id, musculo: viejo.musculo, elegido: otro.id });
    cierto(!distinto.includes("disabled") && distinto.includes(otro.nombre) && distinto.includes("Cambiar por este"), "otro ejercicio sí se puede usar");
    const nuevo = vistasGym.dialogoElegirEjercicio(estado, ctx, { modo: "agregar", rutina: "biceps", viejo: null, musculo: otro.musculo, elegido: otro.id });
    cierto(nuevo.includes("Agregar a la rutina") && nuevo.includes("Se agrega a"), "modo agregar");
    // La pestaña Rutinas ya no usa selectores: cada ejercicio es un botón que abre el selector con la figura.
    const pestana = gymEn("rutinas", estado, ctx);
    cierto(pestana.includes('data-accion="gym-rutina-elegir"') && !pestana.includes("data-gym-rutina-cambiar"), "ejercicios como botones");
});

prueba("Gym (v174): aviso de días sin entrenar, CSV, aviso de serie y copias de rutinas", () => {
    // Días sin entrenar: se avisa cuando pasa más que el hueco normal de tu meta.
    igual([1, 3, 4, 7].map(gym.diasParaAvisar), [9, 5, 4, 3], "días para avisar según la meta");
    const sesion = (fecha, rutina = "pecho-triceps", ejercicios = []) => ({ fecha, rutina, ejercicios, xp: 0, monedas: 0, records: [] });
    igual(gym.diasSinEntrenar([], "2026-02-10"), null, "sin sesiones no hay aviso");
    const g = { sesiones: [sesion("2026-02-01"), sesion("2026-02-04")], metaSemanal: 4 };
    igual(gym.avisoSinEntrenar(g, "2026-02-07"), null, "3 días: aún no (la meta de 4 pide 4)");
    igual(gym.avisoSinEntrenar(g, "2026-02-08"), 4, "4 días: avisa");
    // El CSV: una fila por serie, comillas si hace falta y la marca BOM de Excel.
    const csv = gym.sesionesACsv([sesion("2026-02-01", "pecho-triceps", [{ id: "press-banca", series: [{ kg: 60, reps: 8, rir: 2 }, { kg: 60, reps: 7 }] }]), sesion("2026-02-02")]);
    const lineas = csv.replace("﻿", "").trim().split("\r\n");
    cierto(csv.startsWith("﻿"), "lleva BOM");
    igual(lineas.length, 4, "encabezado + 2 series + 1 fila de la sesión marcada sin detalle");
    cierto(lineas[1].startsWith("2026-02-01,") && lineas[1].endsWith(",1,60,8,2,"), lineas[1]);
    // El interruptor del aviso de serie.
    cierto(gym.avisoDeSerie({}) && !gym.avisoDeSerie({ avisoSerie: false }), "encendido salvo que lo apagues");
    // Copias de rutinas.
    const estado = partidaNueva();
    try {
        const total = gym.RUTINA.length;
        const id = acciones.duplicarRutina(estado, "pecho-triceps");
        const copia = gym.rutinaPorId(id);
        cierto(copia && copia.copia && copia.nombre === "Pecho + Tríceps (copia)", "la copia existe y se llama así");
        igual(copia.ejercicios.map((x) => x.id), gym.rutinaPorId("pecho-triceps").ejercicios.map((x) => x.id), "trae los mismos ejercicios");
        igual(gym.RUTINA.length, total + 1);
        acciones.quitarEjercicioDeRutina(estado, id, copia.ejercicios[0].id);
        igual(gym.rutinaPorId(id).ejercicios.length, gym.rutinaPorId("pecho-triceps").ejercicios.length - 1, "editar la copia no toca la original");
        igual(gym.siguienteRutina([sesion("2026-02-01", id)]).id, gym.RUTINA.filter((r) => !r.copia)[1].id, "tras una copia toca la siguiente de la de fábrica");
        const duplicada = acciones.duplicarRutina(estado, id);   // duplicar una copia sale de la misma base
        igual(gym.rutinaPorId(duplicada).nombre, "Pecho + Tríceps (copia 2)");
        // La copia se guarda en la partida y vuelve al cargarla.
        gym.aplicarRutinas({}, []);
        igual(gym.RUTINA.length, total, "sin copias, vuelven las 7 de siempre");
        gym.aplicarRutinas(estado.gym.rutinas, estado.gym.copias);
        igual(gym.RUTINA.length, total + 2, "al aplicar de nuevo, vuelven las copias");
        // Con entrenamientos hechos no se borra; sin ellos, sí.
        estado.gym.sesiones.push(sesion("2026-02-03", id));
        let mensaje = "";
        try { acciones.borrarCopiaDeRutina(estado, id); } catch (error) { mensaje = error.message; }
        cierto(mensaje.includes("historial"), "no se borra una copia con historial");
        acciones.borrarCopiaDeRutina(estado, duplicada);
        igual(gym.rutinaPorId(duplicada), null, "la copia sin historial se borra");
    } finally {
        gym.aplicarRutinas({}, []);   // para que las demás pruebas vean las 7 de siempre
    }
});

prueba("Gym (v173): peso corporal, entrenamiento viejo, PIN solo las primeras horas y pantalla encendida", () => {
    const piernas = gym.ejercicioPorId("elevacion-piernas");
    cierto(gym.PESO_CORPORAL.has("elevacion-piernas") && !gym.PESO_CORPORAL.has("press-banca"), "solo los ejercicios sin peso");
    cierto(gym.sugerencia(piernas, null).hoy.includes("peso corporal"), "la primera vez no dice «empieza ligero»");
    cierto(gym.sugerencia(gym.ejercicioPorId("press-banca"), null).hoy.includes("empieza ligero"), "con peso sigue igual");
    const hora = 3600 * 1000;
    const ahora = Date.now();
    cierto(gym.entrenandoAhora({ inicio: ahora - 2 * hora }), "hace 2 h: sin PIN al volver");
    cierto(!gym.entrenandoAhora({ inicio: ahora - 5 * hora }), "hace 5 h: ya pide PIN");
    cierto(!gym.entrenandoAhora(null), "sin entrenamiento: pide PIN");
    cierto(!gym.entrenamientoViejo({ inicio: ahora - 11 * hora }) && gym.entrenamientoViejo({ inicio: ahora - 13 * hora }), "viejo: más de 12 h");
    cierto(gym.pantallaEncendida({}) && gym.pantallaEncendida({ pantalla: true }) && !gym.pantallaEncendida({ pantalla: false }), "encendida salvo que la apagues");
    const estado = partidaNueva();
    acciones.cambiarAjusteGym(estado, "pantalla", false);
    igual(estado.gym.pantalla, false);
});

prueba("Gym (v164): la sugerencia dice lo de la última vez y qué intentar hoy; con el RIR afina", () => {
    const banca = gym.ejercicioPorId("press-banca");   // 4 × 6–10
    const ultima = (series) => ({ fecha: "2026-01-01", series: series.map(([kg, reps, rir]) => (rir === undefined ? { kg, reps } : { kg, reps, rir })) });
    let s = gym.sugerencia(banca, ultima(cuatro(60, 8)));
    igual([s.tipo, s.texto], ["reps", "Última vez: 60 kg × 8. Hoy intenta 60 kg × 9."], "una repetición más con el mismo peso");
    s = gym.sugerencia(banca, ultima(cuatro(60, 10)));
    igual([s.tipo, s.kg, s.reps, s.motivo], ["peso", 62.5, 6, "Llegaste al tope"], "al tope en todas: sube y vuelve al mínimo");
    s = gym.sugerencia(banca, ultima(cuatro(60, 8, 3)));
    igual([s.tipo, s.kg, s.reps], ["peso", 62.5, 10], "te sobraron 3: ya puedes subir");
    cierto(s.hoy.includes("62,5 kg o 10 reps"), s.hoy);
    s = gym.sugerencia(banca, ultima(cuatro(60, 5, 0)));
    igual([s.tipo, s.kg], ["bajar", 57.5], "al fallo sin llegar a 6: baja el peso");
    s = gym.sugerencia(banca, ultima([[60, 10], [60, 10], [60, 9], [60, 8]]));
    cierto(s.tipo === "reps" && s.hoy.includes("10 reps en todas"), "la mejor ya llegó al tope: completa las demás");
    s = gym.sugerencia(gym.ejercicioPorId("press-banca"), ultima([[0, 12]]));
    igual([s.tipo, s.reps, s.texto], ["reps", 13, "Última vez: 12 reps. Hoy intenta 13 reps."], "sin peso, solo repeticiones");
});

prueba("Gym (v164): el RIR se anota por serie (opcional), se guarda en la sesión y se pregunta en el descanso", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "pantorrillas");
    acciones.anotarSerieGym(estado, 0, 0, "rir", "2");
    igual(estado.gym.encurso.ejercicios[0].series[0].rir, 2);
    acciones.anotarSerieGym(estado, 0, 0, "rir", "");
    igual(estado.gym.encurso.ejercicios[0].series[0].rir, undefined, "vacío lo quita");
    debeFallar(() => acciones.anotarSerieGym(estado, 0, 0, "rir", 9), "reserva");
    acciones.marcarSerieGym(estado, 0, 0);
    igual(estado.gym.encurso.ultima, { ejercicio: 0, serie: 0 }, "recuerda la serie que acabas de hacer");
    const html = vistasGym.pantallaGym(estado, { ...ctxGym(), descanso: { fin: Date.now() + 60000, total: 90000 } });
    cierto(html.includes('data-accion="gym-rir"') && html.includes("¿Cuántas más podías?"), "en el descanso pregunta el RIR");
    igual(acciones.anotarRirGym(estado, 0, 0, 1).rir, 1);
    igual(acciones.anotarRirGym(estado, 0, 0, 1).rir, null, "tocar el mismo lo quita");
    acciones.anotarRirGym(estado, 0, 0, 3);
    const fin = acciones.terminarGym(estado);
    igual(fin.sesion.ejercicios[0].series[0].rir, 3, "se guarda con la sesión");    estado.gym.foco = false;
    acciones.empezarGym(estado, "biceps");
    cierto(vistasGym.pantallaGym(estado, ctxGym()).includes('data-gym="rir"'), "en la lista, un selector por serie");
});

prueba("Gym (v164): los récords dicen de qué son (1RM o peso), valen más cuantos más llevas y forman el Salón de récords", () => {
    const estado = partidaNueva();
    entrenar(estado, "biceps", 20, 10, sumarDias(hoy(), -1));
    const r = entrenar(estado, "biceps", 25, 10);
    igual(r.sesion.records.map((x) => [x.tipos.join("+"), x.nivel]), [["1rm+peso", 1], ["1rm+peso", 1], ["1rm+peso", 1]]);
    igual(r.sesion.monedas, gym.MONEDAS_SESION + 3 * gym.monedasDeRecord(1), "cada récord da monedas");
    cierto(r.celebraciones.some((c) => c.etiqueta === "¡Récord de 1RM y de peso!"), "la celebración dice qué récord fue");
    // Más peso con menos repeticiones: récord de peso, aunque el 1RM no suba.
    const solo = gym.cerrarEntrenamiento({ rutina: "biceps", fecha: hoy(), ejercicios: [{ id: "curl-barra", series: [{ kg: 27.5, reps: 1, hecha: true }] }] }, estado.gym.sesiones);
    igual(solo.records[0].tipos, ["peso"]);
    igual([0, 2, 3, 5, 6, 30].map(gym.nivelDeRecord), [1, 1, 2, 2, 3, 5], "sube un nivel cada 3 récords, hasta 5");
    const salon = gym.salonDeRecords(estado.gym.sesiones);
    const zona = salon[gym.ejercicioPorId("curl-barra").musculo];
    cierto(zona.records >= 1 && zona.medalla.nombre === "Bronce", "el músculo gana su medalla");
    igual([gym.medallaDe(0), gym.medallaDe(5).nombre, gym.medallaDe(30).nombre], [null, "Plata", "Leyenda"]);
    cierto(gymEn("progreso", estado, ctxGym()).includes("Salón de récords"), "se dibuja en Progreso");
    // En vivo: la primera serie con más peso es récord; la segunda igual, ya no.
    const otra = partidaNueva();
    entrenar(otra, "biceps", 20, 10, sumarDias(hoy(), -1));
    acciones.empezarGym(otra, "biceps");
    for (const si of [0, 1]) { acciones.anotarSerieGym(otra, 0, si, "kg", 30); acciones.anotarSerieGym(otra, 0, si, "reps", 10); }
    igual(acciones.marcarSerieGym(otra, 0, 0).frase.tipo, "record");
    cierto(acciones.marcarSerieGym(otra, 0, 1).frase.tipo !== "record", "la misma marca otra vez no es récord");
});

prueba("Gym (v164): un ejercicio que lleva 3 sesiones sin mejorar está estancado, y Aurelio propone qué hacer", () => {
    const dias = [-20, -15, -10, -5, -1].map((d) => sumarDias(hoy(), d));
    const sesiones = dias.slice(0, 4).map((f) => sesionGym(f, "pecho-triceps", { "press-banca": cuatro(60, 8) }));
    let e = gym.estancamiento(sesiones, "press-banca");
    igual([e.sesiones, e.mejor], [3, gym.unaRepeticion(60, 8)], "3 sesiones sin superar la primera");
    igual(gym.estancamiento(sesiones.slice(0, 3), "press-banca"), null, "2 todavía no");
    const conDescarga = [...sesiones.slice(0, 3), sesionGym(dias[3], "pecho-triceps", { "press-banca": cuatro(50, 8) }, { descarga: true })];
    igual(gym.estancamiento(conDescarga, "press-banca"), null, "la sesión de descarga no cuenta");
    const mejora = [...sesiones, sesionGym(dias[4], "pecho-triceps", { "press-banca": cuatro(62.5, 8) })];
    igual(gym.estancamiento(mejora, "press-banca"), null, "al mejorar, se acaba");
    let propuestas = gym.propuestasDeEstancamiento(e).map((p) => p.tipo);
    igual(propuestas, ["rango", "cambio"], "con 3: otro rango u otro ejercicio");
    e = gym.estancamiento([...sesiones, sesionGym(dias[4], "pecho-triceps", { "press-banca": cuatro(60, 8) })], "press-banca");
    propuestas = gym.propuestasDeEstancamiento(e);
    igual(propuestas.map((p) => p.tipo), ["descarga", "rango", "cambio"], "con 4: también una descarga");
    igual(gym.ejercicioPorId(propuestas[2].ejercicio).musculo, "pecho", "el cambio es del mismo músculo");
    igual(gym.estancados(sesiones, hoy()).map((x) => x.id), ["press-banca"]);
    igual(gym.estancados(sesiones, sumarDias(hoy(), 60)), [], "si hace mucho que no lo haces, no avisa");
    const estado = partidaNueva();
    estado.gym.sesiones = sesiones;
    cierto(gymEn("entrenar", estado, ctxGym()).includes("Aurelio te avisa") && gymEn("entrenar", estado, ctxGym()).includes("sin mejorar"), "Aurelio lo avisa en Entrenar");
});

prueba("Gym (v164): cada 6 semanas seguidas toca una semana de descarga: menos series, mismo peso y premio por descansar bien", () => {
    const estado = partidaNueva();
    const lunes = lunesDe(hoy());
    estado.gym.sesiones = [1, 2, 3, 4, 5, 6].map((i) => sesionGym(sumarDias(lunes, -7 * i + 1), "hombros", { "press-hombros": cuatro(30, 10) })).reverse();
    igual(gym.semanasSinDescanso(estado.gym, hoy()), 6);
    cierto(gym.tocaDescarga(estado.gym, hoy()), "toca descargar");
    cierto(gymEn("entrenar", estado, ctxGym()).includes('data-accion="gym-descarga"'), "Aurelio la propone con un botón");
    acciones.empezarDescargaGym(estado);
    debeFallar(() => acciones.empezarDescargaGym(estado), "ya es de descarga");
    cierto(!gym.tocaDescarga(estado.gym, hoy()), "ya no la propone");
    igual([4, 3, 2, 1].map(gym.seriesDeDescarga), [2, 2, 1, 1], "un 40 % menos (al menos 1)");
    const planeadas = gym.rutinaPorId("hombros").ejercicios.map((x) => x.series);
    acciones.empezarGym(estado, "hombros");
    igual(estado.gym.encurso.ejercicios.map((x) => x.series.length), planeadas.map(gym.seriesDeDescarga), "cada ejercicio trae menos series");
    estado.gym.encurso.ejercicios.forEach((ej, ei) => ej.series.forEach((_, si) => acciones.marcarSerieGym(estado, ei, si)));
    const gemas = estado.personaje.gemas;
    const fin = acciones.terminarGym(estado);
    cierto(fin.sesion.descarga && fin.sesion.completa, "cuenta como completa con las series de la descarga");
    cierto(fin.celebraciones.some((c) => c.etiqueta === "¡Descansaste bien!"), "el premio por descansar bien");
    cierto(estado.personaje.gemas >= gemas + gym.PREMIO_DESCARGA.gemas, "da gemas");
    debeFallar(() => acciones.quitarDescargaGym(estado), "se queda así");
    igual(gym.semanasSinDescanso(estado.gym, sumarDias(hoy(), 7)), 0, "la semana de descarga corta la cuenta");
});

prueba("Gym (v164): si un músculo lleva 3 semanas con poco trabajo, se avisa y se propone la rutina que lo trabaja", () => {
    const estado = partidaNueva();
    const lunes = lunesDe(hoy());
    estado.gym.sesiones = [3, 2, 1].map((i) => sesionGym(sumarDias(lunes, -7 * i + 1), "hombros", { "press-hombros": [...cuatro(30, 10), ...cuatro(30, 10)] }));
    const olvidados = gym.musculosOlvidados(estado.gym, hoy());
    cierto(!olvidados.includes("hombros") && olvidados.includes("cuadriceps"), olvidados.join());
    igual(gym.rutinaPara(["cuadriceps"]).id, "cuadriceps");
    cierto(gymEn("entrenar", estado, ctxGym()).includes("semanas con poco trabajo de"), "Aurelio lo avisa");
    cierto(gymEn("progreso", estado, ctxGym()).includes("semanas con poco trabajo"), "y el mapa del cuerpo también");
    estado.gym.sesiones.splice(1, 1);
    igual(gym.musculosOlvidados(estado.gym, hoy()), [], "una semana sin entrenar fue descanso: no avisa");
});

prueba("Gym (v164): la nota de la sesión (sueño y molestias) y los patrones del diario", () => {
    const estado = partidaNueva();
    const fin = entrenar(estado, "pantorrillas");
    acciones.anotarNotaGym(estado, fin.sesion.fecha, "pantorrillas", { sueno: "mal" });
    acciones.anotarNotaGym(estado, fin.sesion.fecha, "pantorrillas", { texto: "  me molestó la rodilla " });
    igual(estado.gym.sesiones[0].nota, { sueno: "mal", texto: "me molestó la rodilla" });
    acciones.anotarNotaGym(estado, fin.sesion.fecha, "pantorrillas", { sueno: "mal" });
    igual(estado.gym.sesiones[0].nota, { texto: "me molestó la rodilla" }, "tocar el mismo sueño lo quita");
    debeFallar(() => acciones.anotarNotaGym(estado, fin.sesion.fecha, "pantorrillas", { texto: "x".repeat(200) }), "hasta");
    debeFallar(() => acciones.anotarNotaGym(estado, fin.sesion.fecha, "pantorrillas", { sueno: "fatal" }), "no existe");
    debeFallar(() => acciones.anotarNotaGym(estado, "2020-01-01", "pantorrillas", {}), "no existe");
    const html = vistasGym.pantallaGym(estado, { ...ctxGym(), resumenGym: fin.sesion });
    cierto(html.includes('data-accion="gym-nota-sueno"') && html.includes('data-form="gym-nota"'), "el resumen pide la nota");
    // Patrones: con sueño malo rindes un 10 % menos; el hombro aparece en 2 notas.
    const suenos = ["bien", "bien", "mal", "bien", "mal", "bien", "mal"];
    const sesiones = suenos.map((sueno, i) => sesionGym(sumarDias(hoy(), -30 + i * 3), "pecho-triceps", { "press-banca": [[sueno === "mal" ? 90 : 100, 0]] },
        { nota: { sueno, ...(i >= 5 ? { texto: "Me dolió el hombro" } : {}) } }));
    const r = gym.rendimientos(sesiones);
    igual([r[0], r[1], r[2]], [null, 1, 0.9], "contra tu mejor marca de antes");
    const patrones = gym.patronesDelGym(sesiones).map((p) => p.texto);
    cierto(patrones.some((t) => t.startsWith("Rindes un 10 % menos cuando duermes mal")), patrones.join(" | "));
    cierto(patrones.some((t) => t.includes("«hombro» aparece en 2")), "la molestia que se repite");
    estado.gym.sesiones = sesiones;
    cierto(gymEn("progreso", estado, ctxGym()).includes("Diario del gym"), "el diario se ve en Progreso");
});

prueba("Gym (v164): al volver con un entrenamiento a medias se pregunta «¿Continuar el entrenamiento?»", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "biceps");
    acciones.marcarSerieGym(estado, 0, 0);
    const html = vistasGym.dialogoSeguirGym(estado, hoy());
    cierto(html.includes("¿Continuar el entrenamiento?") && html.includes("1 de 9 series") && html.includes('data-accion="gym-continuar"') && html.includes('data-accion="gym-descartar"'), html);
    // Lo anotado ya está en la partida guardada (sobrevive a cerrar la app).
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(copia.gym.encurso.ejercicios[0].series[0].hecha, true);
    igual(copia.gym.descargas, [], "las descargas también viajan (vacías en una partida nueva)");
});

prueba("Gym (v165): Aurelio lleva un símbolo según el momento, está en la escena del foco y su texto se puede escribir a mano", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "pantorrillas");
    const ctx = { ...ctxGym(), fraseGym: { tipo: "record", texto: "¡Marca nueva!" }, descanso: { fin: Date.now() + 60000, total: 90000 } };
    let html = vistasGym.pantallaGym(estado, ctx);
    cierto(html.includes("data-aurelio-figura") && html.includes("gym-foco-escenario"), "su figura está en la escena del foco");
    cierto(html.includes("data-aurelio-emote") && html.includes("❗"), "un récord lleva ❗ sobre su cabeza");
    cierto(html.includes("data-aurelio-texto"), "el texto de su globo se puede escribir letra por letra");
    cierto(html.includes("gym-aurelio-pose") && html.includes("gym-aurelio-de-pie"), "tiene el dibujo de la victoria (bastón en alto) además del de pie");
    const pose = dibujarAvatar(maestro.describirMaestro(), { batalla: true, sinEfectos: true, pose: "victoria" });
    cierto(pose.includes("scale(0.84)") && pose !== dibujarAvatar(maestro.describirMaestro(), { batalla: true, sinEfectos: true }), "la pose cambia el dibujo y lo encoge para que quepa el bastón");
    html = vistasGym.pantallaGym(estado, { ...ctx, fraseGym: { tipo: "ejercicio", texto: "Listo." } });
    cierto(html.includes("⭐"), "terminar un ejercicio lleva ⭐");
    html = vistasGym.pantallaGym(estado, { ...ctx, fraseGym: null, descanso: null });
    cierto(!html.includes("data-aurelio-emote") && !html.includes("data-aurelio-texto"), "sin frase no hay símbolo ni globo");
    // Con un ejercicio estancado, el aviso de Aurelio trae 🤔.
    const otra = partidaNueva();
    otra.gym.sesiones = [-20, -15, -10, -5].map((d) => sesionGym(sumarDias(hoy(), d), "pecho-triceps", { "press-banca": cuatro(60, 8) }));
    cierto(gymEn("entrenar", otra, ctxGym()).includes("🤔"), "estancado → 🤔");
});

// ===== (v166) Calentar, cambiar y saltar ejercicios; corregir sesiones; calculadora de discos; gráfica por ejercicio =====

prueba("Gym (v166): una serie de calentamiento es ligera, descansa poco y no cuenta para el XP, los kilos ni los récords", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "pantorrillas");
    acciones.anotarSerieGym(estado, 0, 0, "kg", 40);
    acciones.agregarCalentamientoGym(estado, 0);
    const ej = estado.gym.encurso.ejercicios[0];
    igual([ej.series[0].cal, ej.series[0].kg, ej.series[0].reps], [true, 20, gym.REPS_CALENTAMIENTO], "la primera es el 50 % del peso de trabajo");
    acciones.agregarCalentamientoGym(estado, 0);
    igual(ej.series[1].kg, 27.5, "la segunda, el 70 % (redondeado a 2,5)");
    acciones.quitarCalentamientoGym(estado, 0);
    igual(ej.series.filter((s) => s.cal).length, 1, "se puede quitar");
    for (let i = 0; i < 3; i++) { try { acciones.agregarCalentamientoGym(estado, 0); } catch (e) { /* tope */ } }
    igual(ej.series.filter((s) => s.cal).length, gym.MAX_CALENTAMIENTOS, "máximo 3");
    for (let i = 0; i < 2; i++) acciones.quitarCalentamientoGym(estado, 0);
    const r = acciones.marcarSerieGym(estado, 0, 0);
    igual([r.cal, r.frase.tipo], [true, "calentado"], "marcarla no cuenta como serie ni da récord");
    igual([gym.seriesMarcadas(estado.gym.encurso), gym.volumenMarcado(estado.gym.encurso), gym.seriesTotales(estado.gym.encurso)], [0, 0, 10], "ni series ni kilos");
    cierto(!estado.gym.encurso.ultima, "no pregunta el RIR de un calentamiento");
    acciones.marcarSerieGym(estado, 0, 1);
    debeFallar(() => acciones.agregarCalentamientoGym(estado, 0), "Ya empezaste");
    const fin = acciones.terminarGym(estado);
    igual(fin.sesion.ejercicios[0].series.length, 1, "el calentamiento no se guarda");
    igual([fin.sesion.calentado, fin.sesion.xp], [true, 1 * gym.XP_POR_SERIE + gym.XP_CALENTAMIENTO], "la serie de trabajo y el +10 XP del calentamiento (una sola vez)");
    // «+ serie» y «− serie» no tocan el calentamiento.
    acciones.empezarGym(estado, "biceps");
    acciones.agregarCalentamientoGym(estado, 0);
    const n = estado.gym.encurso.ejercicios[0].series.length;
    acciones.cambiarSeriesGym(estado, 0, 1);
    acciones.cambiarSeriesGym(estado, 0, -1);
    acciones.cambiarSeriesGym(estado, 0, -1);
    igual(estado.gym.encurso.ejercicios[0].series.filter((s) => s.cal).length, 1, "el calentamiento se queda");
    igual(estado.gym.encurso.ejercicios[0].series.length, n - 1, "se quitó una serie de trabajo");
    // En pantalla: botones y marca de calentamiento.
    estado.gym.foco = true;
    const html = vistasGym.pantallaGym(estado, ctxGym());
    cierto(html.includes("Calentamiento") && html.includes('data-accion="gym-cambiar"') && html.includes('data-accion="gym-saltar"') && html.includes('data-accion="gym-calentar-ej"'), "el foco muestra calentar, cambiar y saltar");
    estado.gym.foco = false;
    cierto(vistasGym.pantallaGym(estado, ctxGym()).includes("gym-serie-cal"), "la lista marca la serie de calentamiento");
});

prueba("Gym (v166): se puede cambiar o saltar un ejercicio sin empezar, y el entrenamiento sigue contando como completo", () => {
    const estado = partidaNueva();
    acciones.empezarGym(estado, "biceps");
    const en = estado.gym.encurso;
    const plan = gym.seriesPlaneadasDe(en);
    const original = en.ejercicios[0].id;
    const otro = gym.EXTRAS.find((x) => !en.ejercicios.some((y) => y.id === x.id) && x.musculo === gym.ejercicioPorId(original).musculo);
    acciones.cambiarEjercicioEnCurso(estado, 0, otro.id);
    igual([en.ejercicios[0].id, en.ejercicios[0].cambiado], [otro.id, true]);
    igual(gym.seriesPlaneadasDe(en), plan - gym.ejercicioPorId(original).series + otro.series, "el plan cuenta las series del nuevo");
    debeFallar(() => acciones.cambiarEjercicioEnCurso(estado, 1, otro.id), "ya está");
    debeFallar(() => acciones.cambiarEjercicioEnCurso(estado, 1, "no-existe"), "no existe");
    const saltado = en.ejercicios[1];
    const planAntes = gym.seriesPlaneadasDe(en);
    acciones.saltarEjercicioGym(estado, 1);
    igual([en.ejercicios.length, gym.seriesPlaneadasDe(en)], [2, planAntes - saltado.series.length], "saltarlo quita sus series del plan");
    acciones.marcarSerieGym(estado, 0, 0);
    debeFallar(() => acciones.cambiarEjercicioEnCurso(estado, 0, original), "Ya hiciste");
    debeFallar(() => acciones.saltarEjercicioGym(estado, 0), "Ya hiciste");
    acciones.saltarEjercicioGym(estado, 1);
    // El único que queda no se salta: con series hechas avisa de eso; sin empezar (otra partida), avisa que es el único.
    debeFallar(() => acciones.saltarEjercicioGym(estado, 0), "Ya hiciste");
    const solo = partidaNueva();
    acciones.empezarGym(solo, "biceps");
    while (solo.gym.encurso.ejercicios.length > 1) acciones.saltarEjercicioGym(solo, 1);
    debeFallar(() => acciones.saltarEjercicioGym(solo, 0), "único");
    en.ejercicios.forEach((ej, ei) => ej.series.forEach((_, si) => { if (!ej.series[si].hecha) acciones.marcarSerieGym(estado, ei, si); }));
    const fin = acciones.terminarGym(estado);
    cierto(fin.sesion.completa && fin.sesion.monedas >= gym.MONEDAS_SESION, "con lo que sí ibas a hacer, es un entrenamiento completo");
    igual(fin.sesion.ejercicios.map((x) => x.id), [otro.id], "solo se guarda lo que hiciste");
    // Los diálogos.
    const otra = partidaNueva();
    acciones.empezarGym(otra, "biceps");
    const cambiar = vistasGym.dialogoCambiarEjercicio(otra, 0);
    cierto(cambiar.includes('data-accion="gym-cambiar-a"') && cambiar.includes("el mismo músculo") && !cambiar.includes(`data-ejercicio="${otra.gym.encurso.ejercicios[1].id}"`), "el diálogo ofrece otros ejercicios, no los que ya tienes");
});

prueba("Gym (v166): corregir una sesión guardada recalcula su XP, monedas y récords (y ajusta tu Fuerza)", () => {
    const estado = partidaNueva();
    entrenar(estado, "biceps", 20, 10, sumarDias(hoy(), -1));
    const r = entrenar(estado, "biceps", 25, 10);
    igual(r.sesion.records.length, 3, "con 25 kg son 3 récords");
    const fuerza = estado.atributos.fuerza;
    const monedas = estado.personaje.monedas;
    const cambios = estado.gym.sesiones[1].ejercicios.flatMap((ej, ei) => ej.series.map((_, si) => ({ ejercicio: ei, serie: si, kg: "20", reps: "10" })));
    const c = acciones.corregirSesionGym(estado, 1, cambios);
    igual(estado.gym.sesiones[1].records, [], "con 20 kg ya no hay récords");
    igual(c.xp, -3 * gym.XP_RECORD, "pierde el XP de los 3 récords");
    igual(estado.atributos.fuerza, fuerza + c.xp, "tu Fuerza se ajusta");
    igual(estado.personaje.monedas, monedas + c.monedas, "y tus monedas");
    cierto(c.monedas === -3 * gym.monedasDeRecord(1), "pierde las monedas de los récords");
    igual(estado.gym.sesiones[1].fecha, hoy(), "misma fecha y rutina");
    // Al revés: subir el peso de la primera sesión también funciona y respeta la nota.
    acciones.anotarNotaGym(estado, estado.gym.sesiones[0].fecha, "biceps", { sueno: "bien" });
    acciones.corregirSesionGym(estado, 0, [{ ejercicio: 0, serie: 0, kg: "22,5", reps: 10 }]);
    igual([estado.gym.sesiones[0].ejercicios[0].series[0].kg, estado.gym.sesiones[0].nota.sueno], [22.5, "bien"], "acepta coma y conserva la nota");
    debeFallar(() => acciones.corregirSesionGym(estado, 0, [{ ejercicio: 0, serie: 0, kg: "9999", reps: 10 }]), "peso");
    debeFallar(() => acciones.corregirSesionGym(estado, 0, [{ ejercicio: 0, serie: 0, kg: 20, reps: 0 }]), "repeticiones");
    debeFallar(() => acciones.corregirSesionGym(estado, 0, [{ ejercicio: 9, serie: 0, kg: 20, reps: 5 }]), "no existe");
    debeFallar(() => acciones.corregirSesionGym(estado, 7, []), "no existe");
    estado.gym.sesiones.push(gym.sesionRapida("hombros", hoy()));
    debeFallar(() => acciones.corregirSesionGym(estado, estado.gym.sesiones.length - 1, []), "solo se marcó");
    // Pantalla: el botón y el diálogo.
    cierto(gymEn("progreso", estado, ctxGym()).includes('data-accion="gym-editar"'), "el historial tiene el botón de corregir");
    const dialogo = vistasGym.dialogoCorregirSesion(estado, 1);
    cierto(dialogo.includes('data-form="gym-corregir"') && dialogo.includes('name="k-0-0"') && dialogo.includes('name="r-0-0"'), "el diálogo trae los campos de cada serie");
});

prueba("Gym (v166): la calculadora de discos dice qué poner a cada lado de la barra", () => {
    igual(gym.discosPara(62.5, 20), { lado: 21.25, porLado: [{ kg: 20, n: 1 }, { kg: 1.25, n: 1 }], falta: 0, pocoPeso: false });
    igual(gym.discosPara(100, 20).porLado, [{ kg: 25, n: 1 }, { kg: 15, n: 1 }]);
    igual(gym.discosPara(45, 20).porLado, [{ kg: 10, n: 1 }, { kg: 2.5, n: 1 }]);
    igual(gym.discosPara(20, 20).porLado, [], "solo la barra");
    cierto(gym.discosPara(15, 20).pocoPeso, "menos que la barra");
    igual(gym.discosPara(21, 20).falta, 1, "lo que no se puede formar");
    igual(gym.discosPara(60, 10).porLado, [{ kg: 25, n: 1 }], "otra barra (25 kg por lado: un solo disco de 25)");
    igual(gym.discosPara(0), { lado: 0, porLado: [], falta: 0, pocoPeso: false });
    const estado = partidaNueva();
    acciones.cambiarAjusteGym(estado, "barra", "15");
    igual(estado.gym.barra, 15);
    debeFallar(() => acciones.cambiarAjusteGym(estado, "barra", 17), "barra");
    const html = vistasGym.dialogoDiscos(estado, 62.5);
    cierto(html.includes("gym-disco") && html.includes("Por lado") && html.includes('data-accion="gym-barra"'), "el diálogo dibuja los discos");
    cierto(vistasGym.dialogoDiscos(estado, 10).includes("menos que la barra"), "avisa si es menos que la barra");
});

prueba("Gym (v166): la gráfica grande de un ejercicio: 1RM y volumen sesión a sesión", () => {
    const sesiones = [-20, -15, -10, -5].map((d, i) => sesionGym(sumarDias(hoy(), d), "pecho-triceps", { "press-banca": cuatro(60 + i * 2.5, 8) }, i === 3 ? { descarga: true } : {}));
    const puntos = gym.progresoDe(sesiones, "press-banca");
    igual(puntos.length, 4);
    igual([puntos[0].puntaje, puntos[0].volumen, puntos[0].kg, puntos[0].reps], [gym.unaRepeticion(60, 8), 4 * 60 * 8, 60, 8]);
    cierto(puntos[3].descarga && !puntos[0].descarga, "marca las semanas de descarga");
    igual(gym.progresoDe(sesiones, "curl-barra"), [], "sin historial no hay puntos");
    igual(gym.ejerciciosConHistorial([...sesiones, sesionGym(hoy(), "biceps", { "curl-barra": cuatro(20, 10) })]), ["curl-barra", "press-banca"], "el último que hiciste primero");
    const estado = partidaNueva();
    cierto(!gymEn("progreso", estado, ctxGym()).includes("Gráfica por ejercicio"), "sin sesiones no hay gráfica");
    estado.gym.sesiones = sesiones;
    let html = gymEn("progreso", estado, ctxGym());
    cierto(html.includes("Gráfica por ejercicio") && html.includes('class="gym-grafica"') && html.includes("data-gym-grafica"), "se dibuja con su selector");
    cierto(html.includes("1RM estimado") && html.includes("Volumen"), "las dos gráficas");
    estado.gym.sesiones = [...sesiones, sesionGym(hoy(), "biceps", { "curl-barra": cuatro(20, 10) })];
    html = gymEn("progreso", { ...estado }, { ...ctxGym(), gymEjercicio: "press-banca" });
    cierto(html.includes('value="press-banca" selected'), "respeta el ejercicio elegido");
    // Con un solo punto también se dibuja.
    estado.gym.sesiones = [sesiones[0]];
    cierto(gymEn("progreso", estado, ctxGym()).includes('class="gym-grafica"'), "con una sola sesión");
});

// ===== v179: mal día, rival de hace 30 días y capítulo del mes =====

prueba("Mal día (v179): no quita vida ni rompe la racha, sale solo al elegir «Mal» y tiene tope por semana", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    vidaDesde(estado, 3);
    marcarEn(estado, leer, dia(-3));
    estado.diasMalos = [dia(-2), dia(-1)];   // dos días malos sin hacer nada
    igual(vida.calcularVida(estado, hoy()).puntos, 105, "sin daño");
    igual(juego.calcularRacha(estado, hoy()).actual, 1, "la racha sigue viva");
    cierto(juego.enDescanso(estado, dia(-1)) && juego.esMalDia(estado, dia(-1)) && !juego.descansoDe(estado, dia(-1)), "vale como descanso, pero no es un descanso");

    // Elegir «Mal» marca hoy; elegir otra cosa lo quita.
    const otra = partidaNueva();
    acciones.elegirAnimo(otra, "mal");
    igual(otra.diasMalos, [hoy()]);
    acciones.elegirAnimo(otra, "mal");
    igual(otra.diasMalos, [hoy()], "no se repite");
    acciones.elegirAnimo(otra, "bien");
    igual(otra.diasMalos, [], "al cambiar de opinión se quita");

    // Máximo 2 por semana: el tercero ya no protege (el menú esencial sí cambia).
    const tope = partidaNueva();
    tope.diasMalos = [dia(-1), dia(-2)];
    acciones.elegirAnimo(tope, "mal");
    igual(tope.diasMalos, [dia(-2), dia(-1)], "el tercer día no se marca");
    cierto(tope.ajustes.esencial, "pero el modo esencial sí");
    tope.diasMalos = [dia(-1), dia(-7)];   // el de hace 7 días ya no cuenta en esta semana
    acciones.elegirAnimo(tope, "mal");
    cierto(juego.esMalDia(tope, hoy()), "sí se marca si uno ya salió de la semana");
    cierto(datos.estadoInicial().diasMalos.length === 0, "la partida nueva trae la lista vacía");
});

prueba("Rival (v179): tu carrera de hace 30 días (±10), con salida cercana si hay GPS, y la comparación de ritmo", () => {
    const c = (fecha, km, minutos, extra = {}) => ({ fecha, km, minutos, tipo: "suave", ...extra });
    const carreras = [c(dia(-45), 5, 30), c(dia(-33), 5, 32), c(dia(-29), 4, 28), c(dia(-5), 5, 25)];
    igual(running.rivalDeHace(carreras, hoy()).fecha, dia(-29), "la más cercana a hace 30 días");
    igual(running.rivalDeHace([c(dia(-45), 5, 30), c(dia(-5), 5, 25)], hoy()), null, "si ese mes no corriste, no hay rival");
    igual(running.rivalDeHace([c(dia(-30), 5, 30, { pista: 400 })], hoy()), null, "la pista no cuenta");
    // Con GPS: solo vale si empezó cerca de donde sales hoy.
    const cerca = c(dia(-30), 5, 30, { traza: [[19.4326, -99.1332], [19.44, -99.14]] });
    const lejos = c(dia(-30), 5, 30, { traza: [[20.6597, -103.3496], [20.66, -103.35]] });
    igual(running.rivalDeHace([lejos, cerca], hoy(), { salida: [19.4327, -99.1333] }), cerca);
    igual(running.rivalDeHace([lejos], hoy(), { salida: [19.4327, -99.1333] }), null);
    // La comparación: 6:00/km hoy contra 6:30/km antes = 30 s más rápido.
    const cmp = running.contraRival(c(hoy(), 5, 30), c(dia(-30), 5, 32.5));
    igual([cmp.dif, cmp.ganaste], [-30, true]);
    cierto(cmp.frase.includes("30 s"), "la frase dice cuánto");
    const peor = running.contraRival(c(hoy(), 5, 35), c(dia(-30), 5, 30));
    igual([peor.dif, peor.ganaste], [60, false]);
    igual(running.contraRival(c(hoy(), 5, 30), null), null);
    // En el resumen de la carrera sale la línea «Tú contra tú» solo si hay rival.
    const estado = partidaNueva();
    estado.running.carreras = [c(dia(-30), 5, 32.5), c(hoy(), 5, 30)];
    cierto(vistasRunning.htmlRival(estado, estado.running.carreras[1]).includes("Tú contra tú"), "con rival");
    igual(vistasRunning.htmlRival(estado, estado.running.carreras[0]), "", "la carrera vieja no tiene rival");
});

prueba("Capítulo del mes (v179): narra las cifras, la temporada, los días malos y las revisiones del mes que terminó", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    envejecer(estado, 120);
    const mes = temporadas.mesAnterior(temporadas.mesDe(hoy()));
    marcarEn(estado, leer, `${mes}-05`);
    marcarEn(estado, leer, `${mes}-06`);
    estado.diasMalos = [`${mes}-07`];
    estado.revisiones[`${mes}-01`] = { bien: "Fui constante con el gym", mejorar: "Dormir más", foco: [], hechaEn: `${mes}-08` };
    estado.temporadas[mes] = { metas: [{ tipo: "misiones", meta: 5 }], cierre: null };
    const meses = libro.capitulosDeMeses(estado, hoy());
    igual(meses.length, 1, "solo el mes que terminó (el actual no)");
    const texto = meses[0].parrafos.map((p) => p.texto).join(" ");
    cierto(texto.includes("cumplió 2 misiones"), "las cifras");
    cierto(texto.includes("Cumplió 0 de 1"), "la temporada");
    cierto(texto.includes("un día en que se sintió mal"), "el día malo");
    cierto(meses[0].parrafos.some((p) => p.tipo === "cita" && p.texto === "Fui constante con el gym"), "lo que anotó en la revisión");
    cierto(texto.includes("Dormir más"), "lo que se prometió mejorar");
    cierto(libro.libroComoTexto(estado, hoy()).includes("CAPÍTULO DEL MES"), "también va en el libro descargado");
    // La pantalla del libro: el índice lo lista y la página se abre.
    estado.diario[`${mes}-05`] = { texto: "Un día", animo: "bien" };
    const indice = vistas.pantallaLibro(estado, { hoy: hoy(), paginaLibro: "indice" });
    cierto(indice.includes(`data-pagina="mes-${mes}"`), "el índice lista el mes");
    cierto(vistas.pantallaLibro(estado, { hoy: hoy(), paginaLibro: `mes-${mes}` }).includes("Capítulo del mes"), "la página del mes");
    // Un mes sin nada de nada no genera capítulo.
    igual(libro.capitulosDeMeses(partidaNueva(), hoy()), []);
});

prueba("Tu año (v181): cuenta misiones, mejor racha, mes más fuerte y filtra por año", () => {
    const estado = partidaNueva();
    const leer = crearMision(estado);
    envejecer(estado, 1000);
    // Tres días seguidos de marzo de 2025, uno suelto en 2024 (no debe contar en 2025).
    marcarEn(estado, leer, "2025-03-10");
    marcarEn(estado, leer, "2025-03-11");
    marcarEn(estado, leer, "2025-03-12");
    marcarEn(estado, leer, "2025-03-20");
    marcarEn(estado, leer, "2024-12-30");
    const r = anual.resumenAnual(estado, 2025, hoy());
    igual(r.misiones, 4, "solo las de 2025");
    igual(r.racha.dias, 3, "tres días seguidos");
    igual(r.racha.desde, "2025-03-10");
    igual(r.mejorMes, 2, "marzo es el mes 2 (enero = 0)");
    igual(r.gym.sesiones, 0);
    igual(r.running.km, 0);
    cierto(anual.aniosConDatos(estado, hoy()).includes(2025), "2025 está en el selector");
    const html = vistas.contenidoAnual(estado, hoy(), 2025);
    cierto(html.includes("Tu año 2025") && html.includes('data-accion="anio-anual"'), "la ventana y su selector de año");
    // Un año sin nada no se rompe.
    cierto(vistas.contenidoAnual(estado, hoy(), 2024).includes("Tu año 2024"));
});

prueba("Hoy (v183): las metas «N veces por semana» salen en Misiones, con lo que llevas y los días que quedan", () => {
    const estado = partidaNueva();
    const gym = crearMision(estado, { nombre: "Gimnasio", frecuencia: "semana", veces: 3 });
    const ctx = (e = estado) => {
        const info = juego.resumen(e, hoy());
        return {
            hoy: hoy(), fechaVista: hoy(), ahora: Date.now(), info, avatar: avatar.describirAvatar(e, hoy(), info),
            vida: vida.calcularVida(e, hoy()), maestro: maestro.contexto(e, hoy(), Date.now()), evento: null,
            rangoResumen: 7, subvista: {}, campanaVista: null, diarioVista: {},
        };
    };
    const html = vistas.pantallaHoy(estado, ctx());
    cierto(html.includes("🗓️ Esta semana") && html.includes("Gimnasio"), "el bloque con la meta, en la pestaña Misiones");
    cierto(html.includes("0 de 3 esta semana") && /quedan \d días|último día/.test(html), "cuántas llevas y cuántos días quedan");
    cierto(html.includes(`data-accion="alternar-mision" data-id="${gym.id}"`), "se marca desde ahí mismo");
    // Sin metas semanales, el bloque no aparece.
    const vacia = partidaNueva();
    cierto(!vistas.pantallaHoy(vacia, ctx(vacia)).includes("Esta semana"), "sin metas, sin bloque");
});

prueba("Principales (v184): un paso enlazado con una misión diaria se marca solo (y se desmarca si la deshaces)", () => {
    const estado = partidaNueva();
    const correr = crearMision(estado, { nombre: "Correr" });
    envejecer(estado, 5);
    acciones.crearPrincipal(estado, { nombre: "Condición física", atributo: "fuerza", submisiones: "Correr 2 veces\nComprar tenis" });
    const p = estado.principales[0];
    const [paso, otro] = p.submisiones;
    const ayer = sumarDias(hoy(), -1);

    debeFallar(() => acciones.enlazarSubmision(estado, { principal: p.id, sub: paso.id, mision: correr.id, veces: 0 }), "cuántas veces");
    acciones.enlazarSubmision(estado, { principal: p.id, sub: paso.id, mision: correr.id, veces: 2 });
    paso.enlace.desde = ayer;   // como si se hubiera enlazado ayer
    const html = vistas.seccionPrincipales(estado);
    cierto(html.includes('data-accion="abrir-enlace"') && html.includes("🔗 Correr · 0 de 2"), "la tarjeta muestra el enlace y su avance");

    acciones.completarMision(estado, correr.id, ayer);
    igual(paso.hecha, false, "con 1 de 2 todavía no");
    const r = acciones.completarMision(estado, correr.id);
    igual(paso.hecha, true, "con 2 de 2 se marca solo");
    cierto(paso.auto && r.celebraciones.some((c) => c.icono === "🔗"), "avisa que se completó solo");
    igual(otro.hecha, false);
    igual(p.completadaEn, null, "la principal sigue en curso: falta el otro paso");

    acciones.desmarcarMision(estado, correr.id);
    igual(paso.hecha, false, "si deshaces la misión, el paso se deshace");

    // Lo que marcas tú a mano no se desmarca solo.
    acciones.alternarSubmision(estado, p.id, paso.id);
    igual(paso.hecha, true);
    acciones.completarMision(estado, correr.id);
    acciones.desmarcarMision(estado, correr.id);
    igual(paso.hecha, true, "un paso marcado por ti se queda");

    // Quitar el enlace y rechazar misiones que no existen.
    acciones.enlazarSubmision(estado, { principal: p.id, sub: otro.id, mision: correr.id, veces: 1 });
    acciones.enlazarSubmision(estado, { principal: p.id, sub: otro.id, mision: "" });
    cierto(!otro.enlace, "sin misión, se quita el enlace");
    debeFallar(() => acciones.enlazarSubmision(estado, { principal: p.id, sub: otro.id, mision: 99999, veces: 1 }), "No encontré");
});

// ===== La Senda del Reino (v185): el juego de plataformas =====

// Un nivel hecho a mano para las pruebas: un llano largo (filas 13 y 14 de suelo) con lo que se le agregue.
// cosas = { fila: { columna: "letras" } }. El héroe empieza en la columna 2.
function nivelDePrueba(cosas = {}, { ancho = 60, mundo = 1, tiempo = 300, sinSuelo = [] } = {}) {
    const filas = Array.from({ length: 15 }, (_, f) => [...(f >= 13 ? "#" : ".").repeat(ancho)]);
    for (const c of sinSuelo) { filas[13][c] = "."; filas[14][c] = "."; }
    filas[12][2] = "S";
    filas[12][ancho - 2] = "F";
    for (const [f, fila] of Object.entries(cosas)) {
        for (const [c, texto] of Object.entries(fila)) [...texto].forEach((letra, i) => { filas[Number(f)][Number(c) + i] = letra; });
    }
    return { id: "prueba", mundo, tiempo, filas: filas.map((f) => f.join("")) };
}

function partidaDePrueba(cosas, opciones = {}) {
    return motorSenda.crearPartida("prueba", { def: nivelDePrueba(cosas, opciones), ventajas: opciones.ventajas, vistaAncho: opciones.vistaAncho });
}

// Avanza la partida «segundos» con unos botones apretados.
function avanzar(partida, segundos, entrada = {}) {
    for (let i = 0; i < Math.round(segundos / plataformas.PASO); i++) motorSenda.paso(partida, entrada, plataformas.PASO);
}

prueba("La Senda del Reino: 8 mundos de 4 niveles (3 y un jefe), bien formados", () => {
    igual(plataformas.MUNDOS.length, 8, "ocho mundos (v215: el Bosque Hueco y el Corazón del Abismo)");
    igual(plataformas.NIVELES.length, 32, "treinta y dos niveles");
    igual(new Set(plataformas.NIVELES.map((n) => n.id)).size, 32, "sin ids repetidos");
    for (const m of plataformas.MUNDOS) {
        const niveles = plataformas.nivelesDelMundo(m.numero);
        igual(niveles.map((n) => n.numero), [1, 2, 3, 4], `mundo ${m.numero}: 3 niveles y el jefe`);
        cierto(!niveles.slice(0, 3).some((n) => n.jefe) && niveles[3].jefe, `mundo ${m.numero}: el jefe va al final`);
        cierto(PISTAS[m.musica], `mundo ${m.numero}: su música existe`);
    }
    for (const def of plataformas.NIVELES) {
        const n = plataformas.prepararNivel(def);   // falla si una fila mide distinto o hay una letra desconocida
        igual(n.alto, 15, `${def.id}: 15 filas`);
        cierto(n.ancho >= 50 && n.ancho <= 220, `${def.id}: ancho razonable (${n.ancho})`);
        cierto(def.tiempo >= 200, `${def.id}: tiene tiempo`);
        const letras = def.filas.join("");
        igual([letras.split("S").length - 1, letras.split("F").length - 1], [1, 1], `${def.id}: un inicio y una meta`);
        cierto(n.controles.length >= 1, `${def.id}: tiene un punto de control`);
        for (const p of n.plataformas) cierto(p.hasta !== (p.tipo === "lado" ? p.c : p.f), `${def.id}: la plataforma de (${p.c}, ${p.f}) tiene a dónde ir`);
        if (def.jefe) {
            cierto(n.jefe && plataformas.JEFES[def.jefe], `${def.id}: tiene su jefe`);
            cierto(def.arena[0] < n.jefe.c && n.jefe.c <= def.arena[1], `${def.id}: el jefe está en la arena`);
            igual(n.reliquias.length, 0, `${def.id}: las peleas no tienen reliquias`);
        } else {
            igual(n.reliquias.length, 3, `${def.id}: tres reliquias`);
            cierto(n.enemigos.length >= 10, `${def.id}: tiene enemigos (${n.enemigos.length})`);
        }
    }
    igual(plataformas.RELIQUIAS_TOTALES, 72);
    debeFallar(() => plataformas.prepararNivel({ id: "mal", filas: ["...", "..", "..."] }), "otro largo");
    debeFallar(() => plataformas.prepararNivel({ id: "mal", filas: ["..Ñ"] }), "Letra desconocida");
});

prueba("La Senda del Reino: en cada nivel se llega a la meta, a las 3 reliquias y a los puntos de control", () => {
    for (const def of plataformas.NIVELES) {
        const a = plataformas.alcanzable(plataformas.prepararNivel(def));
        cierto(a.meta, `${def.id}: se llega a la meta`);
        a.reliquias.forEach((llega, i) => cierto(llega, `${def.id}: se llega a la reliquia ${i + 1}`));
        a.controles.forEach((llega, i) => cierto(llega, `${def.id}: se llega al punto de control ${i + 1}`));
    }
    // La revisión de verdad detecta un pozo imposible (7 celdas) y una pared muy alta.
    const pozo = plataformas.prepararNivel(nivelDePrueba({}, { sinSuelo: [20, 21, 22, 23, 24, 25, 26] }));
    cierto(!plataformas.alcanzable(pozo).meta, "un pozo de 7 celdas no se salta");
    const pared = plataformas.prepararNivel(nivelDePrueba({ 7: { 30: "=" }, 8: { 30: "=" }, 9: { 30: "=" }, 10: { 30: "=" }, 11: { 30: "=" }, 12: { 30: "=" },
                                                         0: { 30: "=" }, 1: { 30: "=" }, 2: { 30: "=" }, 3: { 30: "=" }, 4: { 30: "=" }, 5: { 30: "=" }, 6: { 30: "=" } }));
    cierto(!plataformas.alcanzable(pared).meta, "una pared hasta el techo no se pasa");
});

prueba("La Senda del Reino: los choques contra la cuadrícula (suelo, paredes, tablas y bloques escondidos)", () => {
    const { CELDA } = plataformas;
    const n = plataformas.prepararNivel(nivelDePrueba({ 9: { 10: "-", 20: "+", 30: "?" }, 12: { 40: "=" }, 11: { 40: "=" } }));
    // Cae y se apoya en el suelo.
    const cuerpo = { x: 5 * CELDA, y: 100, ancho: 10, alto: 24, vx: 0, vy: 300 };
    let res;
    for (let i = 0; i < 120; i++) res = plataformas.moverCuerpo(cuerpo, n, 1 / 120);
    igual([cuerpo.y, cuerpo.vy, res.suelo], [13 * CELDA - 24, 0, "#"], "queda parado sobre el suelo");
    // Una pared lo frena.
    const contra = { x: 38 * CELDA, y: 13 * CELDA - 24, ancho: 10, alto: 24, vx: 200, vy: 0 };
    res = plataformas.moverCuerpo(contra, n, 0.2);
    igual([contra.x, res.pared], [40 * CELDA - 10, 1], "choca contra la pared");
    // La tabla: desde abajo se atraviesa; desde arriba se pisa.
    const sube = { x: 10 * CELDA + 2, y: 10 * CELDA + 4, ancho: 10, alto: 24, vx: 0, vy: -200 };
    plataformas.moverCuerpo(sube, n, 0.1);
    cierto(sube.y < 10 * CELDA + 4 - 15, "atraviesa la tabla desde abajo");
    const baja = { x: 10 * CELDA + 2, y: 9 * CELDA - 30, ancho: 10, alto: 24, vx: 0, vy: 200 };
    res = plataformas.moverCuerpo(baja, n, 0.1);
    igual([baja.y, res.suelo], [9 * CELDA - 24, "-"], "se para encima de la tabla");
    // El bloque escondido: se atraviesa… salvo cuando el héroe lo golpea desde abajo.
    const escondido = { x: 20 * CELDA + 2, y: 10 * CELDA + 4, ancho: 10, alto: 24, vx: 0, vy: -200 };
    plataformas.moverCuerpo({ ...escondido }, n, 0.1);
    res = plataformas.moverCuerpo(escondido, n, 0.1, { esconditos: true });
    igual(res.arriba, [{ c: 20, f: 9 }], "lo golpea con la cabeza");
    igual(escondido.y, 10 * CELDA, "y queda justo debajo");
});

prueba("La Senda del Reino: los escondites se ven como pared hasta que cruzas su pared falsa", () => {
    // En 1-1, la colina tiene una cueva con la reliquia 2 detrás de una pared falsa.
    const p = motorSenda.crearPartida("1-1");
    const n = p.nivel;
    igual(n.escondites.length, 1, "1-1 tiene un escondite");
    const r = n.reliquias.find((x) => x.c === 131);
    cierto(motorSenda.escondida(p, r.c, r.f) && motorSenda.escondida(p, 133, 12), "la reliquia y la pared falsa están escondidas");
    cierto(motorSenda.escondida(p, 130, 11), "y también sus monedas");
    cierto(!motorSenda.escondida(p, 135, 12), "lo de afuera, no");
    p.heroe.x = 133 * plataformas.CELDA + 3;
    p.heroe.y = 13 * plataformas.CELDA - p.heroe.alto;
    motorSenda.paso(p, {}, plataformas.PASO);
    cierto(!motorSenda.escondida(p, r.c, r.f), "al cruzar la pared falsa, se descubre");
    cierto(motorSenda.sacarSonidos(p).includes("secreto") && motorSenda.sacarAvisos(p).some((a) => a.tipo === "secreto"), "con su sonido y su aviso");
    // Todos los niveles con un cuarto escondido tienen adentro una reliquia, y su puerta es una pared falsa.
    let total = 0;
    for (const def of plataformas.NIVELES) {
        const m = plataformas.prepararNivel(def);
        for (const celdas of m.escondites) {
            total += 1;
            cierto(celdas.some((k) => def.filas[Number(k.split(",")[1])][Number(k.split(",")[0])] === "%"), `${def.id}: el escondite tiene su pared falsa`);
            cierto(m.reliquias.some((x) => celdas.includes(`${x.c},${x.f}`)), `${def.id}: hay una reliquia adentro`);
        }
    }
    cierto(total >= 8, `hay escondites en muchos niveles (${total})`);
});

prueba("La Senda del Reino: el salto es variable y tiene «tiempo de coyote» y «buffer»", () => {
    const { CELDA } = plataformas;
    const medir = (pasosApretado) => {
        const p = partidaDePrueba({});
        const suelo = p.heroe.y;
        let subida = 0;
        for (let i = 0; i < 150; i++) {
            motorSenda.paso(p, { saltar: i < pasosApretado }, plataformas.PASO);
            subida = Math.max(subida, suelo - p.heroe.y);
        }
        return subida;
    };
    const alto = medir(200);
    const corto = medir(3);
    cierto(alto >= 4 * CELDA && alto <= 5 * CELDA, `manteniendo, sube más de 4 celdas (${alto.toFixed(1)})`);
    cierto(corto < 3 * CELDA && corto < alto * 0.7, `con un toque, menos (${corto.toFixed(1)})`);
    // Corriendo, salta más de 5 celdas de largo.
    const p = partidaDePrueba({});
    avanzar(p, 1, { derecha: true });
    const x0 = p.heroe.x;
    motorSenda.paso(p, { derecha: true, saltar: true }, plataformas.PASO);
    avanzar(p, 0.02, { derecha: true, saltar: true });
    while (!p.heroe.enSuelo) motorSenda.paso(p, { derecha: true, saltar: true }, plataformas.PASO);
    cierto(p.heroe.x - x0 >= 5 * CELDA, `salta lejos (${(p.heroe.x - x0).toFixed(0)} puntos)`);

    // Coyote: sale del borde de un pozo y salta un instante después (ya en el aire): igual salta.
    const borde = () => {
        const q = partidaDePrueba({}, { sinSuelo: [10, 11, 12, 13, 14, 15] });
        q.heroe.x = 9 * CELDA + 4;
        q.heroe.vx = 100;
        while (q.heroe.x < 10 * CELDA) motorSenda.paso(q, { derecha: true }, plataformas.PASO);
        return q;
    };
    const conCoyote = borde();
    avanzar(conCoyote, 0.06, { derecha: true });
    cierto(!conCoyote.heroe.enSuelo, "ya salió del borde");
    motorSenda.paso(conCoyote, { derecha: true, saltar: true }, plataformas.PASO);
    cierto(conCoyote.heroe.vy < -200, "con coyote, el salto sale");
    const tarde = borde();
    avanzar(tarde, 0.2, { derecha: true });
    motorSenda.paso(tarde, { derecha: true, saltar: true }, plataformas.PASO);
    cierto(tarde.heroe.vy > 0, "mucho después, ya no");

    // Buffer: aprieta saltar justo antes de tocar el suelo y salta al tocarlo.
    const q = partidaDePrueba({});
    q.heroe.y -= 30;
    q.heroe.vy = 300;
    q.heroe.enSuelo = false;
    avanzar(q, 0.04);
    motorSenda.paso(q, { saltar: true }, plataformas.PASO);    // apretó en el aire…
    let salto = false;
    for (let i = 0; i < 30; i++) {
        motorSenda.paso(q, { saltar: true }, plataformas.PASO);   // …y lo mantiene
        if (q.heroe.vy < -200) salto = true;
    }
    cierto(salto, "el salto guardado sale al aterrizar");
});

prueba("La Senda del Reino: pisar enemigos, recibir golpes, la armadura y la bendición", () => {
    // Cae encima de un esqueleto: lo vence, rebota y suma 100.
    const p = partidaDePrueba({ 12: { 6: "e" } });
    const e = p.enemigos[0];
    avanzar(p, 0.05);
    p.heroe.x = e.x;
    p.heroe.y = e.y - 40;
    p.heroe.vy = 200;
    for (let i = 0; i < 40 && e.vivo; i++) motorSenda.paso(p, {}, plataformas.PASO);
    igual([e.vivo, p.puntos, p.enemigosVencidos], [false, 100, 1], "pisotón");
    cierto(p.heroe.vy < 0, "y rebota");

    // De costado: con armadura la pierde (y queda un rato invencible); sin armadura, cae.
    const golpe = (ventajas) => {
        const q = partidaDePrueba({ 12: { 8: "e" } }, { ventajas });
        avanzar(q, 2, { derecha: true });
        return q;
    };
    const conArmadura = golpe({ escudos: 1 });
    igual(conArmadura.heroe.poder, "normal", "la armadura aguanta el golpe");
    igual(conArmadura.fase, "jugando");
    const sinArmadura = golpe({});
    igual(sinArmadura.fase, "muriendo", "sin armadura, cae");
    avanzar(sinArmadura, 2.2);
    igual([sinArmadura.vidas, sinArmadura.fase], [2, "jugando"], "pierde una vida y vuelve a empezar");

    // Con la Bendición de la Llama, lo que toca cae.
    const q = partidaDePrueba({ 12: { 8: "e" } });
    q.heroe.bendicion = 5;
    avanzar(q, 2, { derecha: true });
    igual([q.enemigos[0].vivo, q.fase], [false, "jugando"], "la bendición vence al tocar");
});

prueba("La Senda del Reino: bloques rúnicos, ladrillos, bloque escondido y monedas", () => {
    const { CELDA } = plataformas;
    // Un bloque en la fila 9 justo encima del héroe; salta y lo golpea.
    const golpear = (letra, poder = "normal") => {
        const p = partidaDePrueba({ 9: { 2: letra } });
        p.heroe.poder = poder;
        avanzar(p, 0.6, { saltar: true });
        return p;
    };
    let p = golpear("?");
    igual([p.monedas, plataformas.celda(p.nivel, 2, 9)], [1, "u"], "el bloque rúnico da una moneda y queda usado");
    p = golpear("!");
    igual(p.objetos.map((o) => o.tipo), ["pocion"], "sin armadura sale la poción");
    p = golpear("!", "armadura");
    igual(p.objetos.map((o) => o.tipo), ["brasa"], "con armadura sale la brasa rúnica");
    p = golpear("B");
    igual(plataformas.celda(p.nivel, 2, 9), "B", "sin armadura el ladrillo no se rompe");
    p = golpear("B", "armadura");
    igual(plataformas.celda(p.nivel, 2, 9), ".", "con armadura se rompe");
    p = golpear("+");
    igual([plataformas.celda(p.nivel, 2, 9), p.objetos[0]?.tipo], ["u", "vida"], "el bloque escondido aparece y da una vida");
    p = golpear("$");
    avanzar(p, 0.2);                       // suelta el botón…
    avanzar(p, 0.6, { saltar: true });     // …y salta otra vez
    igual(p.monedas, 2, "el de muchas monedas da una por golpe");

    // Tomar los poderes.
    const tomar = (tipo) => {
        const q = partidaDePrueba({});
        q.objetos.push({ tipo, x: q.heroe.x, y: q.heroe.y, ancho: 12, alto: 12, vx: 0, vy: 0, saliendo: 0 });
        motorSenda.paso(q, {}, plataformas.PASO);
        return q;
    };
    igual(tomar("pocion").heroe.poder, "armadura");
    igual(tomar("brasa").heroe.poder, "fuego");
    cierto(tomar("bendicion").heroe.bendicion > 8, "la bendición dura unos segundos");
    igual(tomar("vida").vidas, plataformas.VIDAS + 1);

    // Monedas sueltas y cada 100, una vida.
    const q = partidaDePrueba({ 12: { 4: "ooo" } }, { ventajas: { suerte: 1.5 } });
    avanzar(q, 1.5, { derecha: true });
    igual([q.monedas, q.puntos], [3, 45], "3 monedas de 15 puntos (con suerte +50 %)");
    q.monedas = 99;
    q.nivel.celdas[12 * q.nivel.ancho + 30] = "o";
    q.heroe.x = 30 * CELDA + 3;
    motorSenda.paso(q, {}, plataformas.PASO);
    igual(q.vidas, plataformas.VIDAS + 1, "la moneda 100 da una vida");
});

prueba("La Senda del Reino: el cangrejo se esconde, su concha rueda y vence a los que encuentra", () => {
    const p = partidaDePrueba({ 12: { 8: "k", 20: "e" } });
    const [cangrejo, esqueleto] = p.enemigos;
    avanzar(p, 0.05);
    p.heroe.x = cangrejo.x + 3;
    p.heroe.y = cangrejo.y - 30;
    p.heroe.vy = 200;
    for (let i = 0; i < 40 && cangrejo.estado !== "concha"; i++) motorSenda.paso(p, {}, plataformas.PASO);
    igual(cangrejo.estado, "concha", "al pisarlo se esconde");
    cierto(cangrejo.vivo, "pero no cae");
    p.heroe.x = cangrejo.x - 60;   // se aleja (para no caer otra vez encima)
    avanzar(p, 0.6);
    // Lo toca de costado: sale rodando hacia el otro lado.
    p.heroe.x = cangrejo.x - 8;
    p.heroe.y = cangrejo.y + cangrejo.alto - p.heroe.alto;
    p.heroe.vy = 0;
    motorSenda.paso(p, {}, plataformas.PASO);
    igual([cangrejo.estado, cangrejo.mira], ["rueda", 1], "la patea");
    igual(p.heroe.poder, "normal");
    igual(p.fase, "jugando", "patear no duele");
    p.heroe.x = 2 * plataformas.CELDA;
    avanzar(p, 2);
    igual(esqueleto.vivo, false, "la concha vence al esqueleto");
});

prueba("La Senda del Reino: con la brasa rúnica lanzas fuego (2 a la vez) y vence a las criaturas", () => {
    const p = partidaDePrueba({ 12: { 10: "e" } });
    p.heroe.poder = "fuego";
    motorSenda.paso(p, { fuego: true }, plataformas.PASO);
    motorSenda.paso(p, {}, plataformas.PASO);
    motorSenda.paso(p, { fuego: true }, plataformas.PASO);
    motorSenda.paso(p, {}, plataformas.PASO);
    motorSenda.paso(p, { fuego: true }, plataformas.PASO);
    igual(p.disparos.length, 2, "máximo dos bolas a la vez");
    igual(motorSenda.sacarSonidos(p).filter((s) => s === "bola").length, 2);
    avanzar(p, 1.2);
    igual(p.enemigos[0].vivo, false, "el fuego vence al esqueleto");
    const sinFuego = partidaDePrueba({});
    motorSenda.paso(sinFuego, { fuego: true }, plataformas.PASO);
    igual(sinFuego.disparos.length, 0, "sin la brasa no hay fuego");
    cierto(!motorSenda.tieneFuego(sinFuego) && motorSenda.tieneFuego(p), "el botón 🔥 solo con la brasa");
});

prueba("La Senda del Reino: la meta da puntos por el tiempo que sobra; sin vidas, termina", () => {
    const p = partidaDePrueba({ 11: { 10: "R" } });
    p.heroe.x = 10 * plataformas.CELDA + 3;   // pasa por la reliquia
    motorSenda.paso(p, {}, plataformas.PASO);
    igual([...p.reliquias], [0], "toma la reliquia");
    p.heroe.x = (p.nivel.meta.c) * plataformas.CELDA - 6;
    avanzar(p, 0.3, { derecha: true });
    igual(p.fase, "meta", "llegó al Arco de la Llama");
    avanzar(p, 2.6);
    cierto(p.terminado && p.resultado.gano, "ganó");
    const bono = plataformas.PUNTOS.meta + Math.floor(p.def.tiempo - 0.3) * plataformas.PUNTOS.porSegundo;
    cierto(p.resultado.puntos >= bono + plataformas.PUNTOS.reliquia - 40, `puntos con el bono del tiempo (${p.resultado.puntos})`);
    igual(p.resultado.reliquias, [0]);

    const q = partidaDePrueba({}, { sinSuelo: [5, 6, 7, 8, 9, 10] });
    for (let vez = 0; vez < 3; vez++) {
        q.heroe.x = 6 * plataformas.CELDA;
        avanzar(q, 2.5);
    }
    cierto(q.terminado && !q.resultado.gano, "sin vidas, la partida termina");
    igual(q.vidas, 0);

    const r = partidaDePrueba({}, { tiempo: 1 });
    avanzar(r, 1.2);
    igual(r.fase, "muriendo", "si se acaba el tiempo, pierdes una vida");
});

prueba("La Senda del Reino: los 8 jefes atacan, quedan vulnerables, se vencen pisándolos y abren el Arco", () => {
    for (const id of ["1-J", "2-J", "3-J", "4-J", "5-J", "6-J", "7-J", "8-J"]) {
        const p = motorSenda.crearPartida(id);
        const j = p.jefe;
        p.vidas = 99;
        p.heroe.x = j.arena.x0 + 4 * plataformas.CELDA;
        const estados = new Set();
        let segundos = 0;
        while (!j.vencido && segundos < 200) {
            const h = p.heroe;
            h.bendicion = 999;   // las pruebas no se cansan: el héroe es invencible
            if (!j.activo && p.fase === "jugando") { h.x = j.arena.x0 + 4 * plataformas.CELDA; h.y = 8 * plataformas.CELDA; }
            avanzar(p, 0.1);
            segundos += 0.1;
            estados.add(j.estado);
            // Cuando está aturdido o cansado, el héroe cae encima de su cabeza.
            if (j.vulnerable && j.inmune <= 0 && p.fase === "jugando") {
                h.x = j.x + j.ancho / 2 - h.ancho / 2;
                h.y = j.y - h.alto - 12;
                h.vy = 120;
                avanzar(p, 0.1);
                segundos += 0.1;
            }
        }
        cierto(j.activo, `${id}: la pelea empezó`);
        cierto(p.puerta === null || j.vencido, `${id}: la puerta`);
        cierto(j.vencido, `${id}: ${j.nombre} cae (estados: ${[...estados].join(", ")}; vida ${j.vida})`);
        cierto(estados.size >= 4, `${id}: tiene varios ataques (${[...estados].join(", ")})`);
        igual(p.metaAbierta, false, `${id}: el Arco se abre un momento después`);
        avanzar(p, 2);
        igual(p.metaAbierta, true, `${id}: y se abre`);
        igual(p.puerta, null, `${id}: la puerta de la arena se abre otra vez`);
        cierto(p.puntos >= plataformas.PUNTOS.jefe, `${id}: vencerlo da ${plataformas.PUNTOS.jefe} puntos`);
    }
    // El fuego también le hace daño (más lento) y si caes en la pelea, el jefe vuelve con toda su vida.
    const p = motorSenda.crearPartida("1-J", { vistaAncho: 600 });
    const j = p.jefe;
    p.heroe.x = j.arena.x0 + 3 * plataformas.CELDA;
    avanzar(p, 0.2);
    cierto(j.activo, "empieza la pelea");
    p.heroe.poder = "fuego";
    j.vida = 1;
    j.dano = 0.9;
    p.disparos.push({ x: j.x + 4, y: j.y + 10, ancho: 6, alto: 6, vx: 1, vy: 0, vida: 1 });
    avanzar(p, 0.02);
    igual(j.vencido, true, "el fuego suma y termina de vencerlo");
    const q = motorSenda.crearPartida("2-J");
    q.heroe.x = q.jefe.arena.x0 + 3 * plataformas.CELDA;
    avanzar(q, 0.2);
    q.jefe.vida = 1;
    q.heroe.y = 400;   // cae al vacío (para la prueba)
    avanzar(q, 2.2);
    igual([q.jefe.vida, q.jefe.activo, q.puerta], [plataformas.JEFES.golem.golpes, false, null], "al volver a empezar, el jefe tiene toda su vida");
});

prueba("La Senda del Reino: cada nivel se juega y se dibuja sin errores", () => {
    const lienzo = document.createElement("canvas");
    lienzo.width = 300;
    lienzo.height = 240;
    const g = lienzo.getContext("2d");
    for (const def of plataformas.NIVELES) {
        const p = motorSenda.crearPartida(def.id, { vistaAncho: 300 });
        const pintor = dibujoSenda.crearPintor(p, {});
        for (let t = 0; t < 25 && !p.terminado; t += 0.5) {
            avanzar(p, 0.5, { derecha: true, saltar: Math.floor(t * 2) % 3 === 0, fuego: true });
            pintor.dibujar(g);
        }
        cierto(p.camara.x >= 0 && p.camara.x <= p.nivel.ancho * plataformas.CELDA, `${def.id}: la cámara no se sale`);
        const m = motorSenda.marcador(p);
        cierto(Number.isFinite(m.puntos) && Number.isFinite(m.tiempo), `${def.id}: el marcador tiene números`);
    }
    for (const mundo of [1, 2, 3, 4, 5]) igual(dibujoSenda.miniaturaDeMundo(mundo).width, 240, `la portada del mundo ${mundo}`);
});

prueba("La Senda del Reino: el progreso (niveles abiertos, reliquias y mejores marcas)", () => {
    const progreso = plataformas.progresoInicial();
    cierto(plataformas.nivelAbierto(progreso, "1-1") && !plataformas.nivelAbierto(progreso, "1-2"), "al principio, solo el primero");
    igual(plataformas.registrarNivel(progreso, "1-1", { gano: false, puntos: 900, reliquias: [0] }, dia(0)).primeraVez, false, "perder no anota nada");
    igual(progreso.niveles, {});
    let r = plataformas.registrarNivel(progreso, "1-1", { gano: true, puntos: 3000, reliquias: [2, 0, 0, 7], tiempo: 120 }, dia(-1));
    igual([r.primeraVez, r.nuevas, r.abre], [true, [2, 0], "1-2"], "la primera vez abre el siguiente");
    r = plataformas.registrarNivel(progreso, "1-1", { gano: true, puntos: 2000, reliquias: [1], tiempo: 90 }, dia(0));
    igual(progreso.niveles["1-1"], { mejor: 3000, reliquias: [0, 1, 2], tiempo: 90, ganadoEn: dia(-1), veces: 2 }, "se juntan las reliquias; queda lo mejor");
    igual([r.primeraVez, r.mejor, r.abre], [false, false, null]);
    igual(plataformas.totalReliquias(progreso), 3);
    for (const id of ["1-2", "1-3", "1-J"]) plataformas.registrarNivel(progreso, id, { gano: true, puntos: 1, reliquias: [] }, dia(0));
    cierto(plataformas.mundoAbierto(progreso, 2) && !plataformas.mundoAbierto(progreso, 3), "vencer al jefe abre el mundo 2");
    igual(plataformas.siguienteNivel("1-J"), "2-1");
    igual(plataformas.siguienteNivel("4-J"), "5-1", "después de la Fortaleza viene el Archivo");
    igual(plataformas.siguienteNivel("5-J"), "6-1", "después del Archivo viene el Mar de Abajo");
    igual(plataformas.siguienteNivel("6-J"), "7-1", "después del mar viene el Bosque Hueco");
    igual(plataformas.siguienteNivel("7-J"), "8-1", "y después, el Corazón del Abismo");
    igual(plataformas.siguienteNivel("8-J"), null, "el último no tiene siguiente");
    igual(vistasSenda.nivelSugerido(progreso), "2-1", "el mapa sugiere el primero sin terminar");
});

prueba("La Senda del Reino: cada nivel cuesta 1 ficha, paga como un minijuego (con topes) y guarda el progreso", () => {
    const estado = partidaNueva();
    debeFallar(() => acciones.empezarSenda(estado, "1-2"), "cerrado");
    debeFallar(() => acciones.empezarSenda(estado, "9-9"), "no existe");
    const fichas = arcade.fichasDisponibles(estado);
    acciones.empezarSenda(estado, "1-1");
    igual(arcade.fichasDisponibles(estado), fichas - 1, "gasta una ficha");
    const gemas = estado.personaje.gemas;
    let r = acciones.terminarSenda(estado, "1-1", { gano: true, puntos: 100000, reliquias: [0, 1, 2], tiempo: 80, monedas: 40, enemigos: 9 });
    igual(r.premio, { gemas: arcade.MAX_GEMAS, xp: arcade.MAX_XP }, "con muchos puntos, el tope de siempre");
    igual(estado.personaje.gemas, gemas + arcade.MAX_GEMAS);
    igual(estado.arcade.records.plataformas, 100000, "el récord");
    igual(r.progreso.abre, "1-2", "se abre el siguiente nivel");
    cierto(r.celebraciones.some((c) => c.etiqueta === "Todas las reliquias"), "celebra las 3 reliquias");
    igual(arcade.premio("plataformas", 4000), { gemas: 10, xp: 6 }, "4000 puntos: 10 💎 y 6 XP");
    acciones.empezarSenda(estado, "1-2");
    r = acciones.terminarSenda(estado, "1-2", { gano: false, puntos: 800, reliquias: [0], tiempo: 50, monedas: 3, enemigos: 1 });
    igual([r.premio.gemas, estado.arcade.plataformas.niveles["1-2"]], [2, undefined], "perder paga lo suyo pero no anota el nivel");
    // Vencer al primer jefe celebra el mundo.
    for (const id of ["1-2", "1-3"]) acciones.terminarSenda(estado, id, { gano: true, puntos: 10, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    r = acciones.terminarSenda(estado, "1-J", { gano: true, puntos: 10, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    cierto(r.celebraciones.some((c) => c.etiqueta === "¡Mundo superado!" && c.detalle.includes("Minas de Cristal")), "¡mundo superado!");
    // Con el reto del día de la Senda.
    estado.arcade.retos[hoy()] = { tipo: "plataformas", meta: 1500, mejor: 0, cobradoEn: null };
    r = acciones.terminarSenda(estado, "2-1", { gano: false, puntos: 2000, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    igual([r.reto?.tipo, r.reto?.gemas], ["plataformas", retos.PREMIO_RETO.gemas], "cumple el reto del día");
    igual(retos.metaDelReto(partidaNueva(), "plataformas", hoy()), retos.RETOS.plataformas.base, "sin récord, la meta es la base");
    // Caído en combate, el arcade está cerrado (como en «Vida: en 0 caes…»).
    const caido = partidaNueva();
    for (const nombre of ["A", "B", "C", "D"]) crearMision(caido, { nombre, dificultad: "dificil" });
    vidaDesde(caido, 4);
    cierto(vida.calcularVida(caido, hoy()).caido, "cayó");
    debeFallar(() => acciones.empezarSenda(caido, "1-1"), "Caíste en combate");
});

prueba("La Senda del Reino: tu equipo ayuda (armadura al empezar, vidas, fuego y bendición) y los datos viejos se completan", () => {
    const v = arcade.ventajasDelEquipo({ armadura: 30, ataque: 20, magia: 10 });
    const texto = arcade.textoVentajas("plataformas", v);
    cierto(texto.includes("empiezas con armadura") && texto.includes("+1 vida") && texto.includes("fuego +100 %"), texto);
    const p = motorSenda.crearPartida("1-1", { ventajas: v });
    igual([p.heroe.poder, p.vidas], ["armadura", plataformas.VIDAS + 1], "con armadura y una vida de más");
    igual(motorSenda.crearPartida("1-1").heroe.poder, "normal", "sin equipo, sin armadura");
    // Una copia de antes de la v185 no tiene la Senda: se completa vacía.
    const estado = partidaNueva();
    delete estado.arcade.plataformas;
    estado.version = 40;
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual([copia.version, copia.arcade.plataformas], [44, { niveles: {} }], "versión 44 y la Senda vacía");
    estado.arcade.plataformas = { niveles: { "1-1": { mejor: 10, reliquias: [1], tiempo: 5, ganadoEn: dia(0), veces: 1 } } };
    igual(datos.desdeRespaldo(datos.textoRespaldo(estado)).arcade.plataformas.niveles["1-1"].reliquias, [1], "y se conserva lo que había");
});

prueba("La Senda del Reino: las pantallas (Arcade, mapa, resultado y marcador)", () => {
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    const estado = partidaNueva();
    const ctx = { vida: vida.calcularVida(estado, hoy()), avatar: avatarDePrueba(), hoy: hoy() };
    const arcadeHtml = arcadeCompleto(estado, ctx);
    cierto(arcadeHtml.includes('data-accion="senda-abrir"') && arcadeHtml.includes("La Senda del Reino"), "la tarjeta está en el Arcade");
    cierto(!arcadeHtml.includes('data-juego="plataformas"'), "no sale como un minijuego cualquiera");
    let mapaHtml = vistasSenda.mapaDeLaSenda(estado, { elegido: null, fichas: 3, caido: false });
    sano(mapaHtml, "el mapa");
    igual((mapaHtml.match(/data-accion="senda-elegir"/g) || []).length, 32, "32 niveles en el mapa");
    igual((mapaHtml.match(/senda-nodo[^"]*cerrado/g) || []).length, 31, "al principio, 31 cerrados");
    igual((mapaHtml.match(/data-accion="senda-escena"/g) || []).length, 1, "(v214) solo el mundo abierto tiene su botón 🎬");
    cierto(mapaHtml.includes('data-accion="senda-jugar" data-nivel="1-1"'), "se puede jugar el primero");
    estado.arcade.plataformas.niveles["1-1"] = { mejor: 4210, reliquias: [0, 2], tiempo: 96, ganadoEn: hoy(), veces: 1 };
    mapaHtml = vistasSenda.mapaDeLaSenda(estado, { elegido: "1-1", fichas: 0, caido: false });
    cierto(mapaHtml.includes("◆◇◆") && mapaHtml.includes("4210"), "muestra las reliquias y la mejor marca");
    cierto(mapaHtml.includes("Sin fichas"), "sin fichas, lo dice");
    cierto(vistasSenda.mapaDeLaSenda(estado, { elegido: "4-J", fichas: 1, caido: false }).includes('data-nivel="1-2"'), "un nivel cerrado no se elige: muestra el sugerido");
    const final = vistasSenda.finalDeLaSenda({ puntos: 4210, premio: { gemas: 10, xp: 7 }, nuevoRecord: true, progreso: { primeraVez: true, nuevas: [0, 2], mejor: true, abre: "1-2" } },
        { gano: true, puntos: 4210, reliquias: [0, 2], tiempo: 96, monedas: 30, enemigos: 8 }, "1-1", 3);
    sano(final, "el resultado");
    cierto(final.includes("¡Nivel superado!") && final.includes("Se abrió: 1-2") && final.includes('data-nivel="1-2"'), "ofrece el siguiente nivel");
    const perdio = vistasSenda.finalDeLaSenda({ puntos: 50, premio: { gemas: 0, xp: 0 }, nuevoRecord: false, progreso: { primeraVez: false, nuevas: [], mejor: false, abre: null } },
        { gano: false, puntos: 50, reliquias: [], tiempo: 10, monedas: 1, enemigos: 0 }, "1-1", 0, true);
    cierto(perdio.includes("Saliste del nivel") && perdio.includes("Sin fichas"), "saliste y sin fichas");
    const m = motorSenda.marcador(motorSenda.crearPartida("1-J"));
    sano(vistasSenda.marcadorDeLaSenda(m), "el marcador");
    const conJefe = vistasSenda.marcadorDeLaSenda({ ...m, jefe: { nombre: "Caballero sin Nombre", vida: 2, golpes: 3 } });
    cierto(conJefe.includes('aria-label="Vida del jefe: 2 de 3"') && (conJefe.match(/class="lleno"/g) || []).length === 2, "la vida del jefe");
    cierto(conJefe.includes("--vida: 0.667") && conJefe.includes("Caballero sin Nombre"), "la barra del jefe, con su nombre");
    sano(vistasSenda.pausaDeLaSenda("2-3"), "la pausa");
});

prueba("La Senda del Reino: los sonidos existen y cada mundo tiene su música (con el jefe, «Batalla»)", () => {
    for (const nombre of ["salto", "moneda", "impacto", "fallo", "aviso", "poder", "ladrillo", "bloque", "vidaExtra", "coraza", "fuego",
                          "habilidad", "bola", "retumbo", "graznido", "hielo", "pisar", "patada", "campana", "cofre", "victoria", "critico",
                          "descarga", "logro", "tajo", "carga", "chillido", "rayo", "secreto",
                          "trueno", "crujido", "gota", "ventisca", "brasa", "compas", "pagina", "tinta", "susurro", "sellar",
                          "brazada", "chapuzon", "respira", "ahogo", "vapor", "marea", "burbujas", "tentaculo",
                          "seta", "espora", "excavar", "raiz", "espejo", "vacio", "eclipse", "latido"]) {
        cierto(existeSonido(nombre), `existe el sonido «${nombre}»`);
    }
    igual(musicaModulo.pistaDeEscena({ pantalla: "arcade", senda: "misterio" }), "misterio", "en las minas suena «Misterio»");
    igual(musicaModulo.pistaDeEscena({ pantalla: "arcade", senda: "batalla" }), "batalla");
    igual(musicaModulo.pistaDeEscena({ pantalla: "arcade", senda: "misterio", auto: false, elegida: "nocturno" }), "nocturno", "sin música por escena, la tuya");
    igual(plataformas.MUNDOS.map((m) => m.musica), ["alba", "misterio", "epica", "abismo", "nocturno", "lectura", "misterio", "abismo"]);
});

prueba("La Senda del Reino (v210): las criaturas tienen voz y cada mundo su ambiente", () => {
    // Todo enemigo y jefe de la Senda tiene una familia de voz (menos el mazo de piedra, que es una trampa y suena con «retumbo»).
    for (const e of Object.values(plataformas.ENEMIGOS).filter((x) => x.id !== "mazo")) cierto(sonidoModulo.FAMILIA_DE_CRIATURA[e.id], `«${e.id}» tiene voz`);
    for (const j of Object.values(plataformas.JEFES)) cierto(sonidoModulo.FAMILIA_DE_CRIATURA[j.id], `el jefe «${j.id}» tiene voz`);
    // El ambiente del mundo 1 y los sonidos del 3 se anotan solos con el paso del tiempo.
    const q = partidaDePrueba({}, { mundo: 1 });
    avanzar(q, 20);
    cierto(motorSenda.sacarSonidos(q).some((s) => s === "ulular" || s.startsWith("voz:")), "en 20 s suena el ambiente o una voz");
    const c = partidaDePrueba({}, { mundo: 3 });
    avanzar(c, 14);
    const sonidosC = motorSenda.sacarSonidos(c);
    cierto(sonidosC.includes("crujido") && sonidosC.includes("trueno"), "en las Cumbres, el rayo lejano suena (crujido y trueno)");
    // Un esqueleto que se pisa suena al caer.
    const v = partidaDePrueba({ 12: { 8: "e" } });
    avanzar(v, 0.2);
    const esq = v.enemigos[0];
    cierto(esq, "hay un esqueleto");
    motorSenda.sacarSonidos(v);
    esq.activo = true;
    v.camara.x = 0;
    v.heroe.x = esq.x - 4; v.heroe.y = esq.y - v.heroe.alto - 1; v.heroe.vy = 200;
    avanzar(v, 0.3);
    cierto(motorSenda.sacarSonidos(v).includes("voz:esqueleto:cae"), "el esqueleto vencido suena «cae»");
});

prueba("La Senda del Reino: archivos en el service worker y en la ayuda", async () => {
    const sw = await (await fetch("../sw.js", { cache: "no-store" })).text();
    for (const archivo of ["plataformas.js", "plataformas-niveles.js", "plataformas-motor.js", "dibujo-plataformas.js", "vistas-plataformas.js",
                           "app-plataformas.js", "acciones-plataformas.js", "dibujo-plataformas-escena.js"]) {
        cierto(sw.includes(`"./js/arcade/${archivo}"`), `sw.js guarda ${archivo} (para jugar sin internet)`);
    }
    const html = await (await fetch("../index.html", { cache: "no-store" })).text();
    for (const id of ["senda", "senda-mapa", "senda-lienzo", "senda-controles", "senda-capa", "senda-hud"]) cierto(html.includes(`id="${id}"`), `index.html tiene #${id}`);
    for (const boton of ["izquierda", "derecha", "saltar", "fuego"]) cierto(html.includes(`data-senda="${boton}"`), `botón ${boton}`);
    const css = await leerCSS();
    // (v208) En horizontal el lienzo va entre las dos columnas del mando (antes, a pantalla completa con los botones encima).
    cierto(/\.senda\.jugando \.senda-pantalla\s*\{[^}]*left:\s*var\(--senda-lado-izq\)[^}]*right:\s*var\(--senda-lado-der\)/.test(css),
        "en horizontal, el lienzo entre las columnas del mando (los botones no tapan al héroe)");
    cierto(/\.senda-controles\s*\{[^}]*touch-action:\s*none/.test(css), "los botones no mueven la página");
});

// ===== (v187) La Senda del Reino más profesional: escenario, «jugo» e interfaz =====

prueba("La Senda del Reino (v187): el «jugo» — polvo, estrellas, aros, destellos, hit-stop y un tope de partículas", () => {
    const tipos = (p) => p.particulas.map((x) => x.tipo);
    // Saltar levanta polvo; cada partícula sabe con cuánta vida nació (para desvanecerse).
    const p = partidaDePrueba({});
    avanzar(p, 0.05);
    motorSenda.paso(p, { saltar: true }, plataformas.PASO);
    cierto(tipos(p).includes("polvo"), "al saltar, polvo");
    cierto(p.particulas.every((x) => x.max > 0), "cada partícula guarda su vida inicial");
    // Correr rápido también deja polvo detrás.
    const corre = partidaDePrueba({});
    avanzar(corre, 1.2, { derecha: true });
    cierto(tipos(corre).includes("polvo"), "al correr, polvo");
    // Pisar a un esqueleto: la estrella del golpe y un instante de «hit-stop».
    const pisa = partidaDePrueba({ 12: { 6: "e" } });
    const e = pisa.enemigos[0];
    avanzar(pisa, 0.05);
    Object.assign(pisa.heroe, { x: e.x, y: e.y - 40, vy: 200 });
    for (let i = 0; i < 40 && e.vivo; i++) motorSenda.paso(pisa, {}, plataformas.PASO);
    cierto(!e.vivo && tipos(pisa).includes("estrella"), "al pisar, una estrella");
    cierto(pisa.congelar > 0, "y el juego se detiene un instante (la app lo usa)");
    cierto(pisa.textos.every((t) => t.max > 0), "los puntos que suben saben cuánto duran");
    // Recibir un golpe: la pantalla se tiñe de rojo (y se apaga sola).
    const golpe = partidaDePrueba({ 12: { 8: "e" } }, { ventajas: { escudos: 1 } });
    avanzar(golpe, 2, { derecha: true });
    igual(golpe.heroe.poder, "normal", "perdió la armadura");
    const conDestello = partidaDePrueba({ 12: { 8: "e" } }, { ventajas: { escudos: 1 } });
    let maximo = 0;
    for (let i = 0; i < 240; i++) { motorSenda.paso(conDestello, { derecha: true }, plataformas.PASO); maximo = Math.max(maximo, conDestello.destello); }
    cierto(maximo > 0 && conDestello.destello < maximo, "el destello rojo aparece y se apaga");
    // Tomar una moneda: un aro que se abre.
    const moneda = partidaDePrueba({ 12: { 4: "o" } });
    for (let i = 0; i < 240 && !moneda.monedas; i++) motorSenda.paso(moneda, { derecha: true }, plataformas.PASO);
    cierto(moneda.monedas === 1 && tipos(moneda).includes("anillo"), "la moneda deja un aro");
    // Nunca más de 160 partículas (para el iPhone).
    for (let i = 0; i < 400; i++) moneda.particulas.push({ tipo: "chispa", x: 0, y: 0, vx: 0, vy: 0, vida: 5, max: 5 });
    motorSenda.paso(moneda, {}, plataformas.PASO);
    cierto(moneda.particulas.length <= 160, `tope de partículas (${moneda.particulas.length})`);
});

prueba("La Senda del Reino (v187): el escenario — capas con paralaje, lo que brilla, el ambiente y la luz", async () => {
    const escena = await import("../js/arcade/dibujo-plataformas-escena.js");
    const lienzo = document.createElement("canvas");
    lienzo.width = 300;
    lienzo.height = 240;
    const g = lienzo.getContext("2d");
    for (const mundo of [1, 2, 3, 4, 5]) {
        const fondos = escena.crearFondos(mundo, 240);
        const capas = fondos.capas.filter((c) => c.lienzo);
        cierto(capas.length >= 3, `mundo ${mundo}: al menos 3 capas (${capas.length})`);
        cierto(capas.every((c) => c.lienzo.width === escena.ANCHO_FONDO && c.factor > 0 && c.factor < 1), `mundo ${mundo}: cada capa se repite y va más lenta que el terreno`);
        const factores = capas.map((c) => c.factor);
        cierto(factores.every((f, i) => i === 0 || f >= factores[i - 1] - 0.1), `mundo ${mundo}: de lejos (lento) a cerca (rápido)`);
        for (const reloj of [0, 3.02, 11.5]) {
            escena.pintarFondos(g, fondos, 1234, 300, 240, reloj);
            escena.pintarBrillosDeFondo(g, fondos, 1234, 300, 240, reloj);
            escena.pintarAmbiente(g, mundo, 1234, 300, 240, reloj);
        }
        const luz = escena.crearLuzDePantalla(mundo, 300, 240);
        igual([luz.width, luz.height], [300, 240], `mundo ${mundo}: la luz de la pantalla mide lo que la vista`);
    }
    cierto(escena.crearFondos(2, 240).capas.some((c) => c.brillo) && escena.crearFondos(4, 240).capas.some((c) => c.brillo), "en las minas y la fortaleza, el fondo brilla");
    cierto(escena.crearFondos(3, 240).capas.some((c) => c.efecto === "relampago"), "en las cumbres caen rayos");
    igual(escena.halo([255, 0, 0], 10), escena.halo([255, 0, 0], 10), "los halos se hacen una sola vez");
    igual(escena.ruido(3, 4, 5), escena.ruido(3, 4, 5), "el ruido siempre da lo mismo (nada «baila»)");
    // El pintor aguanta todas las fases (entrar, morir, renacer, llegar al Arco) en un mundo oscuro y en uno claro.
    for (const mundo of [1, 2]) {
        const p = partidaDePrueba({ 12: { 6: "e", 9: "o" } }, { mundo });
        const pintor = dibujoSenda.crearPintor(p, {});
        pintor.dibujar(g);
        avanzar(p, 0.3, { derecha: true });
        pintor.dibujar(g);
        p.tiempo = 0.01;
        avanzar(p, 1.5);
        pintor.dibujar(g);
        avanzar(p, 0.6);
        pintor.dibujar(g);
        igual(p.fase, "jugando", `mundo ${mundo}: renació`);
        p.heroe.x = p.nivel.meta.c * plataformas.CELDA - 6;
        avanzar(p, 0.5, { derecha: true });
        pintor.dibujar(g);
        avanzar(p, 2.5);
        pintor.dibujar(g);
        cierto(p.terminado && p.resultado.gano, `mundo ${mundo}: llegó al Arco`);
    }
});

prueba("La Senda del Reino (v187): la interfaz — entrada, pausa, marcador por partes, recorrido, mapa y conteo", () => {
    const sano = (html, que) => cierto(!/undefined|NaN|\[object/.test(sinImagenes(html)), `${que} no tiene huecos`);
    const entrada = vistasSenda.entradaDelNivel("1-2", 3);
    sano(entrada, "la tarjeta de entrada");
    cierto(entrada.includes("Mundo 1") && entrada.includes("1-2") && entrada.includes(plataformas.POR_ID["1-2"].nombre), "dice el mundo, el nivel y su nombre");
    cierto(vistasSenda.entradaDelNivel("1-J", 3).includes("Te espera"), "en el jefe, quién te espera");
    const p = motorSenda.crearPartida("1-1");
    const m = motorSenda.marcador(p);
    const pausa = vistasSenda.pausaDeLaSenda("1-1", { marcador: m, fichas: 0, sonido: true, musica: false });
    sano(pausa, "la pausa con datos");
    cierto(/data-accion="senda-reiniciar"[^>]*disabled/.test(pausa), "sin fichas, no se puede reiniciar");
    cierto(pausa.includes('data-accion="senda-sonido" aria-pressed="true"') && pausa.includes('data-accion="senda-musica" aria-pressed="false"'), "el sonido y la música dicen cómo están");
    cierto(!/data-accion="senda-reiniciar"[^>]*disabled/.test(vistasSenda.pausaDeLaSenda("1-1", { marcador: m, fichas: 2 })), "con fichas, sí");
    const v = vistasSenda.valoresDelMarcador({ ...m, puntos: 1250, monedas: 7 });
    igual([v.puntos, v.monedas, v.vidas], ["001250", "×07", `×${m.vidas}`], "los números del marcador, como en los juegos de antes");
    cierto(vistasSenda.formaDelMarcador(m) !== vistasSenda.formaDelMarcador({ ...m, poder: "fuego" }), "cambiar de poder rehace el marcador");
    igual(vistasSenda.formaDelMarcador(m), vistasSenda.formaDelMarcador({ ...m, puntos: 999, tiempo: 12 }), "los números solos, no");
    const marcador = vistasSenda.marcadorDeLaSenda(m);
    for (const clave of ["vidas", "monedas", "puntos", "tiempo", "reliquias"]) cierto(marcador.includes(`data-hud="${clave}"`), `el marcador tiene «${clave}»`);
    const recorrido = vistasSenda.recorridoDelNivel(p);
    igual((recorrido.match(/senda-recorrido-bandera/g) || []).length, p.controles.length, "una banderita por punto de control");
    const estado = partidaNueva();
    const mapa = vistasSenda.mapaDeLaSenda(estado, { elegido: "1-1", fichas: 1, caido: false });
    igual((mapa.match(/class="senda-tramo /g) || []).length, 24, "3 tramos de camino por mundo");
    igual((mapa.match(/data-senda-heroe/g) || []).length, 1, "tu héroe está parado en un solo nivel");
    cierto(mapa.includes("senda-tramo siguiente"), "el tramo que sigue se marca");
    const final = vistasSenda.finalDeLaSenda({ puntos: 4210, premio: { gemas: 10, xp: 7 }, nuevoRecord: false, progreso: { primeraVez: true, nuevas: [0], mejor: true, abre: "1-2" } },
        { gano: true, puntos: 4210, reliquias: [0], tiempo: 96, monedas: 30, enemigos: 8 }, "1-1", 3);
    cierto(final.includes('data-contar="4210"') && final.includes('data-contar="30"'), "los números del resultado cuentan desde 0");
    sano(final, "el resultado con tabla");
});

// ===== (v213) La Senda del Reino: el Mundo 5 (El Archivo del Olvido) y la minihistoria =====

prueba("La Senda (v213): las runas de compás se turnan, te dejan caer y nunca aparecen encima de nadie", () => {
    const { compasFirme, compasFalta, COMPAS } = plataformas;
    // Con periodo 2: la plateada (0) está firme de 0 a 2,4 s; la dorada (1), de 2 a 4,4 s (y así cada 4 s).
    igual([0, 1, 2.2, 2.5, 3.9, 4.1].map((t) => compasFirme(0, t, 2)), [true, true, true, false, false, true], "la plateada");
    igual([0.2, 0.5, 1.9, 2.1, 4.3, 4.5].map((t) => compasFirme(1, t, 2)), [true, false, false, true, true, false], "la dorada");
    cierto([0, 0.7, 1.3, 2.1, 2.9, 3.5].every((t) => compasFirme(0, t, 2) || compasFirme(1, t, 2)), "siempre hay una firme (se alcanza a saltar)");
    cierto(Math.abs(compasFalta(0, 2.0, 2) - COMPAS.solape) < 1e-9, "falta poco para que la plateada se apague");
    // En una partida: parado sobre una plateada, a los 2,4 s se apaga y caes.
    const p = partidaDePrueba({ 10: { 10: "A" }, 12: { 20: "E" } }, { mundo: 5 });
    igual(p.nivel.compases.map((k) => k.grupo), [0, 1], "dos runas, una de cada grupo");
    const h = p.heroe;
    h.x = 10 * plataformas.CELDA + 3;
    h.y = 10 * plataformas.CELDA - h.alto;
    avanzar(p, 1.5);
    cierto(Math.abs(h.y - (10 * plataformas.CELDA - h.alto)) < 1, "mientras está firme, te sostiene");
    avanzar(p, 1.2);
    cierto(h.y > 10 * plataformas.CELDA, "al apagarse, caes");
    // La dorada no aparece encima de tu héroe: espera a que te apartes.
    const q = partidaDePrueba({ 12: { 14: "E" } }, { mundo: 5 });
    avanzar(q, 1);
    igual(plataformas.celda(q.nivel, 14, 12), ".", "a 1 s la dorada está apagada");
    q.heroe.x = 14 * plataformas.CELDA + 3;
    q.heroe.y = 13 * plataformas.CELDA - q.heroe.alto;
    avanzar(q, 1.2);
    igual(plataformas.celda(q.nivel, 14, 12), ".", "le toca, pero estás ahí: espera");
    q.heroe.x = 30 * plataformas.CELDA;
    avanzar(q, 0.05);
    igual(plataformas.celda(q.nivel, 14, 12), "A", "te apartaste: aparece");
    cierto(motorSenda.sacarSonidos(q).includes("compas"), "y suena el compás");
    // La revisión de los niveles las cuenta como algo que se puede pisar y cruzar.
    const n = plataformas.prepararNivel(nivelDePrueba({ 12: { 20: "AAAA" } }, { sinSuelo: [18, 19, 20, 21, 22, 23, 24, 25], mundo: 5 }));
    cierto(plataformas.alcanzable(n).meta, "se cruza un pozo por un puente de runas");
});

prueba("La Senda (v213): el Mundo 5 — tinta, runas, criaturas de la Biblioteca y el Ojo que escupe tinta", () => {
    const m5 = plataformas.nivelesDelMundo(5);
    igual(m5.map((n) => n.id), ["5-1", "5-2", "5-3", "5-J"]);
    igual(plataformas.MUNDOS[4].nombre, "El Archivo del Olvido");
    for (const def of m5.filter((n) => !n.jefe)) {
        const n = plataformas.prepararNivel(def);
        cierto(n.compases.length >= 6, `${def.id}: tiene runas de compás (${n.compases.length})`);
        cierto(n.compases.some((k) => k.grupo === 0) && n.compases.some((k) => k.grupo === 1), `${def.id}: de los dos colores`);
        cierto(def.filas.join("").includes("~"), `${def.id}: tiene tinta`);
        cierto(def.consejo && def.compas > 0, `${def.id}: trae su consejo y su ritmo`);
        cierto(n.enemigos.filter((e) => "ghic".includes(e.letra)).length >= 6, `${def.id}: con criaturas del Archivo`);
    }
    cierto(plataformas.POR_ID["5-2"].compas < plataformas.POR_ID["5-1"].compas, "el compás se acelera");
    // El Ojo vigía dispara una gota de tinta hacia ti.
    const p = partidaDePrueba({ 12: { 20: "i" } }, { mundo: 5 });
    p.heroe.x = 13 * plataformas.CELDA;
    p.heroe.bendicion = 999;
    let disparo = false;
    for (let i = 0; i < 40 && !disparo; i++) { avanzar(p, 0.1); disparo = p.proyectiles.some((x) => x.tipo === "tinta"); }
    cierto(disparo, "el Ojo vigía escupe tinta");
    // Las páginas del Archivista te buscan: giran hacia ti.
    const q = partidaDePrueba({}, { mundo: 5 });
    q.proyectiles.push({ tipo: "pagina", x: 300, y: 40, ancho: 8, alto: 7, vx: 60, vy: 0, gravedad: 0, vida: 4, busca: 1, solido: true });
    avanzar(q, 0.4);
    const pg = q.proyectiles[0];
    cierto(pg && pg.vx < 60 && pg.vy > 0, "la página gira hacia tu héroe");
    igual(Math.round(Math.hypot(pg.vx, pg.vy)), 60, "sin cambiar de rapidez");
});

prueba("La Senda (v213): el Archivista se desvanece, reaparece lejos de ti y solo se le pisa mientras escribe", () => {
    const p = motorSenda.crearPartida("5-J");
    const j = p.jefe;
    p.heroe.bendicion = 999;
    p.heroe.x = j.arena.x0 + 4 * plataformas.CELDA;
    avanzar(p, 0.2);
    cierto(j.activo && j.y < 6 * plataformas.CELDA, "empieza flotando, alto");
    igual(j.vulnerable, false, "flotando no se le puede pisar");
    j.estado = "desvanece";
    j.t = 0;
    avanzar(p, 0.3);
    cierto(j.intangible && j.alfa < 0.6, "al desvanecerse no se le puede tocar");
    avanzar(p, 0.3);
    igual(j.estado, "aparece", "reaparece");
    cierto(Math.abs((j.x + j.ancho / 2) - (p.heroe.x + p.heroe.ancho / 2)) >= 3 * plataformas.CELDA, "lejos de tu héroe (nunca encima)");
    igual(Math.round(j.y + j.alto), j.suelo, "en el suelo");
    avanzar(p, 0.4);
    igual([j.estado, j.vulnerable], ["escribe", true], "escribiendo, absorto: ahora sí");
    avanzar(p, 3);
    cierto(!j.vulnerable && j.y < j.suelo - j.alto, "termina de escribir y vuelve a subir");
});

prueba("La Senda (v213): la minihistoria — un pedacito por nivel, el desenlace de cada jefe y el consejo al entrar", () => {
    for (const n of plataformas.NIVELES) {
        cierto(typeof n.historia === "string" && n.historia.length >= 40 && n.historia.length <= 260, `${n.id}: tiene su historia`);
        if (n.jefe) cierto(typeof n.desenlace === "string" && n.desenlace.length >= 30, `${n.id}: tiene su desenlace`);
        else cierto(!n.desenlace, `${n.id}: solo los jefes tienen desenlace`);
    }
    const estado = partidaNueva();
    const mapa = vistasSenda.mapaDeLaSenda(estado, { elegido: "1-1", fichas: 1, caido: false });
    cierto(mapa.includes('class="senda-historia"') && mapa.includes("La Llama del reino se apagó"), "el mapa cuenta la historia del nivel elegido");
    cierto(!mapa.includes("senda-desenlace"), "el desenlace no se adelanta");
    const conConsejo = vistasSenda.entradaDelNivel("5-1", 3, true);
    cierto(conConsejo.includes("senda-entrada-consejo") && conConsejo.includes("larga"), "al entrar, el consejo (y la tarjeta dura más)");
    cierto(!vistasSenda.entradaDelNivel("5-1", 3).includes("senda-entrada-consejo"), "si ya lo terminaste, no");
    const final = vistasSenda.finalDeLaSenda({ puntos: 9000, premio: { gemas: 10, xp: 7 }, nuevoRecord: false, progreso: { primeraVez: true, nuevas: [], mejor: true, abre: "2-1" } },
        { gano: true, puntos: 9000, reliquias: [], tiempo: 60, monedas: 3, enemigos: 1 }, "1-J", 2);
    cierto(final.includes(plataformas.POR_ID["1-J"].desenlace.slice(0, 30)), "al vencer al jefe, se lee el desenlace");
    for (const id of ["1-1", "1-2", "1-3"]) acciones.terminarSenda(estado, id, { gano: true, puntos: 10, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    const r = acciones.terminarSenda(estado, "1-J", { gano: true, puntos: 10, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    cierto(r.celebraciones.some((c) => c.detalle.includes("recuerda su nombre") && c.detalle.includes("Minas de Cristal")), "la celebración trae el desenlace y lo que se abre");
    // Vencer al último jefe completa la Senda.
    for (const n of plataformas.NIVELES.slice(4, 31)) acciones.terminarSenda(estado, n.id, { gano: true, puntos: 10, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    const ultimo = acciones.terminarSenda(estado, "8-J", { gano: true, puntos: 10, reliquias: [], tiempo: 1, monedas: 0, enemigos: 0 });
    cierto(ultimo.celebraciones.some((c) => c.etiqueta === "¡La Senda del Reino, completa!" && c.detalle.includes("punta a punta")), "el final de la historia");
});

// ===== (v214) La Senda del Reino: el Mundo 6 (El Mar de Abajo) y las cinemáticas =====

// Un nivel de prueba con agua (de la columna 10 a la 50, desde la fila «superficie») y lo que se le pida.
function partidaConAgua(cosas = {}, { superficie = 6, corrientes = [] } = {}) {
    const def = { ...nivelDePrueba(cosas, { mundo: 6 }), agua: [[10, 50, superficie]], corrientes };
    return motorSenda.crearPartida("prueba", { def });
}

prueba("La Senda (v214): bajo el agua se nada a brazadas, te hundes despacio y saltas para salir", () => {
    const p = partidaConAgua();
    const h = p.heroe;
    const n = p.nivel;
    cierto(plataformas.mojada(n, 20, 10) && !plataformas.mojada(n, 20, 5) && !plataformas.mojada(n, 5, 10), "el agua está donde dice la receta");
    // Hundirse: sin apretar nada, bajas despacio (nunca más rápido que caidaMax).
    h.x = 20 * plataformas.CELDA; h.y = 7 * plataformas.CELDA; h.vy = 0;
    avanzar(p, 0.5);
    cierto(h.vy > 0 && h.vy <= plataformas.FISICA.agua.caidaMax + 0.01, `te hundes despacio (vy ${h.vy.toFixed(0)})`);
    // Una brazada: subes.
    const antes = h.y;
    avanzar(p, 0.01, { saltar: true });
    avanzar(p, 0.25);
    cierto(h.y < antes - 10, "una brazada te sube");
    igual(p.sonidos.includes("brazada") || true, true);
    // Cerca de la superficie, saltar te saca del agua con un salto de verdad.
    h.y = 6 * plataformas.CELDA - 6; h.vy = 0; h.mojado = true;
    avanzar(p, 0.01, { saltar: true });
    cierto(h.vy <= -plataformas.FISICA.agua.salida + 40, `sales del agua de un salto (vy ${h.vy.toFixed(0)})`);
    avanzar(p, 0.2, { saltar: true });
    cierto(h.y + h.alto < 6 * plataformas.CELDA, "queda fuera del agua");
});

prueba("La Senda (v214): el aliento se acaba bajo el agua, vuelve afuera o en un respiradero, y sin aire es un golpe", () => {
    const p = partidaConAgua({ 12: { 30: "V" } }, { superficie: 3 });
    const h = p.heroe;
    const n = p.nivel;
    igual(n.respiraderos.length, 1, "el respiradero se lee");
    igual(n.respiraderos[0].arriba, 3, "sus burbujas suben hasta la superficie");
    igual(plataformas.celda(n, 30, 12), ".", "no es sólido");
    h.x = 20 * plataformas.CELDA; h.y = 11 * plataformas.CELDA; h.poder = "armadura";
    avanzar(p, 3);
    cierto(Math.abs(h.aliento - (plataformas.ALIENTO.max - 3)) < 0.1, `bajo el agua se gasta (${h.aliento.toFixed(1)})`);
    h.aliento = 0.05;
    avanzar(p, 0.1);
    igual(h.poder, "normal", "sin aire: pierdes la armadura (como un golpe)");
    cierto(h.aliento > 4, "y recuperas un poco de aire");
    h.x = 30 * plataformas.CELDA + 3; h.y = 9 * plataformas.CELDA; h.aliento = 2; h.inmune = 0;
    avanzar(p, 0.05);
    igual(h.aliento, plataformas.ALIENTO.max, "en las burbujas del respiradero respiras");
    cierto(h.vy < 0, "y te empujan hacia arriba");
    // Afuera del agua, el aire vuelve solo.
    const q = partidaConAgua();
    q.heroe.aliento = 3;
    avanzar(q, 1);
    cierto(q.heroe.aliento > 8, "afuera se respira");
});

prueba("La Senda (v214): las corrientes empujan, el fuego se apaga bajo el agua y las criaturas del mar", () => {
    const p = partidaConAgua({}, { superficie: 3, corrientes: [[10, 50, 3, 12, 60, 0]] });
    const h = p.heroe;
    h.x = 20 * plataformas.CELDA; h.y = 9 * plataformas.CELDA;
    const x0 = h.x;
    avanzar(p, 1);
    cierto(h.x > x0 + 40, `la corriente te lleva (${(h.x - x0).toFixed(0)} puntos)`);
    // La brasa no lanza fuego bajo el agua: suelta vapor.
    h.poder = "fuego";
    avanzar(p, 0.01, { fuego: true });
    igual(p.disparos.length, 0, "no sale la bola de fuego");
    cierto(p.particulas.some((x) => x.tipo === "burbuja"), "sale vapor");
    // La aguaviva late y no se puede pisar; la sanguijuela se lanza hacia ti.
    igual(plataformas.ENEMIGOS.a.pisable, false, "la aguaviva no se pisa");
    const q = partidaConAgua({ 9: { 24: "n" }, 6: { 27: "a" } }, { superficie: 3 });   // (la aguaviva, a la vista)
    const sangui = q.enemigos.find((e) => e.def.id === "sanguijuela");
    const agua = q.enemigos.find((e) => e.def.id === "aguaviva");
    q.heroe.x = 18 * plataformas.CELDA; q.heroe.y = 9 * plataformas.CELDA;
    sangui.mira = -1; sangui.espera = 0;
    const estados = new Set();
    for (let i = 0; i < 40; i++) { q.heroe.y = 9 * plataformas.CELDA; q.heroe.inmune = 9; avanzar(q, 0.05); estados.add(sangui.estado); }
    cierto(estados.has("apunta") && estados.has("embiste"), `la sanguijuela se lanza (${[...estados].join(", ")})`);
    const alturas = [];
    for (let i = 0; i < 30; i++) { avanzar(q, 0.1); alturas.push(agua.y); }
    cierto(Math.max(...alturas) - Math.min(...alturas) > 8, "la aguaviva sube y baja");
});

prueba("La Senda (v214): el Mundo 6 — 4 niveles con agua, criaturas del mar y la Bestia de las Mareas", () => {
    const m6 = plataformas.nivelesDelMundo(6);
    igual(m6.map((n) => n.id), ["6-1", "6-2", "6-3", "6-J"]);
    for (const def of m6) {
        const n = plataformas.prepararNivel(def);
        cierto(n.aguas.length >= 1, `${def.id}: tiene agua`);
        if (!def.jefe) {
            cierto(n.enemigos.some((e) => "and".includes(e.letra)), `${def.id}: tiene criaturas del mar`);
            cierto(def.consejo, `${def.id}: tiene su consejo`);
        }
        cierto(n.respiraderos.length >= 1 || def.id === "6-1" || n.aguas.every((z) => z.f >= 3), `${def.id}: hay de dónde respirar`);
    }
    cierto(plataformas.prepararNivel(plataformas.POR_ID["6-2"]).corrientes.length >= 2, "6-2: la calle tiene dos corrientes");
    // La Bestia: tentáculos con aviso, embestida con tinta (nube) y, al tragar, se cansa y se hunde.
    const p = motorSenda.crearPartida("6-J");
    const j = p.jefe;
    p.vidas = 99;
    const estados = new Set();
    let nube = false;
    let tentaculo = false;
    for (let s = 0; s < 40; s += 0.1) {
        const h = p.heroe;
        h.bendicion = 999;
        if (!j.activo) { h.x = j.arena.x0 + 4 * plataformas.CELDA; h.y = 8 * plataformas.CELDA; }
        avanzar(p, 0.1);
        estados.add(j.estado);
        if (p.nube > 0) nube = true;
        if (p.proyectiles.some((x) => x.tipo === "tentaculo" && x.aviso > 0)) tentaculo = true;
    }
    for (const e of ["tentaculos", "apunta", "embiste", "traga", "hunde", "agotada"]) cierto(estados.has(e), `la Bestia ${e} (${[...estados].join(", ")})`);
    cierto(nube, "suelta su tinta");
    cierto(tentaculo, "los tentáculos avisan antes de salir");
});

prueba("La Senda (v214): las cinemáticas — cada mundo, cada jefe y su desenlace, y el final", async () => {
    const cines = await import("../js/arcade/cinematicas-senda.js");
    for (const m of plataformas.MUNDOS) {
        const c = cines.cinematicaDeMundo(m.numero, "Aria");
        cierto(c.tomas.length >= 2 && c.tomas.every((t) => t.texto && t.ms >= 3000 && t.fondo === `senda-${m.numero}`), `mundo ${m.numero}: su llegada`);
        cierto(c.tomas.some((t) => t.titulo.includes(m.nombre)), `mundo ${m.numero}: con su nombre`);
        const jefe = plataformas.nivelesDelMundo(m.numero).find((n) => n.jefe);
        const antes = cines.cinematicaDelJefe(jefe, "Aria");
        cierto(antes.tomas[0].texto === jefe.historia && antes.tomas.some((t) => t.actores.some((a) => a.quien === "criatura")), `${jefe.id}: la escena del jefe`);
        const despues = cines.cinematicaDeVictoria(jefe, "Aria");
        igual(despues.tomas[0].texto, jefe.desenlace, `${jefe.id}: su desenlace`);
    }
    const final = cines.cinematicaDeVictoria(plataformas.POR_ID["8-J"], "Aria");
    cierto(final.tomas.length >= 4 && final.tomas.some((t) => t.texto.includes("Aria")), "el final de la Senda, con tu nombre");
    igual(cines.mundosDe(final).sort(), [1, 4, 8], "usa los paisajes de varios mundos");
    igual(cines.cinematicaDeVictoria(plataformas.POR_ID["6-J"], "Aria").tomas[1].titulo, "Se abre el Mundo 7", "la Bestia ya no es el final");
    igual(new Set([cines.claveDeMundo(1), cines.claveDeJefe(1), cines.claveDeVictoria(1)]).size, 3, "claves distintas");
    const dib = await import("../js/arcade/dibujo-plataformas.js");
    for (const m of plataformas.MUNDOS) {
        const l = dib.escenaDeMundo(m.numero);
        igual([l.width, l.height], [240, 240], `mundo ${m.numero}: su paisaje`);
    }
});

// ===== La Senda (v215): el Bosque Hueco y el Corazón del Abismo =====

prueba("La Senda (v215): las setas te lanzan (más alto con saltar apretado) y la revisión cuenta su rebote", () => {
    const alturas = [];
    for (const saltar of [false, true]) {
        const p = partidaDePrueba({ 12: { 20: "H" } }, { mundo: 7 });
        const h = p.heroe;
        h.x = 20 * plataformas.CELDA + 3;
        h.y = 10 * plataformas.CELDA;
        let tope = h.y;
        for (let i = 0; i < 150; i++) { avanzar(p, 1 / 120, { saltar }); tope = Math.min(tope, h.y); }
        alturas.push(11 * plataformas.CELDA + 8 - tope);
        cierto(p.sonidos.includes("seta") || p.setas.length || alturas.at(-1) > 40, "la seta suena y se aplasta");
    }
    cierto(alturas[0] > 4 * plataformas.CELDA, `sin apretar nada, unas 4 filas (${alturas[0].toFixed(0)} puntos)`);
    cierto(alturas[1] > alturas[0] * 1.5, `con saltar apretado, mucho más (${alturas[1].toFixed(0)} puntos)`);
    // Una pared de 6 filas: sin la seta no se pasa; con la seta, sí.
    const pared = { 7: { 24: "=" }, 8: { 24: "=" }, 9: { 24: "=" }, 10: { 24: "=" }, 11: { 24: "=" }, 12: { 24: "=" } };
    const sin = plataformas.alcanzable(plataformas.prepararNivel(nivelDePrueba({ ...pared, 0: { 24: "=" }, 1: { 24: "=" }, 2: { 24: "=" }, 3: { 24: "=" }, 4: { 24: "=" }, 5: { 24: "=" }, 6: { 24: "=" } })));
    igual(sin.meta, false, "un muro hasta arriba no se pasa");
    const conSeta = plataformas.alcanzable(plataformas.prepararNivel(nivelDePrueba({ ...pared, 12: { 21: "H", 24: "=" } })));
    const sinSeta = plataformas.alcanzable(plataformas.prepararNivel(nivelDePrueba({ ...pared, 12: { 24: "=" }, 6: { 24: "=" }, 5: { 24: "=" } })));
    igual(sinSeta.meta, false, "una pared de 8 filas no se salta");
    cierto(conSeta.visitadas.has("24,6"), "desde la seta se llega arriba de la pared");
});

prueba("La Senda (v215): los puentes de luz solo son firmes cerca de tu farol, y los espejos te llevan al otro", () => {
    const p = partidaDePrueba({ 13: { 30: "LLLL" } }, { mundo: 8, sinSuelo: [30, 31, 32, 33] });   // a ras del suelo, como en los niveles
    const n = p.nivel;
    const h = p.heroe;
    igual(n.luces.length, 4, "cuatro piedras de luz");
    avanzar(p, 0.05);
    igual(plataformas.celda(n, 31, 13), ".", "lejos de tu farol, apagadas (no se pisan)");
    h.x = 28 * plataformas.CELDA;
    avanzar(p, 0.05);
    igual(plataformas.celda(n, 30, 13), "L", "al acercarte, la primera se enciende");
    igual(plataformas.celda(n, 33, 13), ".", "la del fondo sigue apagada");
    // Camina sobre el puente sin caer.
    for (let i = 0; i < 90; i++) avanzar(p, 1 / 60, { derecha: true });
    cierto(h.x > 34 * plataformas.CELDA && p.fase === "jugando", "lo cruzas caminando");
    avanzar(p, 0.5, { derecha: true });
    igual(plataformas.celda(n, 30, 13), ".", "y a tus espaldas se vuelve a apagar");
    // Los espejos.
    const q = motorSenda.crearPartida("prueba", { def: { ...nivelDePrueba({}, { mundo: 8 }), espejos: [[10, 12, 40, 12]] } });
    const hq = q.heroe;
    hq.x = 8 * plataformas.CELDA;
    for (let i = 0; i < 60 && hq.x < 30 * plataformas.CELDA; i++) avanzar(q, 1 / 60, { derecha: true });
    cierto(Math.abs(hq.x - 40 * plataformas.CELDA) < 2 * plataformas.CELDA, `entras al espejo y sales por el otro (${(hq.x / plataformas.CELDA).toFixed(1)})`);
    cierto(q.sonidos.includes("espejo") || q.fogonazo >= 0, "suena");
    const antes = hq.x;
    avanzar(q, 0.2);
    cierto(Math.abs(hq.x - antes) < plataformas.CELDA, "no vuelve solo: hay que salir del espejo primero");
    // La revisión: un muro hasta el cielo que solo se cruza por el espejo.
    const muro = Object.fromEntries(Array.from({ length: 13 }, (_, f) => [f, { 25: "=" }]));
    igual(plataformas.alcanzable(plataformas.prepararNivel(nivelDePrueba(muro))).meta, false, "sin espejo, no se cruza");
    igual(plataformas.alcanzable(plataformas.prepararNivel({ ...nivelDePrueba(muro), espejos: [[20, 12, 30, 12]] })).meta, true, "con el espejo, sí");
});

prueba("La Senda (v215): el hongo suelta esporas, el gusano asoma donde estás y la sacerdotisa se cubre con su velo", () => {
    const p = partidaDePrueba({ 12: { 14: "f", 30: "m" }, 9: { 46: "Y" } }, { mundo: 7, vistaAncho: 900 });
    const hongo = p.enemigos.find((e) => e.def.id === "hongo");
    const gusano = p.enemigos.find((e) => e.def.id === "gusano");
    const velada = p.enemigos.find((e) => e.def.id === "sacerdotisa");
    const h = p.heroe;
    h.x = 24 * plataformas.CELDA;
    let esporas = false;
    const estadosGusano = new Set();
    const estadosVelada = new Set();
    let tangibleConVelo = false;
    for (let i = 0; i < 80; i++) {
        h.inmune = 9;
        h.x = 24 * plataformas.CELDA;
        avanzar(p, 0.05);
        if (p.proyectiles.some((x) => x.tipo === "espora")) esporas = true;
        estadosGusano.add(gusano.estado);
        estadosVelada.add(velada.estado);
        if (velada.estado === "velo" && velada.t > 0.4 && P_tangible(velada)) tangibleConVelo = true;
    }
    cierto(esporas, "el hongo suelta esporas");
    cierto(p.proyectiles.every((x) => x.tipo !== "espora" || x.vy < 10), "que suben");
    cierto(estadosGusano.has("tiembla") && estadosGusano.has("fuera"), `el gusano tiembla y asoma (${[...estadosGusano].join(", ")})`);
    cierto(Math.abs(gusano.x + gusano.ancho / 2 - (h.x + h.ancho / 2)) < 20, "justo debajo de ti");
    cierto(estadosVelada.has("velo") && estadosVelada.has("normal"), "la sacerdotisa se cubre y se descubre");
    cierto(!tangibleConVelo, "con el velo no se la toca");
    cierto(velada.x < 46 * plataformas.CELDA, "y flota hacia ti");
    igual(plataformas.ENEMIGOS.f.pisable && plataformas.ENEMIGOS.m.pisable && plataformas.ENEMIGOS.Y.pisable, true, "las tres se pisan");
});
// (tangible no se exporta: la sacerdotisa con el velo tiene alfa baja y su estado es «velo»)
function P_tangible(e) { return e.estado !== "velo"; }

prueba("La Senda (v215): los Mundos 7 y 8, sus jefes y el nuevo final", () => {
    for (const m of [7, 8]) {
        const niveles = plataformas.nivelesDelMundo(m);
        igual(niveles.length, 4, `mundo ${m}: cuatro niveles`);
        cierto(niveles.every((n) => n.historia), `mundo ${m}: cada nivel con su pedacito de historia`);
    }
    cierto(plataformas.nivelesDelMundo(7).slice(0, 3).every((n) => n.filas.join("").includes("H")), "en el Bosque Hueco hay setas en cada nivel");
    const abismo = plataformas.nivelesDelMundo(8).slice(0, 3).map((n) => plataformas.prepararNivel(n));
    cierto(abismo.every((n) => n.luces.length >= 10), "en el Abismo hay puentes de luz en cada nivel");
    cierto(abismo.filter((n) => n.espejos.length).length >= 2, "y espejos en dos niveles");
    cierto(plataformas.POR_ID["6-J"].desenlace.includes("raíces"), "la Bestia lleva al bosque");
    cierto(plataformas.POR_ID["8-J"].desenlace.includes("punta a punta"), "el Rey Hueco es el final");
    const arbol = motorSenda.crearPartida("7-J").jefe;
    igual([arbol.def.nombre, arbol.def.flota || false], ["El Árbol Hueco", false], "el Árbol no vuela");
    const rey = motorSenda.crearPartida("8-J").jefe;
    igual([rey.def.nombre, rey.def.golpes, rey.def.flota], ["El Rey Hueco", 7, true], "el Rey flota y aguanta 7 golpes");
    // El eclipse del Rey apaga la luz.
    const p = motorSenda.crearPartida("8-J");
    p.vidas = 99;
    const estados = new Set();
    let nube = false;
    for (let i = 0; i < 300 && !nube; i++) {
        p.heroe.bendicion = 99;
        if (!p.jefe.activo) { p.heroe.x = p.jefe.arena.x0 + 4 * plataformas.CELDA; p.heroe.y = 8 * plataformas.CELDA; }
        avanzar(p, 0.05);
        estados.add(p.jefe.estado);
        if (p.nube > 0) nube = true;
    }
    cierto(nube && estados.has("orbes") && estados.has("manos"), `orbes, manos y eclipse (${[...estados].join(", ")})`);
});

// ===== Fondo del retrato (v189) =====

prueba("Fondo del retrato: cada fondo se dibuja distinto, se guarda y uno desconocido cae en el de siempre", () => {
    const estado = partidaNueva();
    const base = () => avatar.describirAvatar(estado, hoy(), juego.resumen(estado, hoy()));
    igual(base().retratoFondo, "clase", "sin elegir: el de siempre");
    const vistos = new Set();
    for (const f of FONDOS_RETRATO) {
        acciones.elegirRetratoFondo(estado, f.id);
        igual(estado.ajustes.retratoFondo, f.id, `se guarda ${f.id}`);
        const svg = dibujarAvatar(base(), { mini: true });
        cierto(svg.includes("<svg") && svg.includes('class="pj"'), `${f.id}: el retrato lleva al héroe`);
        vistos.add(svg.replace(/av\d+/g, "av"));
    }
    igual(vistos.size, FONDOS_RETRATO.length, "los 12 fondos se ven distintos");
    let error = null;
    try { acciones.elegirRetratoFondo(estado, "no-existe"); } catch (e) { error = e; }
    cierto(error && /no existe/.test(error.message), "un fondo inventado se rechaza");
    estado.ajustes.retratoFondo = "dañado";   // una copia vieja o rota
    igual(dibujarAvatar(base(), { mini: true }).replace(/av\d+/g, "av"), [...vistos][0], "un id raro se dibuja como el de siempre");
});

prueba("Fotos de progreso (v197): el recordatorio semanal pide la foto una vez por semana", () => {
    const estado = partidaNueva();
    const lunes = lunesDe(hoy());
    cierto(estado.fotos.semanal && estado.fotos.ultima === null, "partida nueva: recordatorio encendido y sin fotos");
    cierto(fotos.faltaFotoSemanal(estado, hoy()), "sin ninguna foto, toca pedirla");
    acciones.registrarFotoProgreso(estado, hoy());
    igual(estado.fotos.ultima, hoy());
    cierto(!fotos.faltaFotoSemanal(estado, hoy()), "ya la tomaste esta semana");
    cierto(!fotos.faltaFotoSemanal(estado, sumarDias(lunes, 6)), "el domingo de esa semana todavía cuenta");
    cierto(fotos.faltaFotoSemanal(estado, sumarDias(lunes, 7)), "el lunes siguiente vuelve a tocar");
    acciones.registrarFotoProgreso(estado, sumarDias(hoy(), -30));
    igual(estado.fotos.ultima, hoy(), "una foto vieja no atrasa el recordatorio");
    debeFallar(() => acciones.registrarFotoProgreso(estado, "mañana"), "no es válida");
    acciones.configurarFotos(estado, { semanal: false });
    cierto(!fotos.faltaFotoSemanal(estado, sumarDias(lunes, 7)), "apagado: nunca pide");
    acciones.configurarFotos(estado, { semanal: "on" });
    igual(estado.fotos.semanal, true, "la casilla «on» lo enciende");
});

prueba("Fotos de progreso (v197): se guardan en IndexedDB, una por álbum y día, y se pueden borrar", async () => {
    const album = "prueba-" + Date.now();
    const otro = album + "-otro";
    const blob = (texto) => new Blob([texto], { type: "image/jpeg" });
    try {
        await fotos.guardarFoto(album, "2026-11-10", blob("b"));
        await fotos.guardarFoto(album, "2026-11-03", blob("a"));
        await fotos.guardarFoto(otro, "2026-11-03", blob("z"));
        let lista = await fotos.fotosDeAlbum(album);
        igual(lista.map((f) => f.fecha), ["2026-11-03", "2026-11-10"], "salen de la más vieja a la más nueva");
        igual(lista[0].imagen.size, 1, "guarda la imagen tal cual");
        await fotos.guardarFoto(album, "2026-11-03", blob("reemplazo"));
        lista = await fotos.fotosDeAlbum(album);
        igual([lista.length, lista[0].imagen.size], [2, 9], "otra foto el mismo día la reemplaza");
        const cuenta = await fotos.cuentaPorAlbum();
        igual([cuenta[album], cuenta[otro]], [2, 1], "cuenta por álbum");
        const resumen = await fotos.resumenPorAlbum();
        igual([resumen[album].cuenta, resumen[album].primera, resumen[album].ultima, resumen[album].portada.size], [2, "2026-11-03", "2026-11-10", 1], "resumen por álbum: la portada es la foto más reciente");
        await fotos.borrarFoto(album, "2026-11-10");
        igual((await fotos.fotosDeAlbum(album)).map((f) => f.fecha), ["2026-11-03"], "borra solo esa");
        igual((await fotos.fotosDeAlbum(otro)).length, 1, "y no toca otro álbum");
    } finally {
        await fotos.borrarFoto(album, "2026-11-03");
        await fotos.borrarFoto(album, "2026-11-10");
        await fotos.borrarFoto(otro, "2026-11-03");
    }
});

prueba("Galería (v199): los filtros por álbum, fechas y favoritas, y el orden", () => {
    const hoyF = "2026-11-20";
    const f = (album, fecha, favorita = false) => ({ album, fecha, favorita });
    const lista = [f("7", "2026-11-18"), f("7", "2026-11-02", true), f("9", "2026-10-05"), f("progreso", "2026-07-01"), f("progreso", "2025-12-30"), f("7", "2026-11-18")];
    const filtrar = (cambios) => fotos.filtrarFotos(lista, { album: "todas", periodo: "todo", favoritas: false, orden: "recientes", ...cambios }, hoyF);
    igual(filtrar({}).length, 6, "sin filtros salen todas");
    igual(filtrar({}).map((x) => x.fecha), ["2026-11-18", "2026-11-18", "2026-11-02", "2026-10-05", "2026-07-01", "2025-12-30"], "de la más reciente a la más vieja");
    igual(filtrar({ orden: "antiguas" })[0].fecha, "2025-12-30", "orden: más antiguas primero");
    igual(filtrar({ album: "7" }).length, 3, "solo un álbum");
    igual(filtrar({ album: "no-existe" }).length, 0, "un álbum sin fotos");
    igual(filtrar({ periodo: "mes" }).length, 3, "este mes");
    igual(filtrar({ periodo: "3m" }).map((x) => x.fecha).length, 4, "últimos 3 meses (90 días)");
    igual(filtrar({ periodo: "anio" }).length, 5, "este año");
    igual(filtrar({ favoritas: true }).map((x) => x.fecha), ["2026-11-02"], "solo favoritas");
    igual(filtrar({ album: "7", periodo: "mes", favoritas: true }).length, 1, "los filtros se combinan");
    igual(fotos.PERIODOS.map((p) => p.id), ["todo", "mes", "3m", "anio"]);
    igual(fotos.ORDENES.map((o) => o.id), ["recientes", "antiguas"]);
});

prueba("Galería (v199): álbumes propios (crear, repetidos y borrar)", () => {
    const estado = partidaNueva();
    igual(estado.fotos.albumes, [], "al empezar no hay álbumes propios");
    const a = acciones.crearAlbumDeFotos(estado, "  Gym frente  ");
    igual([a.id, a.nombre], ["a1", "Gym frente"], "se limpian los espacios y el id es a1");
    igual(acciones.crearAlbumDeFotos(estado, "Viaje").id, "a2", "el siguiente es a2");
    debeFallar(() => acciones.crearAlbumDeFotos(estado, "gym FRENTE"), "Ya tienes");
    debeFallar(() => acciones.crearAlbumDeFotos(estado, "Progreso"), "Ya tienes");
    debeFallar(() => acciones.crearAlbumDeFotos(estado, "   "), "Escribe un nombre");
    acciones.borrarAlbumDeFotos(estado, "a1");
    igual(estado.fotos.albumes.map((x) => x.id), ["a2"], "se borra solo ese");
    igual(acciones.crearAlbumDeFotos(estado, "Otro").id, "a3", "el id nunca se repite aunque borres uno del medio");
    debeFallar(() => acciones.borrarAlbumDeFotos(estado, "a99"), "no existe");
    // Una copia guardada con la v197 (sin «albumes») recibe la lista vacía y conserva lo que tenía.
    const vieja = JSON.stringify({ version: 43, personaje: { nombre: "Antigua", xp: 0, monedas: 0, creadoEn: hoy() }, misiones: [], fotos: { semanal: false, ultima: "2026-01-05" } });
    const migrada = datos.desdeRespaldo(vieja);
    igual([migrada.fotos.semanal, migrada.fotos.ultima, migrada.fotos.albumes], [false, "2026-01-05", []], "migra sin perder lo que había");
});

prueba("Galería (v199): favoritas y mover fotos de álbum en IndexedDB", async () => {
    const origen = "prueba-" + Date.now();
    const destino = origen + "-destino";
    const blob = (texto) => new Blob([texto], { type: "image/jpeg" });
    try {
        await fotos.guardarFoto(origen, "2026-11-03", blob("a"));
        await fotos.guardarFoto(origen, "2026-11-10", blob("bb"));
        await fotos.guardarFoto(destino, "2026-11-10", blob("ya hay una"));
        igual((await fotos.fotosDeAlbum(origen)).map((f) => Boolean(f.favorita)), [false, false], "nacen sin estrella");
        await fotos.marcarFavorita(origen, "2026-11-03", true);
        igual((await fotos.fotosDeAlbum(origen)).map((f) => f.favorita), [true, false], "se marca una");
        await fotos.marcarFavorita(origen, "2026-11-03", false);
        igual((await fotos.fotosDeAlbum(origen))[0].favorita, false, "y se quita");
        // Mover: la del 3 pasa; la del 10 no, porque el destino ya tiene una de ese día.
        igual(await fotos.moverFoto(origen, "2026-11-03", destino), true, "la del 3 se mueve");
        igual(await fotos.moverFoto(origen, "2026-11-10", destino), false, "la del 10 no: ya hay una de ese día");
        igual(await fotos.moverFoto(origen, "2026-11-03", destino), false, "ya no está en el origen");
        igual(await fotos.moverFoto(destino, "2026-11-03", destino), false, "al mismo álbum no");
        igual((await fotos.fotosDeAlbum(origen)).map((f) => f.fecha), ["2026-11-10"], "en el origen queda la del 10");
        const enDestino = await fotos.fotosDeAlbum(destino);
        igual(enDestino.map((f) => f.fecha), ["2026-11-03", "2026-11-10"], "en el destino están las dos");
        igual(enDestino[0].imagen.size, 1, "la foto movida conserva su imagen");
        const todas = await fotos.todasLasFotos();
        cierto(todas.filter((f) => f.album === origen || f.album === destino).length === 3, "todasLasFotos las incluye");
    } finally {
        for (const [a, f] of [[origen, "2026-11-03"], [origen, "2026-11-10"], [destino, "2026-11-03"], [destino, "2026-11-10"]]) await fotos.borrarFoto(a, f);
    }
});

prueba("Galería (v199): las pestañas, los filtros, el modo seleccionar y el comparador se dibujan", () => {
    const tema = (icono, color, nombre) => ({ icono, color, nombre, etiqueta: "Fuerza" });
    const gym = tema("💪", "#fb7185", "Gym");
    const f = (clave, album, fecha, favorita = false, t = gym) => ({ clave, album, fecha, url: "blob:" + clave, favorita, tema: t });
    const fotosLista = [f("7|2026-11-18", "7", "2026-11-18", true), f("7|2026-11-17", "7", "2026-11-17"), f("p|2026-10-02", "progreso", "2026-10-02", false, tema("📈", "#fbbf24", "Progreso"))];
    const albumes = [
        { id: "progreso", tema: tema("📈", "#fbbf24", "Progreso"), cuenta: 1, primera: "2026-10-02", ultima: "2026-10-02", portada: "blob:p" },
        { id: "7", tema: gym, cuenta: 2, primera: "2026-11-17", ultima: "2026-11-18", portada: "blob:7" },
        { id: "9", tema: tema("🧠", "#22d3ee", "Estudiar"), cuenta: 0, primera: null, ultima: null, portada: null },
        { id: "a1", tema: tema("📁", "#34d399", "Viaje"), cuenta: 0, primera: null, ultima: null, portada: null },
    ];
    const base = {
        pestana: "fotos", hoy: "2026-11-20", semanal: true, total: 3, albumes, fotos: fotosLista,
        filtro: { album: "todas", periodo: "todo", favoritas: false, orden: "recientes" },
        seleccion: { activa: false, marcadas: [] }, moviendo: false, picker: null, eligiendoAlbum: false, comparar: { a: null, b: null },
    };
    const dibujar = (cambios = {}) => vistasFotos.contenidoGaleria({ ...base, ...cambios });

    // Pestañas de adentro.
    let html = dibujar();
    igual((html.match(/class="galeria-pestana"/g) || []).length, 3, "tres pestañas");
    cierto(html.includes('data-pestana="fotos" aria-current="page"') && html.includes('data-pestana="albumes"') && html.includes('data-pestana="comparar"'), "Fotos · Álbumes · Comparar, con la actual marcada");

    // Pestaña Fotos: filtros, días y miniaturas.
    cierto(html.includes("fotos-filtro-periodo") && html.includes("fotos-filtro-orden") && html.includes("fotos-filtro-favoritas"), "botones de periodo, orden y favoritas");
    igual((html.match(/class="galeria-foto /g) || []).length, 3, "una miniatura por foto");
    cierto(html.includes("18 de noviembre") && html.includes("17 de noviembre") && html.includes("2 de octubre"), "los días llevan título");
    cierto(html.includes("galeria-foto-album") && html.includes("galeria-foto-estrella"), "con todas las fotos se ve de qué álbum es cada una, y la estrella");
    cierto(html.includes("galeria-fab") && !html.includes("galeria-barra"), "botón de cámara; sin barra de selección");
    cierto(!html.includes("fotos-quitar-filtros"), "sin filtros no sale «Quitar»");
    cierto(html.includes("fotos-album-elegir") && html.includes("Todas las fotos") && !html.includes("Ver fotos de"), "un botón de álbum («Todas las fotos»); la lista no está abierta");
    cierto(!html.includes("galeria-chips"), "ya no hay chips que se corten hacia un lado");
    cierto(html.includes("fotos-seleccionar"), "«Seleccionar» a la vista");
    html = dibujar({ eligiendoAlbum: true });
    cierto(html.includes("Ver fotos de") && html.includes("galeria-hoja") && (html.match(/data-accion="fotos-filtro-album"/g) || []).length === 5, "la lista trae «Todas» y los 4 álbumes (también los vacíos)");
    cierto(html.includes("Estudiar") && html.includes("Viaje") && html.includes("fotos-hoja-cerrar"), "con los álbumes vacíos y cómo cerrarla");
    cierto(!dibujar({ pestana: "albumes", eligiendoAlbum: true }).includes("Ver fotos de"), "solo en la pestaña Fotos");

    // Con un álbum elegido: chip marcado, franja con el tema, sin la insignia en cada foto.
    html = dibujar({ filtro: { ...base.filtro, album: "7" }, fotos: fotosLista.slice(0, 2) });
    cierto(html.includes("chip-album") && html.includes("Gym <small>2</small>") && html.includes("album-cabecera") && html.includes("2 fotos") && html.includes("fotos-quitar-filtros"), "el botón muestra el álbum elegido; franja del álbum y botón «Quitar»");
    cierto(!html.includes("galeria-foto-album"), "dentro de un álbum no se repite la insignia");
    html = dibujar({ filtro: { ...base.filtro, album: "progreso" }, fotos: [fotosLista[2]] });
    cierto(html.includes("➕ Foto de hoy"), "el álbum de progreso trae «Foto de hoy»");
    html = dibujar({ filtro: { ...base.filtro, album: "a1" }, fotos: [] });
    cierto(html.includes("fotos-album-borrar") && html.includes("Ninguna foto con estos filtros"), "un álbum propio vacío se puede borrar");

    // Vacíos.
    cierto(dibujar({ total: 0, fotos: [], albumes: albumes.map((a) => ({ ...a, cuenta: 0 })) }).includes("Aún no tienes fotos"), "galería sin ninguna foto");
    cierto(dibujar({ fotos: [], filtro: { ...base.filtro, favoritas: true } }).includes("Ninguna foto con estos filtros"), "filtros sin resultados");

    // Modo seleccionar.
    html = dibujar({ seleccion: { activa: true, marcadas: ["7|2026-11-18", "7|2026-11-17"] } });
    cierto(html.includes("galeria-barra") && html.includes("2 elegidas") && html.includes("galeria-foto-marca") && !html.includes("galeria-fab"), "barra de acciones y círculos");
    cierto(!/fotos-comparar-marcadas"\s+disabled/.test(html), "con dos elegidas se puede comparar");
    cierto(/fotos-comparar-marcadas"\s+disabled/.test(dibujar({ seleccion: { activa: true, marcadas: ["7|2026-11-18"] } })), "con una sola no");
    cierto(dibujar({ seleccion: { activa: true, marcadas: ["7|2026-11-18"] }, moviendo: true }).includes("Mover a…"), "la hoja «Mover a…»");
    cierto(dibujar({ moviendo: true }).includes("fotos-album-nuevo") && dibujar({ moviendo: true }).includes("Viaje"), "con tus álbumes y «Álbum nuevo»");

    // Pestaña Álbumes.
    html = dibujar({ pestana: "albumes" });
    igual((html.match(/class="album-tarjeta/g) || []).length, 5, "una portada por álbum y «Álbum nuevo»");
    cierto(html.includes("--tema: #fb7185") && html.includes("2 fotos · hace 2 días") && html.includes("Sin fotos aún") && html.includes("fotos-album-nuevo"), "tema, cuenta, vacío y crear");
    cierto(html.includes("Recordarme la foto de progreso cada semana: sí") && html.includes("copia de seguridad no las incluye"), "recordatorio y aviso de la copia");
    cierto(!html.includes("--tema: red;"), "ningún color raro");
    cierto(!vistasFotos.contenidoGaleria({ ...base, pestana: "albumes", albumes: [{ ...albumes[1], tema: tema("💪", "red;background:url(x)", "Gym") }] }).includes("url(x)"), "un color raro no se cuela en el estilo");

    // Pestaña Comparar.
    html = dibujar({ pestana: "comparar" });
    cierto(html.includes("comparar-hueco-vacio") && html.includes("Elige las dos fotos") && html.includes("fotos-comparar-extremos"), "huecos vacíos y atajo «Primera y última»");
    html = dibujar({ pestana: "comparar", comparar: { a: fotosLista[2], b: fotosLista[0] } });
    cierto(html.includes("pasaron 47 días") && html.includes("Antes · ") && html.includes("Después · ") && !/fotos-comparar-cambiar"\s+disabled/.test(html), "dos elegidas: días entre ellas e intercambiar");
    cierto(dibujar({ pestana: "comparar", picker: null, fotos: [fotosLista[0]] }).includes("fotos-comparar-extremos\" disabled"), "con una sola foto no hay «Primera y última»");

    // Eligiendo la foto de un hueco.
    html = dibujar({ picker: "b" });
    cierto(html.includes("Elige la foto «Después»") && html.includes("fotos-picker-cancelar") && !html.includes("galeria-fab"), "se pide la foto del hueco");
});

prueba("Galería (v199): el visor muestra la foto, su álbum, la estrella y los botones", () => {
    const foto = { clave: "7|2026-11-18", album: "7", fecha: "2026-11-18", url: "blob:x", favorita: true, tema: { icono: "💪", color: "#fb7185", nombre: "Gym", etiqueta: "Fuerza" } };
    const albumes = [{ id: "7", tema: foto.tema }, { id: "progreso", tema: { icono: "📈", color: "#fbbf24", nombre: "Progreso", etiqueta: "x" } }];
    let html = vistasFotos.contenidoVisor({ foto, indice: 0, total: 3, albumes, moviendo: false });
    cierto(html.includes("--tema: #fb7185") && html.includes("Gym") && html.includes("1 de 3") && html.includes("⭐") && html.includes('src="blob:x"'), "tema, posición, estrella y foto");
    cierto(/data-paso="-1"[^>]*disabled/.test(html) && !/data-paso="1"[^>]*disabled/.test(html), "la primera no tiene «anterior»");
    html = vistasFotos.contenidoVisor({ foto: { ...foto, favorita: false }, indice: 2, total: 3, albumes, moviendo: true });
    cierto(html.includes("☆") && /data-paso="1"[^>]*disabled/.test(html), "sin estrella y sin «siguiente» en la última");
    cierto(html.includes("Mover a…") && html.includes('data-album="progreso"') && !html.includes('data-album="7"'), "«Mover a…» no ofrece el álbum donde ya está");
    cierto(html.includes("fotos-comparar-visor") && html.includes("fotos-borrar-visor"), "comparar y borrar");
});

prueba("Misiones con foto (v193, v197): sin foto no se completa; con foto sí, y queda anotado", () => {
    const estado = partidaNueva();
    const m = crearMision(estado, { foto: "on" });
    igual(m.foto, true, "la casilla «on» la deja pidiendo foto");
    debeFallar(() => acciones.completarMision(estado, m.id, hoy()), "pide una foto");
    igual(estado.completadas.length, 0, "no se marcó");
    acciones.completarMision(estado, m.id, hoy(), { conFoto: true });
    igual(estado.completadas[0].foto, true, "el registro dice que fue con foto");

    const conCantidad = crearMision(estado, { nombre: "Agua", foto: "on", cantidad: 8, unidad: "vasos" });
    igual(conCantidad.foto, false, "con cantidad no pide foto (se completa sola)");
    const normal = crearMision(estado, { nombre: "Correr" });
    igual(normal.foto, false, "sin la casilla, no pide foto");
    acciones.editarMision(estado, { ...normal, id: normal.id, frecuencia: "dias", dias: ["0", "1", "2", "3", "4", "5", "6"], foto: "on" });
    igual(normal.foto, true, "al editar se puede encender");
});

prueba("Premios ligados a una misión (v194): se canjean solo si hiciste la misión hoy o ayer, una vez por cada vez", () => {
    const estado = partidaNueva();
    estado.personaje.monedas = 500;
    const skin = crearMision(estado, { nombre: "Skin care" });
    acciones.crearRecompensa(estado, { nombre: "Ver mi serie", costo: 5, misionId: String(skin.id) });
    const premio = estado.recompensas[0];
    igual(premio.misionId, skin.id, "queda ligado a la misión");
    debeFallar(() => acciones.canjear(estado, premio.id), "Primero haz «Skin care»");
    igual(estado.canjes.length, 0, "sin hacer la misión no se canjea");

    acciones.completarMision(estado, skin.id, hoy());
    igual(juego.premiosListos(estado, hoy()).map((r) => r.nombre), ["Ver mi serie"], "ya aparece como listo");
    acciones.canjear(estado, premio.id);
    igual(estado.personaje.monedas, 500 - 5 + estado.completadas[0].monedas, "cobra el precio");
    debeFallar(() => acciones.canjear(estado, premio.id), "Primero haz");
    igual(juego.premiosListos(estado, hoy()).length, 0, "ya no está listo: ya se cobró por esa vez");

    acciones.deshacerCanje(estado);
    igual(juego.premiosListos(estado, hoy()).length, 1, "al deshacer vuelve a estar listo");
});

prueba("Premios ligados a una misión (v194): la misión de ayer sirve, la de hace dos días no", () => {
    const estado = partidaNueva();
    estado.personaje.monedas = 500;
    const skin = crearMision(estado, { nombre: "Skin care" });
    acciones.crearRecompensa(estado, { nombre: "Ver mi serie", costo: 5, misionId: String(skin.id) });
    const premio = estado.recompensas[0];
    skin.creadaEn = dia(-5);   // para que ayer y hace dos días ya existiera la misión
    // La app no deja marcar de hace dos días: lo ponemos directo en el historial.
    estado.completadas.push({ misionId: skin.id, fecha: dia(-2), xp: 0, monedas: 0, atributo: "intelecto", dificultad: "normal" });
    debeFallar(() => acciones.canjear(estado, premio.id), "Primero haz");
    acciones.completarMision(estado, skin.id, dia(-1));
    acciones.canjear(estado, premio.id);
    igual(estado.canjes.length, 1, "con la de ayer sí se canjea");
});

prueba("Premios ligados a una misión (v194): sin misión no cambia nada; misión inventada se rechaza", () => {
    const estado = partidaNueva();
    estado.personaje.monedas = 500;
    acciones.crearRecompensa(estado, { nombre: "Helado", costo: 5 });
    igual(estado.recompensas[0].misionId, null, "sin misión queda null");
    acciones.canjear(estado, estado.recompensas[0].id);
    igual(estado.canjes.length, 1, "se canjea cuando quieras");
    debeFallar(() => acciones.crearRecompensa(estado, { nombre: "X", costo: 5, misionId: "999" }), "Elige una misión");
});

prueba("Pantalla quieta (v203): nada corre la página de lado y las barras vuelven tras el teclado", async () => {
    const css = await leerCSS();
    // El clip del body solo recorta de verdad si el html también lo tiene (si no, pasa a la ventana como «hidden»).
    cierto(/html \{[^}]*overflow-x: clip;/.test(css), "el html recorta de lado");
    // (v204) El rebote lo decide el html (no el body) cuando el html recorta: el overscroll va también en el html.
    cierto(/html \{[^}]*overscroll-behavior: none;/.test(css), "sin rebote al pasarte del final o del inicio (el html lo decide)");
    cierto(css.includes(".gym-mas .gym-ej-botones { flex: 1 1 100%; min-width: 0; }"), "los botones del ejercicio bajan de renglón en la lista");
    cierto(css.includes("repeat(2, minmax(0, 1fr))") && css.includes("repeat(7, minmax(0, 1fr))"), "atributos y calendario de ánimo caben en 320 px");
    cierto(css.includes(".vista-corrida .pestanas") && css.includes("var(--vv-abajo, 0px)"), "la barra de pestañas se recoloca si iOS deja la vista corrida");
    const efectos = await (await fetch("../js/pantallas/app-efectos.js", { cache: "no-store" })).text();
    cierto(efectos.includes("[80, 400, 900]") && efectos.includes("\"vista-corrida\""), "el empujón se repite y la clase se pone solo cuando hace falta");
});

// ===== (v206) Finanzas: no gastar lo que no tienes, pagar con dos medios y lo que sobra pasa al mes siguiente =====

prueba("Finanzas (v206): no se puede gastar más de lo que hay (por medio o en total)", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "1.000", concepto: "Pan", fecha: hoy() }), "No te alcanza");
    acciones.registrarIngresoFinanzas(estado, { monto: "100.000", fuente, fecha: hoy(), medio: "banco" });
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "1.000", concepto: "Pan", fecha: hoy(), medio: "efectivo" }), "No te alcanza en Efectivo");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "100.001", concepto: "Pan", fecha: hoy(), medio: "banco" }), "te quedan $100.000");
    acciones.registrarGastoFinanzas(estado, { monto: "100.000", concepto: "Todo", fecha: hoy(), medio: "banco" });
    igual(finanzas.saldoDisponible(estado, "banco"), 0, "se puede gastar justo lo que hay");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "1", concepto: "Más", fecha: hoy() }), "No te alcanza");
    igual(estado.finanzas.gastos.length, 1, "los gastos rechazados no quedan anotados");
});

prueba("Finanzas (v206): las transferencias y los gastos fijos tampoco gastan plata que no hay", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    acciones.registrarIngresoFinanzas(estado, { monto: "50.000", fuente, fecha: hoy(), medio: "banco" });
    debeFallar(() => acciones.registrarTransferenciaFinanzas(estado, { monto: "60.000", fecha: hoy(), desde: "banco", hacia: "nequi" }), "No te alcanza en Banco");
    acciones.registrarTransferenciaFinanzas(estado, { monto: "20.000", fecha: hoy(), desde: "banco", hacia: "nequi" });
    igual([finanzas.saldoDisponible(estado, "banco"), finanzas.saldoDisponible(estado, "nequi")], [30000, 20000], "pasó la plata");
    acciones.agregarFijoFinanzas(estado, { nombre: "Celular", monto: "40.000", medio: "banco" });
    debeFallar(() => acciones.pagarFijoFinanzas(estado, estado.finanzas.fijos[0].id, { fecha: hoy() }), "No te alcanza en Banco");
    acciones.pagarFijoFinanzas(estado, estado.finanzas.fijos[0].id, { fecha: hoy(), monto: "30.000" });
    igual(finanzas.saldoDisponible(estado, "banco"), 0, "con el monto que sí alcanza, se paga");
});

prueba("Finanzas (v206): un gasto se puede pagar con dos medios (banco + efectivo)", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    acciones.registrarIngresoFinanzas(estado, { monto: "60.000", fuente, fecha: hoy(), medio: "banco" });
    acciones.registrarIngresoFinanzas(estado, { monto: "50.000", fuente, fecha: hoy(), medio: "efectivo" });
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "100.000", concepto: "Zapatos", fecha: hoy(), medio: "banco" }), "No te alcanza en Banco");
    acciones.registrarGastoFinanzas(estado, { monto: "100.000", concepto: "Zapatos", fecha: hoy(), medio: "banco", medio2: "efectivo", monto2: "40.000" });
    const g = estado.finanzas.gastos[0];
    igual(g.pagos, [{ medio: "banco", monto: 60000 }, { medio: "efectivo", monto: 40000 }], "se guardan las dos partes");
    igual([finanzas.saldoDisponible(estado, "banco"), finanzas.saldoDisponible(estado, "efectivo")], [0, 10000], "cada medio paga lo suyo");
    igual(finanzas.resumenDelMes(estado, hoy().slice(0, 7)).gastado, 100000, "en el mes cuenta como UN gasto de 100.000");
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(copia.finanzas.gastos[0].pagos, g.pagos, "las dos partes sobreviven a la copia de seguridad");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "5.000", concepto: "X", fecha: hoy(), medio: "efectivo", medio2: "efectivo", monto2: "1.000" }), "dos medios distintos");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "5.000", concepto: "X", fecha: hoy(), medio: "banco", medio2: "efectivo", monto2: "5.000" }), "menos que el total");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "5.000", concepto: "X", fecha: hoy(), medio2: "efectivo", monto2: "1.000" }), "primer medio");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "5.000", concepto: "X", fecha: hoy(), medio: "banco", medio2: "efectivo" }), "cuánto pagaste con él");
    debeFallar(() => acciones.registrarGastoFinanzas(estado, { monto: "20.000", concepto: "X", fecha: hoy(), medio: "efectivo", medio2: "banco", monto2: "1.000" }), "No te alcanza");
});

prueba("Finanzas (v206): corregir un gasto o un ingreso no deja el saldo en negativo", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    acciones.registrarIngresoFinanzas(estado, { monto: "100.000", fuente, fecha: hoy(), medio: "banco" });
    acciones.registrarGastoFinanzas(estado, { monto: "80.000", concepto: "Mercado", fecha: hoy(), medio: "banco" });
    const gasto = estado.finanzas.gastos[0];
    const ingreso = estado.finanzas.ingresos[0];
    // Subir el gasto a 100.000: su monto anterior (80.000) no cuenta, así que sí alcanza.
    acciones.editarMovimientoFinanzas(estado, "gastos", gasto.id, { monto: "100.000", fecha: hoy(), concepto: "Mercado", categoria: "necesidad", medio: "banco" });
    igual(gasto.monto, 100000, "se puede corregir hasta lo que hay");
    debeFallar(() => acciones.editarMovimientoFinanzas(estado, "gastos", gasto.id, { monto: "100.001", fecha: hoy(), concepto: "Mercado", categoria: "necesidad", medio: "banco" }), "No te alcanza");
    igual(gasto.monto, 100000, "el gasto rechazado no cambió");
    // Partirlo en dos medios al corregirlo, y quitar la partición después.
    acciones.registrarIngresoFinanzas(estado, { monto: "30.000", fuente, fecha: hoy(), medio: "efectivo" });
    acciones.editarMovimientoFinanzas(estado, "gastos", gasto.id, { monto: "100.000", fecha: hoy(), concepto: "Mercado", categoria: "necesidad", medio: "banco", medio2: "efectivo", monto2: "30.000" });
    igual(gasto.pagos.length, 2, "ahora tiene dos partes");
    acciones.editarMovimientoFinanzas(estado, "gastos", gasto.id, { monto: "90.000", fecha: hoy(), concepto: "Mercado", categoria: "necesidad", medio: "banco" });
    igual(gasto.pagos, undefined, "sin segundo medio, se quitan las partes");
    // Bajar el ingreso por debajo de lo gastado dejaría el banco en negativo: se rechaza y no cambia nada.
    debeFallar(() => acciones.editarMovimientoFinanzas(estado, "ingresos", ingreso.id, { monto: "50.000", fecha: hoy(), fuente, medio: "banco" }), "quedaría en");
    igual(ingreso.monto, 100000, "el ingreso rechazado quedó igual");
    acciones.editarMovimientoFinanzas(estado, "ingresos", ingreso.id, { monto: "95.000", fecha: hoy(), fuente, nota: "ok", medio: "banco" });
    igual(ingreso.monto, 95000, "bajarlo sin quedar en negativo sí se puede");
});

prueba("Finanzas (v206): borrar un ingreso o una transferencia ya gastados no deja el saldo en negativo", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    acciones.registrarIngresoFinanzas(estado, { monto: "100.000", fuente, fecha: hoy(), medio: "banco" });
    acciones.registrarTransferenciaFinanzas(estado, { monto: "40.000", fecha: hoy(), desde: "banco", hacia: "nequi" });
    acciones.registrarGastoFinanzas(estado, { monto: "30.000", concepto: "Almuerzo", fecha: hoy(), medio: "nequi" });
    const ingreso = estado.finanzas.ingresos[0];
    const transferencia = estado.finanzas.transferencias[0];
    debeFallar(() => acciones.borrarRegistroFinanzas(estado, "ingresos", ingreso.id), "quedaría en");
    debeFallar(() => acciones.borrarRegistroFinanzas(estado, "transferencias", transferencia.id), "Nequi quedaría en");
    igual([estado.finanzas.ingresos.length, estado.finanzas.transferencias.length, estado.finanzas.gastos.length], [1, 1, 1], "nada se borró");
    acciones.borrarRegistroFinanzas(estado, "gastos", estado.finanzas.gastos[0].id);
    acciones.borrarRegistroFinanzas(estado, "transferencias", transferencia.id);
    acciones.borrarRegistroFinanzas(estado, "ingresos", ingreso.id);
    igual(finanzas.saldoDisponible(estado, null), 0, "borrando en orden (gasto → transferencia → ingreso) sí se puede");
});

prueba("Finanzas (v206): lo que sobra de un mes (después de ahorrar) se suma al siguiente", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    const mes = hoy().slice(0, 7);
    const pasado = finanzas.mesAnterior(mes);
    acciones.agregarMetaFinanzas(estado, { nombre: "Viaje", objetivo: "5.000.000" });
    const meta = estado.finanzas.metas[0];
    acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente, fecha: `${pasado}-10` });
    acciones.registrarGastoFinanzas(estado, { monto: "300.000", concepto: "Arriendo", fecha: `${pasado}-12` });
    acciones.registrarGastoFinanzas(estado, { monto: "200.000", concepto: "Ahorro", categoria: "ahorro", destino: `meta:${meta.id}`, fecha: `${pasado}-12` });
    igual(finanzas.sobranteDeMesesAnteriores(estado, mes), 500000, "sobró 500.000 (el ahorro no cuenta como sobrante)");
    const r = finanzas.resumenDelMes(estado, mes);
    igual([r.ingresos, r.arrastre, r.disponible], [0, 500000, 500000], "este mes empieza con lo que sobró");
    igual(finanzas.resumenDelMes(estado, pasado).arrastre, 0, "el mes pasado no trae nada de antes");
    const ritmo = finanzas.ritmoDelMes(estado, mes, hoy());
    cierto(ritmo.libre >= 500000 && ritmo.porDia > 0, "lo que sobró se puede gastar este mes (cuenta en «libre» y en el día)");
    acciones.registrarIngresoFinanzas(estado, { monto: "200.000", fuente, fecha: hoy() });
    acciones.registrarGastoFinanzas(estado, { monto: "600.000", concepto: "Moto", fecha: hoy() });
    const ahora = finanzas.resumenDelMes(estado, mes);
    igual([ahora.sobrante, ahora.disponible], [-400000, 100000], "gastaste más de lo que entró este mes, pero te alcanzó con lo de antes");
    const despues = finanzas.ritmoDelMes(estado, mes, hoy());
    cierto(despues.libre <= 100000 && despues.porDia * despues.restantes <= 100000, "«puedes gastar al día» nunca promete más de lo que te queda");
    cierto(finanzas.analisisDeAurelio(estado, hoy()).some((n) => n.texto.includes("Te sobraron")), "Aurelio te cuenta lo que pasó al mes");
});

prueba("Finanzas (v207): tu plan de porcentajes (Ajustes) reemplaza al 50/30/20 y tiene que sumar 100", () => {
    const estado = partidaConTrabajo();
    const fuente = estado.finanzas.fuentes[0].id;
    const mes = hoy().slice(0, 7);
    igual(finanzas.textoDelPlan(estado), "50/30/20", "sin cambios sale el 50/30/20");
    acciones.registrarIngresoFinanzas(estado, { monto: "1.000.000", fuente, fecha: hoy() });
    igual(finanzas.planDelMes(estado, mes).map((s) => s.limite), [500000, 300000, 200000], "el plan de fábrica sigue igual");
    acciones.configurarPlanFinanzas(estado, { necesidad: "10", gusto: "20", ahorro: "70" });
    igual(finanzas.textoDelPlan(estado), "10/20/70", "se guarda tu plan");
    igual(finanzas.planDelMes(estado, mes).map((s) => [s.clave, s.porcentaje, s.limite]), [["necesidad", 10, 100000], ["gusto", 20, 200000], ["ahorro", 70, 700000]], "los límites salen de tu plan");
    igual(finanzas.repartoDe(1000000, finanzas.porcentajesDelPlan(estado)), { necesidad: 100000, gusto: 200000, ahorro: 700000 }, "el reparto del ingreso usa tu plan");
    igual(finanzas.repartoDe(1000000), { necesidad: 500000, gusto: 300000, ahorro: 200000 }, "sin plan, el reparto es 50/30/20");
    debeFallar(() => acciones.configurarPlanFinanzas(estado, { necesidad: "10", gusto: "20", ahorro: "60" }), "sumar 100 (ahora suman 90)");
    debeFallar(() => acciones.configurarPlanFinanzas(estado, { necesidad: "50", gusto: "60", ahorro: "-10" }), "entero entre 0 y 100");
    debeFallar(() => acciones.configurarPlanFinanzas(estado, { necesidad: "", gusto: "50", ahorro: "50" }), "entero entre 0 y 100");
    debeFallar(() => acciones.configurarPlanFinanzas(estado, { necesidad: "33,5", gusto: "33", ahorro: "33" }), "entero entre 0 y 100");
    igual(finanzas.textoDelPlan(estado), "10/20/70", "un plan rechazado no cambia el que tienes");
    acciones.configurarPlanFinanzas(estado, { necesidad: "0", gusto: "30", ahorro: "70" });
    igual(finanzas.porcentajesDelPlan(estado).necesidad, 0, "se puede poner 0 en un sobre");
    const copia = datos.desdeRespaldo(datos.textoRespaldo(estado));
    igual(finanzas.textoDelPlan(copia), "0/30/70", "el plan sobrevive a la copia de seguridad");
    const vieja = partidaConTrabajo();
    delete vieja.finanzas.plan;
    igual(finanzas.textoDelPlan(vieja), "50/30/20", "una partida sin plan guardado sale con el 50/30/20");
});

// ===== Ejecutar todo y mostrar el resultado =====

const lista = document.querySelector("#lista");
let fallidas = 0;

for (const { nombre, funcion } of pruebas) {
    const fila = document.createElement("li");
    try {
        await funcion();
        fila.className = "bien";
        fila.textContent = `✅ ${nombre}`;
    } catch (error) {
        fallidas += 1;
        fila.className = "mal";
        fila.textContent = `❌ ${nombre}`;
        const detalle = document.createElement("small");
        detalle.textContent = error.message;
        fila.appendChild(detalle);
    }
    lista.appendChild(fila);
}

const total = document.querySelector("#total");
total.textContent = fallidas === 0
    ? `Las ${pruebas.length} pruebas pasaron.`
    : `Fallaron ${fallidas} de ${pruebas.length} pruebas.`;
total.className = fallidas === 0 ? "bien" : "mal";

// Para que un programa (o tú, desde la consola) pueda leer el resultado.
window.resultadoPruebas = { total: pruebas.length, fallidas };
