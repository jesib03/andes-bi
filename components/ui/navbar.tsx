"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mountain, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
        ? "py-3 bg-slate-950/80 backdrop-blur-md border-b border-slate-800" 
        : "py-5 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-cyan-600 p-1.5 rounded-lg group-hover:bg-cyan-500 transition-colors">
            <Mountain className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Andes <span className="text-cyan-500">BI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
            Inicio
          </Link>
          <Link href="/servicios" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
            Servicios
          </Link>
          <Link href="#" className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors">
            Casos de Éxito
          </Link>
          {/* BOTÓN ENLAZADO AL ID DE CONTACTO */}
          <a href="/#contacto">
            <Button className="bg-cyan-600 hover:bg-cyan-500 text-white ml-4 rounded-xl px-6">
              Contactar
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-300 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-4 flex flex-col gap-4 md:hidden"
        >
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 p-2">Inicio</Link>
          <Link href="/servicios" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 p-2">Servicios</Link>
          
          {/* BOTÓN MÓVIL ENLAZADO */}
          <a href="/#contacto" onClick={() => setMobileMenuOpen(false)} className="w-full block">
            <Button className="bg-cyan-600 text-white w-full rounded-xl py-5">Contactar</Button>
          </a>
        </motion.div>
      )}
    </nav>
  );
}