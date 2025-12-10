"use client";

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, MapPin, CreditCard } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '../../../components/ui';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export default function BookingPage() {
    const params = useParams();
    const router = useRouter();
    const instructorId = params.instructorId as string;

    const [formData, setFormData] = useState({
        date: '',
        time: '',
        location: '',
        notes: '',
    });
    const [loading, setLoading] = useState(false);
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [selectedDate, setSelectedDate] = useState('');

    const handleDateChange = async (date: string) => {
        setSelectedDate(date);
        setFormData({ ...formData, date, time: '' });

        if (!date) return;

        try {
            // Mocking availability for now until backend endpoint is fully ready/tested
            // In a real scenario, we would fetch: api.get(\`/instructor/${instructorId}/public-availability\`)
            setAvailableSlots([
                '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'
            ]);
        } catch (error) {
            console.error(error);
            toast.error('Erro ao buscar horários');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.date || !formData.time || !formData.location) {
            toast.error('Preencha todos os campos obrigatórios');
            return;
        }

        setLoading(true);
        try {
            const scheduledAt = new Date(`${formData.date}T${formData.time}`);

            const response = await api.post('/lessons', {
                instructorId,
                scheduledAt,
                location: formData.location,
                vehicleType: 'MANUAL',
                notes: formData.notes,
            });

            toast.success('Aula agendada com sucesso!');
            router.push(`/checkout/${response.data.id}`);
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Erro ao agendar aula');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
            <div className="container mx-auto max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl font-bold mb-2">
                        Agende sua <span className="text-gradient">Aula</span>
                    </h1>
                    <p className="text-gray-600 mb-8">Escolha o melhor horário para você</p>

                    <Card variant="glass">
                        <form onSubmit={handleSubmit}>
                            <CardContent className="space-y-6">
                                {/* Date Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Data da Aula *
                                    </label>
                                    <Input
                                        type="date"
                                        required
                                        value={formData.date}
                                        onChange={(e) => handleDateChange(e.target.value)}
                                        leftIcon={<CalendarIcon size={18} />}
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>

                                {/* Time Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Horário Preferido *
                                    </label>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {availableSlots.map((time) => (
                                            <button
                                                key={time}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, time })}
                                                className={`px-4 py-3 rounded-xl border-2 transition-all font-medium ${formData.time === time
                                                    ? 'border-indigo-600 bg-indigo-50 text-indigo-600'
                                                    : 'border-gray-200 hover:border-indigo-200 text-gray-700'
                                                    }`}
                                            >
                                                {time}
                                            </button>
                                        ))}
                                        {availableSlots.length === 0 && (
                                            <p className="text-gray-500 col-span-3 text-sm">Selecione uma data para ver os horários.</p>
                                        )}
                                    </div>
                                </div>

                                {/* Location */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Local de Encontro *
                                    </label>
                                    <Input
                                        type="text"
                                        required
                                        placeholder="Ex: Shopping Iguatemi, estacionamento"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        leftIcon={<MapPin size={18} />}
                                    />
                                </div>

                                {/* Notes */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Observações
                                    </label>
                                    <textarea
                                        placeholder="Informações adicionais para o instrutor..."
                                        value={formData.notes}
                                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all min-h-[100px]"
                                    ></textarea>
                                </div>

                                <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-900">
                                    <p className="font-medium mb-1">📌 Importante:</p>
                                    <p>• Confirme a disponibilidade do instrutor antes de finalizar</p>
                                    <p>• Você pode cancelar gratuitamente até 24h antes da aula</p>
                                    <p>• O pagamento será processado após a confirmação do instrutor</p>
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    className="w-full"
                                    loading={loading}
                                    rightIcon={<CreditCard size={20} />}
                                >
                                    Continuar para Pagamento
                                </Button>
                            </CardContent>
                        </form>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
