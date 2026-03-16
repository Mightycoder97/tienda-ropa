"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image / Pattern */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 before:absolute before:inset-0 before:bg-black/40"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558171813-4c088753af8f?q=80&w=2000&auto=format&fit=crop')" }}
      />
      
      <div className="z-10 container mx-auto px-4 flex flex-col items-center text-center">
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tighter mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Redefiniendo tu <br className="hidden md:block" />
          <span className="text-white/90 italic font-light">Comodidad Diaria</span>
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-white/90 max-w-2xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Descubre nuestra nueva colección de lencería y pijamas The Delfer Signature. Elegancia, suavidad y diseño que se adaptan a ti.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/collections/novedades" className="w-full sm:w-auto">
             <Button size="lg" className="h-14 px-8 text-base bg-white text-black hover:bg-white/90 w-full sm:w-auto">
              Ver Novedades
             </Button>
          </Link>
          <Link href="/collections/ofertas" className="w-full sm:w-auto mt-2 sm:mt-0">
             <Button size="lg" variant="outline" className="h-14 px-8 text-base text-white border-white hover:bg-white/20 bg-transparent w-full sm:w-auto">
              Explorar Ofertas
             </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
