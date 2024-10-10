import { RutaRepository } from "@/modules/ruta/domain/RutaRepository";
import { Ruta } from "@/modules/ruta/domain/Ruta";

// Obtener una ruta por ID
const getById = (repository: RutaRepository) => async (rutaId: number) => {
  return await repository.getById(rutaId);
};

// Obtener la lista de rutas
const getAll = (repository: RutaRepository) => async () => {
  return await repository.getAll();
};

// Crear una nueva ruta
const create = (repository: RutaRepository) => async (ruta: Omit<Ruta, 'id'>) => {
  return await repository.create(ruta);
};

// Actualizar una ruta existente
const update =
  (repository: RutaRepository) =>
  async (id: number, ruta: Partial<Ruta>) => {
    return await repository.update(id, ruta);
  };

// Eliminar una ruta
const remove = (repository: RutaRepository) => async (rutaId: number) => {
  return await repository.remove(rutaId);
};

// Crear el servicio de rutas
export const createRutaService = (repository: RutaRepository) => {
  return {
    getById: getById(repository),
    getAll: getAll(repository),
    create: create(repository),
    update: update(repository),
    remove: remove(repository),
  };
};
