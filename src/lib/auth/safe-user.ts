import type { UserDocument } from "@/models/User";
import type { SafeUser } from "@/types/auth";

type LeanUser = Pick<UserDocument, "name" | "email" | "role" | "createdAt"> & { _id: unknown };

export function toSafeUser(doc: LeanUser): SafeUser {
  return {
    id: String(doc._id),
    name: doc.name,
    email: doc.email,
    role: doc.role as SafeUser["role"],
    createdAt: new Date(doc.createdAt as unknown as string).toISOString(),
  };
}
