import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FiShield, 
  FiClock, 
  FiCompass,
  FiArrowRight,
  FiStar,
  FiAward
} from 'react-icons/fi';

// Premium imagery - construction details
const heroImage = "https://images.pexels.com/photos/5483157/pexels-photo-5483157.jpeg?auto=compress&cs=tinysrgb&w=1600";
const detailImage = "https://images.pexels.com/photos/5483142/pexels-photo-5483142.jpeg?auto=compress&cs=tinysrgb&w=1600";

function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageParallax = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const textParallax = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [contentRef, contentInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" ref={containerRef} className="relative bg-black text-white overflow-hidden font-['Inter']">
      {/* Fix text highlight color */}
      <style>{`
        ::selection {
          background-color: #4a4a4a;
          color: #ffffff;
        }
        ::-moz-selection {
          background-color: #4a4a4a;
          color: #ffffff;
        }
      `}</style>

      {/* Premium background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30' stroke='%23ffffff' stroke-width='0.5' /%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />

      {/* Floating geometric elements */}
      <motion.div 
        className="absolute top-20 right-20 w-64 h-64 border border-white/5 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-40 left-20 w-96 h-96 border border-white/5 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
      />

      {/* Gradient overlays */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-amber-500/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-amber-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <motion.span 
            className="text-amber-400 font-mono text-sm tracking-[0.3em] block mb-4"
            initial={{ x: -20, opacity: 0 }}
            animate={headerInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            — EST. 2005
          </motion.span>
          
          <motion.h2 
            className="font-['Syne'] text-7xl md:text-8xl font-bold text-white mb-6 leading-none"
            initial={{ y: 30, opacity: 0 }}
            animate={headerInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Velkommen til
            <span className="text-amber-400 block mt-2">Fremi!</span>
          </motion.h2>

          <motion.div 
            className="w-24 h-0.5 bg-amber-400/30"
            initial={{ width: 0 }}
            animate={headerInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
        </motion.div>

        {/* Hero Image + Main Text */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-32">
          {/* Image side with parallax */}
          <motion.div 
            className="relative"
            style={{ y: imageParallax }}
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <motion.img
                src={heroImage}
                alt="Construction site"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Trust badge */}
              <motion.div 
                className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-sm px-6 py-4 border border-white/10"
                initial={{ opacity: 0, x: -20 }}
                animate={contentInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <FiAward className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-sm font-medium text-white">20+ års erfaring</p>
                    <p className="text-xs text-gray-400">Norsk Standard utførelse</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative line */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-amber-400/20" />
          </motion.div>

          {/* Text content - EXACT copy preserved */}
          <motion.div
            ref={contentRef}
            style={{ y: textParallax }}
            className="space-y-8 pt-12"
          >
            {/* New Title: Why Choose Fremi */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={contentInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-3xl font-['Syne'] font-bold text-amber-400 mb-4">
                Why Choose Fremi
              </h3>
              <div className="w-16 h-0.5 bg-amber-400/50 mb-8" />
            </motion.div>

            <div className="space-y-6 text-gray-300 leading-relaxed">
              <motion.p 
                className="text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={contentInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                Fremi utfører grave-, og entreprenørtjenester innen privat- og næringsmarkedet i Møre og Romsdal og omegn. Det er bare å ta kontakt med oss angående arbeidsområder, vi er svært fleksible, og vi skreddersyr løsninger som er tilpasset våre kunder.
              </motion.p>

              <motion.p 
                className="text-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={contentInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
              >
                Alt arbeid blir utført profesjonelt og med svært høy standard. Materialer som anvendes er av høy kvalitet fra kjente vareleverandører. Vår styrke er tillit og fokus på beste løsninger samt alltid topp kvalitet.
              </motion.p>
            </div>

            {/* Quote - EXACT copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={contentInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="bg-white/5 backdrop-blur-sm p-8 border-l-4 border-amber-400 hover:bg-white/10 transition-colors"
            >
              <p className="text-xl font-light text-white italic">
                "Kontakt oss for en hyggelig og uforpliktende prat!"
              </p>
            </motion.div>

            {/* Quality indicators */}
            <motion.div 
              className="flex items-center gap-6 pt-4"
              initial={{ opacity: 0 }}
              animate={contentInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <FiStar className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-gray-400">Norsk Standard</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="flex items-center gap-2">
                <FiStar className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-gray-400">Miljøsertifisert</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Feature pillars - EXACT copy preserved */}
        <motion.div
          ref={valuesRef}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* La fagfolk gjøre jobben */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:border-amber-400/30 transition-all cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <FiShield className="w-8 h-8 text-amber-400 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="font-['Syne'] text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
              La fagfolk gjøre jobben
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
              For å sikre at jobben gjøres riktig, og for å unngå overraskelser er det alltid best å la fagfolk gjøre jobben.
            </p>
            <motion.div 
              className="w-8 h-0.5 bg-amber-400/30 group-hover:w-12 transition-all"
              animate={{ width: ['2rem', '2.5rem', '2rem'] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Til avtalt tid og pris */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:border-amber-400/30 transition-all cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <FiClock className="w-8 h-8 text-amber-400 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="font-['Syne'] text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
              Til avtalt tid og pris
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
              Vi holder det vi lover, og holder deg som kunde oppdatert til enhver tid.
            </p>
            <motion.div 
              className="w-8 h-0.5 bg-amber-400/30 group-hover:w-12 transition-all"
              animate={{ width: ['2rem', '2.5rem', '2rem'] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
            />
          </motion.div>

          {/* Fleksibel aktør */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="group relative bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:border-amber-400/30 transition-all cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <FiCompass className="w-8 h-8 text-amber-400 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="font-['Syne'] text-xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
              Fleksibel aktør
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
              Vi kartlegger kundens behov og tilpasser deretter en løsning som begge partner er fornøyd med.
            </p>
            <motion.div 
              className="w-8 h-0.5 bg-amber-400/30 group-hover:w-12 transition-all"
              animate={{ width: ['2rem', '2.5rem', '2rem'] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            />
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={valuesInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 text-amber-400 font-medium group relative overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Kontakt oss i dag</span>
            <FiArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
            <motion.div 
              className="absolute inset-0 bg-white/5 rounded-lg"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <p className="text-sm text-gray-500 mt-4">
       
          </p>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}

export default About;