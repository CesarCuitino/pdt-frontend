// auth.store.ts
import { create } from 'zustand';
import { isUser, User } from "@/modules/user/domain/User";
import { TOKEN } from "@/shared/types";
import { parseJWT } from "@/shared/utils/jwt";
import { AuthState } from '@/modules/auth/domain/AuthRepository';
import { Auth } from '@/modules/auth/domain/Auth';
import { UserService } from "@/services/";
import { snackbar } from "@/shared/utils/snackbarManager";

const createAuthUserEmptyState = ():User|null => {
  const initialState = null;
  const storedUser = localStorage.getItem("pdt_user");
  if (storedUser) {
    return JSON.parse(storedUser);
  } 
  return initialState;
  /*
  const token = window.localStorage.getItem(TOKEN.ACCESS);
  if (!token) {
    return initialState;
  }
  const parsed = parseJWT(token);
  if (!parsed) {
    console.log("El token no es válido.");
    return initialState;
  }
  const { payload } = parsed;
  return payload.user;*/
};

interface AuthStore extends AuthState {
  setAuthUser: (user: User) => void;
  setTokens: (auth: Auth) => void;
  clearAuth: () => void;
  initializeAuthUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  authUser: createAuthUserEmptyState(),
  accessToken: localStorage.getItem(TOKEN.ACCESS),
  refreshToken: localStorage.getItem(TOKEN.REFRESH),
  setAuthUser: (user) => {
    console.log("setAuthUser", user);
    console.log("isUser en setAuthUser", isUser(user));
    if(isUser(user)) {
      localStorage.setItem("pdt_user", JSON.stringify(user));
      set({ authUser: user });
    }
    snackbar.error("El usuario no es válido");
  },
  setTokens: (auth) => {
    localStorage.setItem(TOKEN.ACCESS, auth.accessToken || '');
    localStorage.setItem(TOKEN.REFRESH, auth.refreshToken || '');
    set({ accessToken: auth.accessToken, refreshToken: auth.refreshToken });
  },
  clearAuth: () => {
    localStorage.removeItem(TOKEN.ACCESS);
    localStorage.removeItem(TOKEN.REFRESH);
    set({ authUser: null, accessToken: null, refreshToken: null });
  },
  initializeAuthUser: async () => {
    console.log("initializeAuthUser");
    const storedUser = localStorage.getItem("pdt_user");
    if (!storedUser) {
      set({ authUser: null });
      return;
    }
    try {
      const loggedUser = JSON.parse(storedUser);
      const user = await UserService.getById(loggedUser.id); // Método asíncrono para obtener el usuario actual
      user && set({ authUser: user });
    } catch (error) {
      console.error("Error al obtener la información del usuario desde el servidor", error);
      const loggedUser = JSON.parse(storedUser);
      console.log("loggedUser", loggedUser);
      set({ authUser: loggedUser });
      snackbar.error("Error al obtener la información del usuario desde el servidor, funcionara con los datos del usuario almacenado en el localStorage");
      return;
    }
  }
}));