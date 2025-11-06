import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

const useAuthStore = create((set) => {
  const token = localStorage.getItem("token");
  const user = token ? jwtDecode(token) : null;

  return {
    user,
    token,
    login: (token) => {
      localStorage.setItem("token", token);
      const user = jwtDecode(token);
      set({ token, user });
    },
    logout: () => {
      localStorage.removeItem("token");
      set({ token: null, user: null });
    },
  };
});

export default useAuthStore;
