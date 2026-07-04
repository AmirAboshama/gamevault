import bcrypt from "bcryptjs";

// Node-only (bcryptjs uses Node's crypto). Never import this from
// middleware.ts or anything else that runs on the Edge Runtime.
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
