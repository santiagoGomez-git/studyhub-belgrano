class Vista {
    constructor() {
        this.pantallas = {
            'pantalla-home': document.getElementById('pantalla-home'),
            'pantalla-apuntes': document.getElementById('pantalla-apuntes'),
            'pantalla-materias': document.getElementById('pantalla-materias'),
            'pantalla-calendario': document.getElementById('pantalla-calendario')
        };

        this.botonesNav = document.querySelectorAll('.nav-btn, .nav-trigger');
        this.contenedorApuntes = document.getElementById('contenedor-apuntes');
        this.contadorApuntes = document.getElementById('contador-apuntes');
        this.contenedorFiltros = document.getElementById('contenedor-filtros');
        this.contenedorCalendario = document.getElementById('contenedor-calendario');
        this.contenedorMaterias = document.getElementById('contenedor-materias');
        this.toastEl = document.getElementById('toast-notificacion');
        this.selectorRol = document.getElementById('selector-rol-global');
        this.btnSubmitEvento = document.getElementById('btn-submit-evento');

        // Mapeo explícito de clases Tailwind para evitar problemas de compilación dinámica
        this.estilosColor = {
            blue: {
                badge: 'bg-blue-50 text-blue-700',
                pill: 'bg-blue-100 text-blue-700',
                hover: 'hover:bg-blue-50 hover:text-blue-600'
            },
            emerald: {
                badge: 'bg-emerald-50 text-emerald-700',
                pill: 'bg-emerald-100 text-emerald-700',
                hover: 'hover:bg-emerald-50 hover:text-emerald-600'
            },
            amber: {
                badge: 'bg-amber-50 text-amber-700',
                pill: 'bg-amber-100 text-amber-700',
                hover: 'hover:bg-amber-50 hover:text-amber-600'
            },
            red: {
                badge: 'bg-red-50 text-red-700',
                pill: 'bg-red-100 text-red-700',
                hover: 'hover:bg-red-50 hover:text-red-600'
            }
        };
    }

    mostrarNotificacion(mensaje, tipo = 'exito') {
        if (!this.toastEl) return;

        this.toastEl.textContent = mensaje;
        this.toastEl.className =
            'fixed top-4 right-4 md:top-20 md:right-8 z-50 max-w-sm px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all ' +
            (tipo === 'error'
                ? 'bg-red-50 text-red-800 border-red-200'
                : 'bg-slate-900 text-white border-slate-700');

        this.toastEl.classList.remove('hidden');

        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => {
            this.toastEl.classList.add('hidden');
        }, 3500);
    }

    actualizarRolVisual(rol) {
        if (!this.btnSubmitEvento) return;

        if (rol === 'profesor') {
            this.btnSubmitEvento.textContent = 'Publicar Parcial Oficial';
            this.btnSubmitEvento.classList.remove('bg-blue-600', 'hover:bg-blue-700');
            this.btnSubmitEvento.classList.add('bg-red-600', 'hover:bg-red-700');
        } else {
            this.btnSubmitEvento.textContent = 'Guardar Evento Personal';
            this.btnSubmitEvento.classList.remove('bg-red-600', 'hover:bg-red-700');
            this.btnSubmitEvento.classList.add('bg-blue-600', 'hover:bg-blue-700');
        }
    }

    cambiarPantalla(idDestino) {
        Object.values(this.pantallas).forEach(pantalla => {
            pantalla.classList.add('hidden');
        });

        this.pantallas[idDestino].classList.remove('hidden');

        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('text-blue-600');
            btn.classList.add('text-slate-500');

            if (btn.dataset.target === idDestino) {
                btn.classList.add('text-blue-600');
                btn.classList.remove('text-slate-500');
            }
        });

        window.scrollTo(0, 0);
    }

    renderizarApuntes(apuntes, favoritos = []) {
        if (apuntes.length === 0) {
            this.contenedorApuntes.innerHTML =
                '<p class="text-sm text-slate-500 italic col-span-full">No hay apuntes en esta categoría todavía.</p>';
            return;
        }

        this.contenedorApuntes.innerHTML = apuntes.map(apunte => {
            const esFav = favoritos.includes(apunte.id);
            const iconRelleno = esFav
                ? 'font-variation-settings: "FILL" 1;'
                : 'font-variation-settings: "FILL" 0;';
            const colorBtn = esFav
                ? 'text-amber-600 bg-amber-50'
                : 'text-slate-500 bg-slate-50 hover:bg-slate-100';
            const labelFav = esFav
                ? `Quitar ${apunte.titulo} de favoritos`
                : `Guardar ${apunte.titulo} en favoritos`;
            const estilo = this.estilosColor[apunte.color] || this.estilosColor.blue;

            return `
                <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between gap-4">
                    <div class="space-y-1 min-w-0 flex-1">
                        <span class="inline-block px-2 py-0.5 ${estilo.badge} text-[10px] font-bold uppercase rounded tracking-wide">
                            ${apunte.badge}
                        </span>
                        <h3 class="font-semibold text-sm text-slate-800 line-clamp-1">${apunte.titulo}</h3>
                        <p class="text-xs text-slate-500 flex items-center gap-1">
                            <span class="material-symbols-outlined text-sm" aria-hidden="true">person</span>
                            ${apunte.profesor}
                        </p>
                    </div>
                    <div class="flex gap-2">
                        <button
                            data-id="${apunte.id}"
                            aria-label="${labelFav}"
                            aria-pressed="${esFav}"
                            class="btn-favorito p-2.5 rounded-xl transition-all border border-slate-100 flex-shrink-0 ${colorBtn}"
                            style="${iconRelleno}">
                            <span class="material-symbols-outlined text-xl" aria-hidden="true">bookmark</span>
                        </button>
                        <button
                            data-id="${apunte.id}"
                            aria-label="Descargar ficha de ${apunte.titulo}"
                            class="btn-descargar-apunte p-2.5 bg-slate-50 text-slate-700 ${estilo.hover} rounded-xl transition-all border border-slate-100 flex-shrink-0">
                            <span class="material-symbols-outlined text-xl" aria-hidden="true">download</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    actualizarContadorApuntes(cantidad) {
        this.contadorApuntes.textContent = cantidad;
    }

    renderizarFiltros(categorias) {
        this.contenedorFiltros.innerHTML = categorias.map((cat, index) => `
            <button
                data-id="${cat.id}"
                class="btn-filtro px-4 py-1.5 ${
                    index === 0
                        ? 'bg-blue-600 text-white shadow-sm font-semibold'
                        : 'bg-white text-slate-600 border border-slate-200 font-medium hover:bg-slate-50'
                } text-xs rounded-full whitespace-nowrap snap-inner transition-all">
                ${cat.label}
            </button>
        `).join('');
    }

    renderizarMaterias(materias) {
        if (!this.contenedorMaterias) return;

        this.contenedorMaterias.innerHTML = materias.map(materia => {
            const estilo = this.estilosColor[materia.color] || this.estilosColor.blue;

            return `
                <article class="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 md:p-6 space-y-4">
                    <span class="inline-flex items-center justify-center w-11 h-11 rounded-xl ${estilo.badge}">
                        <span class="material-symbols-outlined" aria-hidden="true">menu_book</span>
                    </span>

                    <div>
                        <h2 class="text-lg font-bold text-slate-900">${materia.nombre}</h2>
                        <p class="text-sm text-slate-500 mt-1">${materia.docente}</p>
                        <p class="text-sm text-slate-600 mt-3">${materia.descripcion}</p>
                    </div>

                    <p class="text-xs font-semibold text-slate-500">
                        ${materia.cantidadApuntes ?? 0} apuntes disponibles
                    </p>
                </article>
            `;
        }).join('');
    }

    renderizarCalendario(eventos) {
        this.contenedorCalendario.innerHTML = eventos.map(evento => {
            const estilo = this.estilosColor[evento.color] || this.estilosColor.blue;

            return `
                <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4 md:p-6 relative group">
                    <button
                        data-id="${evento.id}"
                        aria-label="Eliminar evento ${evento.materia}"
                        class="btn-eliminar-evento absolute top-4 right-4 text-slate-400 hover:text-red-600 opacity-70 md:opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all">
                        <span class="material-symbols-outlined" aria-hidden="true">delete</span>
                    </button>
                    <div class="flex gap-4">
                        <div class="text-center min-w-[60px]">
                            <p class="text-xs md:text-sm text-slate-500 uppercase">${evento.mesStr}</p>
                            <p class="text-3xl md:text-5xl font-bold text-slate-900">${evento.dia}</p>
                        </div>
                        <div class="flex-1 pr-6">
                            <span class="inline-block ${estilo.pill} text-[10px] md:text-xs font-bold uppercase px-2 py-1 rounded-full mb-2">
                                ${evento.tipo}
                            </span>
                            <h3 class="font-semibold text-slate-900 md:text-lg">${evento.materia}</h3>
                            <p class="mt-1 text-xs md:text-sm text-slate-600">${evento.detalle}</p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderizarAlertas(eventos) {
        const contenedor = document.getElementById('contenedor-alertas');
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const eventosFuturos = eventos
            .filter(evento => new Date(evento.fecha + 'T12:00:00') >= hoy)
            .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
            .slice(0, 3);

        if (eventosFuturos.length === 0) {
            contenedor.innerHTML =
                '<p class="text-sm md:text-base text-slate-500 italic p-2">No hay eventos próximos.</p>';
            return;
        }

        const estilosAlerta = {
            red: {
                box: 'bg-red-50 border-red-500 hover:bg-red-100',
                text: 'text-red-700',
                badge: 'bg-red-200 text-red-800'
            },
            amber: {
                box: 'bg-amber-50 border-amber-500 hover:bg-amber-100',
                text: 'text-amber-700',
                badge: 'bg-amber-200 text-amber-800'
            },
            blue: {
                box: 'bg-blue-50 border-blue-500 hover:bg-blue-100',
                text: 'text-blue-700',
                badge: 'bg-blue-200 text-blue-800'
            }
        };

        contenedor.innerHTML = eventosFuturos.map(proximo => {
            const fechaProximo = new Date(proximo.fecha + 'T12:00:00');
            const diasRestantes = Math.ceil(
                (fechaProximo - hoy) / (1000 * 60 * 60 * 24)
            );

            let color = 'blue';
            if (diasRestantes <= 7) color = 'red';
            else if (diasRestantes <= 21) color = 'amber';

            const estilo = estilosAlerta[color];
            const textoDias = diasRestantes === 0
                ? 'Hoy'
                : `Faltan ${diasRestantes} días`;

            return `
                <div class="p-3 md:p-4 ${estilo.box} border-l-4 rounded-r-xl mb-3 last:mb-0 shadow-sm transition-all">
                    <p class="text-xs md:text-sm ${estilo.text} font-bold uppercase tracking-wider flex justify-between items-center">
                        <span>${textoDias} (${proximo.dia} ${proximo.mesStr})</span>
                        <span class="text-[10px] ${estilo.badge} px-2 py-0.5 rounded-full">${proximo.tipo}</span>
                    </p>
                    <p class="text-sm md:text-lg font-semibold text-slate-800 mt-1 line-clamp-1">
                        ${proximo.materia}
                    </p>
                </div>
            `;
        }).join('');
    }

    bindCambioRol(handler) {
        if (!this.selectorRol) return;

        this.selectorRol.addEventListener('change', event => {
            handler(event.target.value);
        });
    }

    bindNavegacion(handler) {
        this.botonesNav.forEach(boton => {
            boton.addEventListener('click', event => {
                const idDestino = event.currentTarget.dataset.target;
                if (idDestino) handler(idDestino);
            });

            boton.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    const idDestino = event.currentTarget.dataset.target;
                    if (idDestino) {
                        event.preventDefault();
                        handler(idDestino);
                    }
                }
            });
        });
    }

    bindFiltros(handler) {
        const botonesFiltro = document.querySelectorAll('.btn-filtro');

        botonesFiltro.forEach(boton => {
            boton.addEventListener('click', event => {
                botonesFiltro.forEach(btn => {
                    btn.classList.remove(
                        'bg-blue-600',
                        'text-white',
                        'shadow-sm',
                        'font-semibold'
                    );
                    btn.classList.add(
                        'bg-white',
                        'text-slate-600',
                        'border',
                        'border-slate-200',
                        'font-medium',
                        'hover:bg-slate-50'
                    );
                });

                const btnActivo = event.currentTarget;
                btnActivo.classList.remove(
                    'bg-white',
                    'text-slate-600',
                    'border',
                    'border-slate-200',
                    'font-medium',
                    'hover:bg-slate-50'
                );
                btnActivo.classList.add(
                    'bg-blue-600',
                    'text-white',
                    'shadow-sm',
                    'font-semibold'
                );

                handler(btnActivo.dataset.id);
            });
        });
    }

    bindFavoritos(handler) {
        document.querySelectorAll('.btn-favorito').forEach(boton => {
            boton.addEventListener('click', event => {
                handler(parseInt(event.currentTarget.dataset.id));
            });
        });
    }

    bindDescargarApunte(handler) {
        document.querySelectorAll('.btn-descargar-apunte').forEach(boton => {
            boton.addEventListener('click', event => {
                handler(parseInt(event.currentTarget.dataset.id));
            });
        });
    }

    bindAgregarEvento(handler) {
        const form = document.getElementById('form-evento');

        form.addEventListener('submit', event => {
            event.preventDefault();

            const materia = document.getElementById('input-materia').value.trim();
            const fechaInput = document.getElementById('input-fecha').value;
            const rol = this.selectorRol ? this.selectorRol.value : 'estudiante';

            const fechaObj = new Date(fechaInput + 'T12:00:00');
            const meses = [
                'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
                'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
            ];

            const tipo = rol === 'profesor' ? 'Parcial' : 'Personal';
            const color = rol === 'profesor' ? 'red' : 'blue';
            const detalle = rol === 'profesor'
                ? 'Publicado por el Profesor'
                : 'Agregado por el Estudiante';

            handler({
                fecha: fechaInput,
                materia,
                dia: fechaObj.getDate().toString().padStart(2, '0'),
                mesStr: meses[fechaObj.getMonth()],
                tipo,
                color,
                detalle
            });

            form.reset();
        });
    }

    bindEliminarEvento(handler) {
        document.querySelectorAll('.btn-eliminar-evento').forEach(boton => {
            boton.addEventListener('click', event => {
                handler(parseInt(event.currentTarget.dataset.id));
            });
        });
    }

    descargarArchivo(contenido, nombreArchivo, tipoMime) {
        const blob = new Blob([contenido], { type: tipoMime });
        const url = URL.createObjectURL(blob);
        const enlace = document.createElement('a');

        enlace.href = url;
        enlace.download = nombreArchivo;
        document.body.appendChild(enlace);
        enlace.click();
        document.body.removeChild(enlace);
        URL.revokeObjectURL(url);
    }

    bindRespaldo(onExportarJSON, onExportarCSV, onImportarArchivo) {
        const btnJson = document.getElementById('btn-exportar-json');
        const btnCsv = document.getElementById('btn-exportar-csv');
        const inputArchivo = document.getElementById('input-importar-archivo');

        if (btnJson) btnJson.addEventListener('click', onExportarJSON);
        if (btnCsv) btnCsv.addEventListener('click', onExportarCSV);

        if (inputArchivo) {
            inputArchivo.addEventListener('change', event => {
                const archivo = event.target.files[0];
                if (!archivo) return;

                const lector = new FileReader();

                lector.onload = eventoLectura => {
                    onImportarArchivo(archivo.name, eventoLectura.target.result);
                    inputArchivo.value = '';
                };

                lector.readAsText(archivo, 'UTF-8');
            });
        }
    }
}