class Modelo {
    constructor() {
        this.apuntes = [
            { id: 1, categoria: 'interfaces', badge: 'Interfaces', titulo: 'Patrones de Diseño UI y UX Móvil', profesor: 'Prof. M. Belgrano', color: 'blue', resumen: 'Guía práctica sobre Mobile First, Ley de Fitts, Ley de Hick y patrones de navegación táctil.' },
            { id: 2, categoria: 'bd', badge: 'Base de Datos', titulo: 'Normalización y Reglas de Negocio', profesor: 'Ing. G. Villaro', color: 'emerald', resumen: 'Formas normales (1FN, 2FN, 3FN), integridad referencial y modelado entidad-relación.' },
            { id: 3, categoria: 'ingles', badge: 'Inglés', titulo: 'Technical English for SysAdmins', profesor: 'Lic. J. Gómez', color: 'amber', resumen: 'Vocabulario técnico para documentación de arquitectura, APIs y despliegue en servidores.' },
            { id: 4, categoria: 'interfaces', badge: 'Interfaces', titulo: 'Heurísticas de Nielsen y WCAG', profesor: 'Prof. M. Belgrano', color: 'blue', resumen: 'Las 10 heurísticas de usabilidad y pautas de accesibilidad web (contraste, ARIA y semántica).' },
            { id: 5, categoria: 'bd', badge: 'Base de Datos', titulo: 'Consultas SQL Avanzadas', profesor: 'Ing. G. Villaro', color: 'emerald', resumen: 'Joins complejos, subconsultas, índices y optimización de rendimiento en motores relacionales.' },
            { id: 6, categoria: 'ingles', badge: 'Inglés', titulo: 'Tech Vocabulary Glossary', profesor: 'Lic. J. Gómez', color: 'amber', resumen: 'Glosario bilingüe de términos clave en ingeniería de software y metodologías ágiles.' }
        ];

        this.categorias = [
            { id: 'todos', label: 'Todos' },
            { id: 'favoritos', label: '⭐ Favoritos' },
            { id: 'interfaces', label: 'Interfaces' },
            { id: 'bd', label: 'Base de Datos' },
            { id: 'ingles', label: 'Inglés' }
        ];

        this.materias = [
            {
                id: 'interfaces',
                nombre: 'Arquitectura y Diseño de Interfaces',
                docente: 'Prof. M. Belgrano',
                descripcion: 'Diseño de interfaces, experiencia de usuario, accesibilidad y patrones de interacción.',
                color: 'blue'
            },
            {
                id: 'bd',
                nombre: 'Base de Datos',
                docente: 'Ing. G. Villaro',
                descripcion: 'Modelado de datos, normalización, consultas SQL e integridad de la información.',
                color: 'emerald'
            },
            {
                id: 'ingles',
                nombre: 'Inglés Técnico',
                docente: 'Lic. J. Gómez',
                descripcion: 'Vocabulario y comprensión de documentación técnica en inglés.',
                color: 'amber'
            }
        ];

        // Persistencia en LocalStorage con fechas vigentes para la mesa de examen
        const eventosGuardados = JSON.parse(localStorage.getItem('studyhub_eventos'));

        if (eventosGuardados && eventosGuardados.length > 0) {
            this.eventos = eventosGuardados;
        } else {
            this.eventos = [
                { id: 1, fecha: '2026-12-04', mesStr: 'Dic', dia: '04', tipo: 'Final', materia: 'Arq. y Diseño de Interfaces', detalle: 'Defensa Oral Final - Mesa 1', color: 'red' },
                { id: 2, fecha: '2026-12-15', mesStr: 'Dic', dia: '15', tipo: 'Final', materia: 'Base de Datos II', detalle: 'Examen Final Regular - Aula 3', color: 'amber' }
            ];
            localStorage.setItem('studyhub_eventos', JSON.stringify(this.eventos));
        }

        this.favoritos = JSON.parse(localStorage.getItem('studyhub_favoritos')) || [];
    }

    obtenerTodosLosApuntes() {
        return this.apuntes;
    }

    obtenerApuntePorId(id) {
        return this.apuntes.find(apunte => apunte.id === id);
    }

    obtenerApuntesPorCategoria(categoria) {
        if (categoria === 'todos') return this.apuntes;
        if (categoria === 'favoritos') {
            return this.apuntes.filter(apunte => this.favoritos.includes(apunte.id));
        }
        return this.apuntes.filter(apunte => apunte.categoria === categoria);
    }

    obtenerCantidadApuntes() {
        return this.apuntes.length;
    }

