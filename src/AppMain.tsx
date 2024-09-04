// AppMain.tsx
/**
 * Este módulo es el punto de entrada principal de la aplicación React.
 * Se encarga de configurar y renderizar la aplicación en el DOM.
 * Incluye la inicialización de interceptores de Axios para el manejo de
 * solicitudes y respuestas HTTP, así como la configuración del estado global
 * mediante Redux, el manejo de notificaciones con Notistack, y el enrutamiento
 * con React Router.
 *
 * Además, proporciona un contexto de aplicación que permite la inyección
 * de dependencias, facilitando la gestión de componentes y servicios a lo largo
 * de la aplicación.
 * @module AppMain
 */

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { SnackbarProvider } from "notistack";
import store from "@/application/store/store";
import { AxiosInterceptor } from "@/infrastructure/adapters/axios";
import { ApplicationProvider } from "@/presentation/context/ApplicationContext.tsx";
import App from "@/App.tsx";
import "./index.css";
import { SnackbarUtilitiesConfigurator } from "@/shared/utils/snackbarManager.tsx";
import { FakeAuthRepository as ApiAuthRepository } from "@/modules/autenticacion/infrastructure/FakeAuthRepository";
import { ApiUserRepository } from "@/modules/usuarios/infrastructure/ApiUserRepository";

/**
 * Inicializa los interceptores de Axios para el manejo de solicitudes y respuestas.
 * Esto permite interceptar y modificar las solicitudes y respuestas HTTP en la aplicación,
 * lo que es útil para manejar errores globalmente, agregar tokens de autenticación,
 * y realizar otras configuraciones necesarias antes de enviar o recibir datos.
 */
AxiosInterceptor();

/**
 * Crea las dependencias necesarias para la aplicación
 */
const createDependencies = () => ({
  authRepository: ApiAuthRepository,
  userRepository: ApiUserRepository,
});

/**
 * Renderiza la aplicación React en el DOM.
 * Este componente es el punto de entrada de la aplicación y configura el entorno
 * necesario para que la aplicación funcione correctamente, incluyendo el estado global
 * mediante Redux, el manejo de notificaciones con Notistack, y el enrutamiento con React Router.
 */
const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

root.render(
  <ApplicationProvider dependencies={createDependencies()}>
    <Provider store={store}>
      <SnackbarProvider>
        <SnackbarUtilitiesConfigurator />
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SnackbarProvider>
    </Provider>
  </ApplicationProvider>
);
