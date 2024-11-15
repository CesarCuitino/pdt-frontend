
import { HallazgoRepository } from "@/modules/hallazgo/domain/HallazgoRepository";
import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";

// Obtener un hallazgo por ID
const getById = (repository: HallazgoRepository) => async (hallazgoId: string) => {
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
const getByRuta = (repository: HallazgoRepository) => async (rutaId: string) => {
  return await repository.getByRuta(rutaId);
};

// Actualizar un hallazgo existente
const update =
  (repository: HallazgoRepository) =>
  async (hallazgo: Partial<Hallazgo> & { id: string }) => {
    return await repository.update(hallazgo);
  };

// Eliminar un hallazgo
const remove = (repository: HallazgoRepository) => async (hallazgoId: string) => {
  return await repository.remove(hallazgoId);
};

// Subir un archivo
const fileUpload = (repository: HallazgoRepository) => async (file: File) => {
  return await repository.fileUpload(file);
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
    fileUpload: fileUpload(repository),
  };
};