    obtenerCategorias() {
        return this.categorias;
    }

    obtenerMaterias() {
        return this.materias;
    }

    obtenerMateriaPorId(id) {
        return this.materias.find(materia => materia.id === id);
    }

    obtenerEventos() {
        return this.eventos;
    }

    obtenerFavoritos() {
        return this.favoritos;
    }

    toggleFavorito(id) {
        const index = this.favoritos.indexOf(id);

        if (index === -1) {
            this.favoritos.push(id);
        } else {
            this.favoritos.splice(index, 1);
        }

        localStorage.setItem('studyhub_favoritos', JSON.stringify(this.favoritos));
    }

    agregarEvento(nuevoEvento) {
        nuevoEvento.id = Date.now();
        this.eventos.push(nuevoEvento);
        localStorage.setItem('studyhub_eventos', JSON.stringify(this.eventos));
    }

    eliminarEvento(id) {
        this.eventos = this.eventos.filter(evento => evento.id !== id);
        localStorage.setItem('studyhub_eventos', JSON.stringify(this.eventos));
    }

    // EXPORTAR DATOS (JSON y CSV)
    exportarJSON() {
        const respaldo = {
            app: 'StudyHub Belgrano',
            version: '1.0',
            fechaExportacion: new Date().toISOString(),
            eventos: this.eventos,
            favoritos: this.favoritos
        };

        return JSON.stringify(respaldo, null, 2);
    }

    exportarCSV() {
        const encabezados = ['id', 'fecha', 'mesStr', 'dia', 'tipo', 'materia', 'detalle', 'color'];
        const filas = this.eventos.map(evento =>
            encabezados
                .map(campo => `"${String(evento[campo] || '').replace(/"/g, '""')}"`)
                .join(',')
        );

        // Incluye BOM UTF-8 para compatibilidad directa con Microsoft Excel
        return '\uFEFF' + [encabezados.join(','), ...filas].join('\n');
    }

    // IMPORTAR DATOS (JSON y CSV)
    importarJSON(contenidoTexto) {
        const datos = JSON.parse(contenidoTexto);

        if (!Array.isArray(datos.eventos)) {
            throw new Error('El archivo JSON no contiene una lista válida de eventos.');
        }

        this.eventos = datos.eventos;
        this.favoritos = Array.isArray(datos.favoritos) ? datos.favoritos : [];

        localStorage.setItem('studyhub_eventos', JSON.stringify(this.eventos));
        localStorage.setItem('studyhub_favoritos', JSON.stringify(this.favoritos));
    }

    importarCSV(contenidoTexto) {
        const textoLimpio = contenidoTexto.replace(/^\uFEFF/, '').trim();
        const lineas = textoLimpio.split(/\r?\n/);

        if (lineas.length < 2) {
            throw new Error('El archivo CSV está vacío o no tiene registros.');
        }

        const delimitador = lineas[0].includes(';') ? ';' : ',';
        const nuevosEventos = [];

        for (let i = 1; i < lineas.length; i++) {
            if (!lineas[i].trim()) continue;

            const columnas = this._parsearLineaCSV(lineas[i], delimitador);
            if (columnas.length < 6) continue;

            nuevosEventos.push({
                id: Number(columnas[0]) || Date.now() + i,
                fecha: columnas[1] || '2026-12-01',
                mesStr: columnas[2] || 'Dic',
                dia: (columnas[3] || '01').padStart(2, '0'),
                tipo: columnas[4] || 'Personal',
                materia: columnas[5],
                detalle: columnas[6] || 'Importado desde CSV',
                color: ['red', 'amber', 'emerald', 'blue'].includes(columnas[7])
                    ? columnas[7]
                    : 'blue'
            });
        }

        if (nuevosEventos.length === 0) {
            throw new Error('No se encontraron eventos válidos en el CSV.');
        }

        this.eventos = nuevosEventos;
        localStorage.setItem('studyhub_eventos', JSON.stringify(this.eventos));
    }

    _parsearLineaCSV(linea, delimitador) {
        const resultado = [];
        let actual = '';
        let enComillas = false;

        for (let i = 0; i < linea.length; i++) {
            const caracter = linea[i];

            if (caracter === '"') {
                if (enComillas && linea[i + 1] === '"') {
                    actual += '"';
                    i++;
                } else {
                    enComillas = !enComillas;
                }
            } else if (caracter === delimitador && !enComillas) {
                resultado.push(actual.trim());
                actual = '';
            } else {
                actual += caracter;
            }
        }

        resultado.push(actual.trim());
        return resultado;
    }
}