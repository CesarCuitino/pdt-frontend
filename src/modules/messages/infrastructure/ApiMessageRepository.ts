import { httpClient } from "@/axios/axios";
import { MessageRepository } from "@/modules/messages/domain/MessageRepository";
import { Message } from "@/modules/messages/domain/Message";

export const ApiMessageRepository: MessageRepository = {
  getById: async (messageId) => {
    const messageResponse: Message | null = await httpClient.get(`/messages/${messageId}`);
    return messageResponse;
  },
  getByUserId: async (userId) => {
    const messageResponse: Message[] = await httpClient.get(`/messages/user/${userId}`);
    return messageResponse;
  },
  getAll: async () => {
    const messageResponse: Message[] = await httpClient.get(`/messages`);
    return messageResponse;
  },
  create: async (message) => {
    const messageResponse: Message | null = await httpClient.post(`/messages/`, {
      ...message,
    });
    return messageResponse;
  },
  update: async (message) => {
    const messageResponse: Message = await httpClient.put(`/messages/`, message);
    return messageResponse;
  },
  remove: async (messageId) => {
    const messageResponse: Message = await httpClient.delete(`/messages/${messageId}`);
    return messageResponse;
  },
};
