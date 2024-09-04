# Procesamiento de Datos en Terreno FrontEnd

Esta documentación está en desarrollo y es susceptible a cambios.

## 1. Requerimientos

- [Node.js 20+](https://nodejs.org/en/download)

## 2. Instalación rápida

```sh
# clonar el proyecto
git clone https://github.com/axioma/pdt-frontend.git

# entrar al directorio del proyecto
cd pdt-frontend

# instalar dependencias
npm install

# ejecutar
npm run dev
```

## 3 Framework y Biblioteca Principal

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

- **React Redux**
  - **Descripción**: Biblioteca para la gestión del estado global de la aplicación.
  - **Propósito**: Centralizar el estado de la aplicación y facilitar la comunicación entre componentes a través de un flujo de datos predecible.
- **Redux Toolkit**
  - **Descripción**: Conjunto de herramientas para simplificar el uso de Redux.
  - **Propósito**: Reducir la complejidad del código y mejorar la eficiencia en la creación de slices y reducers, facilitando la configuración.
- **React Query**
  - **Descripción**: Biblioteca para la gestión de datos asincrónicos en aplicaciones React.
  - **Propósito**: Simplificar la obtención, almacenamiento en caché y sincronización de datos desde APIs, mejorando la experiencia del usuario al reducir la carga de datos innecesarios.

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
  - **Descripción**: Framework de pruebas para JavaScript y TypeScript, diseñado para ser rápido y fácil de usar.
  - **Propósito**: Realizar pruebas unitarias y de integración, asegurando la calidad y la estabilidad del código a lo largo del ciclo de desarrollo.
- **ESLint y Prettier**
  - **Descripción**: Herramientas para la verificación de estilo y formato de código.
  - **Propósito**: Mantener la calidad del código y un estilo consistente a lo largo del proyecto, facilitando la colaboración entre desarrolladores.

## 11. Arquitectura del Software

- **Arquitectura Limpia**

  - **Descripción**: Conjunto de principios y patrones de diseño de software que promueven la separación de preocupaciones y la independencia de las capas de la aplicación.
  - **Propósito**: Facilitar la mantenibilidad, escalabilidad y testabilidad del código, permitiendo una evolución más sencilla de la aplicación a lo largo del tiempo.

- **Estructura de Directorio**

```tree
├── __tests__
├── application
│   ├── hooks
│   └── store
│       └── slices
├── assets
├── infrastructure
│   ├── adapters
│   └── store
│       └── seed
├── mocks
├── modules
│   ├── markers
│   │   └── domain
│   ├── pending-operations
│   │   └── domain
│   └── users
│       ├── application
│       │   ├── get
│       │   ├── get-all
│       │   └── login
│       ├── domain
│       └── infrastructure
├── presentation
│   ├── components
│   ├── context
│   └── pages
│       ├── home
│       ├── login
│       ├── missing
│       ├── not-found
│       ├── recuperar-password
│       ├── unauthorized
│       └── users
└── shared
    ├── types
    └── utils
```
