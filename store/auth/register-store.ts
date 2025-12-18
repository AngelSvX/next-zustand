import { create } from "zustand";
import {
  LoginUserDTO,
  RegisterState,
  RegisterUserDTO,
  UserDTO,
} from "../../lib/types/auth";
import { devtools } from "zustand/middleware";
import { authUser, createUser } from "@/actions/user.actions";

interface RegisterStore extends RegisterState {
  // Estado de Variables
  user: RegisterUserDTO | null;
  userData: UserDTO | null;
  loading: boolean;
  error: string | null;
  success: boolean;
  fetchRegisterUser: (user: RegisterUserDTO) => Promise<void>;
  fetchLoginUser: ({ email, password }: LoginUserDTO) => Promise<void>;
  clearError: () => void;
  logOutCache: () => void;
}

export const useRegisterStore = create<RegisterStore>()(
  devtools(
    (set, get) => ({
      user: null,
      userData: null,
      loading: false,
      error: null,
      success: false,

      fetchRegisterUser: async (user: RegisterUserDTO) => {
        try {
          set({ loading: true });
          await createUser(user);
          set({ loading: false });
        } catch (err) {
          set({
            error: (err as string) || "Un error ocurrió registrando al usuario",
            loading: false,
          });
        }
      },

      fetchLoginUser: async ({ email, password }: LoginUserDTO) => {
        set({ loading: true, error: null });
        try {
          const result = await authUser({ email, password });

          if (result.success && result.user) {
            set({
              success: true,
              userData: result.user,
              loading: false,
              error: null,
            });
          } else {
            set({
              success: false,
              loading: false,
              error: result.error || "Error al iniciar sesión",
            });
          }
        } catch (error) {
          set({
            success: false,
            error:
              (error as string) || "Un error ocurrió registrando al usuario",
            loading: false,
          });
        }
      },

      clearError: () => set({ error: null }),
      logOutCache: () => set({ error: null, userData: null, success: false }),
    }),
    {
      name: "RegisterStore",
    }
  )
);
