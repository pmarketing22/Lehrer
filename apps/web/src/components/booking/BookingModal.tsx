"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CreditCard, Wallet, Car, ArrowRight, CheckCircle } from 'lucide-react';
import { Button, Card, Badge, Input } from '../ui';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    instructor: {
        id: string;
        user: { name: string; avatarUrl?: string };
        vehicleType: string[];
        hourlyRate: number;
        availability: any[]; // Adjust type as needed
    };
}

export default function BookingModal({ isOpen, onClose, instructor }: BookingModalProps) {
    const { user } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [selectedVehicle, setSelectedVehicle] = useState<'A' | 'B'>('B');
    const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CREDIT_CARD'>('PIX');

    // Reset state on close
    useEffect(() => {
        if (!isOpen) {
            setStep(1);
            setSelectedDate(null);
            setSelectedTime(null);
        }
    }, [isOpen]);

    const handleBooking = async () => {
        if (!user) {
            toast.error('Você precisa estar logado para agendar.');
            // router.push('/login'); // Optional redirect
            return;
        }

        if (!selectedDate || !selectedTime) {
            toast.error('Selecione um horário.');
            return;
        }

        setLoading(true);
        try {
            // Combine date and time
            const [hours, minutes] = selectedTime.split(':');
            const scheduledAt = new Date(selectedDate);
            scheduledAt.setHours(parseInt(hours), parseInt(minutes), 0, 0);

            // 1. Create Lesson Request
            const response = await api.post('/lessons', {
                instructorId: instructor.id,
                scheduledAt: scheduledAt.toISOString(),
                category: selectedVehicle
            });

            const lessonId = response.data.id;

            // 2. Process Payment (Mock)
            await api.post(`/lessons/${lessonId}/pay`, {
                method: paymentMethod
            });

            toast.success('Aula agendada com sucesso!');
            onClose();
            router.push('/aulas'); // Redirect to generic lessons list for now
        } catch (error) {
            console.error(error);
            toast.error('Erro ao agendar aula. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <h2 className="text-xl font-bold text-gray-900">Agendar Aula</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                            <X size={20} className="text-gray-500" />
                        </button>
                    </div>

                    <div className="p-6">
                        {/* Summary of Instructor */}
                        <div className="flex items-center gap-4 mb-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                            <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center font-bold text-indigo-700 text-lg">
                                {instructor.user.name[0]}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">{instructor.user.name}</h3>
                                <p className="text-indigo-600 font-medium">R$ {instructor.hourlyRate.toFixed(2)} / hora</p>
                            </div>
                        </div>

                        {/* Step 1: Configural Aula */}
                        {step === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => setSelectedVehicle('B')}
                                            className={`flex-1 p-3 rounded-lg border-2 flex items-center justify-center gap-2 transition-all ${selectedVehicle === 'B' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <Car size={20} /> Carro (B)
                                        </button>
                                        <button
                                            onClick={() => setSelectedVehicle('A')}
                                            className={`flex-1 p-3 rounded-lg border-2 flex items-center justify-center gap-2 transition-all ${selectedVehicle === 'A' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <Car size={20} /> Moto (A)
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Data e Hora (Simulação)</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            type="date"
                                            onChange={(e) => setSelectedDate(new Date(e.target.value))}
                                        />
                                        <Input
                                            type="time"
                                            onChange={(e) => setSelectedTime(e.target.value)}
                                        />
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">
                                        * Na versão final, isso mostrará os slots reais da API.
                                    </p>
                                </div>

                                <Button className="w-full" onClick={() => setStep(2)} disabled={!selectedDate || !selectedTime}>
                                    Continuar para Pagamento <ArrowRight size={16} className="ml-2" />
                                </Button>
                            </div>
                        )}

                        {/* Step 2: Pagamento */}
                        {step === 2 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Forma de Pagamento</label>
                                    <div className="space-y-3">
                                        <div
                                            onClick={() => setPaymentMethod('PIX')}
                                            className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'PIX' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                                    <Wallet size={20} />
                                                </div>
                                                <span className="font-semibold text-gray-900">Pix</span>
                                            </div>
                                            <div className="text-green-600 font-bold">-5% OFF</div>
                                        </div>

                                        <div
                                            onClick={() => setPaymentMethod('CREDIT_CARD')}
                                            className={`p-4 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'CREDIT_CARD' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                    <CreditCard size={20} />
                                                </div>
                                                <span className="font-semibold text-gray-900">Cartão de Crédito</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-xl space-y-2 text-sm">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Valor da Aula</span>
                                        <span>R$ {instructor.hourlyRate.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Taxa de Serviço</span>
                                        <span>R$ 0,00</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t border-gray-200">
                                        <span>Total</span>
                                        <span>R$ {instructor.hourlyRate.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Button variant="ghost" onClick={() => setStep(1)}>
                                        Voltar
                                    </Button>
                                    <Button className="flex-1" loading={loading} onClick={handleBooking}>
                                        Confirmar e Pagar
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
