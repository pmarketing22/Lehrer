"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, Star, TrendingUp, BookOpen, Award } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Button, Badge } from '../../components/ui';

interface Lesson {
    id: string;
    scheduledAt: string;
    status: string;
    price: number;
    instructor: {
        user: {
            name: string;
        };
        rating: number;
        hourlyRate: number;
    };
}

export default function StudentDashboard() {
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            api.get('/lessons')
                .then((response) => {
                    setLessons(response.data);
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [user]);

    const stats = [
        { label: 'Aulas Realizadas', value: lessons.filter(l => l.status === 'DONE').length, icon: <BookOpen />, color: 'from-blue-500 to-cyan-500' },
        { label: 'Agendadas', value: lessons.filter(l => l.status === 'ACCEPTED').length, icon: <Calendar />, color: 'from-purple-500 to-pink-500' },
        { label: 'Horas Praticadas', value: Math.floor(lessons.filter(l => l.status === 'DONE').length * 0.83), icon: <Clock />, color: 'from-green-500 to-emerald-500' },
        { label: 'Instrutores', value: new Set(lessons.map(l => l.instructor.user.name)).size, icon: <Award />, color: 'from-amber-500 to-orange-500' },
    ];

    const getStatusBadge = (status: string) => {
        const statusMap: Record<string, { variant: any; label: string }> = {
            'REQUESTED': { variant: 'warning', label: 'Pendente' },
            'ACCEPTED': { variant: 'info', label: 'Confirmada' },
            'PAID': { variant: 'success', label: 'Paga' },
            'DONE': { variant: 'neutral', label: 'Concluída' },
            'CANCELED': { variant: 'danger', label: 'Cancelada' },
        };
        return statusMap[status] || { variant: 'neutral', label: status };
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-bold mb-2">
                        Bem-vindo, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>! 👋
                    </h1>
                    <p className="text-gray-600">Confira seu progresso e próximas aulas</p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

                {/* Upcoming Lessons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card variant="glass">
                        <CardHeader>
                            <CardTitle>📅 Próximas Aulas</CardTitle>
                            <CardDescription>Suas aulas agendadas e confirmadas</CardDescription>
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
                                    <p className="text-gray-500 mb-4">Você ainda não tem aulas agendadas</p>
                                    <Button variant="primary">Buscar Instrutores</Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {lessons.slice(0, 5).map((lesson) => {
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
                                                                {lesson.instructor.user.name[0]}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-gray-900">{lesson.instructor.user.name}</h4>
                                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                                    <span>{lesson.instructor.rating.toFixed(1)}</span>
                                                                    <span className="text-gray-400">•</span>
                                                                    <span>R$ {lesson.instructor.hourlyRate}/h</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-4 text-sm text-gray-600 ml-13">
                                                            <div className="flex items-center gap-1">
                                                                <Calendar className="w-4 h-4" />
                                                                {new Date(lesson.scheduledAt).toLocaleDateString('pt-BR')}
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Clock className="w-4 h-4" />
                                                                {new Date(lesson.scheduledAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <Badge variant={statusConfig.variant as any} className="mb-2">
                                                            {statusConfig.label}
                                                        </Badge>
                                                        <p className="text-lg font-bold text-gray-900">R$ {lesson.price}</p>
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
