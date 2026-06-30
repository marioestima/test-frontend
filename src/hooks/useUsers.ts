import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { userService } from '../services/user.service';
import type { User } from '../dtos/user';

export const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [count, setCount] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(async () => {
        try {
            const response = await userService.getAll();
            console.log("LOG RESPOSTA GERAL (USERS):", response);

          
            const data = (response as any).users || (response as any).data?.users || (response as any).data || [];
            console.log("LOG DADO EXTRAIDO (USERS):", data);

            setUsers(Array.isArray(data) ? data : []);
        } catch (err: any) {
            console.error("Erro ao carregar usuários:", err);
            setError("Erro ao carregar lista");
        }
    }, []);

    const fetchCount = useCallback(async () => {
        try {
            const response = await userService.count();
            console.log("LOG RESPOSTA GERAL (COUNT):", response);

            // Tenta pegar o dado de várias formas possíveis
            const total = (response as any).total_users ?? (response as any).data?.total_users ?? (response as any).data ?? 0;
            console.log("LOG DADO EXTRAIDO (COUNT):", total);

            setCount(Number(total) || 0);
        } catch (err: any) {
            console.error("Erro ao carregar contagem:", err);
        }
    }, []);

    const refresh = useCallback(async () => {
        setLoading(true);
        await Promise.all([fetchUsers(), fetchCount()]);
        setLoading(false);
    }, [fetchUsers, fetchCount]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    return { users, count, loading, error, refresh };
};