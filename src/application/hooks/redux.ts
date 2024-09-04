import { useDispatch, useSelector, useStore } from "react-redux";
import type {
  AppDispatch,
  AppStore,
  RootState,
} from "@/application/store/store.ts";

/**
 * Hook personalizado para obtener el despachador de acciones tipado.
 * Utiliza el tipo `AppDispatch` para asegurar que las acciones despachadas
 * sean del tipo correcto, incluyendo middleware como thunks.
 *
 * @returns {AppDispatch} El despachador de acciones tipado.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Hook personalizado para seleccionar el estado de la tienda de Redux.
 * Utiliza el tipo `RootState` para inferir el tipo del estado,
 * lo que permite a los selectores acceder a las propiedades del estado
 * de manera segura y tipada.
 *
 * @returns {RootState} El estado actual de la tienda tipado.
 */
export const useAppSelector = useSelector.withTypes<RootState>();

/**
 * Hook personalizado para acceder a la tienda de Redux.
 * Utiliza el tipo `AppStore` para asegurar que la tienda sea del tipo correcto.
 *
 * @returns {AppStore} La tienda de Redux tipada.
 */
export const useAppStore = useStore.withTypes<AppStore>();
