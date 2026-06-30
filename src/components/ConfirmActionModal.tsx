import { useEffect } from 'react';

interface ConfirmActionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
}

export default function ConfirmActionModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    description
}: ConfirmActionModalProps) {

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-['Poppins'] antialiased">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-950/20 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Content */}
            <div className="bg-white border border-slate-200/80 w-full max-w-md rounded-2xl p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-150">
                <h3 className="text-lg font-medium text-slate-900 tracking-tight">
                    {title}
                </h3>
                <p className="text-xs text-slate-500 font-light mt-2 leading-relaxed">
                    {description}
                </p>

                <div className="flex items-center justify-end gap-2 mt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-medium tracking-wide transition-all focus:outline-none"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-medium tracking-wide transition-all shadow-sm focus:outline-none"
                    >
                        Deletar
                    </button>
                </div>
            </div>
        </div>
    );
}