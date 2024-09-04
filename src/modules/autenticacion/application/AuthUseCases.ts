// Logica de la aplicacion asociada a la autenticacion

import { User } from "@/modules/usuarios/domain/User";
import { AuthRepository } from "@/modules/autenticacion/domain/AuthRepository";
import { STATUS } from "@/shared/types";

export const login =
  (repository: AuthRepository) => async (email: string, password: string) => {
    return await repository.login(email, password);
  };

export const logout = (repository: AuthRepository) => async () => {
  return await repository.logout();
};

export interface LoginResponseBody {
  status: STATUS;
  accessToken?: string;
  refreshToken?: string;
  user?: User;
  message: string;
}
