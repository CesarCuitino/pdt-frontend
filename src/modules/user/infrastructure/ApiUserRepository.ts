// ApiUserRepository.ts
import { httpClient } from "@/axios/axios";
import { UserRepository } from "@/modules/user/domain/UserRepository";
import { User } from "@/modules/user/domain/User";

export const ApiUserRepository: UserRepository = {
  getById: async (userId) => {
    const userResponse: User | null = await httpClient.get(`/users/${userId}`);
    return userResponse;
  },
  getAll: async () => {
    const userResponse: User[] = await httpClient.get(`/users`);
    return userResponse;
  },
  create: async (user) => {
    const userResponse: User | null = await httpClient.post(`/users/`, {
      ...user,
    });
    return userResponse;
  },
  update: async (user) => {
    const userResponse: User = await httpClient.put(`/users/`, user);
    return userResponse;
  },
  remove: async (userId) => {
    const userResponse: User = await httpClient.delete(`/users/${userId}`);
    return userResponse;
  },
};
