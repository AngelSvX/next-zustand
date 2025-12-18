'use client'

import { logOut } from "@/actions/user.actions"
import { useRegisterStore } from "@/store/auth/register-store"

function UserMain() {

  const { userData, logOutCache } = useRegisterStore((state) => state)

  console.log(userData)

  return (
    <div>
      Página del Usuario
      <button
        onClick={() => {
          logOutCache()
          logOut() 
        }}
        className="px-4 py-2 bg-red-700 text-white font-semibold rounded-lg shadow-lg hover:bg-red-600 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
      >
        Cerrar Sesión
      </button>
    </div>
  )
}

export default UserMain
