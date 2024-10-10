import { RutaRecordRepository } from "@/modules/ruta_record/domain/RutaRecordRepository";
import { RutaRecord } from "@/modules/ruta_record/domain/RutaRecord";

// Obtener un registro por ID
const getById = (repository: RutaRecordRepository) => async (recordId: number) => {
  return await repository.getById(recordId);
};

// Obtener la lista de registros
const getAll = (repository: RutaRecordRepository) => async () => {
  return await repository.getAll();
};

// Obtener registros por userId
const getByUserId = (repository: RutaRecordRepository) => async (userId: number) => {
  return await repository.getByUserId(userId);
};

// Agregar un nuevo registro
const create = (repository: RutaRecordRepository) => async (record: Omit<RutaRecord, 'id'>) => {
  return await repository.create(record);
};

// Actualizar un registro existente
const update =
  (repository: RutaRecordRepository) =>
  async (record: Partial<RutaRecord> & { id: number }) => {
    return await repository.update(record);
  };

// Eliminar un registro
const remove = (repository: RutaRecordRepository) => async (recordId: number) => {
  return await repository.remove(recordId);
};

// Crear el servicio de registros
export const createRutaRecordService = (repository: RutaRecordRepository) => {
  return {
    getById: getById(repository),
    getAll: getAll(repository),
    getByUserId: getByUserId(repository),
    create: create(repository),
    update: update(repository),
    remove: remove(repository),
  };
};
