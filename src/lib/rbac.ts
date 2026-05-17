import type { Role } from "./types";

export const permissions = {
  SUPER_ADMIN: ["*"],
  ADMIN: [
    "guards:write",
    "jobs:write",
    "attendance:write",
    "reports:read",
    "webhooks:write",
    "users:write"
  ],
  OPERATIONS: ["guards:read", "jobs:write", "attendance:write", "reports:read"],
  SUPERVISOR: ["guards:read", "jobs:write", "attendance:write"],
  GUARD: ["self:read", "attendance:self", "jobs:self"]
} satisfies Record<Role, string[]>;

export function can(role: Role, permission: string) {
  const granted = permissions[role];
  return granted.includes("*") || granted.includes(permission);
}
