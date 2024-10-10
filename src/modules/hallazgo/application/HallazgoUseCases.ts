
import { HallazgoRepository } from "@/modules/hallazgo/domain/HallazgoRepository";
import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";

// Obtener un hallazgo por ID
const getById = (repository: HallazgoRepository) => async (hallazgoId: number) => {
  return await repository.getById(hallazgoId);
};

// Obtener la lista de hallazgos
const getAll = (repository: HallazgoRepository) => async () => {
  return await repository.getAll();
};

// Agregar un nuevo hallazgo
const create = (repository: HallazgoRepository) => async (hallazgo: Hallazgo) => {
  return await repository.create(hallazgo);
};

// Obtener hallazgos por ruta
const getByRuta = (repository: HallazgoRepository) => async (rutaId: number) => {
  return await repository.getByRuta(rutaId);
};

// Actualizar un hallazgo existente
const update =
  (repository: HallazgoRepository) =>
  async (hallazgo: Partial<Hallazgo> & { id: number }) => {
    return await repository.update(hallazgo);
  };

// Eliminar un hallazgo
const remove = (repository: HallazgoRepository) => async (hallazgoId: number) => {
  return await repository.remove(hallazgoId);
};

// Crear el servicio de hallazgos
export const createHallazgoService = (repository: HallazgoRepository) => {
  return {
    getById: getById(repository),
    getByRuta: getByRuta(repository),
    getAll: getAll(repository),
    create: create(repository),
    update: update(repository),
    remove: remove(repository),
  };
};
