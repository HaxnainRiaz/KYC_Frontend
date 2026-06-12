import { create } from "zustand";
import { authService } from "@/services/auth.service";
import { tokenStorage } from "@/utils/tokenStorage";

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true, // initial load

  setAuth: (user, accessToken, refreshToken) => {
    tokenStorage.setAuthData(accessToken, refreshToken, user);
    set({
      user,
      accessToken,
      refreshToken,
      isAuthenticated: !!accessToken,
      isLoading: false
    });
  },

  clearAuth: () => {
    tokenStorage.clearAuthData();
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false
    });
  },

  loadAuthFromStorage: () => {
    const accessToken = tokenStorage.getAccessToken();
    const refreshToken = tokenStorage.getRefreshToken();
    const user = tokenStorage.getUser();

    if (accessToken && user) {
      set({
        user,
        accessToken,
        refreshToken,
        isAuthenticated: true,
        isLoading: false
      });
    } else {
      get().clearAuth();
    }
  },

  logout: async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout failed on backend", error);
    } finally {
      get().clearAuth();
    }
  }
}));
