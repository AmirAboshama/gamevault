import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import RegisterForm from "@/components/auth/RegisterForm";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Register" };
export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/profile");

  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
      <h1 className="text-xl font-semibold text-white">Create your account</h1>
      <RegisterForm />
      <p className="mt-4 text-sm text-ludex-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-ludex-accent hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
