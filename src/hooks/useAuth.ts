import { useEffect, useState } from "react";
import { STATUS } from "@/shared/types";
import { AuthService } from "@/services";
import { useAuthStore } from "@/stores/auth.store"; // Asegúrate de que la ruta sea correcta
import { useDrawerStore } from "@/stores/drawer.store";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const resetDrawers = useDrawerStore((state) => state.resetDrawers);
  const authUser = useAuthStore((state) => state.authUser);
  const setAuthUser = useAuthStore((state) => state.setAuthUser);
  const setTokens = useAuthStore((state) => state.setTokens);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const initializeAuthUser = useAuthStore((state) => state.initializeAuthUser);
  
  const handleLogout = async () => {
    setIsLoading(true);
    await AuthService.logout();
    resetDrawers();
    clearAuth();
    setIsLoading(false);
  };

  const handleLogin = async (email: string, password: string) => {
      setIsLoading(true);
      const response = await AuthService.login(email, password);
      if(response.status === STATUS.Success) {
        if (response.authUser && response.accessToken && response.refreshToken) {
          setTokens({ accessToken: response.accessToken, refreshToken: response.refreshToken });
          setAuthUser(response.authUser);
        }
      }
      setIsLoading(false);
      return response;
};

  const handleRegister = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      await AuthService.register(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecoverPassword = async (email: string) => {
    setIsLoading(true);
    try {
      const response = await AuthService.recoverPassword(email);
      return response;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      setIsLoading(true);
      await initializeAuthUser();
      setIsLoading(false);
      setIsInitialized(true);
    };
    authUser && !isInitialized && initialize();
  }, [initializeAuthUser, authUser, isInitialized]);

  return {
    handleLogin,
    handleLogout,
    handleRegister,
    handleRecoverPassword,
    isLoading,
    isInitialized,
    authUser,
    setAuthUser,
  };
};