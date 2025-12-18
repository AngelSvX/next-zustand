'use client'

import { LoginUserDTO } from "@/lib/types/auth"
import { useRegisterStore } from "@/store/auth/register-store"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChangeEvent, useEffect, useState } from "react"

function LoginPage() {

  const [viewPass, setViewPass] = useState<boolean>(false)

  const [data, setData] = useState<LoginUserDTO>({
    email: "",
    password: ""
  })


  const { success, fetchLoginUser, error, } = useRegisterStore((state) => state)

  const router = useRouter()

  useEffect(() => {
    if (success) {
      router.push("/user")
      router.refresh()
    }
  }, [success])

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="w-full max-w-md rounded-xl shadow-2xl overflow-hidden md:max-w-lg transition-all duration-300">
        <div className="p-8 md:p-10">

          <h2 className="text-4xl font-extrabold text-center mb-2 text-gray-400">
            Iniciar Sesión
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Accede a tu cuenta para continuar
          </p>

          <form className="space-y-6">

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-400"
              >
                Correo Electrónico
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="ejemplo@dominio.com"
                  className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setData(data => ({ ...data, email: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-400"
              >
                Contraseña
              </label>
              <div className="mt-1">
                {
                  viewPass ?
                    (
                      <input
                        id="password"
                        name="password"
                        type="text"
                        required
                        placeholder="Tu contraseña"
                        className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => { setData(data => ({ ...data, password: e.target.value })) }}
                      />
                    )
                    :
                    (
                      <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        placeholder="••••••••"
                        className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => { setData(data => ({ ...data, password: e.target.value })) }}
                      />
                    )
                }
                <button type="button" onClick={() => {
                  viewPass === true ? setViewPass(false) : setViewPass(true)
                }}>
                  mostrar
                </button>
              </div>
            </div>

            <div>
              <button
                type="button"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                onClick={() => { fetchLoginUser(data) }}
              >
                Acceder
              </button>
            </div>
          </form>
          <Link className="pt-2 text-gray-300" href="/registro">¿Aún no tienes una cuenta?</Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
