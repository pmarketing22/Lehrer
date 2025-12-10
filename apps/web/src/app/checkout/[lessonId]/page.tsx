"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, CheckCircle, Clock, MapPin, User } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '../../../components/ui';
import toast from 'react-hot-toast';
import api from '../../../services/api';

export default function CheckoutPage() {
    const params = useParams();
    const router = useRouter();
    const lessonId = params.lessonId as string;

    const [lesson, setLesson] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CARD'>('PIX');
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        api.get(`/lessons/${lessonId}`)
            .then((response) => setLesson(response.data))
            .catch((error) => {
                toast.error('Erro ao carregar dados da aula');
                console.error(error);
            })
            .finally(() => setLoading(false));
    }, [lessonId]);

    const handlePayment = async () => {
        setProcessing(true);
        try {
            await api.post(`/lessons/${lessonId}/pay`, {
                method: paymentMethod,
                installments: 1,
            });

            toast.success('Pagamento processado com sucesso!');
            router.push('/dashboard');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Erro ao processar pagamento');
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Carregando...</p>
                </div>
            </div>
        );
    }

    if (!lesson) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-4xl font-bold mb-2">
                        Finalizar <span className="text-gradient">Pagamento</span>
                    </h1>
                    <p className="text-gray-600 mb-8">Escolha a forma de pagamento</p>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Lesson Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Summary */}
                            <Card variant="glass">
                                <CardHeader>
                                    <CardTitle>Resumo da Aula</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">
                                            {lesson.instructor?.user?.name[0] || 'I'}
                                        </div>
                                        <div>
                                            <p className="font-medium">{lesson.instructor?.user?.name || 'Instrutor'}</p>
                                            <div className="flex items-center gap-1 text-sm text-gray-600">
                                                <User size={14} />
                                                <span>Instrutor Certificado</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-100 pt-4 space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Clock size={16} />
                                                <span>Data e Horário</span>
                                            </div>
                                            <span className="font-medium">
                                                {new Date(lesson.scheduledAt).toLocaleString('pt-BR')}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <MapPin size={16} />
                                                <span>Local</span>
                                            </div>
                                            <span className="font-medium">{lesson.location || 'A combinar'}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Payment Method */}
                            <Card variant="glass">
                                <CardHeader>
                                    <CardTitle>Método de Pagamento</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <button
                                            onClick={() => setPaymentMethod('PIX')}
                                            className={`p-6 rounded-xl border-2 transition-all ${paymentMethod === 'PIX'
                                                    ? 'border-indigo-600 bg-indigo-50'
                                                    : 'border-gray-200 hover:border-indigo-200'
                                                }`}
                                        >
                                            <Smartphone className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                                            <p className="font-medium">Pix</p>
                                            <p className="text-xs text-gray-600 mt-1">Aprovação instantânea</p>
                                        </button>

                                        <button
                                            onClick={() => setPaymentMethod('CARD')}
                                            className={`p-6 rounded-xl border-2 transition-all ${paymentMethod === 'CARD'
                                                    ? 'border-indigo-600 bg-indigo-50'
                                                    : 'border-gray-200 hover:border-indigo-200'
                                                }`}
                                        >
                                            <CreditCard className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                                            <p className="font-medium">Cartão</p>
                                            <p className="text-xs text-gray-600 mt-1">Parcelamento disponível</p>
                                        </button>
                                    </div>

                                    {paymentMethod === 'PIX' && (
                                        <div className="bg-indigo-50 rounded-xl p-6 text-center">
                                            <div className="w-48 h-48 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center">
                                                <div className="text-gray-400">QR Code PIX</div>
                                            </div>
                                            <p className="text-sm text-indigo-900 font-medium">
                                                Escaneie o QR Code com o app do seu banco
                                            </p>
                                            <p className="text-xs text-indigo-700 mt-2">
                                                Pagamento confirmado automaticamente
                                            </p>
                                        </div>
                                    )}

                                    {paymentMethod === 'CARD' && (
                                        <div className="space-y-4">
                                            <input
                                                type="text"
                                                placeholder="Número do Cartão"
                                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                                            />
                                            <div className="grid grid-cols-2 gap-4">
                                                <input
                                                    type="text"
                                                    placeholder="MM/AA"
                                                    className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="CVV"
                                                    className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24">
                                <Card variant="gradient">
                                    <CardHeader>
                                        <CardTitle>Resumo do Pedido</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="bg-white rounded-xl p-4">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-gray-600">Valor da Aula</span>
                                                <span className="font-medium">R$ {lesson.price}</span>
                                            </div>
                                            <div className="flex justify-between mb-2">
                                                <span className="text-gray-600">Taxa de Serviço</span>
                                                <span className="font-medium">R$ 0,00</span>
                                            </div>
                                            <div className="border-t border-gray-200 pt-2 mt-2">
                                                <div className="flex justify-between">
                                                    <span className="font-bold">Total</span>
                                                    <span className="font-bold text-2xl text-gradient">R$ {lesson.price}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className="w-full"
                                            loading={processing}
                                            onClick={handlePayment}
                                            rightIcon={<CheckCircle size={20} />}
                                        >
                                            {processing ? 'Processando...' : 'Confirmar Pagamento'}
                                        </Button>

                                        <div className="text-xs text-center text-gray-600 space-y-1">
                                            <p>🔒 Pagamento 100% seguro</p>
                                            <p>✓ Cancelamento grátis até 24h antes</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
