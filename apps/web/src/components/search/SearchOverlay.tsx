import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import { useDebounce } from 'use-debounce';
import api from '../../services/api';
import { InstructorCard } from './InstructorCard';
import { Button } from '../ui';

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
    const [query, setQuery] = useState('');
    const [debouncedQuery] = useDebounce(query, 500);
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (debouncedQuery.length > 2) {
            setLoading(true);
            api.get(`/instructor/search?q=${debouncedQuery}`)
                .then(res => setResults(res.data))
                .catch(console.error)
                .finally(() => setLoading(false));
        } else {
            setResults([]);
        }
    }, [debouncedQuery]);

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl overflow-y-auto"
                >
                    <div className="container mx-auto max-w-4xl px-4 py-8">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold text-gray-900">Encontrar Instrutor</h2>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Search Input */}
                        <div className="relative mb-12">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                            <input
                                type="text"
                                autoFocus
                                placeholder="Digite o nome, cidade ou bairro..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="w-full pl-16 pr-6 py-6 text-xl md:text-2xl font-medium bg-gray-50 border-2 border-transparent rounded-2xl focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 transition-all placeholder:text-gray-300"
                            />
                        </div>

                        {/* Results */}
                        <div className="space-y-6">
                            {loading ? (
                                <div className="flex justify-center py-12">
                                    <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                                </div>
                            ) : results.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {results.map((instructor) => (
                                        <InstructorCard
                                            key={instructor.id}
                                            instructor={instructor}
                                            onSelect={(id) => window.location.href = `/agendar/${id}`}
                                        />
                                    ))}
                                </div>
                            ) : query.length > 2 ? (
                                <div className="text-center py-12 text-gray-500">
                                    <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                                    <p>Nenhum instrutor encontrado para "{query}"</p>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-gray-400">
                                    <Search className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                                    <p>Digite para buscar instrutores próximos</p>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
