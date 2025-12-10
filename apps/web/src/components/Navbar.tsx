"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Menu, X, User, LogOut, Home, Search, Calendar, BarChart3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui';
import { NotificationsPopover } from './notifications/NotificationsPopover';

export function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, logout, isAuthenticated } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    // Hide navbar on login page
    if (pathname === '/login') return null;

    const navigation = isAuthenticated
        ? user?.role === 'INSTRUCTOR'
            ? [
                { name: 'Início', href: '/', icon: Home },
                { name: 'Meu Dashboard', href: '/instrutor/dashboard', icon: BarChart3 },
            ]
            : user?.role === 'ADMIN'
                ? [
                    { name: 'Início', href: '/', icon: Home },
                    { name: 'Admin', href: '/admin', icon: BarChart3 },
                ]
                : [
                    { name: 'Início', href: '/', icon: Home },
                    { name: 'Buscar', href: '/buscar', icon: Search },
                    { name: 'Minhas Aulas', href: '/dashboard', icon: Calendar },
                ]
        : [
            { name: 'Início', href: '/', icon: Home },
            { name: 'Buscar', href: '/buscar', icon: Search },
        ];

    return (
        <nav className="sticky top-0 z-50 glass border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                            L
                        </div>
                        <span className="text-xl font-bold text-gradient">Lehrer</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${pathname === item.href
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon size={18} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </div>

                    {/* User Actions */}
                    <div className="hidden md:flex items-center space-x-3">
                        {isAuthenticated ? (
                            <>
                                <div className="text-sm text-gray-600">
                                    Olá, <span className="font-medium text-gray-900">{user?.name?.split(' ')[0]}</span>
                                </div>
                                <NotificationsPopover />
                                <Button variant="ghost" size="sm" leftIcon={<LogOut size={16} />} onClick={handleLogout}>
                                    Sair
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm" onClick={() => router.push('/login')}>
                                    Entrar
                                </Button>
                                <Button variant="primary" size="sm" onClick={() => router.push('/login')}>
                                    Cadastrar
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden border-t border-gray-200 bg-white"
                >
                    <div className="container mx-auto px-4 py-4 space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${pathname === item.href
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon size={18} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                        {isAuthenticated ? (
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setMobileMenuOpen(false);
                                }}
                                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 w-full"
                            >
                                <LogOut size={18} />
                                <span>Sair</span>
                            </button>
                        ) : (
                            <>
                                <Link href="/login" className="block">
                                    <Button variant="ghost" size="sm" className="w-full">
                                        Entrar
                                    </Button>
                                </Link>
                                <Link href="/login" className="block">
                                    <Button variant="primary" size="sm" className="w-full">
                                        Cadastrar
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
