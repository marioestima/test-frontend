import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import type { Product } from '../dtos/product';
import CustomButton from './CustomButton';

interface ProductCardProps {
    product: Product;
    onEdit: (product: Product) => void;
    onDeleteTrigger: (id: number) => void;
}

export default function ProductCard({ product, onEdit, onDeleteTrigger }: ProductCardProps) {
    return (
        <div
            className="flex flex-col justify-between bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all hover:shadow-md relative group"
        >
            <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-normal tracking-tight text-slate-900 truncate">
                        {product.name}
                    </h3>
                </div>

                <p className="text-xs text-slate-500 font-light leading-relaxed line-clamp-3 min-h-[54px]">
                    {product.description}
                </p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 mt-6 pt-4">
                <span className="text-lg font-medium text-slate-900">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'AOA' }).format(product.price)}
                </span>

                <div className="flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <CustomButton
                        onClick={() => onEdit(product)}
                        className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 rounded-xl transition-all min-h-0 w-9 h-9"
                    >
                        <FiEdit2 size={15} />
                    </CustomButton>
                    <CustomButton
                        onClick={() => onDeleteTrigger(product.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-xl transition-all min-h-0 w-9 h-9"
                    >
                        <FiTrash2 size={15} />
                    </CustomButton>
                </div>
            </div>
        </div>
    );
}