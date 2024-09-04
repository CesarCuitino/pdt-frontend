import { login } from "@/modules/autenticacion/application/AuthUseCases";
import { AuthRepository } from "@/modules/autenticacion/domain/AuthRepository";
import { createContext, useContext } from "react";
import { LoginResponseBody } from "@/modules/autenticacion/infrastructure/ApiAuthRepository";
import { STATUS } from "@/shared/types";
import { UserRepository } from "@/modules/usuarios/domain/UserRepository";

// Definición del tipo de valor del contexto
type ContextValue = ReturnType<typeof useApplicationContext>;

type Dependencies = {
  authRepository: AuthRepository;
  userRepository: UserRepository;
};

// Creación del contexto de la aplicación
const ApplicationContext = createContext<ContextValue>({} as ContextValue);

/**
 * Hook para acceder al contexto de la aplicación.
 *
 * @returns {ContextValue} El valor del contexto de la aplicación.
 */
export const useApplication = (): ContextValue => {
  return useContext(ApplicationContext);
};

/**
 * Crea el contexto de la aplicación con las funcionalidades necesarias.
 *
 * @param {AuthRepository} authRepository - Repositorio para la autenticación.
 * @returns {Object} Un objeto que contiene la función de inicio de sesión.
 */
const useApplicationContext = (dependencies: Dependencies) => ({
  /**
   * Maneja el proceso de inicio de sesión del usuario.
   *
   * @param {string} email - El correo electrónico del usuario.
   * @param {string} password - La contraseña del usuario.
   * @returns {Promise<LoginResponseBody>} La respuesta del servidor al intentar iniciar sesión.
   */
  login: async (
    email: string,
    password: string
  ): Promise<LoginResponseBody> => {
    try {
      const response = await login(dependencies.authRepository)(
        email,
        password
      );
      return response;
    } catch (error: any) {
      return {
        status: STATUS.Error,
        message: error.message,
      };
    }
  },
});

/**
 * Props para el proveedor de contexto de la aplicación.
 */
interface Props {
  children: React.ReactNode;
  dependencies: Dependencies;
}

/**
 * Proveedor del contexto de la aplicación.
 *
 * Este componente envuelve a sus hijos con el contexto de la aplicación,
 * proporcionando acceso a las funcionalidades definidas en `useApplicationContext`.
 *
 * @param {Props} props - Las propiedades del proveedor, incluyendo los hijos y las dependencias.
 * @returns {JSX.Element} El componente ApplicationProvider.
 */
export const ApplicationProvider = ({ children, dependencies }: Props) => {
  const contextValue = useApplicationContext(dependencies);
  return (
    <ApplicationContext.Provider value={contextValue}>
      {children}
    </ApplicationContext.Provider>
  );
};
