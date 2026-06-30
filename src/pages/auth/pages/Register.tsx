import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import CustomInput from '../../../components/CustomInput';
import CustomButton from '../../../components/CustomButton';
import toast from 'react-hot-toast';

export default function Register() {
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.password_confirmation) {
            toast.error('As senhas não coincidem.');
            return;
        }

        try {
            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                password_confirmation: formData.password_confirmation
            });

            navigate('/entrar', { replace: true });
        } catch (err: any) {
            console.error('Falha no registo capturada no componente Register:', err);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8 font-sans">

            <div className="absolute bottom-0 w-full max-w-md space-y-8 bg-white p-8 rounded-t-2xl shadow-sm border border-slate-100 animate-slide-up">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-thin tracking-tight text-slate-900">
                        Criar nova conta
                    </h2>
                    <p className="mt-2 text-center text-sm text-slate-600">
                        Ou{' '}
                        <Link to="/entrar" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                            faça login na sua conta existente
                        </Link>
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-6">
                        <div>
                            <CustomInput
                                inputId="name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Nome completo"
                            />
                        </div>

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

                        <div>
                            <CustomInput
                                inputId="password_confirmation"
                                name="password_confirmation"
                                type="password"
                                value={formData.password_confirmation}
                                onChange={handleChange}
                                placeholder="confirme sua senha"
                            />
                        </div>
                    </div>

                    <div>
                        <CustomButton
                            isLoading={loading}
                            buttonText={loading ? 'Criando conta...' : 'Criar conta'}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}