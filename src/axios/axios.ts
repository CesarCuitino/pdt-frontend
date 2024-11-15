import { getValidationError } from "@/shared/utils/getValidationError";
import { snackbar } from "@/shared/utils/snackbarManager";
import axios, { AxiosInstance } from "axios";
import { AuthService } from "@/services";
import { useAuthStore } from "@/stores/auth.store";

const API_URL = import.meta.env.VITE_API_URL;

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
});

/**
 * Interfaz que representa un cliente HTTP con métodos GET, POST, PUT y DELETE.
 * @interface HttpClient
 */
interface HttpClient {
  /**
   * Realiza una solicitud GET a la URL especificada.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud GET.
   * @param {object} [params] - Parámetros opcionales que se enviarán como parámetros de consulta.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   */
  get<T>(url: string, params?: object): Promise<T>;

  /**
   * Realiza una solicitud POST a la URL especificada con datos opcionales.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud POST.
   * @param {any} [data] - Los datos que se enviarán en el cuerpo de la solicitud POST.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   */
  post<T>(url: string, data?: any): Promise<T>;

  /**
   * Realiza una solicitud PUT a la URL especificada con datos opcionales.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud PUT.
   * @param {any} [data] - Los datos que se enviarán en el cuerpo de la solicitud PUT.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   */
  put<T>(url: string, data?: any): Promise<T>;

  /**
   * Realiza una solicitud DELETE a la URL especificada.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud DELETE.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   */
  delete<T>(url: string): Promise<T>;
}

export const AxiosInterceptor = () => {
  axiosInstance.interceptors.request.use(
    (config) => {
      if (
        config.url?.includes("/api/sites") ||
        config.url?.includes("/api/users") ||
        config.url?.includes("/api/customers") ||
        config.url?.includes("/api/profiles")
      ) {
        const accessToken = useAuthStore.getState().accessToken;
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      const originalConfig = error.config;

      if (originalConfig.url !== "/api/auth/login" && error.response) {
        if ((error.response.status === 401 || error.response.status === 403) && !originalConfig._retry) {
          originalConfig._retry = true;
          try {
            const refreshToken = useAuthStore.getState().refreshToken;
            if (!refreshToken) {
              throw new Error('No refresh token available');
            }
            
            const result = await AuthService.refreshToken(refreshToken);
            useAuthStore.getState().setAuth(
              useAuthStore.getState().authUser!, 
              { 
                accessToken: result.accessToken, 
                refreshToken: result.refreshToken 
              }
            );
            originalConfig.headers.Authorization = `Bearer ${result.accessToken}`;
            return axiosInstance(originalConfig);
          } catch (_error) {
            useAuthStore.getState().clearAuth();
            return Promise.reject(_error);
          }
        }
      }
      
      snackbar.error(getValidationError(error.code));
      return Promise.reject(error);
    }
  );
};

/**
 * Cliente HTTP que utiliza Axios para realizar solicitudes.
 * @type {HttpClient}
 */
export const httpClient: HttpClient = {
  /**
   * Método para realizar una solicitud GET.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud GET.
   * @param {object} [params] - Parámetros opcionales que se enviarán como parámetros de consulta.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   * @throws {Error} - Lanza un error si la solicitud falla.
   */
  get: async <T>(url: string, params?: object): Promise<T> => {
    const response = await axiosInstance.get<T>(url, { params });
    console.log("response en httpClient.get", response);
    return response.data;
  },

  /**
   * Método para realizar una solicitud POST.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud POST.
   * @param {any} [data] - Los datos que se enviarán en el cuerpo de la solicitud POST.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   * @throws {Error} - Lanza un error si la solicitud falla.
   */
  post: async <T>(url: string, data?: any): Promise<T> => {
    const response = await axiosInstance.post<T>(url, data);
    return response.data;
  },

  /**
   * Método para realizar una solicitud PUT.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud PUT.
   * @param {any} [data] - Los datos que se enviarán en el cuerpo de la solicitud PUT.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   * @throws {Error} - Lanza un error si la solicitud falla.
   */
  put: async <T>(url: string, data?: any): Promise<T> => {
    const response = await axiosInstance.put<T>(url, data);
    return response.data;
  },

  /**
   * Método para realizar una solicitud DELETE.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud DELETE.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   * @throws {Error} - Lanza un error si la solicitud falla.
   */
  delete: async <T>(url: string): Promise<T> => {
    const response = await axiosInstance.delete<T>(url);
    return response.data;
  },
};