"use server";

import { LoginUserDTO, RegisterUserDTO } from "@/lib/types/auth";
import {
  authUserService,
  createUserService,
} from "@/lib/repositories/user.repository";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/helpers/authHelper";

export const createUser = async ({
  username,
  email,
  password,
}: RegisterUserDTO) => {
  try {
    await createUserService({ username, email, password });
    return { success: true };
  } catch (error) {
    throw error;
  }
};

export const authUser = async ({ email, password }: LoginUserDTO) => {
  try {
    const result = await authUserService({
      email,
      password,
    });

    if (!result.found) {
      return {
        success: false,
        error: "Usuario no encontrado",
      };
    }

    if(!result.isMatch){
      return{
        success: false,
        error: "Contraseña incorrecta."
      }
    }

    const authCookies = await cookies();

    authCookies.set({
      name: "auth-jwt",
      value: result.token as string,
    });

    const user = await requireAuth()

    return{
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    }

  } catch (error) {
    throw error;
  }
};

export const logOut = async () => {
  const authCookies = await cookies();
  authCookies.delete("auth-jwt");
  redirect("/login");
};
