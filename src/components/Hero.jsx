import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState, useRef } from 'react';
import { FiArrowRight, FiChevronDown } from 'react-icons/fi';

function Hero() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [imageLoaded, setImageLoaded] = useState(false);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const scale = useTransform(smoothProgress, [0, 1], [1, 1.1]);

  // Typewriter effect for trust statement
  const [statement, setStatement] = useState('');
  const [showStatementCursor, setShowStatementCursor] = useState(true);
  
  const statementText = "VI SKAL VÆRE DITT NATURLIGE VALG FOR Å DEKKE ETTERSPØRSELEN ETTER EN MASKINENTREPRENØR";

  useEffect(() => {
    if (inView) {
      // Type the statement after a short delay
      let j = 0;
      const typeStatement = setInterval(() => {
        if (j < statementText.length) {
          setStatement(statementText.substring(0, j + 1));
          j++;
        } else {
          clearInterval(typeStatement);
          setShowStatementCursor(false);
        }
      }, 40);

      return () => {
        clearInterval(typeStatement);
      };
    }
  }, [inView]);

  // High-quality construction image
  const heroImage = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80";

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black font-['Inter']"
    >
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="absolute inset-0"
          style={{ scale }}
        >
          <motion.img
            src={heroImage}
            alt="Construction site"
            className="w-full h-full object-cover"
            onLoad={() => setImageLoaded(true)}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/70" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between min-h-screen py-20">
          
          {/* LEFT SIDE - Main Content */}
          <motion.div 
            ref={ref}
            className="lg:w-3/5 space-y-8"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            {/* FORWARD Contractor with Fade In Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-2"
            >
              {/* Fade in animation for FORWARD */}
              <div className="relative">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="font-['Syne'] text-7xl md:text-8xl lg:text-9xl font-black text-white leading-none relative inline-block"
                >
                  FREMI
                </motion.h1>
              </div>
              
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="font-['Syne'] text-3xl md:text-4xl lg:text-5xl font-light text-amber-400 leading-tight relative mt-2"
              >
                 Pålitelig og sikker maskinentreprenør
              </motion.h2>
            </motion.div>

            {/* "Pålitelig og sikker maskinentreprenør" - top line */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-amber-400 text-base md:text-lg font-['Inter'] tracking-wider uppercase"
            >
             
            </motion.p>

            {/* TRUST STATEMENT WITH TYPEWRITER ANIMATION */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-6 py-4"
            >
              {/* Trust statement - Typewriter effect */}
              <motion.div 
                className="relative pl-6 border-l-4 border-amber-400"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <p className="text-white text-lg md:text-xl lg:text-2xl font-['Inter'] font-light leading-relaxed">
                  {statement}
                  {showStatementCursor && <span className="inline-block w-0.5 h-6 bg-amber-400 ml-1 animate-pulse" />}
                </p>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex gap-8 pt-2"
            >
              <div>
                <span className="font-['Syne'] text-2xl font-bold text-white">10+</span>
                <p className="text-white/40 text-xs uppercase tracking-wider font-['Inter']">Års Erfaring</p>
              </div>
              <div>
                <span className="font-['Syne'] text-2xl font-bold text-white">Hovedkontor</span>
                <p className="text-white/40 text-xs uppercase tracking-wider font-['Inter']">Skodje, Norge</p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - CTA Button and Location Info */}
          <motion.div 
            className="lg:w-2/5 lg:text-right mt-12 lg:mt-0 space-y-8"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <motion.a
                href="#contact"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-amber-400 text-black font-['Inter'] font-semibold text-sm tracking-wider overflow-hidden shadow-xl hover:shadow-amber-400/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Be om tilbud</span>
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
            </motion.div>

            {/* Location/Org info */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="text-white/20 text-xs tracking-wider font-['Inter']"
            >
             
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-center"
      >
        <p className="text-white/20 text-xs tracking-wider font-['Inter']">
          EST. 2013 • MØRE OG ROMSDAL
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 1.7 }}
        className="absolute bottom-8 right-8 z-20"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-white/20 text-[10px] tracking-wider font-['Inter']">SCROLL</span>
          <FiChevronDown className="w-4 h-4 text-amber-400/50" />
        </motion.div>
      </motion.div>

      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-0.5 bg-amber-400 z-50 origin-left"
        style={{ scaleX: smoothProgress }}
      />

      {/* Loading indicator */}
      {!imageLoaded && (
        <motion.div 
          className="absolute inset-0 bg-black flex items-center justify-center z-50"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="w-16 h-16 border border-amber-400/20 rounded-full">
            <motion.div 
              className="w-full h-full border-t border-amber-400 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </section>
  );
}

export default Hero;