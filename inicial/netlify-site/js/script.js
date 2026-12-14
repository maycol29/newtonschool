document.addEventListener("DOMContentLoaded", function () {

    const botonesMenu = document.querySelectorAll(".menu a");
    const rutaActual = window.location.pathname;

    botonesMenu.forEach(function (boton) {

        // Primero todos quedan desactivados
        boton.classList.remove("activo");

        const rutaBoton = new URL(boton.href).pathname;

        // Activa solamente el botón de la página actual
        if (rutaBoton === rutaActual) {
            boton.classList.add("activo");
        }

    });

});

document.addEventListener("DOMContentLoaded", function () {
    const galeriaGrid = document.querySelector(".galeria-grid");
    if (galeriaGrid && (window.location.pathname === "/" || window.location.pathname.endsWith("/index.html"))) {
        const albumesNuevos = [
            { carpeta: "10_Olimpiadas_y_deportes", nombre: "Olimpiadas y deportes", categoria: "deportes", etiqueta: "DEPORTES", fotos: Array.from({ length: 34 }, (_, indice) => indice + 1) },
            { carpeta: "11_Aprendizaje_y_actividades_recreativas", nombre: "Aprendizaje y actividades recreativas", categoria: "actividades", etiqueta: "ACTIVIDADES", fotos: [...Array.from({ length: 19 }, (_, indice) => indice + 35), ...Array.from({ length: 16 }, (_, indice) => indice + 55)] },
            { carpeta: "11_Paseos_y_actividades_fuera_del_colegio", nombre: "Paseos y actividades fuera del colegio", categoria: "actividades", etiqueta: "ACTIVIDADES", fotos: Array.from({ length: 6 }, (_, indice) => indice + 150) },
            { carpeta: "12_Juegos_y_dinamicas", nombre: "Juegos y dinamicas", categoria: "actividades", etiqueta: "ACTIVIDADES", fotos: Array.from({ length: 14 }, (_, indice) => indice + 71) },
            { carpeta: "13_Family_Day_y_actividades_familiares", nombre: "Family Day y actividades familiares", categoria: "familia", etiqueta: "FAMILIA", fotos: Array.from({ length: 14 }, (_, indice) => indice + 85) },
            { carpeta: "14_Danzas_y_presentaciones_artisticas", nombre: "Danzas y presentaciones artisticas", categoria: "musica", etiqueta: "MUSICA", fotos: [...Array.from({ length: 12 }, (_, indice) => indice + 119), 137, 138, 141, 142, 146, 147] },
            { carpeta: "15_Salud_y_cuidado_dental", nombre: "Salud y cuidado dental", categoria: "actividades", etiqueta: "ACTIVIDADES", fotos: [131, 156] },
            { carpeta: "16_Deportes_y_equipos_escolares", nombre: "Deportes y equipos escolares", categoria: "deportes", etiqueta: "DEPORTES", fotos: [143, 144, 145] },
            { carpeta: "17_Exposiciones_y_proyectos_escolares", nombre: "Exposiciones y proyectos escolares", categoria: "actividades", etiqueta: "ACTIVIDADES", fotos: [...Array.from({ length: 5 }, (_, indice) => indice + 132), 139, 140] },
            { carpeta: "18_Desfiles_y_formacion_civica", nombre: "Desfiles y formacion civica", categoria: "festividades", etiqueta: "FESTIVIDADES", fotos: Array.from({ length: 20 }, (_, indice) => indice + 99) }
        ];
        const tarjetasNuevas = document.createDocumentFragment();

        albumesNuevos.forEach(function (album) {
            album.fotos.forEach(function (numero) {
                const numeroTexto = String(numero).padStart(3, "0");
                const rutaFoto = `/galeriafotos/${album.carpeta}/Foto_${numeroTexto}.${numero === 153 ? "jpg" : "png"}`;
                const tarjeta = document.createElement("a");
                tarjeta.className = "galeria-tarjeta galeria-foto";
                tarjeta.href = rutaFoto;
                tarjeta.dataset.tipo = "foto";
                tarjeta.dataset.categoria = album.categoria;
                tarjeta.dataset.carpeta = album.carpeta;

                const imagen = document.createElement("img");
                imagen.src = rutaFoto;
                imagen.alt = `Foto ${numeroTexto} del album ${album.nombre}`;
                imagen.loading = "lazy";

                const caption = document.createElement("span");
                caption.className = "galeria-caption";
                const etiqueta = document.createElement("span");
                etiqueta.textContent = album.etiqueta;
                caption.append(etiqueta, `${album.nombre} - ${numeroTexto}`);
                tarjeta.append(imagen, caption);
                tarjetasNuevas.append(tarjeta);
            });
        });

        galeriaGrid.append(tarjetasNuevas);
    }

    const tarjetas = document.querySelectorAll(".galeria-tarjeta");
    const botonCargarMas = document.querySelector(".galeria-cargar-mas");
    const botonCargarMenos = document.querySelector(".galeria-cargar-menos");
    const filtros = document.querySelectorAll(".galeria-filtros .galeria-filtro[data-filtro]");
    const lightbox = document.getElementById("galeriaLightbox");
    const contenidoLightbox = lightbox && lightbox.querySelector(".galeria-lightbox-contenido");
    const imagenLightbox = lightbox && lightbox.querySelector(".galeria-lightbox-imagen");
    const videoLightbox = lightbox && lightbox.querySelector(".galeria-lightbox-video");
    const videoLocalLightbox = lightbox && lightbox.querySelector(".galeria-lightbox-video-local");
    const cerrarLightbox = lightbox && lightbox.querySelector(".galeria-lightbox-cerrar");
    let tarjetaEnfocada = null;
    let limiteVisible = 9;
    let categoriaActual = "todo";
    let carpetaActual = null;

    tarjetas.forEach(function (tarjeta) {
        const ruta = new URL(tarjeta.href, window.location.href).pathname;
        const partesRuta = ruta.split("/");
        const indiceGaleriaFotos = partesRuta.indexOf("galeriafotos");
        const nombreCarpeta = indiceGaleriaFotos >= 0 ? partesRuta[indiceGaleriaFotos + 1] : "";
        const coincidencia = nombreCarpeta.match(/^(\d{2})_(.+)$/);
        if (coincidencia) {
            if (!tarjeta.dataset.carpeta) {
                tarjeta.dataset.carpeta = nombreCarpeta;
            }
        }
    });

    const botonesCarpetas = document.querySelectorAll(".galeria-filtro-carpeta");
    const botonMostrarMasCarpetas = document.querySelector(".galeria-carpetas-mas");
    const botonMostrarMenosCarpetas = document.querySelector(".galeria-carpetas-menos");
    const filtrosExtra = document.querySelectorAll(".galeria-filtro-extra");
    const botonMostrarMasFiltros = document.querySelector(".galeria-filtros-mas");
    const botonMostrarMenosFiltros = document.querySelector(".galeria-filtros-menos");
    const contenedorFiltros = document.querySelector(".galeria-filtros");
    const grupoMostrarFiltros = document.querySelector(".galeria-filtro-mas-grupo");
    let mostrarTodasCarpetas = false;

    const iconosFiltros = {
        todo: "fa-solid fa-table-cells-large",
        actividades: "fa-solid fa-calendar-days",
        deportes: "fa-solid fa-futbol",
        reconocimientos: "fa-solid fa-trophy",
        familia: "fa-solid fa-users",
        festividades: "fa-solid fa-champagne-glasses",
        musica: "fa-solid fa-music",
        disfraces: "fa-solid fa-masks-theater",
        videos: "fa-solid fa-play"
    };

    const iconosCarpetas = {
        "01": "fa-solid fa-person-running",
        "02": "fa-solid fa-medal",
        "03": "fa-solid fa-award",
        "04": "fa-solid fa-users",
        "05": "fa-solid fa-champagne-glasses",
        "06": "fa-solid fa-scissors",
        "07": "fa-solid fa-drum",
        "08": "fa-solid fa-masks-theater",
        "09": "fa-solid fa-users-gear",
        "10": "fa-solid fa-medal",
        "11": "fa-solid fa-location-dot",
        "12": "fa-solid fa-gamepad",
        "13": "fa-solid fa-heart",
        "14": "fa-solid fa-person",
        "15": "fa-solid fa-tooth",
        "16": "fa-solid fa-people-group",
        "17": "fa-solid fa-flask",
        "18": "fa-solid fa-flag"
    };

    document.querySelectorAll(".galeria-filtro").forEach(function (boton) {
        if (boton.querySelector(".galeria-filtro-icono")) {
            return;
        }

        let claseIcono = iconosFiltros[boton.dataset.filtro] || iconosCarpetas[boton.dataset.carpeta];
        if (boton.classList.contains("galeria-filtros-mas")) {
            claseIcono = "fa-solid fa-chevron-down";
        } else if (boton.classList.contains("galeria-filtros-menos")) {
            claseIcono = "fa-solid fa-chevron-up";
        }
        if (!claseIcono) {
            return;
        }

        const icono = document.createElement("i");
        icono.className = "galeria-filtro-icono " + claseIcono;
        icono.setAttribute("aria-hidden", "true");
        boton.prepend(icono);
    });

    function actualizarBotonesCarpetas() {
        if (contenedorFiltros && grupoMostrarFiltros && botonMostrarMenosFiltros) {
            if (mostrarTodasCarpetas) {
                contenedorFiltros.appendChild(botonMostrarMenosFiltros);
            } else {
                grupoMostrarFiltros.appendChild(botonMostrarMenosFiltros);
            }
        }
        if (filtrosExtra.length) {
            filtrosExtra.forEach(function (boton) {
                boton.hidden = !mostrarTodasCarpetas;
            });
        } else {
            botonesCarpetas.forEach(function (boton, indice) {
                boton.hidden = !mostrarTodasCarpetas && indice >= 7;
            });
        }
        if (botonMostrarMasCarpetas) {
            botonMostrarMasCarpetas.hidden = mostrarTodasCarpetas || botonesCarpetas.length <= 7;
        }
        if (botonMostrarMenosCarpetas) {
            botonMostrarMenosCarpetas.hidden = !mostrarTodasCarpetas;
        }
        if (botonMostrarMasFiltros) {
            botonMostrarMasFiltros.hidden = mostrarTodasCarpetas;
        }
        if (botonMostrarMenosFiltros) {
            botonMostrarMenosFiltros.hidden = !mostrarTodasCarpetas;
        }
    }

    actualizarBotonesCarpetas();

    if (botonMostrarMasCarpetas) {
        botonMostrarMasCarpetas.addEventListener("click", function () {
            mostrarTodasCarpetas = true;
            actualizarBotonesCarpetas();
        });
    }

    if (botonMostrarMenosCarpetas) {
        botonMostrarMenosCarpetas.addEventListener("click", function () {
            mostrarTodasCarpetas = false;
            const indiceCarpetaActiva = Array.from(botonesCarpetas).findIndex(function (boton) {
                return boton.dataset.carpeta === carpetaActual;
            });
            if (indiceCarpetaActiva >= 7) {
                carpetaActual = null;
                categoriaActual = "todo";
                filtros.forEach(function (filtro) {
                    const activo = filtro.dataset.filtro === "todo";
                    filtro.classList.toggle("activo", activo);
                    filtro.setAttribute("aria-pressed", String(activo));
                });
                botonesCarpetas.forEach(function (boton) {
                    boton.classList.remove("activo");
                    boton.setAttribute("aria-pressed", "false");
                });
            }
            actualizarBotonesCarpetas();
            actualizarGaleria();
        });
    }

    if (botonMostrarMasFiltros) {
        botonMostrarMasFiltros.addEventListener("click", function () {
            mostrarTodasCarpetas = true;
            actualizarBotonesCarpetas();
        });
    }

    if (botonMostrarMenosFiltros) {
        botonMostrarMenosFiltros.addEventListener("click", function () {
            const indiceCarpetaActiva = Array.from(botonesCarpetas).findIndex(function (boton) {
                return boton.dataset.carpeta === carpetaActual;
            });
            const hayFiltroExtraActivo = Array.from(filtrosExtra).some(function (boton) {
                return boton.classList.contains("activo");
            });
            if (hayFiltroExtraActivo || (!filtrosExtra.length && indiceCarpetaActiva >= 7)) {
                carpetaActual = null;
                categoriaActual = "todo";
                filtros.forEach(function (filtro) {
                    const activo = filtro.dataset.filtro === "todo";
                    filtro.classList.toggle("activo", activo);
                    filtro.setAttribute("aria-pressed", String(activo));
                });
                botonesCarpetas.forEach(function (boton) {
                    boton.classList.remove("activo");
                    boton.setAttribute("aria-pressed", "false");
                });
            }
            mostrarTodasCarpetas = false;
            actualizarBotonesCarpetas();
            actualizarGaleria();
        });
    }

    document.querySelectorAll(".galeria-miniatura-video").forEach(function (video) {
        video.addEventListener("loadedmetadata", function () {
            if (Number.isFinite(video.duration) && video.duration > 0) {
                video.currentTime = Math.min(1.5, video.duration / 10);
            }
        }, { once: true });
    });

    function actualizarGaleria() {
        const coincidentes = Array.from(tarjetas).filter(function (tarjeta) {
            if (carpetaActual) {
                return typeof tarjeta.dataset.carpeta === "string"
                    && tarjeta.dataset.carpeta.startsWith(carpetaActual + "_");
            }
            return categoriaActual === "todo" || tarjeta.dataset.categoria === categoriaActual;
        });

        tarjetas.forEach(function (tarjeta) {
            const indice = coincidentes.indexOf(tarjeta);
            tarjeta.hidden = indice === -1 || indice >= limiteVisible;
        });

        if (botonCargarMas) {
            botonCargarMas.hidden = coincidentes.length <= limiteVisible;
        }
        if (botonCargarMenos) {
            botonCargarMenos.hidden = limiteVisible <= 9;
        }
    }

    function cerrarImagen() {
        if (!lightbox || !imagenLightbox || !videoLightbox || !videoLocalLightbox) {
            return;
        }

        lightbox.classList.remove("abierto");
        lightbox.setAttribute("aria-hidden", "true");
        imagenLightbox.removeAttribute("src");
        videoLightbox.removeAttribute("src");
        videoLocalLightbox.pause();
        videoLocalLightbox.removeAttribute("src");
        videoLocalLightbox.load();
        document.body.style.overflow = "";

        if (tarjetaEnfocada) {
            tarjetaEnfocada.focus();
        }
    }

    tarjetas.forEach(function (tarjeta) {
        tarjeta.addEventListener("click", function (evento) {
            if (!lightbox || !contenidoLightbox || !imagenLightbox || !videoLightbox || !videoLocalLightbox) {
                return;
            }

            evento.preventDefault();
            tarjetaEnfocada = tarjeta;
            if (tarjeta.classList.contains("galeria-video")) {
                const urlVideo = new URL(tarjeta.dataset.videoSrc || tarjeta.href, window.location.href);
                if (/\.(mp4|webm|ogg)$/i.test(urlVideo.pathname)) {
                    imagenLightbox.removeAttribute("src");
                    imagenLightbox.hidden = true;
                    videoLightbox.removeAttribute("src");
                    videoLightbox.hidden = true;
                    videoLocalLightbox.src = urlVideo.href;
                    videoLocalLightbox.hidden = false;
                    contenidoLightbox.setAttribute("aria-label", "Video ampliado");
                } else {
                    const idVideo = urlVideo.hostname.endsWith("youtu.be")
                        ? urlVideo.pathname.slice(1)
                        : urlVideo.searchParams.get("v") || urlVideo.pathname.match(/\/(?:shorts|embed)\/([^/?]+)/)?.[1];

                    if (urlVideo.hostname.includes("youtube.com") && idVideo) {
                        urlVideo.pathname = "/embed/" + idVideo;
                        urlVideo.search = "";
                        urlVideo.searchParams.set("autoplay", "1");
                        urlVideo.searchParams.set("rel", "0");
                    } else if (urlVideo.hostname.includes("youtube.com") && urlVideo.pathname.startsWith("/@")) {
                        const nombreCanal = urlVideo.pathname.slice(2);
                        urlVideo.pathname = "/embed";
                        urlVideo.search = "";
                        urlVideo.searchParams.set("listType", "user_uploads");
                        urlVideo.searchParams.set("list", nombreCanal);
                        urlVideo.searchParams.set("autoplay", "1");
                    }

                    imagenLightbox.removeAttribute("src");
                    videoLightbox.src = urlVideo.href;
                    videoLightbox.hidden = false;
                    videoLocalLightbox.pause();
                    videoLocalLightbox.removeAttribute("src");
                    videoLocalLightbox.hidden = true;
                    imagenLightbox.hidden = true;
                    contenidoLightbox.setAttribute("aria-label", "Video ampliado");
                }
            } else {
                videoLightbox.removeAttribute("src");
                videoLightbox.hidden = true;
                videoLocalLightbox.pause();
                videoLocalLightbox.removeAttribute("src");
                videoLocalLightbox.hidden = true;
                imagenLightbox.hidden = false;
                imagenLightbox.src = tarjeta.querySelector("img").src;
                imagenLightbox.alt = tarjeta.querySelector("img").alt;
                contenidoLightbox.setAttribute("aria-label", "Imagen ampliada");
            }

            lightbox.classList.add("abierto");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
            cerrarLightbox.focus();
        });
    });

    if (lightbox && cerrarLightbox && imagenLightbox && videoLightbox && videoLocalLightbox) {
        cerrarLightbox.addEventListener("click", cerrarImagen);

        lightbox.addEventListener("click", function (evento) {
            if (evento.target === lightbox) {
                cerrarImagen();
            }
        });

        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && lightbox.classList.contains("abierto")) {
                cerrarImagen();
            }
        });
    }

    if (botonCargarMas) {
        botonCargarMas.addEventListener("click", function () {
            limiteVisible += 9;
            actualizarGaleria();
        });
    }

    if (botonCargarMenos) {
        botonCargarMenos.addEventListener("click", function () {
            limiteVisible = 9;
            actualizarGaleria();
            document.querySelector(".galeria").scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }

    botonesCarpetas.forEach(function (boton) {
        boton.addEventListener("click", function () {
            carpetaActual = boton.dataset.carpeta;
            limiteVisible = 9;
            filtros.forEach(function (filtro) {
                filtro.classList.remove("activo");
                filtro.setAttribute("aria-pressed", "false");
            });
            botonesCarpetas.forEach(function (otroBoton) {
                const activo = otroBoton === boton;
                otroBoton.classList.toggle("activo", activo);
                otroBoton.setAttribute("aria-pressed", String(activo));
            });
            actualizarGaleria();
        });
    });

    filtros.forEach(function (filtro) {
        filtro.addEventListener("click", function () {
            categoriaActual = filtro.dataset.filtro;
            carpetaActual = null;
            limiteVisible = 9;

            filtros.forEach(function (boton) {
                const activo = boton === filtro;
                boton.classList.toggle("activo", activo);
                boton.setAttribute("aria-pressed", String(activo));
            });
            botonesCarpetas.forEach(function (boton) {
                boton.classList.remove("activo");
                boton.setAttribute("aria-pressed", "false");
            });

            actualizarGaleria();
        });
    });

    actualizarGaleria();
});

