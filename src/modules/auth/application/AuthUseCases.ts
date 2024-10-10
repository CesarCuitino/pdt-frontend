// Logica de la aplicacion asociada a la autenticacion

import { AuthRepository } from "@/modules/auth/domain/AuthRepository";

export const login =
  (repository: AuthRepository) => async (email: string, password: string) => {
    return await repository.login(email, password);
  };

export const logout = (repository: AuthRepository) => async () => {
  return await repository.logout();
};

export const register =
  (repository: AuthRepository) => async (email: string, password: string) => {
    return await repository.register(email, password);
  };

export const refreshToken =
  (repository: AuthRepository) => async (localRefreshToken:string) => {
    return await repository.refreshToken(localRefreshToken);
  };

export const recoverPassword =
  (repository: AuthRepository) => async (email: string) => {
    return await repository.recoverPassword(email);
  };

export const createAuthService = (repository: AuthRepository) => {
  return {
    login: login(repository),
    logout: logout(repository),
    register: register(repository),
    refreshToken: refreshToken(repository),
    recoverPassword: recoverPassword(repository),
  };
};
