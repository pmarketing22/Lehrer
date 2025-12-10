"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Filter } from 'lucide-react';
import api from '../../services/api';
import { Card, Button, Badge, Input } from '../../components/ui';

interface Instructor {
    id: string;
    user: {
        name: string;
    };
    hourlyRate: number;
    rating: number;
    vehicleType: string;
    availability: string;
}

export default function SearchPage() {
    const router = useRouter();
    const [instructors, setInstructors] = useState<Instructor[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        minPrice: '',
        maxPrice: '',
        vehicleType: '',
    });

    useEffect(() => {
        loadInstructors();
    }, []);

    const loadInstructors = () => {
        setLoading(true);
        api.get('/search/instructors')
            .then((response) => {
                setInstructors(response.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    };

    const filteredInstructors = instructors.filter((instructor) => {
        const matchesSearch = instructor.user.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesMinPrice = !filters.minPrice || instructor.hourlyRate >= Number(filters.minPrice);
        const matchesMaxPrice = !filters.maxPrice || instructor.hourlyRate <= Number(filters.maxPrice);
        const matchesVehicle = !filters.vehicleType || instructor.vehicleType === filters.vehicleType;

        return matchesSearch && matchesMinPrice && matchesMaxPrice && matchesVehicle;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold mb-2">
                        Encontre seu <span className="text-gradient">Instrutor</span>
                    </h1>
                    <p className="text-gray-600">Instrutores certificados próximos de você</p>
                </div>

                <div className="grid lg:grid-cols-4 gap-6">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-1">
                        <Card variant="glass">
                            <div className="flex items-center gap-2 mb-4">
                                <Filter size={20} className="text-indigo-600" />
                                <h3 className="font-bold text-lg">Filtros</h3>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Preço Mínimo
                                    </label>
                                    <Input
                                        type="number"
                                        placeholder="R$ 0"
                                        value={filters.minPrice}
                                        onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Preço Máximo
                                    </label>
                                    <Input
                                        type="number"
                                        placeholder="R$ 200"
                                        value={filters.maxPrice}
                                        onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tipo de Veículo
                                    </label>
                                    <select
                                        value={filters.vehicleType}
                                        onChange={(e) => setFilters({ ...filters, vehicleType: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all"
                                    >
                                        <option value="">Todos</option>
                                        <option value="MANUAL">Manual</option>
                                        <option value="AUTOMATIC">Automático</option>
                                    </select>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="w-full"
                                    onClick={() => setFilters({ minPrice: '', maxPrice: '', vehicleType: '' })}
                                >
                                    Limpar Filtros
                                </Button>
                            </div>
                        </Card>
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-3">
                        {/* Search Bar */}
                        <Card variant="glass" className="mb-6">
                            <Input
                                placeholder="Buscar por nome do instrutor..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                leftIcon={<Search size={20} />}
                            />
                        </Card>

                        {/* Results Count */}
                        <p className="text-gray-600 mb-4">
                            {filteredInstructors.length} instrutor{filteredInstructors.length !== 1 ? 'es' : ''} encontrado{filteredInstructors.length !== 1 ? 's' : ''}
                        </p>

                        {/* Instructors Grid */}
                        {loading ? (
                            <div className="grid md:grid-cols-2 gap-6">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="animate-pulse">
                                        <Card>
                                            <div className="h-48 bg-gray-200 rounded-xl"></div>
                                        </Card>
                                    </div>
                                ))}
                            </div>
                        ) : filteredInstructors.length === 0 ? (
                            <Card>
                                <div className="text-center py-12">
                                    <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500">Nenhum instrutor encontrado</p>
                                </div>
                            </Card>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-6">
                                {filteredInstructors.map((instructor, index) => (
                                    <motion.div
                                        key={instructor.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Card hover className="h-full cursor-pointer">
                                            <div
                                                onClick={() => router.push(`/instrutor/${instructor.id}`)}
                                            >
                                                <div className="flex items-start gap-4 mb-4">
                                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                                                        {instructor.user.name[0]}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-bold text-lg mb-1 truncate">
                                                            {instructor.user.name}
                                                        </h3>
                                                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                                            <div className="flex items-center gap-1">
                                                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                                <span>{instructor.rating.toFixed(1)}</span>
                                                            </div>
                                                            <span>•</span>
                                                            <div className="flex items-center gap-1">
                                                                <MapPin className="w-4 h-4" />
                                                                <span className="truncate">{instructor.availability || 'São Paulo'}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Badge variant="primary" size="sm">{instructor.vehicleType || 'Manual'}</Badge>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                                                    <div>
                                                        <span className="text-2xl font-bold text-gradient">R$ {instructor.hourlyRate}</span>
                                                        <span className="text-gray-600 text-sm">/hora</span>
                                                    </div>
                                                    <Button
                                                        variant="primary"
                                                        size="sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            router.push(`/instrutor/${instructor.id}`);
                                                        }}
                                                    >
                                                        Ver Perfil
                                                    </Button>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
