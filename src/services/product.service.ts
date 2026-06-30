import type { CreateProductDTO, Product, UpdateProductDTO } from "../dtos/product";
import { http, type ApiResponse } from "../api/http";
import { endpoints } from "../api/endpoints";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token") || localStorage.getItem("access_token");
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

export const productService = {
    async getAll(): Promise<ApiResponse<Product[]>> {
        const j = await http.get<Product[]>(
            "PRODUCT",
            endpoints.products.list,
            getAuthHeaders()
        );

        console.log(j)
        return j

    },
    async create(data: CreateProductDTO): Promise<ApiResponse<Product>> {
        const j = await http.post<Product, CreateProductDTO>(
            "PRODUCT",
            endpoints.products.create,
            data,
            getAuthHeaders()
        );

        console.log(j)

        return j
    },

    async update(id: number | string, data: UpdateProductDTO): Promise<ApiResponse<Product>> {
        return http.put<Product, UpdateProductDTO>(
            "PRODUCT",
            endpoints.products.update(id),
            data,
            getAuthHeaders()
        );
    },

    async delete(id: number | string): Promise<ApiResponse<void>> {
        return http.delete<void>(
            "PRODUCT",
            endpoints.products.delete(id),
            getAuthHeaders()
        );
    }
};