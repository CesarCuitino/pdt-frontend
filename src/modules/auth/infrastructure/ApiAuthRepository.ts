import { AuthRepository } from "@/modules/auth/domain/AuthRepository";
import { httpClient } from "@/axios/axios";
import {
  RegisterResponse,
  LoginResponse,
} from "@/modules/auth/domain/AuthRepository";
import { StandardResponse, STATUS } from "@/shared/types";
import { Auth } from "@/modules/auth/domain/Auth";
//import { parseJWT, isTokenExpired } from "@/modules/utils";

export const ApiAuthRepository: AuthRepository = {
  login: async (email, password) => {
    try {
      const response: LoginResponse = await httpClient.post(`/api/auth/login`, {
      email,
      password,
    });
    return response;
    } catch (e) {
      console.log(e)
      return { status:STATUS.Error, accessToken:null, refreshToken:null, authUser:null }
    }
    
  },
  logout: async () => {
    try {
      await httpClient.post(`/auth/logout`);
      return;
    } catch(e) {
      return;
    }
  },
  register: async (email, password) => {
    try {
      const response: RegisterResponse = await httpClient.post(`/api/auth/register`, {
      email,
      password,
    });
    return response;
    } catch(e) {
      return { status:STATUS.Error, user:null }
    }
    
  },
  refreshToken: async (localRefreshToken) => {
    try {
      console.log("ApiAuthRepository refreshToken")
      const response: Auth = await httpClient.post(`/api/auth/refresh`, {
        refreshToken:localRefreshToken,
      });
      console.log(response)
      return response;
    } catch (e) {
      return { accessToken: '', refreshToken: '' };
    }
  },
  recoverPassword: async (email) => {
    try {
      const response: StandardResponse = await httpClient.post(`/api/auth/recover-password`, {
        email,
      });
      return response;
    } catch (e) {
      return { status: STATUS.Error, message: 'Error al recuperar la contraseña' };
    }
  },
};
