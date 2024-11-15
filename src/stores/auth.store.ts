import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { isUser, User } from "@/modules/user/domain/User";
import { AuthState } from '@/modules/auth/domain/AuthRepository';
import { Auth } from '@/modules/auth/domain/Auth';
import { UserService } from "@/services/";
import { snackbar } from "@/shared/utils/snackbarManager";
import CryptoJS from 'crypto-js';

// Clave secreta para encriptación
const ENCRYPTION_KEY = import.meta.env.VITE_SECRET_KEY || 'your-secret-key';

// Funciones auxiliares para encriptación/desencriptación
const encryptData = (data: any): string => {
  try {
    if (!data) return '';
    const jsonString = JSON.stringify(data);
    return CryptoJS.AES.encrypt(jsonString, ENCRYPTION_KEY).toString();
  } catch (error) {
    console.error('Error al encriptar:', error);
    return '';
  }
};

const decryptData = (encryptedData: string): any => {
  try {
    if (!encryptedData) return null;
    const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedString);
  } catch (error) {
    console.error('Error al desencriptar:', error);
    return null;
  }
};

interface AuthStore extends AuthState {
  setAuth: (user: User, auth: Auth) => void;
  clearAuth: () => void;
  initializeAuthUser: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      authUser: null,
      accessToken: null,
      refreshToken: null,
      
      setAuth: (user, auth) => {
        if (isUser(user)) {
          set({ 
            authUser: user,
            accessToken: auth.accessToken,
            refreshToken: auth.refreshToken
          });
          return;
        }
        snackbar.error("El usuario no es válido");
      },
      
      clearAuth: () => {
        set({ 
          authUser: null, 
          accessToken: null, 
          refreshToken: null 
        });
      },
      
      initializeAuthUser: async () => {
        const state = useAuthStore.getState();
        if (!state.authUser) {
          set({ authUser: null });
          return;
        }

        try {
          const user = await UserService.getById(state.authUser.id);
          console.log("user en initializeAuthUser", user);
          if(isUser(user)) {
            set({ authUser: user });
          } else {
            snackbar.error("Error al inicializar el Usuario: El usuario no es válido");
          }
        } catch (error) {
          console.error("Error al obtener la información del usuario desde el servidor", error);
          snackbar.error("Error al obtener la información del usuario desde el servidor, funcionara con los datos del usuario almacenado");
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        authUser: state.authUser,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
      storage: {
        getItem: (name) => {
          console.log("getItem", name);
          const encryptedStr = localStorage.getItem(name);
          if (!encryptedStr) return null;
          return decryptData(encryptedStr);
        },
        setItem: (name, value) => {
          console.log("setItem", name, value);
          const encryptedValue = encryptData(value);
          localStorage.setItem(name, encryptedValue);
        },
        removeItem: (name) => localStorage.removeItem(name),
      },
    }
  )
);