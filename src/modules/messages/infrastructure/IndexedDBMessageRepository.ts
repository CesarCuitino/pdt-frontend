import { Message } from "@/modules/messages/domain/Message";
import { MessageRepository } from "@/modules/messages/domain/MessageRepository";
import { db } from "@/data/data.test";

export const IndexedDBMessageRepository: MessageRepository = {
  getById: async (messageId) => {
    try {
      const mensaje: Message | undefined = await db.messages.get(messageId);
      return mensaje || null;
    } catch (error) {
      console.error("Error al obtener el mensaje por ID:", error);
      throw error;
    }
  },
  getByUserId: async (userId) => {
    try {
      const mensajes: Message[] = await db.messages.where('user_id').equals(userId).toArray();
      return mensajes;
    } catch (error) {
      console.error("Error al obtener mensajes por userId:", error);
      throw error;
    }
  },
  getAll: async () => {
    try {
      const mensajes: Message[] = await db.messages.toArray();
      return mensajes;
    } catch (error) {
      console.error("Error al obtener todos los mensajes:", error);
      throw error;
    }
  },
  create: async (message) => {
    try {
      const id = await db.messages.add(message);
      const createdMessage = await db.messages.get(id);
      if (!createdMessage) {
        throw new Error("No se pudo crear el mensaje");
      }
      return createdMessage;
    } catch (error) {
      console.error("Error al crear el mensaje:", error);
      throw error;
    }
  },
  update: async (mensaje) => {
    try {
      await db.messages.update(mensaje.id, mensaje);
      const updatedMessage = await db.messages.get(mensaje.id);
      if (!updatedMessage) {
        throw new Error("No se pudo encontrar el mensaje actualizado");
      }
      return updatedMessage;
    } catch (error) {
      console.error("Error al actualizar el mensaje:", error);
      throw error;
    }
  },
  remove: async (messageId) => {
    try {
      const messageToRemove = await db.messages.get(messageId);
      if (!messageToRemove) {
        throw new Error("No se pudo encontrar el mensaje a eliminar");
      }
      await db.messages.delete(messageId);
      return messageToRemove;
    } catch (error) {
      console.error("Error al eliminar el mensaje:", error);
      throw error;
    }
  },
};
