// AppMain.tsx
/**
 * Este módulo es el punto de entrada principal de la aplicación React.
 * Se encarga de configurar y renderizar la aplicación en el DOM.
 * Incluye la inicialización de interceptores de Axios para el manejo de
 * solicitudes y respuestas HTTP, el manejo de notificaciones con Notistack, y el enrutamiento
 * con React Router.
 * @module AppMain
 */

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
//import { SnackbarProvider } from "notistack";
import { AxiosInterceptor } from "@/axios/axios";
import App from "@/App.tsx";
import { App as AntdApp } from "antd";
import "./index.css";
import { SnackbarConfigurator } from "@/shared/utils/snackbarManager.tsx";
import { ConfigProvider } from 'antd';
/**
 * Inicializa los interceptores de Axios para el manejo de solicitudes y respuestas.
 * Esto permite interceptar y modificar las solicitudes y respuestas HTTP en la aplicación,
 * lo que es útil para manejar errores globalmente, agregar tokens de autenticación,
 * y realizar otras configuraciones necesarias antes de enviar o recibir datos.
 */
AxiosInterceptor();

/**
 * Renderiza la aplicación React en el DOM.
 * Este componente es el punto de entrada de la aplicación y configura el entorno
 * necesario para que la aplicación funcione correctamente, incluyendo el manejo de notificaciones 
 * con Notistack, y el enrutamiento con React Router.
 */
const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

root.render(
  <ConfigProvider
    theme={{
      token: {
        colorText: '#475569',
      },
    }}
  >
    <AntdApp message={{maxCount: 3, duration: 5}} >
      <SnackbarConfigurator />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AntdApp>
  </ConfigProvider>
);
