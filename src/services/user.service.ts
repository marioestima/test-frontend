import { http } from "../api/http";
import { endpoints } from "../api/endpoints";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token") || localStorage.getItem("access_token");
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

export const userService = {
    async getAll() {
        try {
            const response = await http.get("AUTH", endpoints.admin.listUsers, getAuthHeaders());
            return response;
        } catch (error) {
            throw error;
        }
    },

    async count() {
        try {
            const response = await http.get("AUTH", endpoints.admin.countUsers, getAuthHeaders());
            return response;
        } catch (error) {
            throw error;
        }
    }
};