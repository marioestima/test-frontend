import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser, FiMail, FiShield } from 'react-icons/fi';

const roleMapper: Record<string, string> = {
    client: 'Cliente',
    admin: 'Administrador',
    user: 'Utilizador',
    manager: 'Gestor'
};

export default function Header() {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getUserInitials = (name?: string) => {
        if (!name) return '??';
        const parts = name.trim().split(' ');
        if (parts.length > 1) {
            return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
        }
        return parts[0].substring(0, 2).toUpperCase();
    };

    const getTranslatedRole = (role?: string) => {
        if (!role) return 'Cliente';
        const lowerRole = role.toLowerCase();
        return roleMapper[lowerRole] || role;
    };

    return (
        <header className="bg-white border-b border-slate-200 font-['Poppins'] text-slate-900 antialiased sticky top-0 z-40 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

                <div className="flex items-center gap-2.5">
                    
                    <span className="text-sm font-medium tracking-tight text-slate-700 hidden sm:block">
                        Gestão de produtos
                    </span>
                </div>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex items-center gap-3 p-1.5 hover:bg-slate-50 border border-transparent hover:border-slate-200 rounded-xl transition-all focus:outline-none"
                    >
                        <div className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-white text-xs font-semibold tracking-wider shadow-sm transition-transform active:scale-95">
                            {getUserInitials(user?.name)}
                        </div>
                        <div className="hidden md:flex flex-col text-left pr-1">
                            <span className="text-xs font-medium text-slate-900 truncate max-w-[120px]">
                                {user?.name || 'Utilizador'}
                            </span>
                            <span className="text-[10px] text-slate-400 tracking-wide uppercase">
                                {getTranslatedRole(user?.role)}
                            </span>
                        </div>
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200/80 shadow-xl py-3 z-50 transform origin-top-right transition-all animate-in fade-in slide-in-from-top-1">

                            <div className="px-4 pb-3 pt-1 border-b border-slate-100 flex flex-col gap-2.5">
                                <p className="text-[10px] font-thin text-slate-400 ">
                                    Conta Autenticada
                                </p>

                                <div className="space-y-2">
                                    <div className="flex items-center gap-2.5 text-slate-700">
                                        <FiUser size={14} className="text-slate-400 shrink-0" />
                                        <span className="text-xs font-medium text-slate-900 truncate">
                                            {user?.name || 'Não informado'}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2.5 text-slate-700">
                                        <FiMail size={14} className="text-slate-400 shrink-0" />
                                        <span className="text-xs text-slate-500 truncate">
                                            {user?.email || 'Não informado'}
                                        </span>
                                    </div>

                                    {user?.role && (
                                        <div className="flex items-center gap-2.5 text-slate-700">
                                            <FiShield size={14} className="text-slate-400 shrink-0" />
                                            <span className="text-xs text-slate-500">
                                                Nível: {getTranslatedRole(user.role)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="px-2 pt-2">
                                <button
                                    onClick={async () => {
                                        setIsMenuOpen(false);
                                        await logout();
                                    }}
                                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors focus:outline-none"
                                >
                                    <FiLogOut size={14} />
                                    Terminar Sessão
                                </button>
                            </div>

                        </div>
                    )}
                </div>

            </div>
        </header>
    );
}