import type { UserRole } from "../shared/user.enums";

export interface User {
    id: string | number;
    name: string;
    email: string;
    role: UserRole;
    createdAt?: string;
}

export interface AuthResponseData {
    access_token: string;
    token_type: string;
    expires_in: number;
    user: User;
}

export interface LoginDTO {
    email: string;
    password?: string;
}

export interface RegisterDTO {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}