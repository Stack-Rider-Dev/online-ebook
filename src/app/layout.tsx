import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./core/components/navbar/Navbar";
import Footer from "./core/components/footer/Footer";
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from "./context/AuthContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cyber Dynamics Consultation",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>

    <html lang="en">
      <head>
        <link rel="icon" href="/assets/logo/logo1.png" />
      </head>
      <body className={inter.className}>
        <Toaster position="bottom-right" />
        <Navbar />
        {children}
        <Footer />
      </body>

    </html>
    </AuthProvider>
  );
}
