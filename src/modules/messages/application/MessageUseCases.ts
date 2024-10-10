import { MessageRepository } from "@/modules/messages/domain/MessageRepository";
import { Message } from "@/modules/messages/domain/Message";

// Obtener un mensaje por ID
const getById = (repository: MessageRepository) => async (messageId: number) => {
  return await repository.getById(messageId);
};

// Obtener mensajes por userId
const getByUserId = (repository: MessageRepository) => async (userId: number) => {
  return await repository.getByUserId(userId);
};

// Obtener la lista de mensajes
const getAll = (repository: MessageRepository) => async () => {
  return await repository.getAll();
};

// Agregar un nuevo mensaje
const create = (repository: MessageRepository) => async (mensaje: Omit<Message, 'id'>) => {
  return await repository.create(mensaje);
};

// Actualizar un mensaje existente
const update =
  (repository: MessageRepository) =>
  async (mensaje: Partial<Message> & { id: number }) => {
    return await repository.update(mensaje);
  };

// Eliminar un mensaje
const remove = (repository: MessageRepository) => async (messageId: number) => {
  return await repository.remove(messageId);
};

// Crear el servicio de mensajes
export const createMessageService = (repository: MessageRepository) => {
  return {
    getPorId: getById(repository),
    getByUserId: getByUserId(repository),
    getAll: getAll(repository),
    create: create(repository),
    update: update(repository),
    remove: remove(repository),
  };
};
