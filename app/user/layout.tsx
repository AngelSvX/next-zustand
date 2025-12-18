import { requireAuth } from "@/lib/helpers/authHelper";


export default async function UserLayout({children} : {children: React.ReactNode}) {

  await requireAuth()

  return (
    <main>
      {
        children
      }
    </main>
  )
}