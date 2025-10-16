import { getSignInUrl, signOut, withAuth } from "@workos-inc/authkit-nextjs";
import Link from "next/link";

export default async function Header() {
  const { user } = await withAuth();          
  const signInUrl = await getSignInUrl();     

  return (
    <header>
      <div className="container mx-auto my-4 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">Job Board</Link>

        <nav className="flex gap-2">
          {!user && (
            <Link href={signInUrl} prefetch={false}
              className="rounded-md bg-gray-200 py-1 px-2 sm:py-2 sm:px-4">
              Login
            </Link>
          )}

          {user && (
            <form action={async () => { 'use server'; await signOut(); }}>
              <button type="submit" className="rounded-md bg-gray-200 py-1 px-2 sm:py-2 sm:px-4">
                Logout
              </button>
            </form>
          )}

          <Link href="/new-listing" className="rounded-md bg-blue-600 py-1 px-2 sm:py-2 sm:px-4 text-white">
            Post a job
          </Link>
        </nav>
      </div>
    </header>
  );
}

