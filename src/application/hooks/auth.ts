// application/hooks/auth.ts
import { useAppDispatch } from "@/application/hooks/redux";
import { userActions } from "@/application/store/slices/user.slice.ts";
import { useState } from "react";
import { useApplication } from "@/presentation/context/ApplicationContext";
import { SnackbarUtilities } from "@/shared/utils/snackbarManager";
import { LoginResponseBody } from "@/modules/autenticacion/infrastructure/ApiAuthRepository";
import { STATUS } from "@/shared/types";

/**
 * Hook personalizado para manejar la autenticación del usuario.
 * Este hook proporciona funcionalidades para iniciar sesión, manejar respuestas
 * y gestionar el estado de carga y errores durante el proceso de autenticación.
 *
 * @returns {Object} Un objeto que contiene:
 * - handleLogin: Función para manejar el inicio de sesión del usuario.
 * - errorMessage: Mensaje de error si ocurre un problema durante el inicio de sesión.
 * - isLoading: Estado que indica si el proceso de inicio de sesión está en curso.
 */
export const useAuth = () => {
  console.log("useAuth init");
  const dispatch = useAppDispatch();
  const { login } = useApplication();
  console.log("Tipo de login", typeof login);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  /**
   * Maneja el inicio de sesión del usuario.
   * Realiza una llamada a la función de inicio de sesión y gestiona la respuesta.
   *
   * @param {string} email - El correo electrónico del usuario.
   * @param {string} password - La contraseña del usuario.
   * @returns {Object} Resultado del intento de inicio de sesión.
   */
  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);

    const response = await login(email, password);
    console.log("response en handleLogin", response);
    setIsLoading(false);

    return handleResponse(response);
  };

  /**
   * Maneja la respuesta del intento de inicio de sesión.
   * Dependiendo del estado de la respuesta, actualiza el mensaje de error
   * o procesa el éxito del inicio de sesión.
   *
   * @param {LoginResponseBody} response - La respuesta del servidor al intentar iniciar sesión.
   * @returns {Object} Resultado del manejo de la respuesta.
   */
  const handleResponse = (response: LoginResponseBody) => {
    console.log("response en handleResponse", response);
    if (response.status === STATUS.Error) {
      setErrorMessage(response.message);
      SnackbarUtilities.toast(response.message, response.status);
      return { success: STATUS.Error, message: response.message };
    }

    if (response.status === STATUS.Success) {
      return handleSuccess(response);
    }

    // Manejo de caso inesperado
    console.error("Unexpected response status:", response.status);
    return { success: STATUS.Error, message: "Unexpected response status." };
  };

  /**
   * Maneja el caso de éxito al iniciar sesión.
   * Actualiza el estado del usuario en el store y almacena los tokens de acceso
   * y actualización si están disponibles.
   *
   * @param {LoginResponseBody} response - La respuesta del servidor al intentar iniciar sesión.
   * @returns {Object} Resultado del manejo exitoso del inicio de sesión.
   */
  const handleSuccess = (response: LoginResponseBody) => {
    if (response.user) {
      if (response.accessToken && response.refreshToken) {
        dispatch(
          userActions.setTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          })
        );
      }
      dispatch(userActions.updateUser(response.user));
      return { success: STATUS.Success, message: response.message };
    } else {
      console.error("User is undefined even though status is success");
      return { success: STATUS.Error, message: "User data is missing." };
    }
  };

  return { handleLogin, errorMessage, isLoading };
};
