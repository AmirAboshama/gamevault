import type { Metadata } from "next";
import LogoutButton from "@/components/auth/LogoutButton";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Your profile" };
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser();

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <h1 className="text-xl font-semibold text-white">Your profile</h1>

      <dl className="mt-6 space-y-4 rounded-xl border border-ludex-border bg-ludex-surface p-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-ludex-muted">Name</dt>
          <dd className="text-white">{user.name}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ludex-muted">Email</dt>
          <dd className="text-white">{user.email}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ludex-muted">Role</dt>
          <dd className="capitalize text-white">{user.role}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ludex-muted">Member since</dt>
          <dd className="text-white">
            {new Date(user.createdAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <LogoutButton className="rounded-full border border-ludex-border px-4 py-2 text-sm text-white hover:bg-ludex-surface-alt" />
      </div>
    </div>
  );
}
