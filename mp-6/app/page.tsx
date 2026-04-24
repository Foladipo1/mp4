import { auth, signIn, signOut } from "@/auth"
import Image from "next/image"

export default async function Home() {
  const session = await auth()

  if (!session) {
    return (
        <main className="min-h-screen flex items-center justify-center">
          <form
              action={async () => {
                "use server"
                await signIn("google")
              }}
          >
            <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Sign in with Google
            </button>
          </form>
        </main>
    )
  }

  return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          {session.user?.image && (
              <Image
                  src={session.user.image}
                  alt="Profile picture"
                  width={80}
                  height={80}
                  className="rounded-full"
              />
          )}
          <h1 className="text-2xl font-bold">{session.user?.name}</h1>
          <p className="text-gray-500">{session.user?.email}</p>
        </div>
      </main>
  )
}