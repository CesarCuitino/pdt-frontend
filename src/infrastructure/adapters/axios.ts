import { getValidationError } from "@/shared/utils/getValidationError";
import { SnackbarUtilities } from "@/shared/utils/snackbarManager";
import axios, { AxiosInstance } from "axios";
const API_URL = import.meta.env.VITE_API_URL;

/**
 * Interfaz que representa un cliente HTTP con métodos GET y POST.
 * @interface HttpClient
 */
interface HttpClient {
  /**
   * Realiza una solicitud GET a la URL especificada.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud GET.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   */
  get<T>(url: string): Promise<T>;

  /**
   * Realiza una solicitud POST a la URL especificada con datos opcionales.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud POST.
   * @param {any} [data] - Los datos que se enviarán en el cuerpo de la solicitud POST.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   */
  post<T>(url: string, data?: any): Promise<T>;
}

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
});

/**
 * Cliente HTTP que utiliza Axios para realizar solicitudes.
 * @type {HttpClient}
 */
export const httpClient: HttpClient = {
  /**
   * Método para realizar una solicitud GET.
   * @template T - El tipo de dato esperado en la respuesta.
   * @param {string} url - La URL a la que se enviará la solicitud GET.
   * @returns {Promise<T>} - Una promesa que se resuelve con los datos de la respuesta.
   * @throws {Error} - Lanza un error si la solicitud falla.
   */
  get: async <T>(url: string): Promise<T> => {
    const response = await axiosInstance.get<T>(url);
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
};

/**
 * Configura los interceptores de Axios para manejar respuestas y errores.
 * @returns {void}
 */
export const AxiosInterceptor = () => {
  axiosInstance.interceptors.response.use(
    (response) => {
      // Cualquier código de estado 2xx entra aquí
      console.log("response en interceptor", response);
      return response;
    },
    (error) => {
      // Cualquier código de estado fuera del rango 2xx entra aquí
      SnackbarUtilities.error(getValidationError(error.code));
      console.log("error en interceptor", error);
      return Promise.reject(error);
    }
  );
};
