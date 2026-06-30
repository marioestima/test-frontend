import { endpoints } from "../api/endpoints";
import { http, type ApiResponse } from "../api/http";
import type { AuthResponseData, LoginDTO, RegisterDTO, User } from "../dtos/user";

export const authService = {
    async login(data: LoginDTO): Promise<ApiResponse<AuthResponseData>> {
        return http.post<AuthResponseData, LoginDTO>("AUTH", endpoints.auth.login, data);
    },

    async register(data: RegisterDTO): Promise<ApiResponse<User>> {
        return http.post<User, RegisterDTO>("AUTH", endpoints.auth.register, data);
    },

    async me(): Promise<ApiResponse<User>> {
        return http.get<User>("AUTH", endpoints.auth.me);
    },

    async logout(): Promise<ApiResponse<void>> {
        return http.post<void, undefined>("AUTH", endpoints.auth.logout, undefined);
    },

    async refresh(): Promise<ApiResponse<AuthResponseData>> {
        return http.post<AuthResponseData, undefined>("AUTH", endpoints.auth.refresh, undefined);
    }
};