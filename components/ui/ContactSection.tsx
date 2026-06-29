"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulamos el envío a tu API o servicio de mail
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="contacto" className="block w-full py-24 relative overflow-hidden clear-both bg-slate-950">
      {/* Luces de fondo de alta gama */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10 md:px-16">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Información de texto (Lado izquierdo) */}
          <div className="w-full lg:flex-1 text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
              ¿Listo para transformar <br />
              <span className="text-cyan-500">tus datos en poder?</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
              Ponete en contacto con nuestro equipo de ingenieros. Diseñamos la arquitectura y los tableros que tu empresa necesita para escalar sin fricciones.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="bg-white/5 border border-slate-800 p-3 rounded-xl text-cyan-400 shadow-md">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">Escríbinos</p>
                  <p className="text-sm md:text-base font-medium text-slate-200">andesdatabi@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="bg-white/5 border border-slate-800 p-3 rounded-xl text-cyan-400 shadow-md">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">Hablemos</p>
                  <p className="text-sm md:text-base font-medium text-slate-200">+54 9 263 458-9099</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="bg-white/5 border border-slate-800 p-3 rounded-xl text-cyan-400 shadow-md">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">Ubicación</p>
                  <p className="text-sm md:text-base font-medium text-slate-200">Mendoza, Argentina</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario de Alta Gama (Lado derecho) */}
          <div className="w-full lg:flex-1">
            <Card className="w-full bg-white/5 border-slate-800 backdrop-blur-xl p-6 sm:p-10 shadow-2xl rounded-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit} 
                    className="space-y-6 text-left"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  >
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-medium">Nombre Completo</label>
                      <input 
                        type="text" required
                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm md:text-base"
                        placeholder="Ej. Julián Oviedo"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-medium">Correo Corporativo</label>
                      <input 
                        type="email" required
                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm md:text-base"
                        placeholder="j.oviedo@empresa.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-slate-400 mb-2 font-medium">¿En qué podemos ayudarte?</label>
                      <textarea 
                        rows={4} required
                        className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none text-sm md:text-base"
                        placeholder="Contanos brevemente sobre los sistemas o reportes que usa tu empresa..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-6 rounded-xl font-medium shadow-lg shadow-cyan-950/50 flex items-center justify-center gap-2 transition-all group text-sm md:text-base"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Procesando consulta...
                        </>
                      ) : (
                        <>
                          Enviar Mensaje 
                          <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center"
                  >
                    <div className="bg-cyan-500/10 p-4 rounded-full text-cyan-400 mb-6 border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">¡Mensaje Enviado con Éxito!</h3>
                    <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                      Gracias por comunicarte con Andes BI. Uno de nuestros ingenieros de datos te contactará en las próximas horas.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}