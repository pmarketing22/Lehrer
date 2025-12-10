"use client";

import { AuthProvider } from "../contexts/AuthContext";
import { ToastProvider } from "./ToastProvider";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <ToastProvider />
            {children}
        </AuthProvider>
    );
}
