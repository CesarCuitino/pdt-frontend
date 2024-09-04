import { User } from "@/modules/usuarios/domain/User";
import { AuthRepository } from "@/modules/autenticacion/domain/AuthRepository";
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

export const ApiAuthRepository: AuthRepository = {
  login: async (email, password): Promise<LoginResponseBody> => {
    // Como se usa axios, el response deberia venir con el data de axios
    const response: LoginResponseBody = await httpClient.post(`/auth/login`, {
      email,
      password,
    });
    return response;
  },
  logout: async () => {
    const response = await httpClient.post(`/auth/logout`);
    console.log("Logout", response);
    return;
  },
};