// =========================
// CARRUSEL FORMACIÓN INTEGRAL
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const pista = document.getElementById("carruselPista");
    const anterior = document.getElementById("anterior");
    const siguiente = document.getElementById("siguiente");
    const puntos = document.querySelectorAll(".punto");

    if (!pista || !anterior || !siguiente) {
        return;
    }

    let posicion = 0;

    const totalImagenes = pista.children.length;

    function imagenesVisibles() {

        if (window.innerWidth <= 650) {
            return 1;
        }

        if (window.innerWidth <= 900) {
            return 2;
        }

        return 3;
    }


    function actualizarCarrusel() {

        const visible = imagenesVisibles();

        const item = pista.querySelector(".carrusel-item");

        const ancho = item.offsetWidth + 22;

        const maximo = Math.max(
            0,
            totalImagenes - visible
        );

        if (posicion > maximo) {
            posicion = maximo;
        }

        pista.style.transform =
            `translateX(-${posicion * ancho}px)`;


        puntos.forEach(function (punto) {
            punto.classList.remove("activo");
        });

        if (puntos[posicion]) {
            puntos[posicion].classList.add("activo");
        }
    }


    siguiente.addEventListener("click", function () {

        const maximo = Math.max(
            0,
            totalImagenes - imagenesVisibles()
        );

        if (posicion < maximo) {
            posicion++;
        } else {
            posicion = 0;
        }

        actualizarCarrusel();
    });


    anterior.addEventListener("click", function () {

        const maximo = Math.max(
            0,
            totalImagenes - imagenesVisibles()
        );

        if (posicion > 0) {
            posicion--;
        } else {
            posicion = maximo;
        }

        actualizarCarrusel();
    });


    puntos.forEach(function (punto, indice) {

        punto.addEventListener("click", function () {

            posicion = indice;

            actualizarCarrusel();

        });

    });


    window.addEventListener(
        "resize",
        actualizarCarrusel
    );


    actualizarCarrusel();

});

 // =========================
 // BANNER CARRUSEL
 // =========================

 document.addEventListener("DOMContentLoaded", function () {

     const slides = document.querySelectorAll(".banner-slide");

     const anterior =
         document.getElementById("bannerAnterior");

     const siguiente =
         document.getElementById("bannerSiguiente");

     if (!slides.length || !anterior || !siguiente) {
         return;
     }

     let actual = 0;

     function mostrarBanner(numero) {

         slides.forEach(function (slide) {
             slide.classList.remove("activo");
         });

         slides[numero].classList.add("activo");
     }


     siguiente.addEventListener("click", function () {

         actual++;

         if (actual >= slides.length) {
             actual = 0;
         }

         mostrarBanner(actual);
     });


     anterior.addEventListener("click", function () {

         actual--;

         if (actual < 0) {
             actual = slides.length - 1;
         }

         mostrarBanner(actual);
     });


     // CAMBIA AUTOMÁTICAMENTE CADA 5 SEGUNDOS

     setInterval(function () {

         actual++;

         if (actual >= slides.length) {
             actual = 0;
         }

         mostrarBanner(actual);

     }, 5000);

 });

 document.addEventListener("DOMContentLoaded", function () {

     const header = document.querySelector(".header");

     if (!header) {
         return;
     }

     function actualizarHeader() {
         header.classList.toggle("scrolled", window.scrollY > 50);
     }

     window.addEventListener("scroll", actualizarHeader);

     // Por si la página se recarga ya con scroll hecho
     actualizarHeader();

 });
