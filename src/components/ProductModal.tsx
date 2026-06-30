import React, { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import CustomInput from './CustomInput';
import CustomButton from './CustomButton';
import type { Product } from '../dtos/product';

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (productData: Omit<Product, 'id' | 'user_id'>) => Promise<void>;
    product?: Product | null;
}

export default function ProductModal({ isOpen, onClose, onSave, product }: ProductModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                description: product.description || '',
                price: product.price !== undefined ? String(product.price) : ''
            });
        } else {
            setFormData({ name: '', description: '', price: '' });
        }
    }, [product, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSave({
                name: formData.name,
                description: formData.description || undefined,
                price: Number(formData.price)
            });
            onClose();
        } catch (error) {
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-fade-in font-['Poppins']">
            <div className="w-full max-w-md bg-white rounded-2xl p-6 border border-slate-100 shadow-xl relative space-y-6">

                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-light text-slate-900">
                        {product ? 'Editar Produto' : 'Novo Produto'}
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <FiX size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <CustomInput
                        inputId="name"
                        name="name"
                        type="text"
                        label="Nome do Produto"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ex: Tênis Air Max"
                    />

                    <CustomInput
                        inputId="description"
                        name="description"
                        type="text"
                        label="Descrição"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Breve descrição do item"
                    />

                    <CustomInput
                        inputId="price"
                        name="price"
                        type="number"
                        label="Preço"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="0.00"
                    />

                    <div className="pt-2">
                        <CustomButton buttonText={loading ? 'Salvando...' : 'Salvar Produto'} />
                    </div>
                </form>
            </div>
        </div>
    );
}