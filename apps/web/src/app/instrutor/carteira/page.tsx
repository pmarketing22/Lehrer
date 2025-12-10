"use client";

import React, { useState, useEffect } from 'react';
import { Wallet, ArrowUpRight, ArrowDownLeft, DollarSign, Building } from 'lucide-react';
import { Button, Card, CardTitle, CardContent } from '../../../components/ui';
import { useAuth } from '../../../contexts/AuthContext';
import { PayoutModal } from '../../../components/wallet/PayoutModal';

export default function WalletPage() {
    const { user } = useAuth();
    const [balance, setBalance] = useState({ available: 0, pending: 0 });
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isPayoutOpen, setIsPayoutOpen] = useState(false);

    useEffect(() => {
        // Fetch Balance Mock
        setTimeout(() => {
            setBalance({ available: 1250.50, pending: 320.00 });
            setHistory([
                { id: 1, type: 'CREDIT', description: 'Aula Prática - João Silva', amount: 80.00, date: '09/12/2024', status: 'COMPLETED' },
                { id: 2, type: 'CREDIT', description: 'Aula Prática - Maria Souza', amount: 80.00, date: '09/12/2024', status: 'PENDING' },
                { id: 3, type: 'DEBIT', description: 'Saque para Conta Bancária', amount: -500.00, date: '05/12/2024', status: 'COMPLETED' },
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    const refreshData = () => {
        // Logic to re-fetch balance would go here
        setBalance(prev => ({ ...prev, available: prev.available - 50 })); // Optimistic update mock
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Minha Carteira</h1>
                    <p className="text-gray-500">Gerencie seus ganhos e saques</p>
                </div>
                <Button onClick={() => setIsPayoutOpen(true)}>
                    <ArrowUpRight className="mr-2" size={18} /> Solicitar Saque
                </Button>
            </div>

            <PayoutModal
                isOpen={isPayoutOpen}
                onClose={() => setIsPayoutOpen(false)}
                availableBalance={balance.available}
                onSuccess={refreshData}
            />

            {/* Balance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-none shadow-xl">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white/20 rounded-xl">
                                <Wallet size={24} className="text-white" />
                            </div>
                            <span className="bg-green-400/20 text-green-100 text-xs font-bold px-2 py-1 rounded-full">Disponível</span>
                        </div>
                        <div>
                            <p className="text-indigo-100 text-sm mb-1">Saldo Disponível</p>
                            <h2 className="text-4xl font-bold">R$ {balance.available.toFixed(2)}</h2>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-indigo-50 rounded-xl">
                                <DollarSign size={24} className="text-indigo-600" />
                            </div>
                            <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">A Liberar</span>
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm mb-1">Saldo Pendente</p>
                            <h2 className="text-4xl font-bold text-gray-900">R$ {balance.pending.toFixed(2)}</h2>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Transaction History */}
            <Card>
                <div className="p-6 border-b border-gray-100">
                    <CardTitle>Histórico de Transações</CardTitle>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        {history.map((item) => (
                            <div key={item.id} className="flex justify-between items-center p-4 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.type === 'CREDIT' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {item.type === 'CREDIT' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{item.description}</p>
                                        <p className="text-sm text-gray-500">{item.date} • {item.status === 'PENDING' ? 'Processando' : 'Concluído'}</p>
                                    </div>
                                </div>
                                <div className={`text-right font-bold ${item.type === 'CREDIT' ? 'text-green-600' : 'text-red-500'}`}>
                                    {item.type === 'CREDIT' ? '+' : ''} R$ {Math.abs(item.amount).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
}
