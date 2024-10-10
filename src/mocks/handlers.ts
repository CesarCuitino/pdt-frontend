import { http, HttpResponse } from "msw";
import { User } from "@/modules/user/domain/User";
import { LoginResponse, LoginRequest } from "@/modules/auth/domain/AuthRepository";
import { STATUS } from "@/shared/types";
import usuariosJSON from "@/data/usuarios.json"

const API_URL = 'http://localhost:3030';
const FAKE_USER: User = usuariosJSON[1];
const FAKE_ACCESS_TOKEN = "fakeAccessToken";
const FAKE_REFRESH_TOKEN = "fakeRefreshToken";

// Función de autenticación simulada
function isAuthenticUser(email: string, password: string): boolean {
  // Aquí iría tu lógica de autenticación real (comparación con base de datos, etc.)
  // Por ahora, simulamos una autenticación exitosa para el usuario "terreno@test.com"
  return email === "terreno@test.com" && password === "password";
}

// Handlers de MSW para simular la solicitud de inicio de sesión
export const handlers = [
  http.post<LoginRequest, LoginResponse>(
    `${API_URL}/auth/login`,
    async ({ request }) => {
      const info = await request.formData();
      const email = info.get("email") as string;
      const password = info.get("password") as string;
      // Extraemos el email y contraseña del cuerpo de la solicitud
      console.log("probando")
      // Verificamos si las credenciales son válidas
      if (isAuthenticUser(email, password)) {
        // Simulamos un inicio de sesión exitoso
        return HttpResponse.json({
          status: STATUS.Success,
          accessToken: FAKE_ACCESS_TOKEN,
          refreshToken: FAKE_REFRESH_TOKEN,
          authUser: FAKE_USER,
        });
      } else {
        // Simulamos un inicio de sesión fallido
        return HttpResponse.json(
          {
            authUser:null,
            status: STATUS.Error,
            message: "Credenciales incorrectas",
          }
        );
      }
    }
  ),
];
