// auth.store.ts
import { create } from 'zustand';
import { User } from "@/modules/user/domain/User";
import { TOKEN } from "@/shared/types";
import { parseJWT } from "@/shared/utils/jwt";
import { AuthState } from '@/modules/auth/domain/AuthRepository';
import { Auth } from '@/modules/auth/domain/Auth';
import { UserService } from "@/services/";

const createAuthUserEmptyState = ():User|null => {
  const initialState = null;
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
  return payload.user;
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
  setAuthUser: (user) => set({ authUser: user }),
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
    const token = window.localStorage.getItem(TOKEN.ACCESS);
    if (!token) {
      set({ authUser: null });
      return;
    }
    const parsed = parseJWT(token);
    if (!parsed) {
      console.log("El token no es válido.");
      set({ authUser: null });
      return;
    }
    try {
      const { payload } = parsed;
      const user = await UserService.getById(payload.user.id); // Método asíncrono para obtener el usuario actual
      user && set({ authUser: user });
    } catch (error) {
      console.error("Error al obtener la información del usuario:", error);
      //set({ authUser: null });
    }
  }
}));