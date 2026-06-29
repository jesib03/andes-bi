"use client";

import { motion } from "framer-motion";
import { Database, BarChart3, LineChart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const servicios = [
  {
    problem: "¿Tus datos están dispersos y tardas horas en consolidarlos?",
    title: "Ingeniería y Limpieza de Datos",
    description: "Eliminamos el trabajo manual. Conectamos tus fuentes de datos (CRMs, Excels, Bases de datos) para que fluyan de forma automática y sin errores humanos.",
    icon: <Database className="w-12 h-12 text-cyan-500" />,
    details: ["Automatización de reportes", "Conexión de múltiples fuentes", "Limpieza de duplicados"],
    // Mensaje personalizado para WhatsApp
    wspMessage: "Hola! Estuve viendo la web de Andes BI y me interesa recibir más información sobre la Ingeniería y Limpieza de Datos."
  },
  {
    problem: "¿Tomas decisiones 'por intuición' porque no entiendes tus números?", 
    title: "Dashboards de Visualización BI",
    description: "Basta de reportes estáticos. Creamos tableros vivos que te muestran la salud de tu negocio al instante, permitiéndote actuar antes de que los problemas escalen.",
    icon: <LineChart className="w-12 h-12 text-cyan-500" />,
    details: ["Visualización en tiempo real", "Alertas de KPIs críticos", "Acceso desde cualquier dispositivo"],
    wspMessage: "Hola! Estuve viendo la web de Andes BI y me interesa armar un Dashboard de Visualización para mi empresa."
  },
  {
    problem: "¿Te sorprende el mercado y reaccionas siempre tarde?",
    title: "Análisis Predictivo",
    description: "Dejá de mirar solo el pasado. Aplicamos modelos estadísticos para que sepas qué va a pasar mañana, optimizando tu inventario, tus ventas y tus recursos.",
    icon: <BarChart3 className="w-12 h-12 text-cyan-500" />,
    details: ["Pronósticos de demanda", "Detección de fugas de clientes", "Optimización de costos"],
    wspMessage: "Hola! Estuve viendo la web de Andes BI y me gustaría consultar sobre los modelos de Análisis Predictivo."
  }
];

export default function ServiciosPage() {
  // 📱 REEMPLAZA ESTE NÚMERO POR EL TUYO (con código de país, sin espacios ni el signo +)
  // Ejemplo: 549261XXXXXXX (Argentina, Mendoza)
  const WHATSAPP_NUMBER = "5492634589099"; 

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 pt-32 pb-24 overflow-x-hidden">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10 md:px-16">
        
        {/* Encabezado de Página */}
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight"
          >
            Nuestros <span className="text-cyan-500">Servicios</span>
          </motion.h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-xl leading-relaxed">
            Soluciones integrales de datos diseñadas para la complejidad del mercado actual.
          </p>
        </div>

        {/* Lista de Servicios Detallada */}
        <div className="space-y-24 md:space-y-36">
          {servicios.map((servicio, index) => {
            // Generamos el link de WhatsApp codificando el texto para que los espacios no rompan la URL
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(servicio.wspMessage)}`;

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
              >
                {/* Lado del Icono/Visual */}
                <div className="w-full md:flex-1 flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-500/10 blur-3xl rounded-full"></div>
                    <div className="relative bg-white/5 border border-slate-800 p-10 md:p-12 rounded-3xl backdrop-blur-xl shadow-xl">
                      {servicio.icon}
                    </div>
                  </div>
                </div>

                {/* Lado del Texto */}
                <div className="w-full md:flex-1 text-left">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white leading-tight">
                    {servicio.problem}
                  </h2>
                  <div className="text-cyan-400 font-bold tracking-widest uppercase text-xs md:text-sm mb-6">
                    Solución: {servicio.title}
                  </div>
                  <p className="text-slate-300 mb-6 text-sm md:text-base leading-relaxed">
                    {servicio.description}
                  </p>
                  <ul className="grid grid-cols-1 gap-3 mb-8">
                    {servicio.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-200 text-sm md:text-base">
                        <ShieldCheck className="w-5 h-5 text-cyan-500 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Botón enlazado a WhatsApp */}
                  <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block w-full sm:w-auto"
                  >
                    <Button className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-950/50 px-8 py-5 rounded-xl text-sm md:text-base transition-all">
                      Quiero solucionar esto
                    </Button>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}