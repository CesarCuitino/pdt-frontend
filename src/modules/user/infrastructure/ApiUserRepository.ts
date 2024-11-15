// ApiUserRepository.ts
import { httpClient } from "@/axios/axios";
import { UserRepository } from "@/modules/user/domain/UserRepository";
import { toUser, toApiUser } from "@/adapters/ApiUserAdapter";

export const ApiUserRepository: UserRepository = {
  getById: async (userId) => {
    const response = await httpClient.get(`/api/users/${userId}`);
    return toUser(response);
  },
  getAll: async () => {
    const response = await httpClient.get(`/api/users`);
    return Array.isArray(response) ? response.map(toUser) : [];
  },
  create: async (user) => {
    const apiUser = toApiUser(user);
    const response = await httpClient.post(`/api/users/`, apiUser);
    return toUser(response);
  },
  update: async (user) => {
    const response = await httpClient.put(`/api/users/`, user);
    return toUser(response);
  },
  remove: async (userId) => {
    const response = await httpClient.delete(`/api/users/${userId}`);
    return toUser(response);
  },
};
