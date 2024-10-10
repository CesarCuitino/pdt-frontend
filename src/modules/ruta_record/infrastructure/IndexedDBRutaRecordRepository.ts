import { RutaRecord } from "@/modules/ruta_record/domain/RutaRecord";
import { RutaRecordRepository } from "@/modules/ruta_record/domain/RutaRecordRepository";
import { db } from "@/data/data.test";

export const IndexedDBRutaRecordRepository: RutaRecordRepository = {
  getById: async (rutaRecordId) => {
    try {
      const rutaRecord: RutaRecord | undefined = await db.ruta_records.get(rutaRecordId);
      console.log("rutaRecord en IndexedDBRutaRecordRepository", rutaRecord);
      return rutaRecord || null;
    } catch (error) {
      console.error("Error al obtener el registro de ruta por ID:", error);
      throw error;
    }
  },
  getByUserId: async (userId) => {
    try {
      const rutaRecords = await db.ruta_records.where('user_id').equals(userId).toArray();
      return rutaRecords || null;
    } catch (error) {
      console.error("Error al obtener registros de ruta por userId:", error);
      throw error;
    }
  },
  getAll: async () => {
    try {
      const rutaRecords: RutaRecord[] = await db.ruta_records.toArray();
      return rutaRecords;
    } catch (error) {
      console.error("Error al obtener todos los registros de ruta:", error);
      throw error;
    }
  },
  create: async (rutaRecord) => {
    try {
      const id = await db.ruta_records.add(rutaRecord);
      const createdRutaRecord = await db.ruta_records.get(id);
      return createdRutaRecord || null;
    } catch (error) {
      console.error("Error al crear el registro de ruta:", error);
      throw error;
    }
  },
  update: async (rutaRecord) => {
    try {
      console.log("update RutaRecord en IDB", rutaRecord)
      await db.ruta_records.update(rutaRecord.id, rutaRecord);
      const updatedRutaRecord = await db.ruta_records.get(rutaRecord.id);
      if (!updatedRutaRecord) {
        throw new Error("No se pudo encontrar el registro de ruta actualizado");
      }
      return updatedRutaRecord;
    } catch (error) {
      console.error("Error al actualizar el registro de ruta:", error);
      throw error;
    }
  },
  remove: async (rutaRecordId) => {
    try {
      const rutaRecordToRemove = await db.ruta_records.get(rutaRecordId);
      if (!rutaRecordToRemove) {
        throw new Error("No se pudo encontrar el registro de ruta a eliminar");
      }
      await db.ruta_records.delete(rutaRecordId);
      return rutaRecordToRemove;
    } catch (error) {
      console.error("Error al eliminar el registro de ruta:", error);
      throw error;
    }
  },
};
