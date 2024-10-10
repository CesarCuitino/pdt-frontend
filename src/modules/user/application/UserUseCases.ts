import { UserRepository } from "@/modules/user/domain/UserRepository";
import { User } from "@/modules/user/domain/User";

// Obtener un usuario por ID
const getById = (repository: UserRepository) => async (userId: number) => {
  return await repository.getById(userId);
};

// Obtener la lista de usuarios
const getAll = (repository: UserRepository) => async () => {
  return await repository.getAll();
};

// Agregar un nuevo usuario
const create = (repository: UserRepository) => async (user: User) => {
  return await repository.create(user);
};

// Actualizar un usuario existente
const update =
  (repository: UserRepository) =>
  async (user: Partial<User> & { id: number }) => {
    return await repository.update(user);
  };

// Eliminar un usuario
const remove = (repository: UserRepository) => async (userId: number) => {
  return await repository.remove(userId);
};


// Crear el servicio de usuarios
export const createUserService = (repository: UserRepository) => {
  return {
    getById: getById(repository),
    getAll: getAll(repository),
    create: create(repository),
    update: update(repository),
    remove: remove(repository),
  };
};
