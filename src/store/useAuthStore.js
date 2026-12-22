import { createStore } from "zustand/vanilla";
import { createJSONStorage, persist } from "zustand/middleware";

const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const createAuthStore = () =>
  createStore(
    persist(
      (set) => ({
        token: null,
        username: null,
        login: ({ token, username }) => set({ token, username }),
        logout: () => set({ token: null, username: null }),
      }),
      {
        name: "auth",
        storage: createJSONStorage(() =>
          typeof window === "undefined" ? noopStorage : localStorage,
        ),
      },
    ),
  );

export default createAuthStore;
