
/* =========================================
   LA POPULAR — CATÁLOGO Y GALERÍA
========================================= */

const numeroWhatsApp = "5492645782637";

const camisetas = [
   {
        nombre: "Boca Titular Di Lollo 26/27",
        categoria: "nacional",
        imagen: "img/bocaa.webp",
        imagenes: [
            "img/bocaa2.webp",
            "img/boca3.webp",
            "img/lollo.webp",
            "img/lollo2.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "Boca Retro 2008",
        categoria: "retro",
        imagen: "img/boca073.webp",
        imagenes: [
            "img/boca072.webp",
            "img/boca071.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "Boca Aniversario 2001",
        categoria: "nacional",
        imagen: "img/bocaan2.webp",
        imagenes: [
            "img/bocaan1.webp",
            "img/bocaan.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "Manchester City Alternativa 26/27",
        categoria: "europa",
        imagen: "img/city.webp",
        imagenes: [
            "img/city4.webp",
            "img/city3.webp",
            "img/city1.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "Real Madrird Retro 2006",
        categoria: "retro",
        imagen: "img/madrid4.webp",
        imagenes: [
            "img/madrid3.webp",
            "img/madrid2.webp",
            "img/madrid1.webp",
            "img/madrid.webp",
            "img/madrid6.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "Barcelona Retro 2014",
        categoria: "retro",
        imagen: "img/ney2.webp",
        imagenes: [
            "img/ney.webp",
            "img/ney1.webp",
            "img/ney6.webp",
            "img/ney5.webp"
                   ],
        precio: 49990,
        talles: ["L"]
      },
   {
        nombre: "River Retro 2006",
        categoria: "retro",
        imagen: "img/riretro3.webp",
        imagenes: [
            "img/riretro1.webp",
            "img/riretro.webp",
            "img/riretro5.webp"
                   ],
        precio: 42990,
        talles: ["L"]
      },
   {
        nombre: "Juventus 2014",
        categoria: "retro",
        imagen: "img/juve6.webp",
        imagenes: [
            "img/juve5.webp",
            "img/juve4.webp",
            "img/juve3.webp",
            "img/juve2.webp",
            "img/juve1.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "River Tricolor 26/27",
        categoria: "nacional",
        imagen: "img/tri3.webp",
        imagenes: [
            "img/tri2.webp",
            "img/tri1.webp",
            "img/tri.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "Como 1907 Titular Nico Paz",
        categoria: "europa",
        imagen: "img/como.webp",
        imagenes: [
            "img/como4.webp",
            "img/como3.webp",
            "img/como2.webp"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
   {
        nombre: "River Tricolor Mangas Largas 26/27",
        categoria: "nacional",
        imagen: "img/trilarga3.webp",
        imagenes: [
            "img/trilarga2.webp",
            "img/tri2.webp",
            "img/trilarga.webp"
                   ],
        precio: 49990,
        talles: ["XL"]
      },
   {
        nombre: "Liverpool Mangas Largas Suplente 26/27",
        categoria: "Europa",
        imagen: "img/mac.webp",
        imagenes: [
            "img/liv3.webp",
            "img/liv5.webp",
            "img/liv4.webp",
            "img/mac1.webp",
            "img/mac2.webp"
                   ],
        precio: 49990,
        talles: ["XL"]
      },
    {
        nombre: "Barcelona Retro 26/27",
        categoria: "retro",
        imagen: "img/barcaretro2.jpg",
        imagenes: [
            "img/barcaretro.jpg",
            "img/barcaretro1.jpg"
                   ],
        precio: 42990,
        talles: ["XL"]
      },
    {
        nombre: "Bayern Munchen Suplente 26/27",
        categoria: "europa",
        imagen: "img/bayer.jpg",
        imagenes: [
            "img/bayer1.jpg",
            "img/bayer2.jpg",
            "img/bay.webp"
        ],
        precio: 49990,
        talles: ["XL"]
    },
    {
        nombre: "Boca Titular Manga Largas Paredes 26/27",
        categoria: "nacional",
        imagen: "img/pareti2.jpg",
        imagenes: [
            "img/pareti1.jpg",
            "img/pareti.jpg",
            "img/bocati.jpg"
        ],
        precio: 49990,
        talles: ["Sin Stock"]
    },
    {
        nombre: "Argentina Titular 2006",
        categoria: "retro",
        imagen: "img/argp2.jpg",
        imagenes: [
            "img/argp.jpg",
            "img/argp1.jpg"
        ],
        precio: 42990,
        talles: ["Sin Stock"]
    },
    {
        nombre: "Boca Titular Manga Largas Flores 26/27",
        categoria: "nacional",
        imagen: "img/pareti2.jpg",
        imagenes: [
            "img/pareti1.jpg",
            "img/flores5.jpg"
                   ],
        precio: 49990,
        talles: ["Sin Stock"]
   },
    {
        nombre: "River Aniversario 125 Años",
        categoria: "nacional",
        imagen: "img/aniv2.jpg",
        imagenes: [
            "img/aniv1.jpg",
            "img/aniv.jpg"
                   ],
        precio: 42990,
        talles: ["Sin Stock"]
   },
    {
        nombre: "Argentina Suplente 26/27",
        categoria: "selecciones",
        imagen: "img/arg.jpg",
        imagenes: [
            "img/arg1.jpg",
            "img/arg2.jpg"
                   ],
        precio: 42990,
        talles: ["Sin Stock"]
      },
   
    {
        nombre: "Racing Titular 26/27",
        categoria: "nacional",
        imagen: "img/racing2.jpg",
        imagenes: [
            "img/racing1.jpg",
            "img/racing.jpg"  
                   ],
        precio: 42990,
        talles: ["Sin Stock"]
     },
    {
    nombre: "River Titular Manga Largas Andrada 26/27",
    categoria: "nacional",
    imagen: "img/riiver4.jpg",
    imagenes: [
        "img/riiver3.jpg",
        "img/riiver1.jpg",
        "img/riiver2.jpg"
    ],
    precio: 49990,
    talles: ["Sin Stock"]
},
    {
        nombre: "River Titular 26/27 Correa",
        categoria: "nacional",
        imagen: "img/riverrr.jpg",
        imagenes: [
            "img/riiver3.jpg",
            "img/riv3.webp"    
                   ],
        precio: 42990,
        talles: ["XL"]
     },
    {
        nombre: "U.S.A Titular 26/27",
        categoria: "selecciones",
        imagen: "img/usa.jpg",
        imagenes: [
            "img/usa2.jpg",
            "img/usa1.jpg"   
                   ],
        precio: 42990,
        talles: ["Sin Stock"]
   }, 
   {
    nombre: "Liverpool 93/94",
        categoria: "retro",
        imagen: "img/liverpool2.jpg",
        imagenes: [
            "img/liverpool.jpg",
            "img/liverpool1.jpg"   
                   ],
        precio: 42990,
        talles: ["Sin Stock"]
         }  
];

const shorts = [
   { nombre: "Seleccion Argentina Short", categoria: "shorts", imagen: "img/arg3.webp", imagenes: [
       "img/arg2.webp",
       "img/arg1.webp",
       "img/arg.webp"
        ],
    precio: 41990, talles: ["XL"] },
   { nombre: "Chelsea Short", categoria: "shorts", imagen: "img/chelsea.webp", imagenes: [
       "img/chelsea1.webp"
        ],
    precio: 41990, talles: ["XL"] },
   { nombre: "PSG Short", categoria: "shorts", imagen: "img/psg2.webp", imagenes: [
       "img/psg1.webp",
       "img/psg.webp"
        ],
    precio: 41990, talles: ["L"] },
    { nombre: "River Plate Short", categoria: "shorts", imagen: "img/river1.webp", imagenes: [
       "img/river.webp"
        ],
    precio: 41990, talles: ["XL"] },
   { nombre: "Manchester United Short", categoria: "shorts", imagen: "img/united1.webp", imagenes: [
       "img/united.webp",
       "img/united2.webp"
        ],
    precio: 41990, talles: ["XL"] },
   { nombre: "Arsenal Short", categoria: "shorts", imagen: "img/arse4.webp", imagenes: [
       "img/arse2.webp",
       "img/arse3.webp",
        "img/arse1.webp",
        "img/arse.webo"
        ],
    precio: 41990, talles: ["XXL"] },
   { nombre: "Barcelona Short", categoria: "shorts", imagen: "img/barca2.webp", imagenes: [
       "img/barca1.webp",
       "img/barca.webp"
        ],
    precio: 41990, talles: ["L"] },
   { nombre: "Liverpool Short", categoria: "shorts", imagen: "img/liv.webp", imagenes: [
       "img/liv1.webp",
       "img/liv2.webp"
        ],
    precio: 41990, talles: ["Sin stock"] },
   { nombre: "Boca Short", categoria: "shorts", imagen: "img/boca.webp", imagenes: [
       "img/boca4.webp",
       "img/boca2.webp",
      "img/boca1.webp"
        ],
    precio: 41990, talles: ["XL","XL"] },
    { nombre: "River Plate Short", categoria: "shorts", imagen: "img/shortriver.jpg", imagenes: [
       "img/shortriver3.jpg",
       "img/rivershort1.jpg",
       "img/riversort1.jpg"
       ],
       precio: 41990, talles: ["Sin Stock"] },
    { nombre: "Milan Short", categoria: "shorts", imagen: "img/milanshort3.jpg", imagenes: [
            "img/milanshort2.jpg",
            "img/milanshort.jpg" ,
            "img/milanshort1.jpg"
        ],
     precio: 41990, talles: ["Sin Stock"] },
    { nombre: "Argentina Entrenamiento Short", categoria: "shorts", imagen: "img/argshort3.jpg", imagenes: [
       "img/argshort2.jpg",
       "img/argshort1.jpg",
       "img/short.jpg"
       ],
       precio: 41990, talles: ["Sin Stock"] },
    { nombre: "Juventus Short", categoria: "shorts", imagen: "img/juventus3.jpg", imagenes: [
       "img/juventus2.jpg",
       "img/juventus1.jpg",
       "img/bayern3.jpg",
       "img/juventus.jpg"
       ],
       precio: 41990, talles: ["Sin Stock"] },
    { nombre: "Holanda Short", categoria: "shorts", imagen: "img/holandashort.jpg", imagenes: [
       "img/holandashort3.jpg",
       "img/holandashort4.jpg"
        ],
       precio: 41990, talles: ["Sin Stock"] },
    { nombre: "Bayern Munich Short", categoria: "shorts", imagen: "img/bayern.jpg", imagenes: [
       "img/bayern1.jpg",
       "img/bayern2.jpg"
        ],
     precio: 39990, talles: ["Sin Stock"] }
];

/* ELEMENTOS HTML */

const contenedor = document.getElementById("contenedorProductos");
const contenedorShorts = document.getElementById("contenedorShorts");
const modal = document.getElementById("modalProducto");
const cerrarModal = document.querySelector(".cerrar-producto");

const detalleImg = document.getElementById("detalleImg");
const detalleNombre = document.getElementById("detalleNombre");
const detallePrecio = document.getElementById("detallePrecio");
const detalleCategoria = document.getElementById("detalleCategoria");
const detalleTalles = document.getElementById("detalleTalles");
const detalleWhatsApp = document.getElementById("detalleWhatsApp");

/* ELEMENTOS DEL CARRUSEL */

const galeria = document.getElementById("galeriaProducto");
const fotoAnterior = document.getElementById("detalleAnterior");
const fotoSiguiente = document.getElementById("detalleSiguiente");
const contadorFotos = document.getElementById("detalleContador");
const indicadoresFotos = document.getElementById("detalleIndicadores");

let productoSeleccionado = null;
let talleSeleccionado = "";
let imagenesProducto = [];
let indiceImagen = 0;
let elementoAnterior = null;
let inicioDeslizamientoX = 0;
let inicioDeslizamientoY = 0;

// Caché de imágenes precargadas.
const cacheImagenes = new Map();

/* =========================================
   PRECARGA DE IMÁGENES
========================================= */

function precargarImagen(ruta) {
    if (!ruta) return Promise.resolve(null);

    if (cacheImagenes.has(ruta)) {
        return cacheImagenes.get(ruta);
    }

    const promesa = new Promise(resolve => {
        const imagen = new Image();

        imagen.decoding = "async";

        imagen.onload = () => resolve(imagen);
        imagen.onerror = () => resolve(null);

        imagen.src = ruta;

        // También contempla imágenes que ya estaban en caché.
        if (imagen.complete && imagen.naturalWidth > 0) {
            resolve(imagen);
        }
    });

    cacheImagenes.set(ruta, promesa);
    return promesa;
}

function precargarGaleria(rutas) {
    rutas.forEach(ruta => {
        precargarImagen(ruta);
    });
}

/* FORMATO DE PRECIOS */

const formatoPrecio = precio => {
    if (precio === null || precio === undefined || precio === "") {
        return "Consultar precio";
    }

    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(precio);
};

/* OBTENER FOTOS DE CADA PRODUCTO */

function obtenerImagenes(producto) {
    const lista = Array.isArray(producto.imagenes)
        ? producto.imagenes
        : [];

    return [...new Set([producto.imagen, ...lista].filter(Boolean))];
}

/* =========================================
   CREAR TARJETAS
========================================= */

function crearTarjeta(producto, indice, tipo) {
    const card = document.createElement("article");
    card.className = "card";

    const imagenes = obtenerImagenes(producto);

    const tipoEtiqueta = tipo === "short"
        ? "SHORTS"
        : producto.categoria.toUpperCase();

    card.innerHTML = `
        <button
            class="imagen-producto"
            type="button"
            aria-label="Ver detalles de ${producto.nombre}"
            data-producto="${indice}"
            data-tipo="${tipo}">

            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
                class="producto-img"
                loading="lazy"
                decoding="async">

            <span class="ver-detalle">
                <i class="fa-solid fa-eye" aria-hidden="true"></i>
                Ver detalles
            </span>
        </button>

        <div class="info">
            <span class="etiqueta">${tipoEtiqueta}</span>
            <h3>${producto.nombre}</h3>
            <p class="precio">${formatoPrecio(producto.precio)}</p>

            <p class="talles-resumen">
                Talles: ${producto.talles.join(" · ")}
            </p>

            <button
                class="btn-consultar"
                type="button"
                data-producto="${indice}"
                data-tipo="${tipo}">
                VER TALLES Y CONSULTAR
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
        </div>
    `;

    if (imagenes.length > 1) {
        card.querySelector(".ver-detalle").innerHTML =
            '<i class="fa-solid fa-images" aria-hidden="true"></i> Ver fotos';
    }

    return card;
}

/* MOSTRAR CAMISETAS */

function mostrarProductos(lista) {
    if (!contenedor) return;

    contenedor.replaceChildren();

    if (!lista.length) {
        const mensaje = document.createElement("p");
        mensaje.className = "sin-resultados";
        mensaje.textContent =
            "No encontramos camisetas con esa búsqueda.";

        contenedor.appendChild(mensaje);
        return;
    }

    const fragmento = document.createDocumentFragment();

    lista.forEach(producto => {
        fragmento.appendChild(
            crearTarjeta(
                producto,
                camisetas.indexOf(producto),
                "camiseta"
            )
        );
    });

    contenedor.appendChild(fragmento);
}

/* MOSTRAR SHORTS */

function mostrarShorts(lista) {
    if (!contenedorShorts) return;

    contenedorShorts.replaceChildren();

    if (!lista.length) {
        const mensaje = document.createElement("p");
        mensaje.className = "sin-resultados";
        mensaje.textContent =
            "No encontramos shorts con esa búsqueda.";

        contenedorShorts.appendChild(mensaje);
        return;
    }

    const fragmento = document.createDocumentFragment();

    lista.forEach(producto => {
        fragmento.appendChild(
            crearTarjeta(
                producto,
                shorts.indexOf(producto),
                "short"
            )
        );
    });

    contenedorShorts.appendChild(fragmento);
}

/* =========================================
   CARRUSEL DE FOTOS
========================================= */

function actualizarGaleria() {
    if (!productoSeleccionado || !detalleImg) return;

    const total = imagenesProducto.length;
    if (!total) return;

    indiceImagen = (indiceImagen + total) % total;

    const nuevaRuta = imagenesProducto[indiceImagen];
    const hayVariasFotos = total > 1;

    // Actualizar controles inmediatamente.

    if (fotoAnterior) {
        fotoAnterior.hidden = !hayVariasFotos;
    }

    if (fotoSiguiente) {
        fotoSiguiente.hidden = !hayVariasFotos;
    }

    if (contadorFotos) {
        contadorFotos.hidden = !hayVariasFotos;
        contadorFotos.textContent =
            `${indiceImagen + 1} / ${total}`;
    }

    // Actualizar indicadores.

    if (indicadoresFotos) {
        indicadoresFotos.replaceChildren();

        if (hayVariasFotos) {
            imagenesProducto.forEach((imagen, indice) => {
                const punto = document.createElement("button");

                punto.type = "button";
                punto.className = "galeria-punto";

                punto.classList.toggle(
                    "activo",
                    indice === indiceImagen
                );

                punto.setAttribute(
                    "aria-label",
                    `Ver foto ${indice + 1}`
                );

                punto.setAttribute(
                    "aria-current",
                    indice === indiceImagen ? "true" : "false"
                );

                punto.addEventListener("click", () => {
                    indiceImagen = indice;
                    actualizarGaleria();
                });

                indicadoresFotos.appendChild(punto);
            });
        }
    }

    detalleImg.alt =
        `${productoSeleccionado.nombre} — Foto ${indiceImagen + 1}`;

    // Si ya está mostrando esta foto, no volver a cargarla.
    if (
        detalleImg.dataset.rutaActual === nuevaRuta &&
        detalleImg.complete &&
        detalleImg.naturalWidth > 0
    ) {
        return;
    }

    // Mostrar la nueva foto apenas esté disponible.
    precargarImagen(nuevaRuta).then(imagenCargada => {
        // Evitar mostrar una foto vieja si el usuario siguió deslizando.
        if (
            !imagenCargada ||
            !productoSeleccionado ||
            imagenesProducto[indiceImagen] !== nuevaRuta
        ) {
            return;
        }

        if (detalleImg.src !== imagenCargada.src) {
            detalleImg.src = imagenCargada.src;
        }

        detalleImg.dataset.rutaActual = nuevaRuta;
    });
}

function cambiarImagen(direccion) {
    if (imagenesProducto.length <= 1) return;

    indiceImagen =
        (indiceImagen + direccion + imagenesProducto.length) %
        imagenesProducto.length;

    actualizarGaleria();
}

/* ABRIR FICHA DEL PRODUCTO */

function abrirDetalle(indice, tipo = "camiseta") {
    productoSeleccionado = tipo === "short"
        ? shorts[indice]
        : camisetas[indice];

    if (!productoSeleccionado || !modal) return;

    elementoAnterior = document.activeElement;
    talleSeleccionado = productoSeleccionado.talles[0] || "";

    imagenesProducto = obtenerImagenes(productoSeleccionado);
    indiceImagen = 0;

    // Precargar las fotos en segundo plano.
    precargarGaleria(imagenesProducto);

    if (detalleImg) {
        detalleImg.dataset.rutaActual = "";
    }

    actualizarGaleria();

    if (detalleNombre) {
        detalleNombre.textContent = productoSeleccionado.nombre;
    }

    if (detallePrecio) {
        detallePrecio.textContent =
            formatoPrecio(productoSeleccionado.precio);
    }

    if (detalleCategoria) {
        detalleCategoria.textContent =
            tipo === "short"
                ? "SHORTS"
                : productoSeleccionado.categoria.toUpperCase();
    }

    if (detalleTalles) {
        detalleTalles.replaceChildren();

        productoSeleccionado.talles.forEach(talle => {
            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "talle-opcion";
            boton.textContent = talle;

            boton.classList.toggle(
                "seleccionado",
                talle === talleSeleccionado
            );

            boton.setAttribute(
                "aria-pressed",
                String(talle === talleSeleccionado)
            );

            boton.addEventListener("click", () => {
                talleSeleccionado = talle;

                detalleTalles
                    .querySelectorAll(".talle-opcion")
                    .forEach(opcion => {
                        const seleccionado = opcion === boton;

                        opcion.classList.toggle(
                            "seleccionado",
                            seleccionado
                        );

                        opcion.setAttribute(
                            "aria-pressed",
                            String(seleccionado)
                        );
                    });

                if (detalleWhatsApp) {
                    detalleWhatsApp.disabled = !talleSeleccionado;
                }
            });

            detalleTalles.appendChild(boton);
        });
    }

    if (detalleWhatsApp) {
        detalleWhatsApp.disabled = !talleSeleccionado;
    }

    modal.classList.add("abierto");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-abierto");

    if (cerrarModal) cerrarModal.focus();
}

/* CERRAR FICHA */

function cerrarDetalle() {
    if (!modal) return;

    modal.classList.remove("abierto");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-abierto");

    if (
        elementoAnterior &&
        typeof elementoAnterior.focus === "function"
    ) {
        elementoAnterior.focus();
    }
}

/* CLIC EN LAS TARJETAS */

function manejarClickProducto(evento) {
    const boton = evento.target.closest("[data-producto]");

    if (!boton) return;

    abrirDetalle(
        Number(boton.dataset.producto),
        boton.dataset.tipo || "camiseta"
    );
}

if (contenedor) {
    contenedor.addEventListener("click", manejarClickProducto);
}

if (contenedorShorts) {
    contenedorShorts.addEventListener("click", manejarClickProducto);
}

/* CONTROLES DE LA GALERÍA */

if (fotoAnterior) {
    fotoAnterior.addEventListener("click", () => {
        cambiarImagen(-1);
    });
}

if (fotoSiguiente) {
    fotoSiguiente.addEventListener("click", () => {
        cambiarImagen(1);
    });
}

/* DESLIZAR CON EL DEDO EN CELULARES */

if (galeria) {
    galeria.addEventListener("touchstart", evento => {
        const toque = evento.changedTouches[0];

        inicioDeslizamientoX = toque.clientX;
        inicioDeslizamientoY = toque.clientY;
    }, { passive: true });

    galeria.addEventListener("touchend", evento => {
        const toque = evento.changedTouches[0];

        const diferenciaX =
            toque.clientX - inicioDeslizamientoX;

        const diferenciaY =
            toque.clientY - inicioDeslizamientoY;

        if (
            Math.abs(diferenciaX) > 45 &&
            Math.abs(diferenciaX) >
                Math.abs(diferenciaY) * 1.2
        ) {
            cambiarImagen(diferenciaX < 0 ? 1 : -1);
        }
    }, { passive: true });
}

/* TECLAS DEL TECLADO */

document.addEventListener("keydown", evento => {
    if (!modal || !modal.classList.contains("abierto")) return;

    if (evento.key === "Escape") {
        cerrarDetalle();
    }

    if (evento.key === "ArrowLeft") {
        cambiarImagen(-1);
    }

    if (evento.key === "ArrowRight") {
        cambiarImagen(1);
    }
});

/* CERRAR CON LA X O TOCANDO FUERA DE LA FICHA */

if (cerrarModal) {
    cerrarModal.addEventListener("click", cerrarDetalle);
}

if (modal) {
    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            cerrarDetalle();
        }
    });
}

/* CONSULTAR POR WHATSAPP */

if (detalleWhatsApp) {
    detalleWhatsApp.addEventListener("click", () => {
        if (!productoSeleccionado || !talleSeleccionado) return;

        const precioMensaje =
            productoSeleccionado.precio == null
                ? "Quisiera consultar el precio"
                : `Precio publicado: ${formatoPrecio(
                    productoSeleccionado.precio
                )}`;

const mensaje =
    `¡Hola, La Popular! Quisiera consultar por la camiseta ` +
    `"${productoSeleccionado.nombre}" en talle ${talleSeleccionado}, ` +
    `¿está disponible?`;
        const url =
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
                mensaje
            )}`;

        window.open(url, "_blank", "noopener,noreferrer");
    });
}

/* BÚSQUEDA Y FILTROS */

const buscador = document.getElementById("searchInput");
let categoriaActiva = "todos";

function actualizarCatalogo() {
    const texto = buscador
        ? buscador.value.trim().toLocaleLowerCase("es")
        : "";

    const filtradas = camisetas.filter(producto => {
        const coincideTexto =
            producto.nombre.toLocaleLowerCase("es").includes(texto);

        const coincideCategoria =
            categoriaActiva === "todos" ||
            producto.categoria === categoriaActiva;

        return coincideTexto && coincideCategoria;
    });

    const shortsFiltrados = shorts.filter(producto =>
        producto.nombre.toLocaleLowerCase("es").includes(texto)
    );

    mostrarProductos(filtradas);
    mostrarShorts(shortsFiltrados);
}

if (buscador) {
    buscador.addEventListener("input", actualizarCatalogo);
}

document.querySelectorAll(".categorias button").forEach(boton => {
    boton.addEventListener("click", () => {
        document.querySelectorAll(".categorias button").forEach(btn => {
            btn.classList.remove("active");
        });

        boton.classList.add("active");
        categoriaActiva = boton.dataset.filter || "todos";

        actualizarCatalogo();
    });
});

/* BOTÓN VOLVER ARRIBA */

const topBtn = document.getElementById("topBtn");

function actualizarBotonArriba() {
    if (!topBtn) return;

    topBtn.classList.toggle(
        "visible",
        window.scrollY > 500
    );
}

window.addEventListener(
    "scroll",
    actualizarBotonArriba,
    { passive: true }
);

if (topBtn) {
    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* INICIAR CATÁLOGO */

actualizarCatalogo();
actualizarBotonArriba();
