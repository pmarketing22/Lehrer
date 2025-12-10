"use client";

import React from 'react';
import { Card, CardContent } from '../../components/ui';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Termos de Uso</h1>
                <Card>
                    <CardContent className="p-8 prose prose-indigo max-w-none">
                        <h3>1. Aceite dos Termos</h3>
                        <p>
                            Ao utilizar o aplicativo Lehrer, você concorda com estes Termos de Uso. O serviço conecta alunos a instrutores independentes para aulas práticas de direção.
                        </p>

                        <h3>2. Responsabilidades</h3>
                        <ul>
                            <li><strong>A Lehrer:</strong> Atua como intermediadora tecnológica. Não possuímos vínculo empregatício com instrutores.</li>
                            <li><strong>Instrutores:</strong> São responsáveis pela segurança do veículo, regularidade da CNH e qualidade da aula.</li>
                            <li><strong>Alunos:</strong> Devem possuir licença de aprendizagem (LADV) ou CNH válida (para aulas de aperfeiçoamento) e respeitar as leis de trânsito.</li>
                        </ul>

                        <h3>3. Cancelamentos e Faltas</h3>
                        <p>
                            Cancelamentos devem ser feitos com antecedência mínima de 24 horas.
                        </p>
                        <ul>
                            <li>Cancelamento tardio (menos de 24h): Cobrança de 50% do valor.</li>
                            <li>No-show (não comparecimento): Cobrança integral.</li>
                        </ul>

                        <h3>4. Pagamentos</h3>
                        <p>
                            Os pagamentos são processados via plataforma. É proibido o pagamento direto ao instrutor "por fora", sob pena de banimento da plataforma (garantia de segurança e rastreio).
                        </p>

                        <h3>5. Conduta</h3>
                        <p>
                            Não toleramos assédio, discriminação ou comportamento perigoso. Violações resultarão em expulsão imediata e denúncia às autoridades competentes.
                        </p>

                        <h3>6. Alterações</h3>
                        <p>
                            A Lehrer pode alterar estes termos a qualquer momento, notificando os usuários via app ou e-mail.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
