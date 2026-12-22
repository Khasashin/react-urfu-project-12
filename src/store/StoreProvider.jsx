import { createContext, useContext } from "react";
import { useStore } from "zustand";

const AuthStoreContext = createContext(null);
const UiStoreContext = createContext(null);

export const StoreProvider = ({ authStore, uiStore, children }) => (
  <AuthStoreContext.Provider value={authStore}>
    <UiStoreContext.Provider value={uiStore}>{children}</UiStoreContext.Provider>
  </AuthStoreContext.Provider>
);

export const useAuthStore = (selector) => {
  const store = useContext(AuthStoreContext);
  if (!store) {
    throw new Error("Missing AuthStoreProvider");
  }
  return useStore(store, selector);
};

export const useUiStore = (selector) => {
  const store = useContext(UiStoreContext);
  if (!store) {
    throw new Error("Missing UiStoreProvider");
  }
  return useStore(store, selector);
};
