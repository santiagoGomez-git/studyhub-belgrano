class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.categoriaActual = 'todos';
        this.rolActual = 'estudiante';

        this.iniciarApp();
        this.vista.bindNavegacion(this.manejarNavegacion.bind(this));
    }

    iniciarApp() {
        const cantidad = this.modelo.obtenerCantidadApuntes();
        const categorias = this.modelo.obtenerCategorias();
        const materias = this.modelo.obtenerMaterias().map(materia => ({
            ...materia,
            cantidadApuntes: this.modelo.obtenerApuntesPorCategoria(materia.id).length
        }));

        this.actualizarVistaApuntes();
        this.actualizarVistaCalendario();

        this.vista.actualizarContadorApuntes(cantidad);
        this.vista.renderizarFiltros(categorias);
        this.vista.renderizarMaterias(materias);

        this.vista.bindFiltros(this.manejarFiltro.bind(this));
        this.vista.bindAgregarEvento(this.manejarNuevoEvento.bind(this));
        this.vista.bindCambioRol(this.manejarCambioRol.bind(this));
        this.vista.actualizarRolVisual(this.rolActual);

        this.vista.bindRespaldo(
            this.manejarExportarJSON.bind(this),
            this.manejarExportarCSV.bind(this),
            this.manejarImportarArchivo.bind(this)
        );
    }

    manejarCambioRol(nuevoRol) {
        this.rolActual = nuevoRol;
        this.vista.actualizarRolVisual(nuevoRol);

        this.vista.mostrarNotificacion(
            `Perfil cambiado a: ${nuevoRol === 'profesor' ? 'Profesor / Admin' : 'Alumno'}`
        );
    }

    actualizarVistaApuntes() {
        const apuntes = this.modelo.obtenerApuntesPorCategoria(this.categoriaActual);
        const favoritos = this.modelo.obtenerFavoritos();

        this.vista.renderizarApuntes(apuntes, favoritos);
        this.vista.bindFavoritos(this.manejarFavorito.bind(this));
        this.vista.bindDescargarApunte(this.manejarDescargarApunte.bind(this));
    }

    actualizarVistaCalendario() {
        const eventos = this.modelo.obtenerEventos();

        this.vista.renderizarCalendario(eventos);
        this.vista.renderizarAlertas(eventos);
        this.vista.bindEliminarEvento(this.manejarEliminarEvento.bind(this));
    }

    manejarNavegacion(idPantalla) {
        this.vista.cambiarPantalla(idPantalla);
    }

    manejarFiltro(categoriaId) {
        this.categoriaActual = categoriaId;
        this.actualizarVistaApuntes();
    }

    manejarFavorito(id) {
        this.modelo.toggleFavorito(id);
        this.actualizarVistaApuntes();
    }

    manejarDescargarApunte(id) {
        const apunte = this.modelo.obtenerApuntePorId(id);
        if (!apunte) return;

        const contenido =
            `STUDYHUB BELGRANO - FICHA DE APUNTE\n` +
            `====================================\n` +
            `Materia: ${apunte.badge}\n` +
            `Título: ${apunte.titulo}\n` +
            `Docente: ${apunte.profesor}\n\n` +
            `Resumen:\n${apunte.resumen}\n`;

        const slug = apunte.titulo.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        this.vista.descargarArchivo(
            contenido,
            `${slug}.txt`,
            'text/plain;charset=utf-8;'
        );

        this.vista.mostrarNotificacion(`Descargando: ${apunte.titulo}`);
    }

    manejarNuevoEvento(datosEvento) {
        this.modelo.agregarEvento(datosEvento);
        this.actualizarVistaCalendario();
        this.vista.mostrarNotificacion('Evento guardado en el calendario.');
    }

    manejarEliminarEvento(id) {
        this.modelo.eliminarEvento(id);
        this.actualizarVistaCalendario();
        this.vista.mostrarNotificacion('Evento eliminado.');
    }

    manejarExportarJSON() {
        const json = this.modelo.exportarJSON();
        const fecha = new Date().toISOString().slice(0, 10);

        this.vista.descargarArchivo(
            json,
            `studyhub-backup-${fecha}.json`,
            'application/json'
        );

        this.vista.mostrarNotificacion('Respaldo JSON descargado.');
    }

    manejarExportarCSV() {
        const csv = this.modelo.exportarCSV();
        const fecha = new Date().toISOString().slice(0, 10);

        this.vista.descargarArchivo(
            csv,
            `studyhub-eventos-${fecha}.csv`,
            'text/csv;charset=utf-8;'
        );

        this.vista.mostrarNotificacion('Eventos exportados en CSV.');
    }

    manejarImportarArchivo(nombreArchivo, contenido) {
        try {
            const nombreLower = nombreArchivo.toLowerCase();

            if (nombreLower.endsWith('.json')) {
                this.modelo.importarJSON(contenido);
            } else if (nombreLower.endsWith('.csv')) {
                this.modelo.importarCSV(contenido);
            } else {
                this.vista.mostrarNotificacion(
                    'Formato no soportado. Subí un archivo .json o .csv',
                    'error'
                );
                return;
            }

            this.actualizarVistaApuntes();
            this.actualizarVistaCalendario();

            this.vista.mostrarNotificacion(
                '¡Datos importados y sincronizados correctamente!'
            );
        } catch (error) {
            this.vista.mostrarNotificacion(
                'Error al importar: ' + error.message,
                'error'
            );
        }
    }
}