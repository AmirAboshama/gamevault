import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";
import { getSessionPayload } from "@/lib/session";

export default async function NavAuthLinks() {
  const session = await getSessionPayload();

  if (!session) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <Link href="/login" className="text-ludex-muted hover:text-white">
          Log in
        </Link>
        <Link
          href="/register"
          className="rounded-full bg-ludex-accent px-3 py-1.5 font-medium text-ludex-accent-ink hover:opacity-90"
        >
          Register
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <Link href="/profile" className="text-white hover:text-ludex-accent">
        {session.name}
      </Link>
      <LogoutButton />
    </div>
  );
}
