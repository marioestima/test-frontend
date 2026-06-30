import { useState, useCallback } from "react";
import toast from "react-hot-toast";
import { productService } from "../services/product.service";
import type { CreateProductDTO, Product, UpdateProductDTO } from "../dtos/product";

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const normalize = (res: any): any => {
        return res?.data ?? res;
    };

    const fetchProducts = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await productService.getAll();

            const raw = normalize(response);
            const data: Product[] = Array.isArray(raw) ? raw : [];

            setProducts(data);

        } catch (err: any) {
            const msg = err.message || "Falha ao carregar a lista de produtos.";
            setError(msg);
            toast.error(msg);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const createProduct = useCallback(async (data: CreateProductDTO) => {
        setLoading(true);
        try {
            const response = await productService.create(data);

            const product: Product = normalize(response);

            if (product) {
                setProducts((prev) => [...prev, product]);
                toast.success("Produto criado com sucesso!");
                return product;
            }

        } catch (err: any) {
            const msg = err.message || "Erro ao tentar criar o produto.";
            toast.error(msg);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const updateProduct = useCallback(async (id: number | string, data: UpdateProductDTO) => {
        setLoading(true);
        try {
            const response = await productService.update(id, data);

            const updatedProduct: Product = normalize(response);

            if (updatedProduct) {
                setProducts((prev) =>
                    prev.map((product) =>
                        product.id === Number(id) ? updatedProduct : product
                    )
                );

                toast.success("Produto atualizado com sucesso!");
                return updatedProduct;
            }

        } catch (err: any) {
            const msg = err.message || "Erro ao tentar atualizar o produto.";
            toast.error(msg);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteProduct = useCallback(async (id: number | string) => {
        setLoading(true);
        try {
            await productService.delete(id);

            setProducts((prev) =>
                prev.filter((product) => product.id !== Number(id))
            );

            toast.success("Produto removido com sucesso!");

        } catch (err: any) {
            const msg = err.message || "Erro ao tentar eliminar o produto.";
            toast.error(msg);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        products,
        loading,
        error,
        fetchProducts,
        createProduct,
        updateProduct,
        deleteProduct,
    };
}