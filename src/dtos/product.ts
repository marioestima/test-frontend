export interface Product {
    id: number;
    name: string;
    price: number;
    description?: string;
    user_id: number;
    created_at?: string;
    updated_at?: string;
}

export interface CreateProductDTO {
    name: string;
    price: number;
    description?: string;
}

export interface UpdateProductDTO {
    name?: string;
    price?: number;
    description?: string;
}