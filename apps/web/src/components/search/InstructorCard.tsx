import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Car, Bike, ShieldCheck } from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import BookingModal from '../booking/BookingModal'; // Adjust path if needed

interface InstructorCardProps {
    instructor: {
        id: string;
        user: { name: string; avatarUrl?: string }; // Make avatarUrl optional on user if needed, or consistent
        avatarUrl?: string; // Keep this one as per previous file
        rating: number;
        reviewCount: number;
        hourlyRate: number;
        vehicleType: string[];
        verified: boolean;
        serviceAreas: { city: string; neighborhood?: string }[];
        availability?: any[]; // added for modal
    };
    onSelect?: (id: string) => void;
}

export function InstructorCard({ instructor, onSelect }: InstructorCardProps) {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <>
            <motion.div
                whileHover={{ y: -4 }}
                className="w-full"
            >
                <Card variant="glass" hover className="overflow-hidden group">
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Avatar / Image */}
                        <div className="relative w-full sm:w-32 h-32 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                            {instructor.avatarUrl ? (
                                <img src={instructor.avatarUrl} alt={instructor.user.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-3xl font-bold">
                                    {instructor.user.name[0]}
                                </div>
                            )}
                            {instructor.verified && (
                                <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full shadow-lg" title="Verificado">
                                    <ShieldCheck size={14} />
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                                            {instructor.user.name}
                                        </h3>
                                        <div className="flex items-center gap-1 text-yellow-500 text-sm font-medium mt-1">
                                            <Star size={14} fill="currentColor" />
                                            <span>{instructor.rating.toFixed(1)}</span>
                                            <span className="text-gray-400 font-normal">({instructor.reviewCount} avaliações)</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500">Hora/Aula</p>
                                        <p className="text-xl font-bold text-indigo-600">R$ {instructor.hourlyRate.toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {instructor.vehicleType.includes('B') && (
                                        <Badge variant="neutral" className="flex items-center gap-1 text-xs">
                                            <Car size={12} /> Carro
                                        </Badge>
                                    )}
                                    {instructor.vehicleType.includes('A') && (
                                        <Badge variant="neutral" className="flex items-center gap-1 text-xs">
                                            <Bike size={12} /> Moto
                                        </Badge>
                                    )}
                                    {instructor.serviceAreas.slice(0, 2).map((area, idx) => (
                                        <Badge key={idx} variant="neutral" className="flex items-center gap-1 text-xs text-gray-500">
                                            <MapPin size={12} /> {area.neighborhood || area.city}
                                        </Badge>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end gap-2">
                                <Button size="sm" variant="ghost" onClick={() => onSelect && onSelect(instructor.id)}>
                                    Ver Perfil
                                </Button>
                                <Button size="sm" onClick={() => setIsBookingOpen(true)}>
                                    Agendar
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </motion.div>

            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                instructor={{
                    ...instructor,
                    availability: instructor.availability || []
                }}
            />
        </>
    );
}
