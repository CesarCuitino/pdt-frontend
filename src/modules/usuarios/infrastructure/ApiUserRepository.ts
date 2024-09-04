import { User } from "@/modules/usuarios/domain/User";
import { UserRepository } from "@/modules/usuarios/domain/UserRepository";
//import { HttpGateway } from "@/infrastructure/gateways/HttpGateway"
import { httpClient } from "@/infrastructure/adapters/axios.ts";
import { STATUS } from "@/shared/types";
//import { parseJWT, isTokenExpired } from "@/modules/utils";

export interface LoginResponseBody {
  status: STATUS;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
  message: string;
}

export const ApiUserRepository: UserRepository = {
  get: async (id: number): Promise<User | null> => {
    const response: User | null = await httpClient.get(`/users/${id}`);
    return response;
  },
};
