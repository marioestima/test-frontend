import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from "react"
import toast from "react-hot-toast";
import { authService } from '../services/auth.service';
import type { LoginDTO, RegisterDTO, User } from '../dtos/user';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (credentials: LoginDTO) => Promise<User>;
    register: (data: RegisterDTO) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const checkActiveSession = async () => {
            const token = localStorage.getItem('access_token');

            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                const response = await authService.me();
                if (response?.data) {
                    setUser(response.data);
                } else {
                    localStorage.removeItem('access_token');
                    setUser(null);
                }
            } catch (error) {
                console.warn("Sessão expirada ou utilizador não autorizado.");
                localStorage.removeItem('access_token');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkActiveSession();
    }, []);

    const login = async (credentials: LoginDTO): Promise<User> => {
        setLoading(true);

        try {

            const response = await authService.login(credentials);

            const authData = response as any;


            if (authData && (authData.access_token || authData.token)) {

                const token = authData.access_token || authData.token;
                const userData = authData.user;

                localStorage.setItem("access_token", token);
                localStorage.setItem("user_payload", JSON.stringify(userData));

                setUser(userData);

                toast.success("Sessão iniciada com sucesso!");

                return userData;
            } else {

                throw new Error(
                    "O servidor respondeu com sucesso, mas nenhum token de autenticação foi encontrado."
                );
            }

        } catch (error: any) {

            localStorage.removeItem("access_token");
            localStorage.removeItem("user_payload");

            setUser(null);

            const msg =
                error.message ||
                "Falha ao realizar autenticação. Verifique os seus dados.";

            toast.error(msg);

            throw error;
        } finally {
            setLoading(false);
        }
    };

    const register = async (data: RegisterDTO) => {
        setLoading(true);
        try {
            const response = await authService.register(data);

            if (response.success)
                toast.success(response.message || "Conta criada com sucesso!");
        } catch (error: any) {
            toast.error(error.message || "Erro ao tentar criar a sua conta.");
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        setLoading(true);
        try {
            await authService.logout();
            toast.success("Sessão encerrada.");
        } catch (error) {
            console.error("Falha ao executar o logout no servidor de backend:", error);
        } finally {
            localStorage.removeItem('access_token');
            localStorage.removeItem('user_payload');
            setUser(null);
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth deve ser utilizado obrigatoriamente dentro de um AuthProvider');
    }
    return context;
};