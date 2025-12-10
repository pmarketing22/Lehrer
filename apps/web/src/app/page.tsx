"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Car, Star, TrendingUp, Users, Award, ArrowRight, Check } from 'lucide-react';
import { Button, Card, Badge, Input } from '../components/ui';
import { SearchOverlay } from '../components/search/SearchOverlay';

export default function HomePage() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 px-4">
                {/* Animated Background */}
                <div className="absolute inset-0 gradient-mesh"></div>
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="flex justify-center gap-4 mb-8"
                        >
                            <Badge variant="primary" className="text-sm font-semibold shadow-lg shadow-indigo-500/20">
                                🚗 A melhor plataforma para aprender a dirigir
                            </Badge>
                            <Badge variant="success" className="text-sm font-semibold bg-green-100 text-green-700 border-green-200 animate-pulse">
                                ✅ Lei 14.xxx Aprovada
                            </Badge>
                        </motion.div>

                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight">
                            Domine o mercado <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient-x">
                                de Autoescolas
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                            A plataforma oficial para conectar instrutores e alunos na nova era da legislação de trânsito. Seguro, Rápido e 100% Legal.
                        </p>

                        {/* Search Bar Trigger */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="max-w-2xl mx-auto"
                        >
                            <Card variant="glass" className="p-2 cursor-pointer hover:shadow-xl transition-shadow" onClick={() => setIsSearchOpen(true)}>
                                <div className="flex flex-col md:flex-row gap-2">
                                    <div className="flex-1 relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <div className="w-full pl-10 pr-4 py-3 text-left text-gray-400">
                                            Cidade ou bairro...
                                        </div>
                                    </div>
                                    <Button variant="primary" size="md" rightIcon={<Search size={20} />}>
                                        Buscar
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>

                        <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="mt-12 grid grid-cols-3 gap-8 max-w-xl mx-auto"
                        >
                            <div>
                                <div className="text-3xl font-bold text-gradient">500+</div>
                                <div className="text-sm text-gray-600">Instrutores</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-gradient">10k+</div>
                                <div className="text-sm text-gray-600">Alunos</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-gradient">4.9★</div>
                                <div className="text-sm text-gray-600">Avaliação</div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">
                            Por que escolher o <span className="text-gradient">Lehrer?</span>
                        </h2>
                        <p className="text-xl text-gray-600">
                            A maneira mais moderna e segura de aprender a dirigir
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Award className="w-12 h-12" />,
                                title: 'Instrutores Certificados',
                                description: 'Todos verificados e aprovados pelo Detran'
                            },
                            {
                                icon: <Star className="w-12 h-12" />,
                                title: 'Avaliações Reais',
                                description: 'Sistema de reviews transparente de alunos reais'
                            },
                            {
                                icon: <TrendingUp className="w-12 h-12" />,
                                title: 'Melhor Custo-Benefício',
                                description: 'Compare preços e escolha a melhor opção'
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card hover className="h-full">
                                    <div className="text-indigo-600 mb-4">{feature.icon}</div>
                                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-4 bg-gradient-to-br from-indigo-50 to-purple-50">
                <div className="container mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">
                            Como <span className="text-gradient">funciona?</span>
                        </h2>
                        <p className="text-xl text-gray-600">
                            Em apenas 3 passos simples
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                step: '1',
                                title: 'Busque e Compare',
                                description: 'Encontre instrutores na sua região e compare preços e avaliações'
                            },
                            {
                                step: '2',
                                title: 'Agende sua Aula',
                                description: 'Escolha o melhor horário e local para você'
                            },
                            {
                                step: '3',
                                title: 'Aprenda e Avalie',
                                description: 'Tenha sua aula e compartilhe sua experiência'
                            }
                        ].map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="relative"
                            >
                                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                    {step.step}
                                </div>
                                <Card variant="glass" className="pt-8 h-full">
                                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600"></div>
                <div className="container mx-auto max-w-4xl relative z-10 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Pronto para começar?
                        </h2>
                        <p className="text-xl mb-8 text-indigo-100">
                            Cadastre-se gratuitamente e encontre o instrutor ideal para você
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button variant="secondary" size="lg" rightIcon={<ArrowRight />}>
                                Criar Conta Grátis
                            </Button>
                            <Button variant="ghost" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white/30">
                                Sou Instrutor
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-white font-bold text-xl mb-4">Lehrer</h3>
                            <p className="text-sm">
                                Conectando alunos e instrutores de forma simples e segura.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Empresa</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Suporte</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Central de Ajuda</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
                        <p>&copy; 2024 Lehrer. Todos os direitos reservados.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
