"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X } from 'lucide-react';
import { Button, Input } from '../ui'; // Assuming Input component exists or use textarea
import api from '../../services/api';
import toast from 'react-hot-toast';

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    lessonId: string;
    instructorName: string;
    instructorAvatar?: string;
}

export default function ReviewModal({ isOpen, onClose, lessonId, instructorName, instructorAvatar }: ReviewModalProps) {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [hoverRating, setHoverRating] = useState(0);

    const handleSubmit = async () => {
        if (rating === 0) {
            toast.error('Por favor, selecione uma nota.');
            return;
        }

        setLoading(true);
        try {
            await api.post('/reviews', {
                lessonId,
                rating,
                comment
            });
            toast.success('Avaliação enviada! Obrigado.');
            onClose();
            // Redirect or refresh happened in parent usually, or we can redirect here
            window.location.href = '/aulas';
        } catch (error) {
            console.error(error);
            toast.error('Erro ao enviar avaliação.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
                >
                    <div className="p-6 text-center">
                        <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full mb-4 flex items-center justify-center overflow-hidden">
                            {instructorAvatar ? (
                                <img src={instructorAvatar} alt={instructorName} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-2xl font-bold text-gray-400">{instructorName[0]}</span>
                            )}
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Como foi sua aula com {instructorName}?</h2>
                        <p className="text-gray-500 mb-8">Sua avaliação ajuda outros alunos a encontrarem bons instrutores.</p>

                        {/* Star Rating */}
                        <div className="flex justify-center gap-2 mb-8">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                    className="p-1 transition-transform hover:scale-110 focus:outline-none"
                                >
                                    <Star
                                        size={32}
                                        fill={(hoverRating || rating) >= star ? '#eab308' : 'none'}
                                        className={(hoverRating || rating) >= star ? 'text-yellow-500' : 'text-gray-300'}
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Comment */}
                        <div className="mb-6">
                            <textarea
                                placeholder="Escreva um comentário (opcional)..."
                                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
                                rows={3}
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-3">
                            <Button variant="ghost" onClick={onClose} disabled={loading}>
                                Pular
                            </Button>
                            <Button className="flex-1" onClick={handleSubmit} loading={loading} disabled={rating === 0}>
                                Enviar Avaliação
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
