"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, Calendar, TrendingUp, CheckCircle, XCircle, Clock } from 'lucide-react';
import api from '../../services/api';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '../../components/ui';
import toast from 'react-hot-toast';

interface Stats {
    totalUsers: number;
    totalInstructors: number;
    totalLessons: number;
    totalRevenue: number;
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<Stats>({
        totalUsers: 0,
        totalInstructors: 0,
        totalLessons: 0,
        totalRevenue: 0,
    });
    const [pendingInstructors, setPendingInstructors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [dashboardRes, pendingRes] = await Promise.all([
                api.get('/admin/dashboard'),
                api.get('/admin/instructors/pending'),
            ]);

            setStats(dashboardRes.data);
            setPendingInstructors(pendingRes.data);
        } catch (error) {
            toast.error('Erro ao carregar dados');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleApproveInstructor = async (instructorId: string) => {
        try {
            await api.patch(`/admin/instructors/${instructorId}/approve`);
            toast.success('Instrutor aprovado com sucesso!');
            loadData();
        } catch (error) {
            toast.error('Erro ao aprovar instrutor');
        }
    };

    const statsCards = [
        {
            label: 'Total de Usuários',
            value: stats.totalUsers,
            icon: <Users />,
            color: 'from-blue-500 to-cyan-500'
        },
        {
            label: 'Instrutores Ativos',
            value: stats.totalInstructors,
            icon: <Users />,
            color: 'from-purple-500 to-pink-500'
        },
        {
            label: 'Total de Aulas',
            value: stats.totalLessons,
            icon: <Calendar />,
            color: 'from-green-500 to-emerald-500'
        },
        {
            label: 'Receita Total',
            value: `R$ ${stats.totalRevenue.toFixed(2)}`,
            icon: <DollarSign />,
            color: 'from-amber-500 to-orange-500'
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-bold mb-2">
                        Dashboard <span className="text-gradient">Administrativo</span> 👨‍💼
                    </h1>
                    <p className="text-gray-600">Visão geral da plataforma</p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statsCards.map((stat, index) => (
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

                {/* Pending Instructors */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card variant="glass">
                        <CardHeader>
                            <CardTitle>Instrutores Pendentes de Aprovação</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {loading ? (
                                <div className="space-y-4">
                                    {[1, 2].map((i) => (
                                        <div key={i} className="animate-pulse">
                                            <div className="h-24 bg-gray-200 rounded-xl"></div>
                                        </div>
                                    ))}
                                </div>
                            ) : pendingInstructors.length === 0 ? (
                                <div className="text-center py-12">
                                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                                    <p className="text-gray-600">Nenhum instrutor pendente de aprovação</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {pendingInstructors.map((instructor) => (
                                        <motion.div
                                            key={instructor.id}
                                            whileHover={{ x: 4 }}
                                            className="bg-white rounded-xl p-4 border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                                            {instructor.user.name[0]}
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold text-gray-900">{instructor.user.name}</h4>
                                                            <p className="text-sm text-gray-600">{instructor.user.email}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-sm text-gray-600 ml-13">
                                                        <span>R$ {instructor.hourlyRate}/hora</span>
                                                        <span>•</span>
                                                        <span>{instructor.vehicleType || 'Manual'}</span>
                                                        <Badge variant="warning">Pendente</Badge>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button
                                                        variant="success"
                                                        size="sm"
                                                        leftIcon={<CheckCircle size={16} />}
                                                        onClick={() => handleApproveInstructor(instructor.id)}
                                                    >
                                                        Aprovar
                                                    </Button>
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        leftIcon={<XCircle size={16} />}
                                                    >
                                                        Recusar
                                                    </Button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6"
                >
                    <Card variant="glass">
                        <CardHeader>
                            <CardTitle>Atividade Recente</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    { icon: <CheckCircle className="text-green-500" />, text: 'Nova aula agendada', time: '5 min atrás' },
                                    { icon: <Users className="text-blue-500" />, text: 'Novo usuário cadastrado', time: '15 min atrás' },
                                    { icon: <DollarSign className="text-amber-500" />, text: 'Pagamento processado', time: '1 hora atrás' },
                                    { icon: <Calendar className="text-purple-500" />, text: 'Aula concluída', time: '2 horas atrás' },
                                ].map((activity, index) => (
                                    <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                                                {activity.icon}
                                            </div>
                                            <span className="text-gray-700">{activity.text}</span>
                                        </div>
                                        <span className="text-sm text-gray-500">{activity.time}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
