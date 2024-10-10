/* eslint-disable no-unused-vars */
import { User } from "./User";

export interface UserRepository {
  getById: (userId: number) => Promise<User | null>; // Obtener un usuario por ID
  getAll: () => Promise<User[]>; // Obtener la lista de todos los usuarios
  create: (user: User) => Promise<User | null>; // Agregar un nuevo usuario
  update: (user: Partial<User> & { id: number }) => Promise<User>; // Actualizar un usuario existente
  remove: (userId: number) => Promise<User>; // Eliminar un usuario por ID
}
