import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import CustomInput from '../../../components/CustomInput';
import CustomButton from '../../../components/CustomButton';

export default function Login() {
    const { login, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const loggedUser = await login({
                email: formData.email,
                password: formData.password
            });

            console.log("Resposta do login:", loggedUser);
            
            // Log para verificar o valor limpo e a comparação
            const roleTrimmed = loggedUser?.role?.trim();
            console.log("Role original:", loggedUser?.role);
            console.log("Role após trim:", roleTrimmed);
            console.log("Verificação (role === 'admin'):", roleTrimmed === 'admin');

            if (roleTrimmed === 'admin') {
                navigate('/administrador', { replace: true });
            } else {
                navigate('/produtos', { replace: true });
            }
        } catch (err: any) {
            console.error("Erro no login:", err);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8 font-['Poppins']">

            <div className="absolute bottom-0 w-full max-w-md space-y-8 bg-white p-8 rounded-t-2xl shadow-sm border border-slate-100 animate-slide-up">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-thin tracking-tight text-slate-900">
                        Entrar
                    </h2>
                    <p className="mt-2 text-center text-sm text-slate-600">
                        Ou{' '}
                        <Link to="/criar-conta" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                            Criar conta
                        </Link>
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-6">
                        <div>
                            <CustomInput
                                inputId="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="mario@gmail.com"
                            />
                        </div>

                        <div>
                            <CustomInput
                                inputId="password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="sua senha"
                            />
                        </div>
                    </div>

                    <div>
                        <CustomButton
                            isLoading={loading}
                            buttonText={loading ? 'Iniciar sessão...' : 'Entrar'}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}