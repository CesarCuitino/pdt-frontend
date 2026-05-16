# Procesamiento de Datos en Terreno FrontEnd

Autor: [César Cuitiño](https://www.linkedin.com/in/cesarcuitino/)

> **Para reclutadores y visitantes:** Este repositorio se publica como parte de mi portafolio profesional para evidenciar mis competencias en desarrollo frontend. El proyecto es una aplicación web desarrollada para la gestión y procesamiento de datos recopilados en terreno, incluyendo autenticación, manejo de estado global, consumo de APIs REST y soporte offline mediante PWA. La arquitectura sigue los principios de **Domain-Driven Design (DDD)**, **Clean Architecture** y **Arquitectura Hexagonal (Ports & Adapters)**: cada módulo de negocio (`auth`, `hallazgo`, `ruta`, `user`, etc.) está organizado en capas `domain` / `application` / `infrastructure`, con interfaces de repositorio como puertos y múltiples implementaciones como adaptadores (API REST, IndexedDB, fakes para testing). El stack principal incluye **React**, **TypeScript**, **Zustand**, **React Router** y **Vite**, entre otras tecnologías detalladas más abajo.

URL de desarrollo: 

- [https://pdt-frontend.pages.dev](https://pdt-frontend.pages.dev) (10-10-2024)
- [https://pdt-frontend-m4.pages.dev](https://pdt-frontend-m4.pages.dev) (15-11-2024)

## 1. Requerimientos

- [Node.js 20+](https://nodejs.org/en/download)
- [OSRM](https://project-osrm.org/)

## 2. Instalación rápida

```sh
# clonar el proyecto
git clone https://github.com/CesarCuitino/pdt-frontend

# entrar al directorio del proyecto
cd pdt-frontend

# instalar dependencias
npm install

# ejecutar
npm run dev
```

## 3. Framework y Biblioteca Principal

- **React**
  - **Descripción**: Biblioteca de JavaScript para la construcción de interfaces de usuario interactivas y reutilizables.
  - **Propósito**: Facilitar el desarrollo de componentes que gestionen su propio estado y se integren de manera eficiente en la interfaz.
- **TypeScript**
  - **Descripción**: Superset de JavaScript que añade tipado estático.
  - **Propósito**: Mejorar la calidad del código y la mantenibilidad al proporcionar verificación de tipos en tiempo de compilación, reduciendo errores comunes en el desarrollo.

## 4. Gestión de Rutas

- **React Router**
  - **Descripción**: Biblioteca para la gestión de rutas en aplicaciones React.
  - **Propósito**: Proveer una navegación fluida entre diferentes vistas y componentes de la aplicación, permitiendo una experiencia de usuario de una sola página (SPA).

## 5. Manejo del Estado

- **Zustand**
  - **Descripción**: Biblioteca ligera para la gestión del estado global de la aplicación.
  - **Propósito**: Proporcionar una solución simple y eficiente para manejar el estado de la aplicación, reduciendo la complejidad y el boilerplate en comparación con Redux.

## 6. Comunicación con APIs

- **Axios**
  - **Descripción**: Cliente HTTP basado en promesas que permite realizar solicitudes a servidores.
  - **Propósito**: Facilitar la interacción con APIs para obtener y enviar datos de manera eficiente.
- **JWT (JSON Web Token)**
  - **Descripción**: Estándar para la transmisión segura de información entre partes como un objeto JSON.
  - **Propósito**: Implementar mecanismos de autenticación y autorización en la aplicación, asegurando que solo los usuarios válidos accedan a recursos protegidos.

## 7. Interfaz de Usuario

- **Ant Design**
  - **Descripción**: Biblioteca de componentes de interfaz de usuario (UI) que ofrece un conjunto de elementos preconstruidos y estilizados.
  - **Propósito**: Proporcionar una base visual coherente y profesional para la aplicación, acelerando el desarrollo de la interfaz.
- **Styled Components**
  - **Descripción**: Biblioteca para el estilizado de componentes en React utilizando CSS-in-JS.
  - **Propósito**: Facilitar la creación de estilos dinámicos y encapsulados dentro de los componentes, mejorando la mantenibilidad del código CSS.

## 8. Mapas y Geolocalización

- **OpenStreetMap**
  - **Descripción**: Proyecto colaborativo para crear mapas libres y editables.
  - **Propósito**: Integrar funcionalidades de mapeo y geolocalización en la aplicación, permitiendo a los usuarios interactuar con mapas personalizados y obtener información geoespacial.
- **Leaflet**
  - **Descripción**: Biblioteca de JavaScript para mapas interactivos.
  - **Propósito**: Proporcionar una interfaz sencilla para trabajar con mapas de OpenStreetMap, facilitando la creación de visualizaciones geoespaciales.

## 9. Almacenamiento Offline

- **Dexie (IndexedDB)**
  - **Descripción**: Biblioteca para el manejo de IndexedDB, que permite almacenar datos estructurados en el navegador.
  - **Propósito**: Facilitar el almacenamiento y la recuperación de datos de manera eficiente, permitiendo el funcionamiento offline de la aplicación.
- **LocalStorage**
  - **Descripción**: API del navegador que permite almacenar pares clave-valor de manera persistente.
  - **Propósito**: Almacenar datos simples y configuraciones de usuario que deben persistir entre sesiones.

## 10. Herramientas de Desarrollo

- **Vite**
  - **Descripción**: Herramienta de desarrollo moderna que permite crear aplicaciones web de manera rápida y eficiente.
  - **Propósito**: Mejorar la experiencia del desarrollador con tiempos de arranque y recarga instantáneos, optimizando el flujo de trabajo.
- **Vite PWA**
  - **Descripción**: Plugin para Vite que permite convertir aplicaciones en Progressive Web Apps (PWA).
  - **Propósito**: Habilitar características como el trabajo offline, la instalación en dispositivos y la mejora del rendimiento.
- **Vitest**
  - **Descripción**: Framework de testing para JavaScript y TypeScript, diseñado para ser rápido y fácil de usar.
  - **Propósito**: Realizar testing unitarios y de integración, asegurando la calidad y la estabilidad del código a lo largo del ciclo de desarrollo.
- **ESLint y Prettier**
  - **Descripción**: Herramientas para la verificación de estilo y formato de código.
  - **Propósito**: Mantener la calidad del código y un estilo consistente a lo largo del proyecto, facilitando la colaboración entre desarrolladores.

## 11. Arquitectura del Software

- **Domain-Driven Design (DDD)**, **Clean Architecture** y **Arquitectura Hexagonal (Ports & Adapters)**

  - **Descripción**: El proyecto combina estos tres enfoques: DDD organiza el código en bounded contexts (módulos de negocio independientes); Clean Architecture establece la separación en capas `domain` / `application` / `infrastructure`; y la Arquitectura Hexagonal define interfaces de repositorio como puertos y múltiples implementaciones concretas como adaptadores (API REST, IndexedDB, fakes para testing).
  - **Propósito**: Facilitar la mantenibilidad, escalabilidad y testabilidad del código, desacoplando completamente la lógica de negocio de los detalles de infraestructura y permitiendo intercambiar implementaciones (por ejemplo, de API a IndexedDB al pasar a modo offline) sin modificar los casos de uso.

- **Estructura de Directorio**

La estructura de directorios sigue los principios de la Arquitectura Limpia aplicado a un proyecto de REACT con sus particularidades y está organizada para promover la separación de responsabilidades y la modularidad.

```tree
├── __tests__
├── adapters
├── assets
├── axios
├── data
├── hooks
├── mocks
├── modules
│   ├── auth
│   │   ├── application
│   │   ├── domain
│   │   └── infrastructure
│   ├── hallazgo
│   │   ├── application
│   │   ├── domain
│   │   └── infrastructure
│   ├── messages
│   │   ├── application
│   │   ├── domain
│   │   └── infrastructure
│   ├── pending-operation
│   │   └── domain
│   ├── ruta
│   │   ├── application
│   │   ├── domain
│   │   └── infrastructure
│   ├── ruta_record
│   │   ├── application
│   │   ├── domain
│   │   └── infrastructure
│   └── user
│       ├── application
│       ├── domain
│       └── infrastructure
├── presentation
│   ├── components
│   │   ├── drawers
│   │   ├── hallazgos
│   │   ├── messages
│   │   ├── rutas
│   │   ├── rutas_records
│   │   ├── statistics
│   │   └── users
│   ├── pages
│   │   ├── home
│   │   ├── login
│   │   ├── missing
│   │   ├── not-found
│   │   ├── recuperar-password
│   │   └── unauthorized
│   └── utils
├── services
├── shared
│   ├── types
│   └── utils
└── stores
```

A continuación, se detallan las partes más importantes:

### 📂__tests__

El directorio `__tests__` contiene los tests de integración de la aplicación.

### 📂assets

El directorio `assets` contiene los recursos estáticos de la aplicación, como imágenes, iconos y fuentes.

### 📂axios

El directorio `axios` contiene la configuración y los interceptores para las peticiones HTTP utilizando la biblioteca Axios. El archivo principal es `axios.ts`, que define la instancia de Axios y proporciona una interfaz `HttpClient` para realizar solicitudes HTTP de manera estandarizada. Este archivo contiene las siguientes características principales:

1. **Configuración de Axios**:
   - Se crea una instancia de Axios con una URL base definida en las variables de entorno.

2. **Interceptores**:
   - **Interceptor de solicitud**: Añade el token de acceso a las cabeceras de las solicitudes que lo requieren.
   - **Interceptor de respuesta**: Maneja errores de autenticación (401 o 403) intentando refrescar el token automáticamente.

3. **Manejo de errores**:
   - Utiliza `SnackbarUtilities` para mostrar mensajes de error al usuario.
   - Implementa la lógica para refrescar el token de acceso cuando expira.

4. **Interfaz HttpClient**:
   - Define métodos estandarizados para realizar solicitudes GET, POST, PUT y DELETE.
   - Proporciona tipado genérico para las respuestas, mejorando la seguridad de tipos.

5. **Integración con el estado de autenticación**:
   - Utiliza `useAuthStore` para acceder y actualizar los tokens de autenticación.

Esta implementación centraliza la lógica de las solicitudes HTTP, maneja automáticamente la autenticación y los errores, y proporciona una interfaz consistente para toda la aplicación. Esto facilita el mantenimiento y asegura un comportamiento coherente en todas las llamadas a la API.

### 📂data

El directorio data contiene la configuración y la lógica para el almacenamiento local de datos utilizando IndexedDB a través de la biblioteca Dexie.js.

- Extiende la clase Dexie para crear una base de datos IndexedDB personalizada.
- Define tablas para diferentes entidades: hallazgos, mensajes, usuarios, rutas, registros de rutas y operaciones pendientes.
- Utiliza tipado fuerte para asegurar la integridad de los datos.
- Carga datos de prueba desde archivos JSON para cada entidad (hallazgos, usuarios, rutas, mensajes, registros de rutas).
- Valida los datos antes de insertarlos utilizando funciones específicas para cada tipo de entidad.
- Importa tipos y funciones de validación desde los módulos de dominio correspondientes.
- Asegura que los datos cargados cumplan con la estructura esperada antes de insertarlos en la base de datos.

Este directorio es crucial para el funcionamiento offline de la aplicación, permitiendo el almacenamiento y acceso a datos cuando no hay conexión a internet disponible (sólo usuario terreno).

### 📂hooks

El directorio `hooks` contiene hooks personalizados de React para lógica reutilizable. Estos hooks proporcionan funcionalidades específicas que pueden ser utilizadas en múltiples componentes. Hooks disponibles:

- **useAuth**: Gestiona la lógica de autenticación del usuario.
- **useResponsive**: Proporciona información sobre el tamaño de la pantalla actual basado en breakpoints predefinidos.
- **useNetworkStatus**: Proporciona información sobre el estado de la conexión de red del dispositivo.

### 📂mocks

El directorio `mocks` contiene los mocks de las APIs externas para el desarrollo y testing de la aplicación.

### 📂modules

El directorio `modules` es el corazón de la aplicación y sigue los principios de **DDD**, **Clean Architecture** y **Arquitectura Hexagonal**. Cada módulo (`auth`, `hallazgo`, `ruta`, `ruta_record`, `user`, `messages`, `pending_operation`) representa un bounded context independiente y está dividido en tres capas principales:

1. **Domain**: 
   - Contiene las entidades y reglas de negocio centrales.
   - Define interfaces para repositorios y servicios.
   - Es independiente de cualquier framework o tecnología externa.

2. **Application**:
   - Implementa los casos de uso de la aplicación.
   - Orquesta el flujo de datos entre las entidades y las interfaces externas.
   - Depende del dominio, pero no de la infraestructura.

3. **Infrastructure**:
   - Proporciona implementaciones concretas de las interfaces definidas en el dominio.
   - Maneja la interacción con bases de datos, APIs externas, y otros servicios.
   - Es la capa más externa y puede depender de frameworks y bibliotecas.

Esta estructura permite una clara separación de responsabilidades y facilita el testing y el mantenimiento del código.

### 📂presentation

El directorio `presentation` contiene los componentes de la interfaz de usuario y las páginas de la aplicación. Esta capa se encarga de la presentación visual y la interacción con el usuario. Está organizada de la siguiente manera:

#### components
Contiene componentes reutilizables de la interfaz de usuario o _User Interface_ (UI).

- **drawers**: Componentes de los _Drawers_ para mostrar información.
- **hallazgos**: Componentes para la UI de hallazgos.
- **messages**: Componentes para la UI de mensajes.
- **rutas**: Componentes para la UI de rutas (usuario administrador).
- **rutas_records**: Componentes para la UI de rutas (usuario terreno).
- **statistics**: Componentes para la UI de estadísticas.
- **users**: Componentes para la UI de usuarios.

#### pages
Contiene las páginas principales de la aplicación.

- **home**: Página principal de la aplicación, varía según el rol del usuario.
- **login**: Página de inicio de sesión.
- **missing**: Página para rutas no encontradas.
- **not-found**: Página de error 404.
- **recuperar-password**: Página para recuperación de contraseña.
- **unauthorized**: Página para accesos no autorizados.

#### utils
Utilidades específicas para la capa de presentación.

### 📂services

El directorio `services` contiene la configuración y creación de los servicios principales de la aplicación. Estos servicios actúan como una capa de abstracción entre los módulos de la aplicación y sus implementaciones concretas. Los servicios incluidos son:

- **HallazgoService**: Gestiona las operaciones relacionadas con los hallazgos.
- **AuthService**: Maneja la autenticación de usuarios.
- **UserService**: Administra las operaciones relacionadas con los usuarios.
- **RutaService**: Gestiona las operaciones relacionadas con las rutas.
- **MessageService**: Maneja las operaciones de mensajería.
- **RutaRecordService**: Administra los registros de rutas.

Cada servicio se crea utilizando una función _Factory_ (por ejemplo, `createAuthService`) que recibe como parámetro el repositorio correspondiente. Esto permite una fácil sustitución de las implementaciones de los repositorios, facilitando el testing y la flexibilidad en el desarrollo. Esta implementación permitirá intercambiar entre el uso de una API cuando el usuario terreno esté online, al uso de IndexedDB cuando esté offline.

⚠️ Es importante notar que los servicios están configurados para usar implementaciones _fake_ o de testing, dado que los servicios desde el Backend no están disponibles.

La estructura de estos servicios sigue los principios de la Arquitectura Limpia, separando claramente las capas de aplicación e infraestructura, y permitiendo una fácil adaptación a diferentes fuentes de datos o APIs en el futuro.

### 📂shared

Incluye tipos y utilidades compartidas en toda la aplicación.

### 📂stores

El directorio `stores` contiene la lógica de gestión del estado global de la aplicación utilizando Zustand. Los principales stores son:

**drawer.store.ts**

Este store maneja el estado de los diferentes _drawers_ en la aplicación.

- Gestiona el estado de apertura/cierre de varios _drawers_ (hallazgos, mensajes, rutas, usuarios, estadísticas).
- Maneja el estado de la barra de búsqueda.
- Controla el estado de los componentes (hallazgos, rutas, mensajes, usuarios, estadísticas).

**count.store.ts**

Este store maneja los contadores para diferentes entidades en la aplicación.

- Mantiene contadores para hallazgos, rutas y mensajes.
- Proporciona acciones para actualizar estos contadores.

**auth.store.ts**

Este store maneja el estado de autenticación del usuario.

- Gestiona el estado del usuario autenticado.
- Maneja los tokens de acceso y refresco.
- Proporciona métodos para inicializar el usuario autenticado, establecer tokens y limpiar la autenticación.

**map.store.ts**

Este store maneja el estado relacionado con el mapa y y los hallazgos (_markers_).

- Gestiona las referencias a los _markers_ del mapa.
- Controla qué _markers_ son arrastrables.
- Proporciona métodos para habilitar/deshabilitar el arrastre de _markers_ y abrir popups.

Estos stores utilizan Zustand para proporcionar un estado global fácilmente accesible y modificable en toda la aplicación. Cada store se enfoca en un aspecto específico de la aplicación (interfaz de usuario, autenticación, mapa), lo que ayuda a mantener una separación clara de responsabilidades y facilita el mantenimiento del código.
