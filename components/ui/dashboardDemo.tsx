"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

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

export default function DashboardDemo() {
  const [activeTab, setActiveTab] = useState<keyof typeof dataSets>("ventas");
  const [isLoading, setIsLoading] = useState(false);

  const handleTabChange = (tab: keyof typeof dataSets) => {
    setIsLoading(true);
    setActiveTab(tab);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  return (
    // Cambiamos a block w-full para evitar que herede flexboxes rotos de arriba
    <section id="demo" className="block w-full py-24 relative overflow-hidden clear-both">
      {/* El contenedor max-w-6xl expande el ancho de la tarjeta para que se vea imponente */}
      <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Encabezado centrado */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Prueba nuestra capacidad</h2>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
  Interactúa con este simulador para ver cómo transformamos datos crudos en insights.
</p>
        </div>

        {/* Tarjeta del Dashboard - ¡Ahora sí CENTRADA Y ANCHA! */}
        <Card className="w-full bg-white/5 border-slate-800 backdrop-blur-xl shadow-2xl relative p-4 sm:p-6 md:p-10 rounded-2xl overflow-hidden">
          
          {/* Botones de navegación (Tabs) adaptables */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center border-b border-slate-800 pb-6">
            {(["ventas", "clientes", "eficiencia"] as const).map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "default" : "outline"}
                onClick={() => handleTabChange(tab)}
                className={`capitalize rounded-full px-5 md:px-7 text-xs md:text-sm py-2 transition-all ${
                  activeTab === tab 
                    ? "bg-cyan-600 hover:bg-cyan-500 text-white" 
                    : "border-slate-700 text-slate-300 hover:bg-slate-800"
                }`}
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Área del Gráfico con Altura Responsive (más baja en celular, alta en PC) */}
          <div className="h-[280px] sm:h-[350px] md:h-[400px] w-full relative">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm z-20 rounded-xl"
                >
                  <Loader2 className="w-10 h-10 text-cyan-500 animate-spin mb-3" />
                  <p className="text-xs text-cyan-200 uppercase tracking-widest font-mono">Calculando...</p>
                </motion.div>
              ) : (
                <motion.div
                  key="chart"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="w-full h-full"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    {/* Ajustamos los márgenes internos para que en celular no se corten los textos */}
                    <BarChart data={dataSets[activeTab]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} dy={8} />
                      <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #1e293b", borderRadius: "12px", padding: "10px" }}
                        cursor={{ fill: "rgba(6, 182, 212, 0.03)" }}
                        itemStyle={{ color: "#06b6d4", fontSize: "13px" }}
                        formatter={(value) => [`$${value}`, "Total"]}
                      />
                      {/* maxBarSize previene que las barras se hagan gigantes de ancho en monitores enormes */}
                      <Bar dataKey="valor" fill="#06b6d4" radius={[4, 4, 0, 0]} maxBarSize={55} />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Recuadro de Insight optimizado para texto largo */}
          <div className="mt-8 p-4 md:p-5 rounded-xl bg-cyan-950/40 border border-cyan-900/60 text-center max-w-3xl mx-auto">
            <p className="text-xs md:text-sm text-cyan-100 leading-relaxed">
              <strong className="text-white block sm:inline mb-1 sm:mb-0">Insight de Andes BI:</strong> {insights[activeTab]}
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}