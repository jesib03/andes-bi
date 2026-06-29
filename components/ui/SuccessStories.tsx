"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { TrendingUp, ShoppingBag, UtensilsCrossed, BarChart3, ArrowUpRight } from "lucide-react";

const casos = [
  {
    client: "E-Commerce de Moda & Retail",
    metric: "+24% Conversión",
    icon: <ShoppingBag className="w-6 h-6 text-cyan-400" />,
    title: "Optimización del funnel de ventas y control de ROAS dinámico",
    description: "Sincronizamos las visitas de la plataforma web con la inversión publicitaria en Ads. Detectamos que el mayor 'drop' (pérdida de usuarios) ocurría en el paso de visitas a carrito, permitiendo al equipo de marketing ajustar las campañas y productos más vendidos en tiempo real.",
    impact: [
      "Visualización en vivo del ticket promedio y ROAS real.",
      "Identificación de productos estrella para enfocar stock.",
      "Eliminación de interpretaciones incorrectas en canales sin inversión publicitaria."
    ]
  },
  {
    client: "Cadena Gastronómica (3 Sucursales)",
    metric: "-15% Desperdicio",
    icon: <UtensilsCrossed className="w-6 h-6 text-cyan-400" />,
    title: "De la 'intuición' al control total de costos y stock diario",
    description: "El dueño manejaba las compras basándose en su intuición histórica, sufriendo quiebres de stock o pérdidas por desperdicios de materia prima. Consolidamos los datos de sus sistemas de facturación y comandas para predecir la demanda semanal.",
    impact: [
      "Predicción inteligente de picos de venta en base a días y clima.",
      "Tablero dinámico de evolución de ventas con líneas de promedio.",
      "Optimización de costos logísticos y compras eficientes a proveedores."
    ]
  },
  {
    client: "Distribuidora Mayorista B2B",
    metric: "40 hrs manuales ahorradas",
    icon: <BarChart3 className="w-6 h-6 text-cyan-400" />,
    title: "Automatización total de reportes e integración de múltiples CRMs",
    description: "Sufrían horas de trabajo manual cruzando datos de múltiples Excels dispersos de los vendedores. Creamos una arquitectura de datos que limpia duplicados y actualiza los KPIs clave del negocio automáticamente todas las mañanas.",
    impact: [
      "Alertas automáticas de KPIs críticos directo a los gerentes.",
      "Segmentación automatizada de clientes en riesgo de fuga.",
      "Acceso instantáneo y multidispositivo para el equipo comercial."
    ]
  }
];

export default function SuccessStories() {
  return (
    <section id="casos" className="block w-full py-24 relative overflow-hidden clear-both bg-slate-950">
      {/* Luz ambiental sutil */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10 md:px-16">
        
        {/* Encabezado */}
        <div className="text-center mb-20">
          <div className="text-cyan-500 font-bold tracking-widest uppercase text-xs md:text-sm mb-3">
            Resultados comprobados
          </div >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Casos de <span className="text-cyan-500">Éxito</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            No solo visualizamos datos; estructuramos negocios para que tomen decisiones estratégicas basadas en la realidad.
          </p>
        </div>

        {/* Grid de Tarjetas de Éxito */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {casos.map((caso, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white/5 border-slate-800 backdrop-blur-xl p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all duration-300 group shadow-lg">
                <div>
                  {/* Encabezado de la Tarjeta */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl">
                      {caso.icon}
                    </div>
                    <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs px-3 py-1.5 rounded-full font-bold">
                      {caso.metric}
                    </span>
                  </div>

                  <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">{caso.client}</p>
                  <h3 className="text-lg md:text-xl font-bold text-white mb-4 leading-tight group-hover:text-cyan-400 transition-colors">
                    {caso.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {caso.description}
                  </p>
                </div>

                {/* Lista de Impactos de Negocio */}
                <div className="border-t border-slate-900 pt-6 mt-auto">
                  <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Impacto clave:</p>
                  <ul className="space-y-2 text-xs md:text-sm text-slate-400">
                    {caso.impact.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-500 shrink-0 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Llamado a la acción rápido al final de la sección */}
        <div className="mt-16 text-center">
          <a href="/#contacto" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors group">
            <span>¿Querés ser nuestro próximo caso de éxito?</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

      </div>
    </section>
  );
}