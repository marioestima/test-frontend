import React, { useState } from 'react';
import {
    FiUsers,
    FiTrendingUp,
    FiSearch,
    FiRefreshCw,
    FiMoreVertical
} from 'react-icons/fi';
import { useUsers } from '../../../hooks/useUsers';
import type { User } from '../../../dtos/user';

const dateFormatOptions: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
};

export const DashboardAdmin: React.FC = () => {
    const { users, count, loading, refresh } = useUsers();
    const [search, setSearch] = useState<string>('');

    const filteredClients = (users || []).filter((client: User) =>
        client.name?.toLowerCase().includes(search.toLowerCase()) ||
        client.email?.toLowerCase().includes(search.toLowerCase())
    );

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        if (isNaN(date.getTime())) return 'Data inválida';
        return date.toLocaleDateString('pt-BR', dateFormatOptions);
    };

    return (
        <div className="min-h-screen bg-slate-50 font-['Poppins'] text-slate-800 p-6 md:p-10">
            <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Visão Geral Administrativa</h1>
                    <p className="text-sm text-slate-500">Gerencie usuários, monitore métricas e controle o acesso ao sistema.</p>
                </div>
                <button
                    onClick={refresh}
                    className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm w-fit"
                >
                    <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    Atualizar Dados
                </button>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                    <div className="space-y-2">
                        <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total de Clientes</span>
                        <h3 className="text-3xl font-bold text-slate-900">
                            {loading ? '...' : count.toLocaleString()}
                        </h3>
                        <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium inline-flex items-center gap-1">
                            <FiTrendingUp className="w-3 h-3" /> Base ativa
                        </span>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg text-blue-600">
                        <FiUsers className="w-6 h-6" />
                    </div>
                </div>
            </section>

            <main className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-80">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Buscar por nome ou e-mail..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                <th className="px-6 py-4">Nome do Cliente</th>
                                <th className="px-6 py-4">Endereço de E-mail</th>
                                <th className="px-6 py-4">Data de Registro</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-10 text-slate-400">Carregando registros...</td>
                                </tr>
                            ) : filteredClients.length > 0 ? (
                                filteredClients.map((client: User) => (
                                    <tr key={client.id} className="hover:bg-slate-50/70 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">{client.name}</td>
                                        <td className="px-6 py-4 text-slate-600">{client.email}</td>
                                        <td className="px-6 py-4 text-slate-500">{formatDate(client.createdAt)}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                                                Ativo
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button type="button" className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors">
                                                <FiMoreVertical className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center py-10 text-slate-500">Nenhum registro encontrado.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};