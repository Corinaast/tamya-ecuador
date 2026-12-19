// Casos reales en Ecuador: incidentes que sí ocurrieron, con sus fuentes y, si hay, su fotografía.
// Son de consulta: no entran en la simulación ni cambian la vulnerabilidad de ningún sector.
// Las fotos están en assets/incidentes/ y sus créditos completos en assets/incidentes/CREDITOS.md.
// Un caso sin foto de licencia libre lleva `lugarMapa` y muestra el sitio en el mapa satelital.
// Las cifras de 2026 son preliminares: al actualizarlas, cambie también la fecha de CORTE_2026.
import { $, escaparHTML } from "./ui.js";

const COMMONS = "https://commons.wikimedia.org/wiki/File:";
const CC_BY_SA_4 = { nombre: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/deed.es" };
const DOMINIO_PUBLICO = { nombre: "Dominio público", url: "" };
const COPERNICUS = { nombre: "Uso libre con atribución (Copernicus)", url: "" };
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";

// Balance nacional de la Secretaría Nacional de Gestión de Riesgos (informe de situación 151)
const SITREP_151 = "https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_151_Lluvias_29082026_al_17122026_15h30.pdf";
const CORTE_2026 = "19 de diciembre de 2026";

export const CASOS_REALES = [
  {
    id: "manta-2026",
    anio: 2026,
    tipo: "Inundación",
    titulo: "Manta: se desbordan los ríos Burro y Manta",
    lugar: "Manta, Manabí",
    fecha: "18 de diciembre de 2026",
    lugarMapa: { lat: -0.9606, lng: -80.7152, zoom: 14 },
    texto: "Unos 150 milímetros de lluvia desbordaron los dos ríos e inundaron Jocay, Tarqui, Barrios Unidos y 4 de Noviembre. Hubo cerca de 70 emergencias, un socavón en Barbasquillo y tres personas fallecidas. Varios de esos barrios ya se habían inundado el 24 y el 27 de noviembre.",
    fuentes: [
      { nombre: "Vistazo", url: "https://www.vistazo.com/actualidad/2026-12-18-dos-ninos-muertos-barrios-bajo-agua-manta-horas-lluvias-GE11375276" },
      { nombre: "El Comercio", url: "https://elcomercio.com/actualidad/ecuador/lluvias-nino-saldo-fallecidos-manabi" },
      { nombre: "La República", url: "https://www.larepublica.ec/blog/2026/11/27/nuevo-desbordamiento-del-rio-manta-provoca-inundaciones-evacuados-y-escuelas-afectadas-en-manabi/" },
    ],
  },
  {
    id: "san-vicente-2026",
    anio: 2026,
    tipo: "Aluvión",
    titulo: "Aluviones en San Vicente",
    lugar: "San Vicente, Manabí",
    fecha: "5 y 18 de diciembre de 2026 · foto del 8 de diciembre",
    foto: "san-vicente-2026-calle.jpg",
    alt: "Calle de San Vicente cubierta de agua y lodo, con restos de madera y camionetas que reparten ayuda.",
    texto: "El 5 de diciembre varias quebradas se desbordaron y arrastraron lodo y palizada sobre la ciudad: hubo seis fallecidos y 48 heridos. El 18 de diciembre un nuevo aluvión dejó al menos nueve fallecidos y personas desaparecidas, y el cantón se declaró en estado de desastre.",
    autor: "Presidencia de la República del Ecuador",
    licencia: DOMINIO_PUBLICO,
    fuente: "https://www.flickr.com/photos/presidenciaecuador/55698102830/",
    sitio: "Flickr",
    fuentes: [
      { nombre: "El Comercio", url: "https://elcomercio.com/actualidad/ecuador/lluvias-nino-saldo-fallecidos-manabi" },
      { nombre: "Primicias", url: "https://www.primicias.ec/sociedad/lluvia-manta-desbordamiento-rio-burro-inundaciones-manabi-fenomeno-elnino-139773/" },
    ],
  },
  {
    id: "spondylus-2026",
    anio: 2026,
    tipo: "Socavón",
    titulo: "Socavón en la Ruta del Spondylus",
    lugar: "Entre La Entrada (Santa Elena) y Ayampe (Manabí)",
    fecha: "9 de diciembre de 2026",
    lugarMapa: { lat: -1.70514, lng: -80.80001, zoom: 14 },
    texto: "El terreno cedió bajo la carretera y dejó un enorme socavón que cortó el paso entre Santa Elena y Manabí. El Ministerio de Infraestructura envió un puente metálico de 35 metros para recuperar la conexión.",
    fuentes: [
      { nombre: "Ecuavisa", url: "https://www.ecuavisa.com/ecuador/socavon-ruta-spondylus-ayampe-la-entrada-20261209-0074.html" },
      { nombre: "Extra", url: "https://www.extra.ec/noticia/ecuador/ruta-spondylus-puente-metalico-paso-santa-elena-manabi-170370.html" },
    ],
  },
  {
    id: "guayaquil-2026",
    anio: 2026,
    tipo: "Inundación",
    titulo: "Guayaquil: casi 60 sectores bajo el agua",
    lugar: "Norte de Guayaquil, Guayas",
    fecha: "9 de diciembre de 2026",
    lugarMapa: { lat: -2.1030, lng: -79.9690, zoom: 13 },
    texto: "Dos horas de lluvia con tormenta eléctrica anegaron Pascuales, Sergio Toral, Flor de Bastión y Ceibos. En la cooperativa Balerio Estacio un deslizamiento derribó la pared de una casa y fallecieron tres niños.",
    fuentes: [
      { nombre: "Primicias", url: "https://www.primicias.ec/sociedad/tormenta-electrica-guayaquil-lluvias-inundaciones-elnino-ecuador-139005/" },
    ],
  },
  {
    id: "nuevo-israel-2026",
    anio: 2026,
    tipo: "Deslizamiento",
    titulo: "Deslizamiento en Nuevo Israel",
    lugar: "Comuna Nuevo Israel, vía a Chone, Santo Domingo",
    fecha: "5 de diciembre de 2026",
    lugarMapa: { lat: -0.2446, lng: -79.3465, zoom: 14 },
    texto: "Cerca de las 23:00 una masa de lodo derribó las paredes de una casa. Fallecieron cinco menores de una misma familia. Los bomberos evacuaron por prevención a tres familias vecinas, porque la ladera seguía moviéndose.",
    fuentes: [
      { nombre: "Primicias", url: "https://www.primicias.ec/sucesos/deslizamiento-tierra-nuevo-israel-santo-domingo-muertos-cinco-menores-138761/" },
      { nombre: "El Comercio", url: "https://www.elcomercio.com/actualidad/ecuador/cinco-ninos-mueren-deslizamiento-tierra-nuevo-israel-santo-domingo/" },
    ],
  },
  {
    id: "esmeraldas-2026",
    anio: 2026,
    tipo: "Inundación",
    titulo: "Inundaciones en Esmeraldas y Atacames",
    lugar: "Esmeraldas, Atacames, Muisne y Quinindé",
    fecha: "5 y 6 de diciembre de 2026",
    lugarMapa: { lat: 0.8689, lng: -79.8486, zoom: 14 },
    texto: "Varios ríos se desbordaron a la vez y unas 13.000 familias resultaron afectadas en cuatro cantones. En Atacames el agua llegó a 1,50 metros en las zonas más hondas y la gente sacó sus enseres en lancha.",
    fuentes: [
      { nombre: "Ecuavisa", url: "https://www.ecuavisa.com/ecuador/esmeraldas-13-mil-familias-afectadas-inundaciones-20261206-0029.html" },
    ],
  },
  {
    id: "santo-domingo-socavon-2026",
    anio: 2026,
    tipo: "Socavón",
    titulo: "Un bus de Flota Imbabura cae en un socavón",
    lugar: "Av. De los Colonos y Esmeraldas, Santo Domingo",
    fecha: "2 de diciembre de 2026",
    lugarMapa: { lat: -0.23414, lng: -79.16763, zoom: 17 },
    texto: "Cerca de las 05:30 un bus interprovincial cayó en el hundimiento de la avenida, cerca del redondel del Sueño de Bolívar. El balance preliminar fue de dos fallecidos y 13 heridos. El socavón existía desde octubre y las lluvias del 16 de noviembre lo habían agravado.",
    fuentes: [
      { nombre: "El Universo", url: "https://www.eluniverso.com/comunidad/ecuador/bus-interprovincial-cayo-en-un-socavon-en-santo-domingo-hay-dos-fallecidos-y-13-heridos-nota/" },
      { nombre: "El Comercio", url: "https://www.elcomercio.com/actualidad/ecuador/dos-muertos-y-13-heridos-caida-bus-socavon-santo-domingo-tsachilas/" },
      { nombre: "Extra", url: "https://www.extra.ec/noticia/ecuador/socavon-santo-domingo-municipio-exige-prefectura-concluir-obra-accidente-colonos-169620.html" },
    ],
  },
  {
    id: "galapagos-2026",
    anio: 2026,
    tipo: "Inundación",
    titulo: "Galápagos: Santa Cruz inundada",
    lugar: "Puerto Ayora y Bellavista, isla Santa Cruz",
    fecha: "21 de noviembre de 2026",
    lugarMapa: { lat: -0.7400, lng: -90.3150, zoom: 14 },
    texto: "Las encañadas de la isla se desbordaron por segunda vez en un mes y hubo 227 evacuados. En sectores como Bellavista y La Cascada el agua llegó a unos tres metros. Al 17 de diciembre el archipiélago sumaba 8.442 personas impactadas.",
    fuentes: [
      { nombre: "AFP en Unitel", url: "https://unitel.bo/noticias/agencias/mas-de-7000-afectados-por-graves-inundaciones-en-galapagos-asociadas-a-el-nino-HI24974030" },
      { nombre: "Primicias", url: "https://www.primicias.ec/sociedad/millonarias-obras-fallidas-lluvias-extremas-provocan-estragos-santa-cruz-galapagos-elnino-137833/" },
      { nombre: "Gestión de Riesgos", url: SITREP_151 },
    ],
  },
  {
    id: "babahoyo-2026",
    anio: 2026,
    tipo: "Inundación",
    titulo: "Babahoyo rodeada por el agua",
    lugar: "Babahoyo, Los Ríos",
    fecha: "Lluvias del 12 al 14 de noviembre · imagen del 16 de noviembre de 2026",
    foto: "babahoyo-2026-copernicus.jpg",
    alt: "Imagen de satélite en falso color: alrededor de Babahoyo las zonas inundadas se ven en azul oscuro y turquesa.",
    texto: "Los ríos Catarama, San Pablo y Babahoyo inundaron los campos alrededor de la ciudad. En la imagen el agua se ve en azul oscuro y turquesa, y la vegetación en rojo. Al 17 de diciembre Los Ríos sumaba 61.453 personas impactadas por las lluvias.",
    autor: "Unión Europea, imágenes Copernicus Sentinel-2",
    licencia: COPERNICUS,
    fuente: COMMONS + "Heavy_rainfall_triggers_floods_across_western_Ecuador_(Copernicus_2026-11-19).webp",
    fuentes: [{ nombre: "Gestión de Riesgos", url: SITREP_151 }],
  },
  {
    id: "guayas-2026",
    anio: 2026,
    tipo: "Inundación",
    titulo: "Desbordamiento del río Babahoyo",
    lugar: "Guayas y Los Ríos",
    fecha: "3 de marzo de 2026",
    foto: "guayas-los-rios-2026-copernicus.jpg",
    alt: "Imagen de radar de satélite con las zonas inundadas en rojo a los dos lados del río Babahoyo.",
    texto: "La lluvia intensa de la tarde del 3 de marzo de 2026 inundó las dos orillas del río Babahoyo, al noreste de Guayaquil, y afectó vías y barrios de Guayas y Los Ríos. En rojo, las zonas con agua.",
    autor: "Unión Europea, imágenes Copernicus Sentinel-1",
    licencia: COPERNICUS,
    fuente: COMMONS + "Flooding_in_the_Guayas_and_Los_R%C3%ADos_Provinces,_Ecuador_(Copernicus_2026-03-09).png",
  },
  {
    id: "sulupali-2026",
    anio: 2026,
    tipo: "Socavón",
    titulo: "Socavón en el puente de Sulupali",
    lugar: "Santa Isabel, Azuay",
    fecha: "23 de febrero de 2026",
    lugarMapa: { lat: -3.3130, lng: -79.2906, zoom: 14 },
    texto: "La creciente del río Rircay abrió un socavón en un extremo del puente y cerró el paso a vehículos y personas. Varias comunidades agrícolas perdieron su única conexión directa con Santa Isabel.",
    fuentes: [
      { nombre: "El Mercurio", url: "https://elmercurio.com.ec/actualidad/2026/02/24/santa-isabel-lluvias-rio-rircay-puente-invierno-ecuador/" },
    ],
  },
  {
    id: "alausi-ladera",
    tipo: "Deslizamiento",
    titulo: "Deslizamiento de Alausí",
    lugar: "Alausí, Chimborazo",
    fecha: "26 de marzo de 2023",
    foto: "alausi-2023-ladera.jpg",
    alt: "Ladera desprendida sobre las casas de Alausí, con la tierra removida hasta el borde del barrio.",
    texto: "La noche del 26 de marzo de 2023 una ladera se desprendió sobre varios barrios de Alausí, después de semanas de lluvias. La tierra cubrió viviendas y un tramo de la Panamericana. La foto es del día siguiente.",
    autor: "Bolívar Parra / Presidencia de la República del Ecuador",
    licencia: DOMINIO_PUBLICO,
    fuente: COMMONS + "Deslave_de_Alaus%C3%AD.jpg",
  },
  {
    id: "alausi-panoramica",
    tipo: "Deslizamiento",
    titulo: "Alausí: la ladera completa",
    lugar: "Alausí, Chimborazo",
    fecha: "27 de marzo de 2023",
    foto: "alausi-2023-panoramica.jpg",
    alt: "Vista general de la montaña de Alausí con la franja de tierra desprendida que llega hasta la ciudad.",
    texto: "Vista general del mismo deslizamiento, tomada el 27 de marzo de 2023. Se aprecia el tamaño de la masa de tierra frente a la ciudad, que queda al pie de la ladera.",
    autor: "Bolívar Parra / Presidencia de la República del Ecuador",
    licencia: DOMINIO_PUBLICO,
    fuente: COMMONS + "Deslave_de_Alaus%C3%AD_2023.jpg",
  },
  {
    id: "alausi-junio",
    tipo: "Deslizamiento",
    titulo: "Alausí, tres meses después",
    lugar: "Alausí, Chimborazo",
    fecha: "15 de junio de 2023",
    foto: "alausi-2023-junio.jpg",
    alt: "Valle de Alausí en un día nublado; en la montaña del fondo se ve la cicatriz clara del deslizamiento.",
    texto: "En junio de 2023 la cicatriz del deslizamiento seguía a la vista sobre la ciudad, junto al trazado de la Panamericana.",
    autor: "Arabsalam",
    licencia: CC_BY_SA_4,
    fuente: COMMONS + "Panamericana_Alaus%C3%AD_Ecuador_1557.jpg",
  },
  {
    id: "zaruma-socavon",
    tipo: "Socavón",
    titulo: "Socavón en el centro de Zaruma",
    lugar: "Zaruma, El Oro",
    fecha: "Diciembre de 2021 · foto del 6 de enero de 2022",
    foto: "zaruma-2022-socavon.jpg",
    alt: "Calle del centro de Zaruma con una excavadora y obreros trabajando junto al hundimiento, entre casas patrimoniales.",
    texto: "En diciembre de 2021 el suelo se hundió en pleno centro de Zaruma. El Gobierno atribuyó el hundimiento a la minería ilegal bajo la ciudad. La foto muestra los trabajos en la zona en enero de 2022.",
    autor: "Eduardo Santillán / Presidencia de la República del Ecuador",
    licencia: DOMINIO_PUBLICO,
    fuente: COMMONS + "CANT%C3%93N_ZARUMA_-_SOCAV%C3%93N_Y_MINER%C3%8DA_ILEGAL.jpg",
  },
  {
    id: "puyo-calle",
    tipo: "Calle anegada",
    titulo: "Lluvias en el Puyo",
    lugar: "Puyo, Pastaza",
    fecha: "25 de junio de 2015",
    foto: "puyo-2015-calle.jpg",
    alt: "Calle empedrada del Puyo con el agua de lluvia corriendo y empozada a un costado.",
    texto: "Una calle del Puyo con el agua corriendo por la calzada después de la lluvia. Quien tomó la foto la describe así: «No existe alcantarillas».",
    autor: "Wendy Jimpikit",
    licencia: CC_BY_SA_4,
    fuente: COMMONS + "Las_lluvias_en_el_Puyo.JPG",
  },
  {
    id: "babahoyo-nino",
    tipo: "Inundación",
    titulo: "Babahoyo durante el fenómeno de El Niño",
    lugar: "Babahoyo, Los Ríos",
    fecha: "1980, según quien publicó la foto",
    foto: "babahoyo-el-nino.jpg",
    alt: "Fotografía antigua en blanco y negro: casas de caña y madera con el agua hasta media pared.",
    texto: "Casas de Babahoyo con el agua a media pared durante un fenómeno de El Niño. Es una fotografía antigua; el año es el que indica quien la publicó.",
    autor: "Etinar",
    licencia: CC_BY_SA_4,
    fuente: COMMONS + "Babahoyo_en_el_Fen%C3%B3meno_del_Ni%C3%B1o.jpg",
  },
  {
    id: "manabi-2025",
    tipo: "Inundación",
    titulo: "Inundaciones en Manabí vistas desde el satélite",
    lugar: "Rocafuerte, Charapotó y Crucita, Manabí",
    fecha: "24 de febrero a 2 de marzo de 2025",
    foto: "manabi-2025-copernicus.jpg",
    alt: "Imagen de satélite de la zona de Rocafuerte y Charapotó con las áreas inundadas marcadas en tonos de azul.",
    texto: "Desde enero de 2025 las lluvias afectaron a 23 de las 24 provincias y a cerca de 20.000 personas, y se declaró la emergencia en ocho provincias de la Costa. En azul, las zonas inundadas entre el 24 de febrero y el 2 de marzo.",
    autor: "Unión Europea, datos del Servicio de Gestión de Emergencias de Copernicus",
    licencia: COPERNICUS,
    fuente: COMMONS + "Flooding_in_Ecuador_(Copernicus_2025-03-04).png",
  },
];

const RUTA = "assets/incidentes/";

const enlace = (url, texto) => `<a href="${url}" target="_blank" rel="noopener">${escaparHTML(texto)}</a>`;

function credito(c) {
  const lineas = [];
  if (c.foto) {
    const licencia = c.licencia.url ? enlace(c.licencia.url, c.licencia.nombre) : escaparHTML(c.licencia.nombre);
    lineas.push(`Foto: ${escaparHTML(c.autor)} · ${licencia} · ${enlace(c.fuente, c.sitio ?? "Wikimedia Commons")}`);
  } else {
    lineas.push("Mapa: ubicación aproximada · Imágenes © Esri, Maxar, Earthstar Geographics");
  }
  if (c.fuentes) lineas.push(`Fuentes: ${c.fuentes.map((f) => enlace(f.url, f.nombre)).join(" · ")}`);
  return lineas.join("<br>");
}

function portada(c) {
  if (c.foto) {
    return `
      <button class="caso-foto" data-caso="${c.id}" aria-label="Ampliar la foto: ${escaparHTML(c.titulo)}">
        <img src="${RUTA}${c.foto}" alt="${escaparHTML(c.alt)}" loading="lazy" width="1280" height="853">
        <span class="caso-tipo">${escaparHTML(c.tipo)}</span>
      </button>`;
  }
  return `
      <button class="caso-foto caso-con-mapa" data-caso="${c.id}" aria-label="Ampliar el mapa del lugar: ${escaparHTML(c.titulo)}">
        <span class="caso-mapa" data-mapa-caso="${c.id}" aria-hidden="true"></span>
        <span class="caso-tipo">${escaparHTML(c.tipo)}</span>
        <span class="caso-aviso-mapa">Lugar del hecho en el mapa</span>
      </button>`;
}

function tarjeta(c) {
  return `
    <article class="caso-real" role="listitem">
      ${portada(c)}
      <div class="caso-cuerpo">
        <h4>${escaparHTML(c.titulo)}</h4>
        <p class="caso-dato">${escaparHTML(c.lugar)} · ${escaparHTML(c.fecha)}</p>
        <p class="caso-texto">${escaparHTML(c.texto)}</p>
        <p class="caso-credito">${credito(c)}</p>
      </div>
    </article>`;
}

// ---------------------------------------------------------------- mapas de los casos sin foto
function crearMapa(contenedor, { lat, lng, zoom }, interactivo) {
  const mapa = L.map(contenedor, {
    zoomControl: interactivo, dragging: interactivo, scrollWheelZoom: interactivo, doubleClickZoom: interactivo,
    boxZoom: interactivo, touchZoom: interactivo, keyboard: interactivo, attributionControl: false,
  }).setView([lat, lng], zoom);
  L.tileLayer(`${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 19 }).addTo(mapa);
  L.tileLayer(`${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 19 }).addTo(mapa);
  L.circleMarker([lat, lng], {
    radius: interactivo ? 12 : 9, color: "#ffffff", weight: 3, fillColor: "#e5484d", fillOpacity: 0.95, interactive: false,
  }).addTo(mapa);
  return mapa;
}

// Cada mapa se crea cuando su tarjeta entra en pantalla, para no descargar imágenes de más
function vigilarMapas(lista) {
  const vigia = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach(({ target }) => {
      vigia.unobserve(target);
      crearMapa(target, CASOS_REALES.find((c) => c.id === target.dataset.mapaCaso).lugarMapa, false);
    });
  }, { rootMargin: "200px" });
  lista.querySelectorAll("[data-mapa-caso]").forEach((m) => vigia.observe(m));
}

