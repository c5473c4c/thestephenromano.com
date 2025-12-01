// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./../styles/globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "Stephen Romano – Engineering Leader & Systems Architect",
    description:
        "Senior engineering leader and systems architect focused on high-performance Java, distributed systems, AI-driven analytics, and real-time trading platforms.",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className={inter.variable}>{children}</body>
        </html>
    );
}
