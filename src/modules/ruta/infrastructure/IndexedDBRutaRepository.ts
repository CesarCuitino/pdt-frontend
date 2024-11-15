import { Ruta } from "@/modules/ruta/domain/Ruta"; // Importar Ruta
import { RutaRepository } from "@/modules/ruta/domain/RutaRepository"; // Importar RutaRepository
import { db } from "@/data/data-test"; // Importar base de datos

export const IndexedDBRutaRepository: RutaRepository = { // Crear IndexedDBRutaRepository
  getById: async (rutaId) => {
    try {
      const ruta: Ruta | undefined = await db.rutas.get(rutaId); // Obtener ruta por ID
      return ruta || null;
    } catch (error) {
      console.error("Error al obtener la ruta por ID:", error);
      throw error;
    }
  },
  getAll: async () => {
    try {
      const rutas: Ruta[] = await db.rutas.toArray(); // Obtener todas las rutas
      return rutas;
    } catch (error) {
      console.error("Error al obtener todas las rutas:", error);
      throw error;
    }
  },
  create: async (ruta) => {
    try {
      const id = await db.rutas.add(ruta); // Crear nueva ruta
      const createdRuta = await db.rutas.get(id);
      if (!createdRuta) {
        throw new Error("No se pudo crear la ruta");
      }
      return createdRuta;
    } catch (error) {
      console.error("Error al crear la ruta:", error);
      throw error;
    }
  },
  update: async (id, ruta) => {
    try {
      await db.rutas.update(id, ruta); // Actualizar ruta
      const updatedRuta = await db.rutas.get(id);
      if (!updatedRuta) {
        throw new Error("No se pudo encontrar la ruta actualizada");
      }
      return updatedRuta;
    } catch (error) {
      console.error("Error al actualizar la ruta:", error);
      throw error;
    }
  },
  remove: async (rutaId) => {
    try {
      const rutaToRemove = await db.rutas.get(rutaId); // Eliminar ruta
      if (!rutaToRemove) {
        throw new Error("No se pudo encontrar la ruta a eliminar");
      }
      await db.rutas.delete(rutaId);
      return rutaToRemove;
    } catch (error) {
      console.error("Error al eliminar la ruta:", error);
      throw error;
    }
  },
};
