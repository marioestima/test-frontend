export const UserRole = {
    CLIENT: "client",
    ADMIN: "admin",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];