let mapaAmpliado = null;

function ampliar(c) {
  const foto = $("#caso-ampliado-foto");
  const mapa = $("#caso-ampliado-mapa");
  foto.hidden = !c.foto;
  mapa.hidden = Boolean(c.foto);
  if (c.foto) {
    foto.src = RUTA + c.foto;
    foto.alt = c.alt;
  }
  $("#caso-ampliado-titulo").textContent = c.titulo;
  $("#caso-ampliado-dato").textContent = `${c.lugar} · ${c.fecha}`;
  $("#caso-ampliado-credito").innerHTML = credito(c);
  $("#dialogo-caso").showModal();
  if (!c.foto) mapaAmpliado = crearMapa(mapa, c.lugarMapa, true);   // con el diálogo abierto ya tiene tamaño
}

export function iniciarCasosReales() {
  const recientes = $("#lista-casos-2026");
  const anteriores = $("#lista-casos-reales");
  if (!recientes || !anteriores) return;
  recientes.innerHTML = CASOS_REALES.filter((c) => c.anio === 2026).map(tarjeta).join("");
  anteriores.innerHTML = CASOS_REALES.filter((c) => c.anio !== 2026).map(tarjeta).join("");
  $("#casos-2026-balance").innerHTML = "Balance nacional de las lluvias de El Niño, del 29 de agosto al 17 de diciembre: "
    + `<strong>3.202 eventos</strong> en las 24 provincias, <strong>263.858 personas</strong> impactadas y <strong>63 fallecidas</strong>, según el ${enlace(SITREP_151, "informe 151 de Gestión de Riesgos")}. `
    + `Ese corte es anterior a las lluvias del 18 de diciembre en Manabí. Las cifras de cada caso son preliminares, revisadas el ${CORTE_2026}.`;
  vigilarMapas(recientes);
  [recientes, anteriores].forEach((lista) => lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-caso]");
    const caso = boton && CASOS_REALES.find((c) => c.id === boton.dataset.caso);
    if (caso) ampliar(caso);
  }));
  const dialogo = $("#dialogo-caso");
  $("#caso-ampliado-cerrar").addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("click", (evento) => { if (evento.target === dialogo) dialogo.close(); });
  dialogo.addEventListener("close", () => { mapaAmpliado?.remove(); mapaAmpliado = null; });
}
