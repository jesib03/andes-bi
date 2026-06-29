"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

const dataSets = {
  ventas: [
    { name: "Ene", valor: 4000 }, { name: "Feb", valor: 3000 },
    { name: "Mar", valor: 5000 }, { name: "Abr", valor: 4500 },
    { name: "May", valor: 6000 }, { name: "Jun", valor: 5500 },
  ],
  clientes: [
    { name: "Ene", valor: 100 }, { name: "Feb", valor: 120 },
    { name: "Mar", valor: 150 }, { name: "Abr", valor: 180 },
    { name: "May", valor: 220 }, { name: "Jun", valor: 250 },
  ],
  eficiencia: [
    { name: "Ene", valor: 85 }, { name: "Feb", valor: 88 },
    { name: "Mar", valor: 92 }, { name: "Abr", valor: 90 },
    { name: "May", valor: 95 }, { name: "Jun", valor: 98 },
  ]
};

const insights = {
  ventas: "El crecimiento mensual promedio es del 15%. Recomendamos optimizar stock para Junio.",
  clientes: "La tasa de adquisición subió un 40% tras la limpieza de datos del CRM.",
  eficiencia: "Has alcanzado un pico histórico de operatividad gracias a la automatización."
};

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState<keyof typeof dataSets>("ventas");
  const [isLoading, setIsLoading] = useState(false);

  const handleTabChange = (tab: keyof typeof dataSets) => {
    setIsLoading(true);
    setActiveTab(tab);
    setTimeout(() => setIsLoading(false), 600);
  };

  return (
    // SECCIÓN PRINCIPAL: Aseguramos block y w-full para romper cualquier flex layouts externos
    <main className="block w-full min-h-screen bg-slate-950 text-slate-50 pt-24 md:pt-32 pb-12 clear-both">
      {/* max-w-7xl expande casi por completo las pantallas grandes */}
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Botón para volver */}
        <div className="w-full text-left mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </Link>
        </div>

        {/* Encabezado centrado/alineado de forma estándar */}
        <div className="w-full mb-10 text-left">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white tracking-tight">
            Simulador de Business Intelligence
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-3xl leading-relaxed">
            Interactúa con nuestro panel de control interactivo. Así es como Andes BI visualiza el éxito de tu empresa.
          </p>
        </div>

        {/* Tarjeta Principal - Ocupando el 100% real */}
        <Card className="w-full bg-white/5 border-slate-800 backdrop-blur-xl p-4 sm:p-6 md:p-10 shadow-2xl rounded-2xl overflow-hidden">
          
          {/* Botones / Tabs - En móviles se apilan o hacen scroll horizontal si es necesario */}
          <div className="flex flex-wrap gap-2 md:gap-3 mb-8 border-b border-slate-800 pb-6 justify-start sm:justify-center">
            {(["ventas", "clientes", "eficiencia"] as const).map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "default" : "outline"}
                onClick={() => handleTabChange(tab)}
                className={`capitalize text-sm md:text-base px-4 md:px-8 py-4 md:py-6 rounded-xl transition-all duration-200 ${
                  activeTab === tab 
                    ? "bg-cyan-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]" 
                    : "border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Espacio del Gráfico RESPONSIVE (300px en celular, 500px en PC) */}
          <div className="h-[320px] sm:h-[400px] md:h-[500px] w-full relative bg-slate-900/20 rounded-2xl p-2 sm:p-4">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  key="loader"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-slate-950/40 backdrop-blur-sm rounded-2xl"
                >
                  <Loader2 className="w-10 h-10 text-cyan-500 animate-spin mb-3" />
                  <p className="text-cyan-200 animate-pulse font-mono uppercase tracking-widest text-[10px] md:text-xs">
                    Sincronizando Datos...
                  </p>
                </motion.div>
              ) : (
                <motion.div 
                  key="chart"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dataSets[activeTab]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} dy={8} fontSize={12} />
                      <YAxis stroke="#64748b" axisLine={false} tickLine={false} fontSize={12} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "12px" }}
                        cursor={{ fill: 'rgba(6, 182, 212, 0.05)' }}
                      />
                      {/* barSize dinámico: más chico en celular, grande en desktop */}
                      <Bar dataKey="valor" fill="#06b6d4" radius={[4, 4, 0, 0]} maxBarSize={60} />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Insight Footer */}
          <div className="mt-8 p-4 md:p-6 rounded-xl bg-cyan-950/20 border border-cyan-900/40 text-center sm:text-left">
             <p className="text-slate-200 text-sm md:text-base leading-relaxed">
               <span className="text-cyan-400 font-bold block sm:inline sm:mr-2 mb-1 sm:mb-0">
                 Insight Estratégico:
               </span> 
               {insights[activeTab]}
             </p>
          </div>
        </Card>
      </div>
    </main>
  );
}