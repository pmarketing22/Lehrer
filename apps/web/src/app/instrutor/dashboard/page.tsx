"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    DollarSign,
    Calendar,
    Users,
    TrendingUp,
    Star,
    Clock,
    CheckCircle,
    XCircle
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { useAuth } from '../../../contexts/AuthContext';
import api from '../../../services/api';
import { Button, Card, Badge, CardHeader, CardTitle, CardContent, CardDescription } from '../../../components/ui';

interface Lesson {
    id: string;
    status: 'REQUESTED' | 'ACCEPTED' | 'DECLINED' | 'DONE' | 'PAID';
    scheduledAt: string;
    price: number;
    category?: string; // 'A' or 'B'
    student: {
        id: string;
        user: {
            name: string;
            avatarUrl?: string; // Optional
        };
    };
}

export default function InstructorDashboard() {
    const { user } = useAuth();
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchLessons = () => {
        if (user) {
            // Mocking data if API fails or for initial render in dev
            // In real app, remove mock fallback if API is ready
            api.get('/lessons')
                .then((response) => {
                    setLessons(response.data);
                })
                .catch((err) => {
                    console.error("Error fetching lessons", err);
                    // Fallback mock data for demo visual
                    setLessons([
                        {
                            id: '1',
                            status: 'REQUESTED',
                            scheduledAt: new Date(Date.now() + 86400000).toISOString(),
                            price: 60,
                            category: 'B',
                            student: { id: 's1', user: { name: 'João Silva' } }
                        },
                        {
                            id: '2',
                            status: 'DONE',
                            scheduledAt: new Date(Date.now() - 86400000).toISOString(),
                            price: 60,
                            category: 'B',
                            student: { id: 's2', user: { name: 'Maria Souza' } }
                        }
                    ]);
                })
                .finally(() => setLoading(false));
        }
    };

    useEffect(() => {
        fetchLessons();
    }, [user]);

    const handleStatusUpdate = async (id: string, status: 'ACCEPTED' | 'DECLINED') => {
        try {
            await api.patch(`/lessons/${id}/status`, { status });
            fetchLessons(); // Refresh list
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Erro ao atualizar status.');
        }
    };

    // Calculate Earnings Data for Chart (Last 7 days)
    const earningsData = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const dateStr = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

        const amount = lessons
            .filter(l => l.status === 'DONE' || l.status === 'PAID')
            .filter(l => new Date(l.scheduledAt).toDateString() === d.toDateString())
            .reduce((sum, l) => sum + l.price, 0);

        return { name: dateStr, amount };
    });

    const totalEarnings = lessons
        .filter(l => l.status === 'DONE' || l.status === 'PAID')
        .reduce((sum, l) => sum + l.price, 0);

    const todayLessons = lessons.filter(l => new Date(l.scheduledAt).toDateString() === new Date().toDateString()).length;

    const stats = [
        { label: 'Ganhos Totais', value: `R$ ${totalEarnings.toFixed(2)}`, icon: <DollarSign size={24} />, color: 'from-green-500 to-emerald-600' },
        { label: 'Aulas Hoje', value: todayLessons, icon: <Calendar size={24} />, color: 'from-blue-500 to-indigo-600' },
        { label: 'Total Alunos', value: new Set(lessons.map(l => l.student.id)).size, icon: <Users size={24} />, color: 'from-purple-500 to-pink-600' },
        { label: 'Nota Média', value: '4.9', icon: <Star size={24} />, color: 'from-orange-500 to-yellow-600' },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'REQUESTED': return { label: 'Pendente', variant: 'warning' };
            case 'ACCEPTED': return { label: 'Confirmada', variant: 'primary' };
            case 'DECLINED': return { label: 'Recusada', variant: 'danger' };
            case 'DONE': return { label: 'Concluída', variant: 'success' };
            case 'PAID': return { label: 'Paga', variant: 'success' };
            default: return { label: status, variant: 'neutral' };
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 flex justify-between items-end"
                >
                    <div>
                        <h1 className="text-4xl font-bold mb-2">
                            Painel do <span className="text-gradient">Instrutor</span> 🚗
                        </h1>
                        <p className="text-gray-600">Gerencie suas aulas e acompanhe seus ganhos</p>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card variant="glass" hover>
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                    </div>
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                                        {stat.icon}
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* Earnings Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-2"
                    >
                        <Card variant="glass" className="h-full">
                            <CardHeader>
                                <CardTitle>📈 Ganhos da Semana</CardTitle>
                                <CardDescription>Acompanhe sua performance financeira</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={earningsData}>
                                            <defs>
                                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} />
                                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280' }} tickFormatter={(value) => `R$${value}`} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                                formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Ganhos']}
                                            />
                                            <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Recent Activity / Next Lesson Highlight */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Card variant="glass" className="h-full bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-none">
                            <CardHeader>
                                <CardTitle className="text-white">🚀 Próxima Aula</CardTitle>
                                <CardDescription className="text-indigo-100">Prepare-se para seu próximo aluno</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {lessons.filter(l => l.status === 'ACCEPTED' || l.status === 'PAID').length > 0 ? (
                                    (() => {
                                        const nextLesson = lessons
                                            .filter(l => l.status === 'ACCEPTED' || l.status === 'PAID')
                                            .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())[0];
                                        return (
                                            <div className="mt-4">
                                                <div className="flex items-center gap-4 mb-6">
                                                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                                                        {nextLesson.student.user.name[0]}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold">{nextLesson.student.user.name}</h3>
                                                        <p className="text-indigo-200">Categoria {nextLesson.category || 'B'}</p>
                                                    </div>
                                                </div>
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-3 bg-white/10 p-3 rounded-lg">
                                                        <Calendar className="w-5 h-5" />
                                                        <span>{new Date(nextLesson.scheduledAt).toLocaleDateString()}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3 bg-white/10 p-3 rounded-lg">
                                                        <Clock className="w-5 h-5" />
                                                        <span>{new Date(nextLesson.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                </div>
                                                <Button variant="secondary" className="w-full mt-6 bg-white text-indigo-600 hover:bg-indigo-50">
                                                    Ver Detalhes
                                                </Button>
                                            </div>
                                        );
                                    })()
                                ) : (
                                    <div className="text-center py-12 text-indigo-100">
                                        <p>Nenhuma aula confirmada.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Lessons List */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card variant="glass">
                        <CardHeader>
                            <CardTitle>📋 Todas as Aulas</CardTitle>
                            <CardDescription>Gerencie suas solicitações</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="animate-pulse">
                                            <div className="h-24 bg-gray-200 rounded-xl"></div>
                                        </div>
                                    ))}
                                </div>
                            ) : lessons.length === 0 ? (
                                <div className="text-center py-12">
                                    <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500">Nenhuma aula agendada ainda</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {lessons.map((lesson) => {
                                        const statusConfig = getStatusBadge(lesson.status);
                                        return (
                                            <motion.div
                                                key={lesson.id}
                                                whileHover={{ x: 4 }}
                                                className="bg-white rounded-xl p-4 border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                                                {lesson.student.user.name[0]}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-gray-900">{lesson.student.user.name}</h4>
                                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                                    <Calendar className="w-4 h-4" />
                                                                    {new Date(lesson.scheduledAt).toLocaleDateString('pt-BR')}
                                                                    <span className="text-gray-400">•</span>
                                                                    <Clock className="w-4 h-4" />
                                                                    {new Date(lesson.scheduledAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right flex items-center gap-4">
                                                        <div>
                                                            <Badge variant={statusConfig.variant as any} className="mb-2">
                                                                {statusConfig.label}
                                                            </Badge>
                                                            <p className="text-lg font-bold text-gray-900">R$ {lesson.price}</p>
                                                        </div>
                                                        {lesson.status === 'REQUESTED' && (
                                                            <div className="flex gap-2">
                                                                <Button
                                                                    variant="success"
                                                                    size="sm"
                                                                    leftIcon={<CheckCircle size={16} />}
                                                                    onClick={() => handleStatusUpdate(lesson.id, 'ACCEPTED')}
                                                                >
                                                                    Aceitar
                                                                </Button>
                                                                <Button
                                                                    variant="danger"
                                                                    size="sm"
                                                                    leftIcon={<XCircle size={16} />}
                                                                    onClick={() => handleStatusUpdate(lesson.id, 'DECLINED')}
                                                                >
                                                                    Recusar
                                                                </Button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
