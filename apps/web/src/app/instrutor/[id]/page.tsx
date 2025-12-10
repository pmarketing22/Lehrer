"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, Star, Clock, Award, CheckCircle, ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
import api from '../../../services/api';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '../../../components/ui';
import toast from 'react-hot-toast';

interface Instructor {
    id: string;
    user: {
        name: string;
        email: string;
    };
    cpf: string;
    phone: string;
    hourlyRate: number;
    rating: number;
    bio: string;
    vehicleType: string;
    availability: string;
}

interface Review {
    id: string;
    rating: number;
    comment: string;
    student: {
        user: {
            name: string;
        };
    };
    createdAt: string;
}

export default function InstructorProfilePage() {
    const params = useParams();
    const router = useRouter();
    const instructorId = params.id as string;

    const [instructor, setInstructor] = useState<Instructor | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get(`/search/instructors/${instructorId}`),
            // Simulated reviews - in production would come from API
            Promise.resolve({ data: [] })
        ])
            .then(([instructorRes, reviewsRes]) => {
                setInstructor(instructorRes.data);
                setReviews(reviewsRes.data);
            })
            .catch((error) => {
                console.error(error);
                toast.error('Erro ao carregar perfil do instrutor');
            })
            .finally(() => setLoading(false));
    }, [instructorId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Carregando perfil...</p>
                </div>
            </div>
        );
    }

    if (!instructor) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <Card>
                    <CardContent className="text-center py-12">
                        <p className="text-gray-600 mb-4">Instrutor não encontrado</p>
                        <Button onClick={() => router.push('/buscar')}>Voltar para busca</Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const avgRating = reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : instructor.rating || 5.0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
            <div className="container mx-auto max-w-6xl">
                {/* Back Button */}
                <Button
                    variant="ghost"
                    leftIcon={<ArrowLeft size={18} />}
                    onClick={() => router.back()}
                    className="mb-6"
                >
                    Voltar
                </Button>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Left Column - Instructor Info */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header Card */}
                        <Card variant="glass">
                            <div className="flex items-start gap-6">
                                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-4xl font-bold flex-shrink-0">
                                    {instructor.user.name[0]}
                                </div>
                                <div className="flex-1">
                                    <h1 className="text-3xl font-bold mb-2">{instructor.user.name}</h1>
                                    <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                                        <div className="flex items-center gap-1">
                                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                            <span className="font-medium">{avgRating.toFixed(1)}</span>
                                            <span className="text-sm">({reviews.length} avaliações)</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-5 h-5" />
                                            <span>{instructor.availability || 'São Paulo'}</span>
                                        </div>
                                        <Badge variant="success">
                                            <CheckCircle className="w-3 h-3 mr-1" />
                                            Verificado
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-3xl font-bold text-gradient">R$ {instructor.hourlyRate}</span>
                                        <span className="text-gray-600">/hora</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* About */}
                        <Card variant="glass">
                            <CardHeader>
                                <CardTitle>Sobre</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-700 leading-relaxed">
                                    {instructor.bio || 'Instrutor certificado pelo Detran com anos de experiência ensinando alunos de todos os níveis. Especializado em aulas práticas personalizadas para garantir sua aprovação no exame de direção.'}
                                </p>
                            </CardContent>
                        </Card>

                        {/* Specialties */}
                        <Card variant="glass">
                            <CardHeader>
                                <CardTitle>Especialidades</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant="primary">Primeira Habilitação (CNH)</Badge>
                                    <Badge variant="info">Aulas de Baliza</Badge>
                                    <Badge variant="success">Direção Defensiva</Badge>
                                    <Badge variant="warning">Veículo Automático</Badge>
                                    {instructor.vehicleType && (
                                        <Badge variant="neutral">{instructor.vehicleType}</Badge>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Reviews */}
                        <Card variant="glass">
                            <CardHeader>
                                <CardTitle>Avaliações ({reviews.length})</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {reviews.length === 0 ? (
                                    <p className="text-center text-gray-500 py-8">
                                        Nenhuma avaliação ainda. Seja o primeiro a avaliar!
                                    </p>
                                ) : (
                                    <div className="space-y-4">
                                        {reviews.map((review) => (
                                            <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                                            {review.student.user.name[0]}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium">{review.student.user.name}</p>
                                                            <div className="flex items-center gap-1">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        size={14}
                                                                        className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                                                                    />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <span className="text-sm text-gray-500">
                                                        {new Date(review.createdAt).toLocaleDateString('pt-BR')}
                                                    </span>
                                                </div>
                                                <p className="text-gray-700">{review.comment}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Booking Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <Card variant="gradient">
                                <CardHeader>
                                    <CardTitle>Agendar Aula</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="bg-white rounded-xl p-4 space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Clock size={18} />
                                                <span>Duração</span>
                                            </div>
                                            <span className="font-medium">1 hora</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Award size={18} />
                                                <span>Valor</span>
                                            </div>
                                            <span className="font-bold text-lg">R$ {instructor.hourlyRate}</span>
                                        </div>
                                    </div>

                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="w-full"
                                        rightIcon={<CalendarIcon size={20} />}
                                        onClick={() => router.push(`/agendar/${instructorId}`)}
                                    >
                                        Escolher Data e Horário
                                    </Button>

                                    <div className="text-center text-sm text-gray-600">
                                        <p>✓ Cancelamento gratuito até 24h antes</p>
                                        <p>✓ Pagamento seguro via Pix ou Cartão</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
