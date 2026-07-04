import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Log in" };
export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { next?: string };
}) {
  const user = await getCurrentUser();
  if (user) redirect("/profile");

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
      <h1 className="text-xl font-semibold text-white">Log in</h1>
      <LoginForm nextPath={searchParams.next} />
      <p className="mt-4 text-sm text-ludex-muted">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-ludex-accent hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
