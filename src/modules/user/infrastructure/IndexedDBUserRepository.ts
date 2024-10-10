import { User } from "@/modules/user/domain/User";
import { UserRepository } from "@/modules/user/domain/UserRepository";
import { db } from "@/data/data.test";

export const IndexedDBUserRepository: UserRepository = {
  getById: async (userId) => {
    try {
      const user: User | undefined = await db.users.get(userId);
      return user || null;
    } catch (error) {
      console.error("Error al obtener el usuario por ID:", error);
      throw error;
    }
  },
  getAll: async () => {
    try {
      const users: User[] = await db.users.toArray();
      return users;
    } catch (error) {
      console.error("Error al obtener todos los usuarios:", error);
      throw error;
    }
  },
  create: async (user) => {
    try {
      const id = await db.users.add(user);
      const createdUser = await db.users.get(id);
      return createdUser || null;
    } catch (error) {
      console.error("Error al crear el usuario:", error);
      throw error;
    }
  },
  update: async (user) => {
    try {
      await db.users.update(user.id, user);
      const updatedUser = await db.users.get(user.id);
      if (!updatedUser) {
        throw new Error("No se pudo encontrar el usuario actualizado");
      }
      return updatedUser;
    } catch (error) {
      console.error("Error al actualizar el usuario:", error);
      throw error;
    }
  },
  remove: async (userId) => {
    try {
      const userToRemove = await db.users.get(userId);
      if (!userToRemove) {
        throw new Error("No se pudo encontrar el usuario a eliminar");
      }
      await db.users.delete(userId);
      return userToRemove;
    } catch (error) {
      console.error("Error al eliminar el usuario:", error);
      throw error;
    }
  },
};
