"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Save, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button } from '../../../components/ui';
import api from '../../../services/api';
import toast from 'react-hot-toast';

const DAYS = [
    { id: 1, label: 'Segunda-feira' },
    { id: 2, label: 'Terça-feira' },
    { id: 3, label: 'Quarta-feira' },
    { id: 4, label: 'Quinta-feira' },
    { id: 5, label: 'Sexta-feira' },
    { id: 6, label: 'Sábado' },
    { id: 0, label: 'Domingo' },
];

export default function AvailabilityPage() {
    const [slots, setSlots] = useState<{ dayOfWeek: number; startTime: string; endTime: string }[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchAvailability();
    }, []);

    const fetchAvailability = async () => {
        try {
            const response = await api.get('/instructor/availability');
            setSlots(response.data);
        } catch (error) {
            toast.error('Erro ao carregar disponibilidade');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleDay = (dayId: number) => {
        const exists = slots.find(s => s.dayOfWeek === dayId);
        if (exists) {
            setSlots(slots.filter(s => s.dayOfWeek !== dayId));
        } else {
            setSlots([...slots, { dayOfWeek: dayId, startTime: '08:00', endTime: '18:00' }]);
        }
    };

    const handleTimeChange = (dayId: number, field: 'startTime' | 'endTime', value: string) => {
        setSlots(slots.map(s => s.dayOfWeek === dayId ? { ...s, [field]: value } : s));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.put('/instructor/availability', { slots });
            toast.success('Disponibilidade atualizada!');
        } catch (error) {
            toast.error('Erro ao salvar');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Carregando...</div>;

    return (
        <div className="container mx-auto max-w-4xl py-8 px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Minha Disponibilidade</h1>
                        <p className="text-gray-600">Defina os dias e horários que você pode dar aula.</p>
                    </div>
                    <Button
                        variant="primary"
                        onClick={handleSave}
                        loading={saving}
                        leftIcon={<Save size={20} />}
                    >
                        Salvar Alterações
                    </Button>
                </div>

                <div className="grid gap-4">
                    {DAYS.map((day) => {
                        const slot = slots.find(s => s.dayOfWeek === day.id);
                        const isActive = !!slot;

                        return (
                            <Card key={day.id} className={`transition-all ${isActive ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50/30' : 'opacity-75'}`}>
                                <div className="p-4 flex items-center gap-4">
                                    <div className="flex-1 flex items-center gap-4">
                                        <input
                                            type="checkbox"
                                            checked={isActive}
                                            onChange={() => handleToggleDay(day.id)}
                                            className="w-5 h-5 rounded text-indigo-600 focus:ring-indigo-500"
                                        />
                                        <span className={`font-medium ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                                            {day.label}
                                        </span>
                                    </div>

                                    {isActive && (
                                        <div className="flex items-center gap-2">
                                            <div className="relative">
                                                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                                <input
                                                    type="time"
                                                    value={slot.startTime}
                                                    onChange={(e) => handleTimeChange(day.id, 'startTime', e.target.value)}
                                                    className="pl-9 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                />
                                            </div>
                                            <span className="text-gray-400">até</span>
                                            <div className="relative">
                                                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                                <input
                                                    type="time"
                                                    value={slot.endTime}
                                                    onChange={(e) => handleTimeChange(day.id, 'endTime', e.target.value)}
                                                    className="pl-9 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
