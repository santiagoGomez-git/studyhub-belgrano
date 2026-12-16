# StudyHub Belgrano

Aplicación web responsiva y multiplataforma desarrollada como **Single Page Application (SPA)** bajo arquitectura **MVC (Modelo-Vista-Controlador)** del lado del cliente, para centralizar apuntes académicos, gestionar eventos en un calendario y consultar alertas por proximidad de fechas.

> **Institución:** IES N.º 9-008 "Manuel Belgrano" (Sede Godoy Cruz, Mendoza)  
> **Carrera:** Tecnicatura Superior en Desarrollo de Software  
> **Espacio Curricular:** Arquitectura y Diseño de Interfaces (3.º 1.ª — Ciclo 2026)  
> **Docente:** Lic. Juan Caballero Gallar  
> **Integrantes:** Santiago Gómez, Gastón Villaro y Juan Matthews

---

## Enlaces del Proyecto

* **Sitio en vivo (GitHub Pages):** https://santiagogomez-git.github.io/studyhub-belgrano/
* **Repositorio:** https://github.com/santiagoGomez-git/studyhub-belgrano

---

## Funcionalidades Principales

* **Dashboard de Inicio:** Muestra el resumen de apuntes disponibles, acceso rápido a las secciones y un panel de **Próximos Eventos** con cálculo automático de días restantes y semáforo de urgencia visual.
* **Repositorio de Apuntes:** Filtrado por categorías (*Todos*, *Favoritos*, *Interfaces*, *Base de Datos*, *Inglés*), marcado de favoritos persistente y descarga de fichas de resumen en formato `.txt`.
* **Calendario Académico (CRUD):** Creación y eliminación de eventos con adaptación visual según el perfil activo (**Alumno** para eventos personales o **Profesor / Admin** para parciales oficiales).
* **Respaldo y Portabilidad de Datos:** Exportación e importación de datos en **JSON** (eventos y favoritos) y **CSV** (con compatibilidad UTF-8 para planillas y tolerancia a delimitadores `,` y `;`), evitando la pérdida de información al cambiar de navegador o dispositivo.
* **Notificaciones Toast y Accesibilidad:** Avisos no bloqueantes (`role="status"`, `aria-live="polite"`), etiquetas `aria-label` y `aria-pressed`, íconos decorativos con `aria-hidden="true"` y navegación por teclado.

---

## Arquitectura y Stack Tecnológico

* **Arquitectura:** Patrón **MVC** en el cliente (`Vanilla JavaScript ES6+`) con persistencia local mediante `localStorage`.
  * `js/modelo.js`: Gestión de datos, reglas de negocio, favoritos, eventos y serialización/deserialización JSON y CSV.
  * `js/vista.js`: Renderizado del DOM, estados visuales, notificaciones *toast*, accesibilidad y captura de eventos de usuario.
  * `js/controlador.js`: Coordinación del flujo entre `Modelo` y `Vista` sin manipulación directa del DOM.
  * `js/app.js`: Inicialización de la aplicación.
* **Estilos y Diseño:** HTML5 semántico, **Tailwind CSS** (vía CDN) con enfoque **Mobile First** y *breakpoints* adaptativos (`md:`, `xl:`), tipografía **Inter** y **Material Symbols**.

---

## Ejecución Local

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/santiagoGomez-git/studyhub-belgrano.git](https://github.com/santiagoGomez-git/studyhub-belgrano.git)
