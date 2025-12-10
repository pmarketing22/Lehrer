"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building, ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';

interface PayoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    availableBalance: number;
    onSuccess?: () => void;
}

export function PayoutModal({ isOpen, onClose, availableBalance, onSuccess }: PayoutModalProps) {
    const { user } = useAuth();
    const [amount, setAmount] = useState('');
    const [pixKey, setPixKey] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const value = parseFloat(amount);

        if (isNaN(value) || value <= 0) {
            toast.error('Valor inválido');
            return;
        }
        if (value > availableBalance) {
            toast.error('Saldo insuficiente');
            return;
        }
        if (!pixKey) {
            toast.error('Informe a chave Pix');
            return;
        }

        setLoading(true);
        try {
            await api.post('/payments/payout', {
                amount: value,
                bankAccount: { pixKey }
            }, {
                params: { userId: user?.id }
            });

            toast.success('Solicitação de saque realizada!');
            onSuccess?.();
            onClose();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Erro ao solicitar saque');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
                >
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="bg-green-100 p-2 rounded-lg">
                                <ArrowUpRight className="text-green-600" size={24} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">Solicitar Saque</h2>
                                <p className="text-sm text-gray-500">Transfira para sua conta</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                            <X size={20} className="text-gray-500" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-center">
                            <p className="text-sm text-gray-500 mb-1">Saldo Disponível</p>
                            <p className="text-3xl font-bold text-gray-900">R$ {availableBalance.toFixed(2)}</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Valor do Saque</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">R$</span>
                                <Input
                                    type="number"
                                    placeholder="0,00"
                                    className="pl-10"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                // max={availableBalance} // Optional constraint
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Chave Pix</label>
                            <Input
                                placeholder="CPF, Email, Telefone..."
                                value={pixKey}
                                onChange={(e) => setPixKey(e.target.value)}
                            />
                        </div>

                        <div className="pt-2">
                            <Button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700 text-white"
                                loading={loading}
                                size="lg"
                            >
                                Confirmar Saque
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
