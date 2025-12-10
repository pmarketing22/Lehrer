"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Car, Calendar, User, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import api from '../../../services/api';
import { Button, Card, Input, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui';

const steps = [
    { id: 1, title: 'Documentos', icon: Upload, description: 'Envie sua CNH e CRLV' },
    { id: 2, title: 'Veículo', icon: Car, description: 'Cadastre seu carro ou moto' },
    { id: 3, title: 'Disponibilidade', icon: Calendar, description: 'Defina seus horários' },
    { id: 4, title: 'Perfil', icon: User, description: 'Complete seu perfil' },
];

export default function OnboardingPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        cnh: null as File | null,
        crlv: null as File | null,
        vehicleType: 'B',
        vehicleModel: '',
        vehiclePlate: '',
        hourlyRate: '',
        bio: '',
    });

    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            // Upload Documents
            if (formData.cnh) {
                const cnhData = new FormData();
                cnhData.append('file', formData.cnh);
                cnhData.append('type', 'CNH');
                await api.post('/documents/upload', cnhData);
            }
            if (formData.crlv) {
                const crlvData = new FormData();
                crlvData.append('file', formData.crlv);
                crlvData.append('type', 'CRLV');
                await api.post('/documents/upload', crlvData);
            }
            // Add update logic here
            router.push('/instrutor/dashboard');
        } catch (error) {
            console.error('Onboarding error:', error);
            alert('Erro ao salvar dados. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="space-y-6">
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer bg-gray-50">
                            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="font-semibold text-gray-900">Upload da CNH</h3>
                            <p className="text-sm text-gray-500 mb-4">Envie uma foto legível da sua carteira de motorista</p>
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => setFormData({ ...formData, cnh: e.target.files?.[0] || null })}
                                className="hidden"
                                id="cnh-upload"
                            />
                            <label htmlFor="cnh-upload">
                                <span className="text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer">Selecionar Arquivo</span>
                            </label>
                            {formData.cnh && <p className="text-sm text-green-600 mt-2 flex items-center justify-center gap-1"><CheckCircle size={14} /> {formData.cnh.name}</p>}
                        </div>

                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer bg-gray-50">
                            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                            <h3 className="font-semibold text-gray-900">Upload do CRLV</h3>
                            <p className="text-sm text-gray-500 mb-4">Envie uma foto do documento do veículo</p>
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={(e) => setFormData({ ...formData, crlv: e.target.files?.[0] || null })}
                                className="hidden"
                                id="crlv-upload"
                            />
                            <label htmlFor="crlv-upload">
                                <span className="text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer">Selecionar Arquivo</span>
                            </label>
                            {formData.crlv && <p className="text-sm text-green-600 mt-2 flex items-center justify-center gap-1"><CheckCircle size={14} /> {formData.crlv.name}</p>}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Veículo</label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setFormData({ ...formData, vehicleType: 'B' })}
                                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${formData.vehicleType === 'B' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <Car className="w-8 h-8 mx-auto mb-2" />
                                    <div className="font-semibold">Carro (B)</div>
                                </button>
                                <button
                                    onClick={() => setFormData({ ...formData, vehicleType: 'A' })}
                                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${formData.vehicleType === 'A' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                >
                                    <Car className="w-8 h-8 mx-auto mb-2" />
                                    <div className="font-semibold">Moto (A)</div>
                                </button>
                            </div>
                        </div>
                        <Input
                            label="Modelo do Veículo"
                            placeholder="Ex: Fiat Mobi 2023"
                            value={formData.vehicleModel}
                            onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                        />
                        <Input
                            label="Placa"
                            placeholder="ABC-1234"
                            value={formData.vehiclePlate}
                            onChange={(e) => setFormData({ ...formData, vehiclePlate: e.target.value })}
                        />
                    </div>
                );
            case 3:
                return (
                    <div className="text-center py-8">
                        <Calendar className="w-16 h-16 text-indigo-200 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Configurar Horários</h3>
                        <p className="text-gray-500 mb-6">Você poderá configurar sua agenda detalhada no painel após o cadastro.</p>
                        <Button variant="ghost" onClick={() => window.open('/instrutor/disponibilidade', '_blank')}>
                            Abrir Configuração de Agenda
                        </Button>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-4">
                        <Input
                            label="Preço por Aula (R$)"
                            type="number"
                            placeholder="Ex: 60.00"
                            value={formData.hourlyRate}
                            onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Biografia</label>
                            <textarea
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                rows={4}
                                placeholder="Conte um pouco sobre sua experiência..."
                                value={formData.bio}
                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                            />
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <input
                                type="checkbox"
                                id="terms"
                                className="mt-1 w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                                required
                            />
                            <label htmlFor="terms" className="text-sm text-gray-600">
                                Li e concordo com os <a href="/termos" target="_blank" className="text-indigo-600 hover:underline">Termos de Uso</a> e <a href="/termos" target="_blank" className="text-indigo-600 hover:underline">Política de Privacidade</a>. Declaro que todas as informações fornecidas são verdadeiras.
                            </label>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="container mx-auto max-w-2xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo ao Lehrer! 🚀</h1>
                    <p className="text-gray-600">Vamos configurar seu perfil para começar a dar aulas.</p>
                </div>

                <div className="flex items-center justify-between mb-8 relative">
                    <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-10 rounded-full"></div>
                    <div className="absolute left-0 top-1/2 h-1 bg-indigo-600 -z-10 rounded-full transition-all duration-500" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>

                    {steps.map((step) => {
                        const Icon = step.icon;
                        const isActive = step.id === currentStep;
                        const isCompleted = step.id < currentStep;

                        return (
                            <div key={step.id} className="flex flex-col items-center bg-gray-50 px-2">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isActive ? 'bg-indigo-600 text-white shadow-lg scale-110' : isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                    {isCompleted ? <CheckCircle size={20} /> : <Icon size={20} />}
                                </div>
                                <span className={`text-xs mt-2 font-medium ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}>{step.title}</span>
                            </div>
                        );
                    })}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{steps[currentStep - 1].title}</CardTitle>
                        <CardDescription>{steps[currentStep - 1].description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {renderStepContent()}
                            </motion.div>
                        </AnimatePresence>

                        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                            <Button
                                variant="ghost"
                                onClick={handleBack}
                                disabled={currentStep === 1}
                                leftIcon={<ArrowLeft size={16} />}
                            >
                                Voltar
                            </Button>
                            <Button
                                variant="primary"
                                onClick={handleNext}
                                loading={loading}
                                rightIcon={currentStep === steps.length ? <CheckCircle size={16} /> : <ArrowRight size={16} />}
                            >
                                {currentStep === steps.length ? 'Finalizar' : 'Próximo'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
