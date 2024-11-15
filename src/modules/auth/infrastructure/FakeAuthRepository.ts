// Usuario/infrastructure/FakeAuthRepository.ts
import { AuthRepository } from "@/modules/auth/domain/AuthRepository";
import {
  RegisterResponse,
  LoginResponse,
} from "@/modules/auth/domain/AuthRepository";
import { User } from "@/modules/user/domain/User";
import { STATUS } from "@/shared/types";
import { SignJWT } from 'jose';
import usuariosJSON from "@/data/usuarios.json"

const secretKey = "secretKey";

const FAKE_USER_TERRENO: User = usuariosJSON[1];
const FAKE_USER_TERRENO2: User = usuariosJSON[2];
const FAKE_USER_TERRENO3: User = usuariosJSON[3];
const FAKE_USER_OFICINA: User = usuariosJSON[5];
const FAKE_USER_ADMIN: User = usuariosJSON[0];

const FAKE_ACCESS_TOKEN = "fakeAccessToken";
const FAKE_REFRESH_TOKEN = "fakeRefreshToken";

export const FakeAuthRepository: AuthRepository = {
  login: async (
    email: string,
    password: string
  ): Promise<LoginResponse> => {
    console.log("FakeUserRepository login init");
    // Simulamos un pequeño retraso como si fuera una llamada a la API
    // TODO: Vitest no pasa los test si se simula un retraso, probar con los mocks
    await new Promise((resolve) => setTimeout(resolve, 2000));

    

    // Simulación de login con roles terreno, oficina y admin
    if (email === "terreno1@test.com" && password === "password") {
      const accessToken = await new SignJWT({ user: FAKE_USER_TERRENO })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1d')
        .sign(new TextEncoder().encode(secretKey));

      const refreshToken = await new SignJWT({ user: FAKE_USER_TERRENO })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(secretKey));

      return {
        status: STATUS.Success,
        message: "Credenciales correctas",
        accessToken: accessToken,
        refreshToken: refreshToken,
        authUser: FAKE_USER_TERRENO,
      };
    } else if (email === "terreno2@test.com" && password === "password") {
      const accessToken = await new SignJWT({ user: FAKE_USER_TERRENO2 })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1d')
        .sign(new TextEncoder().encode(secretKey));

      const refreshToken = await new SignJWT({ user: FAKE_USER_TERRENO2 })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(secretKey));
      return {
        status: STATUS.Success,
        message: "Credenciales correctas",
        accessToken: accessToken,
        refreshToken: refreshToken,
        authUser: FAKE_USER_TERRENO2,
      };
    } else if (email === "terreno3@test.com" && password === "password") {
      const accessToken = await new SignJWT({ user: FAKE_USER_TERRENO3 })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1d')
        .sign(new TextEncoder().encode(secretKey));

      const refreshToken = await new SignJWT({ user: FAKE_USER_TERRENO3 })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(secretKey));
      return {
        status: STATUS.Success,
        message: "Credenciales correctas",
        accessToken: accessToken,
        refreshToken: refreshToken,
        authUser: FAKE_USER_TERRENO3,
      };
    } else if (email === "oficina1@test.com" && password === "password") {
      const accessToken = await new SignJWT({ user: FAKE_USER_OFICINA })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1d')
        .sign(new TextEncoder().encode(secretKey));

      const refreshToken = await new SignJWT({ user: FAKE_USER_OFICINA })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(secretKey));
      return {
        status: STATUS.Success,
        message: "Credenciales correctas",
        accessToken: accessToken,
        refreshToken: refreshToken,
        authUser: FAKE_USER_OFICINA,
      };
    } else if (email === "admin@test.com" && password === "password") {
      const accessToken = await new SignJWT({ user: FAKE_USER_ADMIN })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('1d')
        .sign(new TextEncoder().encode(secretKey));

      const refreshToken = await new SignJWT({ user: FAKE_USER_ADMIN })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(secretKey));
      return {
        status: STATUS.Success,
        message: "Credenciales correctas",
        accessToken: accessToken,
        refreshToken: refreshToken,
        authUser: FAKE_USER_ADMIN,
      };
    } else {
      return {
        status: STATUS.Error,
        message: "Credenciales incorrectas",
        authUser: null,
        accessToken: null,
        refreshToken: null,
      };
    }
  },
  logout: async () => {
    // Simulamos un pequeño retraso como si fuera una llamada a la API
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // No se necesita hacer nada específico en el logout simulado
    return;
  },
  register: async (_email, _password) => {
    try {
      const response:RegisterResponse = await new Promise((resolve) => setTimeout(()=> {resolve({status:STATUS.Success,message:"Registro exitoso", user:null})}, 1000));
      return response;
    } catch(e) {
      const response:RegisterResponse = await new Promise((resolve) => setTimeout(()=> {resolve({status:STATUS.Error,message:"Registro fallido", user:null})}, 1000));
      return response;
    }
  },
  recoverPassword: async (_email) => {
    return { status: STATUS.Success, message: "Contraseña recuperada" };
  },
  refreshToken: async (_localRefreshToken) => {
    return { accessToken: FAKE_ACCESS_TOKEN, refreshToken: FAKE_REFRESH_TOKEN };
  },
};
