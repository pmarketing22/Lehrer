"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import api from '../../services/api';
import { Button, Input, Card } from '../../components/ui';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            const { access_token, user } = response.data;

            localStorage.setItem('lehrer_token', access_token);
            localStorage.setItem('lehrer_user', JSON.stringify(user));

            if (user.role === 'ADMIN') {
                router.push('/admin');
            } else if (user.role === 'INSTRUCTOR') {
                router.push('/instrutor/dashboard');
            } else {
                router.push('/dashboard');
            }
        } catch (err: any) {
            setError(err.response?.data?.message || 'Credenciais inválidas');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 gradient-mesh"></div>

            {/* Floating Elements */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
            <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '4s' }}></div>

            <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    {/* Logo and Title */}
                    <div className="text-center mb-8">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg mb-4"
                        >
                            <Sparkles className="w-8 h-8 text-white" />
                        </motion.div>
                        <h2 className="text-4xl font-bold text-gradient">
                            Bem-vindo ao Lehrer
                        </h2>
                        <p className="mt-2 text-gray-600">
                            Entre na sua conta para continuar
                        </p>
                    </div>

                    {/* Login Card */}
                    <Card variant="glass" hover={false}>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Email"
                                type="email"
                                required
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                leftIcon={<Mail size={18} />}
                            />

                            <Input
                                label="Senha"
                                type="password"
                                required
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                leftIcon={<Lock size={18} />}
                                error={error}
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                loading={loading}
                                rightIcon={<ArrowRight size={20} />}
                                className="w-full"
                            >
                                {loading ? 'Entrando...' : 'Entrar'}
                            </Button>
                        </form>

                        {/* Test Credentials */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-6 p-4 bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl border border-slate-700"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                <p className="text-sm font-semibold text-white">
                                    🔐 Acesso de Teste
                                </p>
                            </div>
                            <div className="space-y-1 text-sm text-slate-300">
                                <p><span className="font-medium text-slate-200">Email:</span> test@lehrer.com</p>
                                <p><span className="font-medium text-slate-200">Senha:</span> test123</p>
                                <p className="text-xs text-slate-400 mt-2">Credenciais temporárias para testes do sistema</p>
                            </div>
                        </motion.div>
                    </Card>

                    {/* Footer Links */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="mt-6 text-center"
                    >
                        <p className="text-sm text-gray-600">
                            Não tem uma conta?{' '}
                            <a href="/register" className="font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                                Cadastre-se gratuitamente
                            </a>
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
