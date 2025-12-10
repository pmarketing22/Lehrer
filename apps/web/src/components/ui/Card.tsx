import React from 'react';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass' | 'gradient';
    hover?: boolean;
}

export function Card({
    variant = 'default',
    hover = true,
    children,
    className = '',
    ...props
}: CardProps) {
    const variants = {
        default: 'bg-white border border-gray-200 shadow-md',
        glass: 'glass',
        gradient: 'bg-gradient-to-br from-white to-gray-50 border border-gray-100 shadow-lg',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' } : {}}
            className={`
        rounded-2xl p-6 transition-all duration-300
        ${variants[variant]}
        ${className}
      `}
            {...(props as any)}
        >
            {children}
        </motion.div>
    );
}

export function CardHeader({ children, className = '' }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={`mb-4 ${className}`}>
            {children}
        </div>
    );
}

export function CardTitle({ children, className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <h3 className={`text-xl font-bold text-gray-900 ${className}`} {...props}>
            {children}
        </h3>
    );
}

export function CardDescription({ children, className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <p className={`text-sm text-gray-600 mt-1 ${className}`} {...props}>
            {children}
        </p>
    );
}

export function CardContent({ children, className = '' }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={className}>
            {children}
        </div>
    );
}

export function CardFooter({ children, className = '' }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={`mt-6 pt-4 border-t border-gray-100 ${className}`}>
            {children}
        </div>
    );
}
