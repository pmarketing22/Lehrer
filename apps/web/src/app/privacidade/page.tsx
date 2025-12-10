"use client";

import React from 'react';
import { Card, CardContent } from '../../components/ui';

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Política de Privacidade</h1>
                <Card>
                    <CardContent className="p-8 prose prose-indigo max-w-none">
                        <h3>1. Introdução</h3>
                        <p>
                            A Lehrer valoriza sua privacidade. Esta Política de Privacidade explica como coletamos, usamos e protegemos suas informações pessoais ao usar nosso aplicativo de agendamento de aulas de direção.
                        </p>

                        <h3>2. Coleta de Dados</h3>
                        <p>
                            Coletamos os seguintes dados para funcionamento do serviço:
                        </p>
                        <ul>
                            <li><strong>Dados de Identificação:</strong> Nome, CPF, E-mail, Telefone (para cadastro e validação).</li>
                            <li><strong>Dados de Localização:</strong> Geolocalização em tempo real (apenas durante a aula ativa) para monitoramento de segurança e cálculo de trajeto.</li>
                            <li><strong>Dados Financeiros:</strong> Histórico de pagamentos e dados parciais de cartão (processados via Asaas).</li>
                            <li><strong>Documentos:</strong> Foto da CNH e CRLV (para instrutores) para validação de segurança.</li>
                        </ul>

                        <h3>3. Uso dos Dados</h3>
                        <p>
                            Seus dados são utilizados para:
                        </p>
                        <ul>
                            <li>Conectar alunos e instrutores próximos.</li>
                            <li>Processar pagamentos e repasses financeiros.</li>
                            <li>Garantir a segurança da aula (monitoramento via GPS).</li>
                            <li>Cumprir obrigações legais e fiscais.</li>
                        </ul>

                        <h3>4. Compartilhamento</h3>
                        <p>
                            Não vendemos seus dados. Compartilhamos apenas o necessário com:
                        </p>
                        <ul>
                            <li><strong>Instrutores/Alunos:</strong> Nome e foto para identificação no local de encontro.</li>
                            <li><strong>Gateway de Pagamento (Asaas):</strong> Para processar transações.</li>
                            <li><strong>Autoridades:</strong> Mediante ordem judicial.</li>
                        </ul>

                        <h3>5. Seus Direitos (LGPD)</h3>
                        <p>
                            Você tem direito a acessar, corrigir ou solicitar a exclusão de seus dados.
                            Para excluir sua conta e dados, acesse o menu "Perfil" - "Excluir Conta" no aplicativo.
                        </p>

                        <h3>6. Contato</h3>
                        <p>
                            Dúvidas? Entre em contato pelo e-mail: privacidade@lehrerapp.com.br
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
