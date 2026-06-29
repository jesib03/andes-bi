"use client"; // NECESARIO para usar Framer Motion en Next.js App Router

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, BarChart3, Database, LineChart } from "lucide-react";
import { motion } from "framer-motion"; // IMPORTAR Framer Motion
import Link from "next/link";
import DashboardDemo from "@/components/ui/dashboardDemo";
import ContactSection from "@/components/ui/ContactSection";
import SuccessStories from "@/components/ui/SuccessStories"; // IMPORTAR el componente de Casos de Éxito


// Definimos las variantes de animación para la entrada de elementos
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2, // Anima los hijos uno por uno
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden">
      
      {/* EL RESPLANDOR CENTRAL (BG Glow)
        - relative: Necesario para que el resplandor absolute funcione bien
        - overflow-hidden: Evita que el resplandor corte en los bordes
      */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[60vh] -z-0">
        <div className="absolute inset-0 bg-cyan-900/40 blur-[150px] rounded-full opacity-40"></div>
        <div className="absolute inset-x-20 top-10 h-96 bg-cyan-700/30 blur-[100px] rounded-full"></div>
      </div>

      {/* Contenido Principal - relative y z-10 para estar sobre el resplandor */}
      <section className="container mx-auto px-4 pt-24 pb-12 text-center relative z-10">
        
        {/* Animación en el Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-sm mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-white">Nueva era en Business Intelligence</span>
        </motion.div>
        
        {/* Título animado */}
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent"
        >
          Andes BI: Datos que escalan <br /> hacia decisiones
        </motion.h1>
        
        {/* Subtítulo animado - Opción Efecto Luz Cian */}
<motion.p 
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.7, delay: 0.4 }}
  className="text-xl text-white max-w-4xl mx-auto mb-10 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(6,182,212,0.35)]"
>
  Ordenamos, analizamos y visualizamos la información de tu empresa. <br />
  Transformamos el caos de datos en una ventaja competitiva estratégica.
</motion.p>

        {/* Botones animados */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <Link href="/demo">
          <Button size="lg" className="bg-cyan-600 hover:bg-cyan-500 text-white gap-2">
            Ver Demo Interactiva <ArrowRight className="w-4 h-4" />
          </Button>
          </Link>
          <Link href="/servicios">
          <Button size="lg" variant="outline" className="border-slate-700 text-black hover:bg-slate-900 hover:text-white gap-2">
            Nuestros Servicios
          </Button>
          </Link>
        </motion.div>

        {/* ANIMACIÓN STAGGER EN CARDS
          Usamos motion.div en el contenedor yVariants para los hijos
        */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible" // La animación ocurre al hacer scroll (o cargar si está a la vista)
          viewport={{ once: true, amount: 0.3 }} // Solo ocurre una vez
        >
          
          {/* Tarjeta 1 - Usamos motion(Card) o envolvemos con motion.div */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white/5 backdrop-blur-md border-slate-800 text-left hover:border-cyan-500/50 transition-all duration-300 group">
              <Database className="w-10 h-10 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-white">Ingeniería de Datos</h3>
              <p className="text-slate-400 text-sm">
                Limpieza y ordenamiento de estructuras complejas para asegurar la calidad de tu información.
              </p>
            </Card>
          </motion.div>

          {/* Tarjeta 2 */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white/5 backdrop-blur-md border-slate-800 text-left hover:border-cyan-500/50 transition-all duration-300 group">
              <BarChart3 className="w-10 h-10 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-white">Análisis Avanzado</h3>
              <p className="text-slate-400 text-sm">
                Identificación de patrones y tendencias críticas mediante modelos estadísticos modernos.
              </p>
            </Card>
          </motion.div>

          {/* Tarjeta 3 */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white/5 backdrop-blur-md border-slate-800 text-left hover:border-cyan-500/50 transition-all duration-300 group">
              <LineChart className="w-10 h-10 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold mb-2 text-white">Visualización BI</h3>
              <p className="text-slate-400 text-sm">
                Dashboards intuitivos y en tiempo real que facilitan la lectura de tus KPIs principales.
              </p>
            </Card>
          </motion.div>
        </motion.div>
        <DashboardDemo />
        <SuccessStories />
        <ContactSection />
      </section>
    </main>
  );
}