import { httpClient } from "@/axios/axios";
import { HallazgoRepository } from "@/modules/hallazgo/domain/HallazgoRepository";
import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { StandardResponse } from "@/shared/types";

export const ApiHallazgoRepository: HallazgoRepository = {
  getById: async (hallazgoId) => {
    const hallazgoResponse: Hallazgo | null = await httpClient.get(`/hallazgos/${hallazgoId}`);
    return hallazgoResponse;
  },
  getByRuta: async (rutaId) => {
    const hallazgoResponse: Hallazgo[] = await httpClient.get(`/hallazgos/ruta/${rutaId}`);
    return hallazgoResponse;
  },
  getAll: async () => {
    const hallazgoResponse: Hallazgo[] = await httpClient.get(`/hallazgos`);
    return hallazgoResponse;
  },
  create: async (hallazgo) => {
    const hallazgoResponse: Hallazgo | null = await httpClient.post(`/hallazgos/`, {
      ...hallazgo,
    });
    return hallazgoResponse;
  },
  update: async (hallazgo) => {
    const hallazgoResponse: Hallazgo = await httpClient.put(`/hallazgos/`, hallazgo);
    return hallazgoResponse;
  },
  remove: async (hallazgoId) => {
    const hallazgoResponse: Hallazgo = await httpClient.delete(`/hallazgos/${hallazgoId}`);
    return hallazgoResponse;
  },
  fileUpload: async (file) => {
    const response: StandardResponse = await httpClient.post(`/hallazgos/upload`, file);
    return response;
  },
};