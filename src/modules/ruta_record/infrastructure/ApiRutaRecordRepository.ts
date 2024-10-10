import { httpClient } from "@/axios/axios";
import { RutaRecordRepository } from "@/modules/ruta_record/domain/RutaRecordRepository";
import { RutaRecord } from "@/modules/ruta_record/domain/RutaRecord";

export const ApiRutaRecordRepository: RutaRecordRepository = {
  getById: async (rutaRecordId) => {
    const rutaRecordResponse: RutaRecord | null = await httpClient.get(`/ruta_records/${rutaRecordId}`);
    return rutaRecordResponse;
  },
  getByUserId: async (userId) => {
    const rutaRecordResponse: RutaRecord[] | null = await httpClient.get(`/ruta_records/user/${userId}`);
    return rutaRecordResponse;
  },
  getAll: async () => {
    const rutaRecordResponse: RutaRecord[] = await httpClient.get(`/ruta_records`);
    return rutaRecordResponse;
  },
  create: async (rutaRecord) => {
    const rutaRecordResponse: RutaRecord | null = await httpClient.post(`/ruta_records/`, {
      ...rutaRecord,
    });
    return rutaRecordResponse;
  },
  update: async (rutaRecord) => {
    const rutaRecordResponse: RutaRecord = await httpClient.put(`/ruta_records/`, rutaRecord);
    return rutaRecordResponse;
  },
  remove: async (rutaRecordId) => {
    const rutaRecordResponse: RutaRecord = await httpClient.delete(`/ruta_records/${rutaRecordId}`);
    return rutaRecordResponse;
  },
};
