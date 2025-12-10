"use client";

import React, { useState } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { Button, Card, CardTitle, CardContent } from '../../../components/ui';
import api from '../../../services/api';
import toast from 'react-hot-toast';
import { ShieldCheck, XCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CnhScannerPage() {
    const router = useRouter();
    const [scannedData, setScannedData] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const handleScan = async (text: string) => {
        if (text && !loading && !result) {
            setScannedData(text);
            verifyCnh(text);
        }
    };

    const verifyCnh = async (payload: string) => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.post('/instructors/me/cnh/verify-qr', {
                qrPayload: payload
            });
            setResult(data);
            toast.success('CNH Validada com Sucesso!');
        } catch (err: any) {
            console.error(err);
            setError(err.response?.data?.message || 'Falha ao validar CNH. Tente novamente.');
            toast.error('CNH Inválida ou Expirada');
        } finally {
            setLoading(false);
        }
    };

    const resetScan = () => {
        setScannedData(null);
        setResult(null);
        setError(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-md mx-auto space-y-6">
                <Button variant="ghost" className="mb-4" onClick={() => router.back()}>
                    <ArrowLeft className="mr-2" size={20} /> Voltar
                </Button>

                <h1 className="text-2xl font-bold text-center text-gray-900">Validar CNH Digital</h1>
                <p className="text-gray-500 text-center text-sm">Escaneie o QR Code localizado no verso da sua CNH ou no app Carteira Digital de Trânsito.</p>

                {!scannedData && (
                    <div className="rounded-xl overflow-hidden border-2 border-indigo-500 shadow-xl bg-black">
                        <Scanner
                            onResult={(text: string, result: any) => handleScan(text)}
                            onError={(error) => console.log(error?.message)}
                            components={{
                                audio: false,
                                finder: true,
                            }}
                        />
                    </div>
                )}

                {loading && (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Validando dados junto ao Detran (Simulado)...</p>
                    </div>
                )}

                {result && (
                    <Card className="bg-green-50 border-green-200">
                        <CardContent className="p-6 text-center">
                            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                <ShieldCheck size={32} className="text-green-600" />
                            </div>
                            <h2 className="text-xl font-bold text-green-800 mb-2">CNH Válida!</h2>
                            <p className="text-green-700 mb-4">Documento verificado com sucesso.</p>

                            <div className="bg-white rounded-lg p-4 text-left text-sm space-y-2 mb-6 border border-green-100 shadow-sm">
                                <p><strong>Nome:</strong> {result.name}</p>
                                <p><strong>CPF:</strong> {result.cpf}</p>
                                <p><strong>Categoria:</strong> {result.category}</p>
                                <p><strong>Validade:</strong> {new Date(result.expiryDate).toLocaleDateString()}</p>
                            </div>

                            <Button className="w-full bg-green-600 hover:bg-green-700 text-white" onClick={() => router.push('/instrutor/dashboard')}>
                                Continuar para Dashboard
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {error && (
                    <Card className="bg-red-50 border-red-200">
                        <CardContent className="p-6 text-center">
                            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                                <XCircle size={32} className="text-red-600" />
                            </div>
                            <h2 className="text-xl font-bold text-red-800 mb-2">Erro na Validação</h2>
                            <p className="text-red-700 mb-6">{error}</p>

                            <Button variant="secondary" onClick={resetScan} className="w-full">
                                Tentar Novamente
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
