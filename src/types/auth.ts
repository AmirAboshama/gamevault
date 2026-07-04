export type Role = "user" | "admin";

// What we embed in the JWT — kept minimal so pages can read basic identity
// (name, role) without a database round trip.
export interface SessionPayload {
  sub: string;
  name: string;
  role: Role;
}

// What API responses and pages are allowed to expose — passwordHash never
// appears here.
export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}
