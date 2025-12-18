import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col">
        <p> Práctica de React Zustand </p>
        <Link href="/login" className="font-bold mt-10 border-white border-2 px-2 py-3 hover:bg-white duration-200 ease-in hover:text-black text-center"> Ir a Práctica (Login) </Link>
      </div>
    </div>
  );
}
