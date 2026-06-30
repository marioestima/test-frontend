import React, { useState, useEffect } from 'react';
import { FiPlus, FiPackage } from 'react-icons/fi';
import ProductModal from '../../../components/ProductModal';
import ConfirmActionModal from '../../../components/ConfirmActionModal';
import Header from '../../../components/Header';
import CustomButton from '../../../components/CustomButton';
import ProductCard from '../../../components/ProductCard';
import { useProducts } from '../../../hooks/useProducts';
import type { Product, CreateProductDTO } from '../../../dtos/product';

export default function ProductsPage() {
    const {
        products,
        loading,
        fetchProducts,
        createProduct,
        updateProduct,
        deleteProduct
    } = useProducts();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [productIdToDelete, setProductIdToDelete] = useState<number | null>(null);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleCreateOrUpdate = async (productData: CreateProductDTO) => {
        try {
            if (selectedProduct) {
                await updateProduct(selectedProduct.id, productData);
            } else {
                await createProduct(productData);
            }
            await fetchProducts();
            setIsModalOpen(false);
        } catch (err) { }

    };

    const handleDeleteTrigger = (id: number) => {
        setProductIdToDelete(id);
        setIsConfirmOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (productIdToDelete === null) return;

        try {
            await deleteProduct(productIdToDelete);
            await fetchProducts();
        } catch (err) {
        } finally {
            setIsConfirmOpen(false);
            setProductIdToDelete(null);
        }
    };

    const openCreateModal = () => {
        setSelectedProduct(null);
        setIsModalOpen(true);
    };

    const openEditModal = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const productList = products;

    return (
        <div className="min-h-screen bg-slate-50 font-['Poppins'] text-slate-900 antialiased">
            <Header />

            <div className="px-4 py-8 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto space-y-8">

                    <div className="flex items-center justify-between gap-4  pb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-white text-slate-800 rounded-xl border border-slate-200 shadow-sm">
                                <FiPackage size={22} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-light tracking-tight text-slate-900">
                                    Seus Produtos
                                </h1>
                            </div>
                        </div>

                        <div className="w-52">
                            <CustomButton
                                onClick={openCreateModal}
                                disabled={loading}
                                buttonText='Adicionar Produto'
                            >
                                <FiPlus size={14} />
                            </CustomButton>
                        </div>
                    </div>

                    {productList.length === 0 && !loading ? (
                        <div className="flex flex-col items-center justify-center p-16 bg-white rounded-2xl border border-slate-100 text-center shadow-sm">
                            <FiPackage size={40} className="text-slate-300 mb-3" />
                            <p className="text-sm text-slate-400 font-light">
                                Nenhum item catalogado sob esta conta de cliente.
                            </p>
                        </div>
                    ) : (
                        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
                            {productList.map((product: Product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onEdit={openEditModal}
                                    onDeleteTrigger={handleDeleteTrigger}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleCreateOrUpdate}
                product={selectedProduct}
            />

            <ConfirmActionModal
                isOpen={isConfirmOpen}
                onClose={() => {
                    setIsConfirmOpen(false);
                    setProductIdToDelete(null);
                }}
                onConfirm={handleConfirmDelete}
                title="Deletar produto"
                description="Tem certeza que deseja remover este item permanentemente do catálogo? Esta ação não poderá ser desfeita."
            />
        </div>
    );
}