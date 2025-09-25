# Kaluconstruye - Plataforma Inmobiliaria SaaS

Este documento describe la arquitectura, funcionalidades y la hoja de ruta para la evolución del sitio web de Kaluconstruye hacia una plataforma personalizable (SaaS) para inmobiliarias.

---

## 1. Estado Actual del Proyecto (Sitio Estático)

La versión inicial es un sitio web moderno, rápido y responsivo construido con un stack tecnológico de frontend. Los datos de las propiedades y el contenido estaban inicialmente "hardcodeados" (escritos directamente en el código).

### Tecnologías Utilizadas

-   **Frontend:** React con TypeScript.
-   **Maquetación y Estilos:** Tailwind CSS.
-   **Enrutamiento:** React Router DOM.
-   **Herramienta de Construcción:** Vite.

### Funcionalidades Implementadas

-   [x] **Página de Inicio:** Con secciones de propiedades destacadas, servicios y testimonios.
-   [x] **Catálogo de Propiedades:** Con un sistema de filtros avanzado.
-   [x] **Página de Detalles de Propiedad:** Vista completa con galería de imágenes e información detallada.
-   [x] **Páginas Estáticas:** "Sobre Nosotros", "Servicios", "Blog", "Contacto".
-   [x] **Formulario de Contacto Funcional:** Integrado con un Webhook.
-   [x] **Página de Políticas de Privacidad.**
-   [x] **Integración de Chatbot.**
-   [x] **Diseño 100% Responsivo.**

---

## 2. Visión a Futuro: Plataforma CMS/SaaS

El objetivo es transformar el sitio en una plataforma donde un administrador (el agente inmobiliario) pueda gestionar todo el contenido dinámicamente sin tocar el código.

### Funcionalidades del Panel de Administración

-   **Gestión de Propiedades:** Añadir, editar, eliminar y destacar propiedades.
-   **Personalización del Sitio:** Cambiar el logo, los colores principales, la información de contacto y las redes sociales.
-   **Gestión de Contenido:** Editar el contenido de la página "Políticas de Privacidad" y otras secciones.
-   **Control de Menú:** Ocultar o mostrar secciones del menú de navegación.

---

## 3. Hoja de Ruta Técnica

El desarrollo se dividirá en fases para una implementación ordenada.

### ✅ Fase 1: Construcción del Backend y Base de Datos (Completada)

El objetivo de esta fase fue crear el "cerebro" de la aplicación que almacenará y servirá todos los datos.

-   **Tareas Realizadas:**
    -   `[x]` **Diseño del Esquema de la Base de Datos (Prisma):** Se definieron los modelos para `User`, `Property`, `SiteSettings` y `PrivacyPolicy`.
    -   `[x]` **Configuración del Servidor (Node.js/Express):** Se inicializó el servidor y se conectó a la base de datos.
    -   `[x]` **Implementar Autenticación (JWT):** Crear la lógica de login que genera un token seguro.
    -   `[x]` **Crear API de Contenido (Endpoints GET):** Endpoints públicos para obtener propiedades, configuración y políticas.
    -   `[x]` **Crear Script de Inicialización (Seed):** Para poblar la base de datos con datos iniciales.

-   **Nota:** Para simplificar el entorno de desarrollo, se ha configurado la base de datos para usar **SQLite**.

### ✅ Fase 2: Construcción del Frontend del Panel de Administración (Completada)

En esta fase, construimos la interfaz que el administrador usará para gestionar el sitio.

-   **Tareas Realizadas:**
    -   `[x]` **Crear la ruta y la página de Login (`/admin/login`).**
    -   `[x]` **Diseñar el layout base para el Panel de Administración (Dashboard).**
    -   `[x]` **Implementar un gestor de estado para la autenticación (Context API).**
    -   `[x]` **Crear rutas protegidas que requieran autenticación.**
    -   `[x]` **Conectar el Login con la API de autenticación del Backend.**
    -   `[x]` **Construir el Módulo de Gestión de Propiedades (CRUD).**
    -   `[x]` **Construir el Módulo de Configuración del Sitio.**
    -   `[x]` **Construir el Editor de Políticas de Privacidad.**

### ✅ Fase 3: Conexión del Sitio Público con el Backend (Completada)

El último paso es hacer que el sitio web que ven los clientes obtenga toda su información desde la API en lugar de los archivos estáticos.

-   **Tareas Realizadas:**
    -   `[x]` **Refactorizar las páginas (`HomePage`, `PropertiesPage`, etc.) para que hagan `fetch` de los datos desde la API.**
    -   `[x]` **Eliminar el archivo `mockData.ts` y todas sus dependencias.**
    -   `[x]` **Asegurar que el diseño se adapte dinámicamente a los datos del backend (logo, colores, etc.).**

---

###  Fase 4: Gestión Avanzada de Contenido (Planificada)

Esta fase se centra en dar control total sobre el contenido de las páginas principales desde el panel de administración.

-   **Tareas Planificadas:**
    -   **[x] Core Backend:**
        -   **[ x] Base de Datos:** Ampliar `prisma/schema.prisma` con modelos para `SiteConfiguration` (clave-valor), `TeamMember`, `Service`, y `BlogPost` para almacenar el nuevo contenido dinámico.
        -   **[x ] API de Contenido:** Extender `backend/routes/content.ts` con endpoints CRUD para gestionar las nuevas configuraciones y contenidos.
    -   **[ x] Panel de Administración (Frontend):**
        -   **[x] Configuración General:**
            -   **[x] Gestión del Menú:** Añadir interruptores para mostrar/ocultar elementos de la navegación principal.
            -   **[x] Personalización de Estilos:** Selectores para colores, fuentes y control de animaciones.
        -   **[x] Gestión de Página de Inicio:** Crear un formulario para editar el título, subtítulo y la imagen/video de fondo.
        -   [x] Gestión de Página "Sobre Nosotros":
            -   [x] Formularios para editar Misión, Visión, Historia.
            -   [x] Formularios para cambiar imágenes de la página.
            -   [x] Interfaz CRUD para los miembros del equipo.
        -   **[x] Gestión de Propiedades:** Asegurar que las imágenes se visualicen correctamente en el admin y en la página pública


        -  **[x] Personalización del Sitio: Asegurar que el logo se visualice correctamente en el admin y en la página pública.
        -   [x] Gestión de Página "Servicios":** Interfaz CRUD para gestionar los servicios ofrecidos.
        -   **[x] Gestión de "Blog":*Interfaz CRUD completa para escribir, editar y eliminar posts, incluyendo un editor de texto enriquecido.
        -   [x] Gestión de Página "Contacto": Formularios para editar datos de contacto, URL del webhook y campos del formulario.
