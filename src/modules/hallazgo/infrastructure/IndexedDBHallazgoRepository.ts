import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { HallazgoRepository } from "@/modules/hallazgo/domain/HallazgoRepository";
import { db } from "@/data/data-test";
import { STATUS } from "@/shared/types";

export const IndexedDBHallazgoRepository: HallazgoRepository = {
  getById: async (hallazgoId) => {
    try {
      const hallazgo: Hallazgo | undefined = await db.hallazgos.get(hallazgoId);
      return hallazgo || null;
    } catch (error) {
      console.error("Error al obtener el hallazgo por ID:", error);
      throw error;
    }
  },
  getByRuta: async (rutaId) => {
    try {
      const hallazgos: Hallazgo[] = await db.hallazgos.where('id_ruta').equals(rutaId).toArray();
      return hallazgos;
    } catch (error) {
      console.error("Error al obtener los hallazgos por ruta:", error);
      throw error;
    }
  },
  getAll: async () => {
    try {
      const hallazgos: Hallazgo[] = await db.hallazgos.toArray();
      return hallazgos;
    } catch (error) {
      console.error("Error al obtener todos los hallazgos:", error);
      throw error;
    }
  },
  create: async (hallazgo) => {
    try {
      const id = await db.hallazgos.add(hallazgo);
      const createdHallazgo = await db.hallazgos.get(id);
      return createdHallazgo || null;
    } catch (error) {
      console.error("Error al crear el hallazgo:", error);
      throw error;
    }
  },
  update: async (hallazgo) => {
    try {
      await db.hallazgos.update(hallazgo.id, hallazgo);
      const updatedHallazgo = await db.hallazgos.get(hallazgo.id);
      if (!updatedHallazgo) {
        throw new Error("No se pudo encontrar el hallazgo actualizado");
      }
      return updatedHallazgo;
    } catch (error) {
      console.error("Error al actualizar el hallazgo:", error);
      throw error;
    }
  },
  remove: async (hallazgoId) => {
    try {
      const hallazgoToRemove = await db.hallazgos.get(hallazgoId);
      if (!hallazgoToRemove) {
        throw new Error("No se pudo encontrar el hallazgo a eliminar");
      }
      await db.hallazgos.delete(hallazgoId);
      return hallazgoToRemove;
    } catch (error) {
      console.error("Error al eliminar el hallazgo:", error);
      throw error;
    }
  },
  fileUpload: async (file) => {
    console.log("file", file);
    // Emular un retraso de 5 segundos
    await new Promise(resolve => setTimeout(resolve, 5000));

    return {
      status: STATUS.Success,
      message: "Archivo subido correctamente",
    };
  },
};

