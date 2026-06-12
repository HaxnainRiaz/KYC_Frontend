import { create } from "zustand";

export const useUiStore = create((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  sessionTimeoutWarningOpen: false,
  setSessionTimeoutWarningOpen: (open) => set({ sessionTimeoutWarningOpen: open }),
  
  activeModals: {},
  openModal: (modalId) => set((state) => ({ activeModals: { ...state.activeModals, [modalId]: true } })),
  closeModal: (modalId) => set((state) => ({ activeModals: { ...state.activeModals, [modalId]: false } }))
}));
