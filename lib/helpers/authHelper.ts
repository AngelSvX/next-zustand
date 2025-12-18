import { cookies } from "next/headers";
import jwt from 'jsonwebtoken'
import { UserDTO } from "../types/auth";
import { redirect } from "next/navigation";

export const getAuthUser = async () => {
  const authCookies = await cookies();

  const token = authCookies.get("auth-jwt")?.value;

  if (!token) {
    return null;
  }

  try {

    const user = jwt.verify(
      token,
      process.env.JWT_KEY as string
    ) as UserDTO

    return user

  } catch (error) {
    return null
  }
};

export const requireAuth = async () => {
  const user = await getAuthUser()

  

  if(!user){
    redirect("/login")
  }

  return user;

}