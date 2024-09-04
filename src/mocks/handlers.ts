import { http, HttpResponse } from "msw";
import { User, ROLES } from "@/modules/usuarios/domain/User";
import { LoginResponseBody } from "@/modules/usuarios/infrastructure/ApiUserRepository.ts";
import { STATUS } from "@/shared/types";

interface LoginRequestBody {
  email: string;
  password: string;
}

const API_URL = import.meta.env.API_URL;
const FAKE_USER: User = {
  id: 1,
  nombre: "Lucho Terreno",
  email: "terreno@test.com",
  roles: [ROLES.Admin, ROLES.Oficina, ROLES.Terreno],
  active: true,
  empresa: {
    nombre: "Empresa Test",
  },
};
const FAKE_ACCESS_TOKEN = "fakeAccessToken";
const FAKE_REFRESH_TOKEN = "fakeRefreshToken";

// Función de autenticación simulada (reemplaza con tu lógica real)
function isAuthenticUser(email: string, password: string): boolean {
  // Aquí iría tu lógica de autenticación real (comparación con base de datos, etc.)
  // Por ahora, simulamos una autenticación exitosa para el usuario "terreno@test.com"
  return email === "terreno@test.com" && password === "password";
}

// Handlers de MSW para simular la solicitud de inicio de sesión
export const handlers = [
  http.post<LoginRequestBody, LoginResponseBody>(
    `${API_URL}/auth/login`,
    async ({ request }) => {
      const info = await request.formData();
      const email = info.get("email") as string;
      const password = info.get("password") as string;
      // Extraemos el email y contraseña del cuerpo de la solicitud

      // Verificamos si las credenciales son válidas
      if (isAuthenticUser(email, password)) {
        // Simulamos un inicio de sesión exitoso
        return HttpResponse.json({
          status: STATUS.Success,
          accessToken: FAKE_ACCESS_TOKEN,
          refreshToken: FAKE_REFRESH_TOKEN,
          user: FAKE_USER,
        });
      } else {
        // Simulamos un inicio de sesión fallido
        return HttpResponse.json(
          {
            status: STATUS.Error,
            message: "Credenciales inválidas",
          },
          {
            status: 401, // Código de estado HTTP para "Unauthorized"
          }
        );
      }
    }
  ),
];
