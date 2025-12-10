import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "../components/Providers";
import { Navbar } from "../components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Lehrer - A Plataforma Oficial de Autoescolas | Lei 14.xxx",
    description: "Domine o mercado de autoescolas com a plataforma líder. Conectamos alunos e instrutores com segurança, rapidez e total conformidade com a nova lei.",
    keywords: ["autoescola", "instrutor", "cnh", "lei 14.xxx", "aprender a dirigir", "marketplace de instrutores"],
    openGraph: {
        title: "Lehrer - A Revolução das Autoescolas",
        description: "Aprenda a dirigir com os melhores instrutores da sua região. 100% Seguro e Legal.",
        type: "website",
    }
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" className="scroll-smooth">
            <body className={inter.className}>
                <Providers>
                    <Navbar />
                    {children}
                </Providers>
            </body>
        </html>
    );
}
