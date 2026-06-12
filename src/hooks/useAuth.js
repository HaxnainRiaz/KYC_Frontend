import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { authService } from "@/services/auth.service";

export const useAuth = () => {
  const { 
    user, 
    isAuthenticated, 
    isLoading, 
    setAuth, 
    clearAuth, 
    loadAuthFromStorage, 
    logout: storeLogout 
  } = useAuthStore();

  useEffect(() => {
    // Load from storage initially
    loadAuthFromStorage();
  }, [loadAuthFromStorage]);

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      if (response.success && response.data) {
        const { user: userData, accessToken, refreshToken } = response.data;
        setAuth(userData, accessToken, refreshToken);
        return { success: true };
      }
      return { success: false, error: "Invalid response format" };
    } catch (error) {
      return { success: false, error };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      if (response.success && response.data) {
        const { user: newUser, accessToken, refreshToken } = response.data;
        setAuth(newUser, accessToken, refreshToken);
        return { success: true };
      }
      return { success: false, error: "Invalid response format" };
    } catch (error) {
      return { success: false, error };
    }
  };

  const logout = async () => {
    await storeLogout();
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout
  };
};
