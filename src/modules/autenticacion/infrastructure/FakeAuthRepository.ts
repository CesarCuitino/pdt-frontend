// Usuario/infrastructure/FakeAuthRepository.ts
import { User } from "@/modules/usuarios/domain/User";
import { AuthRepository } from "@/modules/autenticacion/domain/AuthRepository";

import { LoginResponseBody } from "@/modules/usuarios/infrastructure/ApiUserRepository";
import { ROLES } from "@/modules/usuarios/domain/User";
import { STATUS } from "@/shared/types";

const FAKE_USER: User = {
  id: 1,
  nombre: "Lucho Terreno",
  email: "terreno@test.com",
  roles: [ROLES.Terreno, ROLES.Oficina, ROLES.Admin],
  active: true,
  empresa: {
    nombre: "Empresa Test",
  },
};
const FAKE_ACCESS_TOKEN = "fakeAccessToken";
const FAKE_REFRESH_TOKEN = "fakeRefreshToken";

export const FakeAuthRepository: AuthRepository = {
  login: async (
    email: string,
    password: string
  ): Promise<LoginResponseBody> => {
    console.log("FakeUserRepository login init");
    // Simulamos un pequeño retraso como si fuera una llamada a la API
    // TODO: Vitest no pasa los test si se simula un retraso, probar con los mocks
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulamos una verificación de credenciales
    if (email === "terreno@test.com" && password === "password") {
      return {
        status: STATUS.Success,
        message: "Credenciales correctas",
        accessToken: FAKE_ACCESS_TOKEN,
        refreshToken: FAKE_REFRESH_TOKEN,
        user: FAKE_USER,
      };
    } else {
      console.log("Return Credenciales incorrectas desde FakeAuth");
      return {
        status: STATUS.Error,
        message: "Credenciales incorrectas",
      };
    }
  },
  logout: async () => {
    // Simulamos un pequeño retraso como si fuera una llamada a la API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // No se necesita hacer nada específico en el logout simulado
    return;
  },
};
