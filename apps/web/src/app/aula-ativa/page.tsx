"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Clock, Shield, AlertTriangle, CheckCircle, Smartphone } from 'lucide-react';
import { Button, Card, Badge, CardHeader, CardTitle, CardContent } from '../../components/ui';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import ReviewModal from '../../components/reviews/ReviewModal';

export default function ActiveLessonPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [lesson, setLesson] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState<'WAITING' | 'IN_PROGRESS' | 'DONE'>('WAITING');
    const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [isReviewOpen, setIsReviewOpen] = useState(false);

    // Mock fetch active lesson
    useEffect(() => {
        // In real app, fetch /lessons/active
        setTimeout(() => {
            setLesson({
                id: '123',
                student: { user: { name: 'João Silva' } },
                instructor: { user: { name: 'Maria Souza' }, avatarUrl: null },
                scheduledAt: new Date().toISOString(),
                vehicleType: 'Carro (B)',
                price: 60.00,
                location: 'Rua das Flores, 123'
            });
            setLoading(false);
        }, 1000);
    }, []);

    // Get Geolocation
    useEffect(() => {
        if (navigator.geolocation) {
            const watchId = navigator.geolocation.watchPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                (error) => console.error(error),
                { enableHighAccuracy: true }
            );
            return () => navigator.geolocation.clearWatch(watchId);
        }
    }, []);

    const handleStartLesson = async () => {
        if (!location) {
            toast.error('Aguardando localização GPS...');
            return;
        }

        try {
            await api.post(`/lessons/${lesson.id}/start`, {
                lat: location.lat,
                lng: location.lng
            });
            setStatus('IN_PROGRESS');
            toast.success('Aula iniciada! 🚗💨');
        } catch (error) {
            toast.error('Erro ao iniciar aula.');
        }
    };

    const handleFinishLesson = async () => {
        try {
            await api.post(`/lessons/${lesson.id}/finish`, {
                lat: location?.lat || 0,
                lng: location?.lng || 0
            });
            setStatus('DONE');
            toast.success('Aula finalizada com sucesso! 🎉');
            setTimeout(() => setIsReviewOpen(true), 1500);
        } catch (error) {
            toast.error('Erro ao finalizar aula.');
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
    if (!lesson) return <div className="min-h-screen flex items-center justify-center">Nenhuma aula ativa no momento.</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
            {/* Map Background Placeholder */}
            <div className="absolute inset-0 bg-gray-800 opacity-50 z-0">
                {/* Integrate Google Maps / Mapbox here */}
                <div className="w-full h-full flex items-center justify-center text-gray-600 font-mono text-sm">
                    [MAPA EM TEMPO REAL]
                </div>
            </div>

            {/* Overlay UI */}
            <div className="relative z-10 min-h-screen flex flex-col justify-end p-4 pb-8">

                {/* Status Badge */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-black/60 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 flex items-center gap-2 shadow-xl"
                    >
                        {status === 'WAITING' && <><Navigation size={16} className="text-yellow-400" /> <span className="font-bold text-yellow-400">Aguardando Início</span></>}
                        {status === 'IN_PROGRESS' && <><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> <span className="font-bold text-green-400">Aula em Andamento</span></>}
                        {status === 'DONE' && <><CheckCircle size={16} className="text-blue-400" /> <span className="font-bold text-blue-400">Aula Concluída</span></>}
                    </motion.div>
                </div>

                {/* Main Action Card */}
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                >
                    <Card className="bg-white text-gray-900 border-none shadow-2xl">
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-2xl">
                                    {lesson.instructor.user.name[0]}
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold">{lesson.instructor.user.name}</h2>
                                    <p className="text-gray-500 flex items-center gap-1">
                                        <Smartphone size={14} /> (11) 99999-9999
                                    </p>
                                </div>
                                <div className="ml-auto text-right">
                                    <Badge variant="neutral">{lesson.vehicleType}</Badge>
                                </div>
                            </div>

                            {/* Location Info */}
                            <div className="bg-gray-50 rounded-xl p-4 mb-6 flex items-start gap-3">
                                <MapPin className="text-indigo-600 mt-1 flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-semibold">Ponto de Encontro</p>
                                    <p className="font-medium text-gray-900">{lesson.location}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="space-y-3">
                                {status === 'WAITING' && (
                                    <Button
                                        className="w-full text-lg py-6 bg-green-600 hover:bg-green-700 border-none shadow-lg shadow-green-200"
                                        onClick={handleStartLesson}
                                    >
                                        <Navigation className="mr-2" /> Iniciar Aula
                                    </Button>
                                )}

                                {status === 'IN_PROGRESS' && (
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center text-sm font-medium text-gray-500 mb-2">
                                            <span>Tempo Decorrido: 12:30</span>
                                            <span>Distância: 3.2km</span>
                                        </div>
                                        <Button
                                            variant="danger"
                                            className="w-full text-lg py-6"
                                            onClick={handleFinishLesson}
                                        >
                                            Finalizar Aula
                                        </Button>
                                    </div>
                                )}

                                {status === 'WAITING' && (
                                    <Button variant="ghost" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50">
                                        Cancelar Aula
                                    </Button>
                                )}
                            </div>
                        </div>
                        {/* Review Modal */}
                        {lesson && (
                            <ReviewModal
                                isOpen={isReviewOpen}
                                onClose={() => setIsReviewOpen(false)}
                                lessonId={lesson.id}
                                instructorName={lesson.instructor.user.name}
                                instructorAvatar={lesson.instructor.avatarUrl}
                            />
                        )}
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
