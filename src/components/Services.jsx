import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiArrowRight,
  FiChevronRight,
  FiLoader
} from 'react-icons/fi';

// --- Perfectly matched images for each service ---
const serviceImages = {
  // Graving - Excavator digging deep foundation
  graving: "https://images.pexels.com/photos/2058729/pexels-photo-2058729.jpeg",
  
  // Drenering - Drainage pipe installation
  drenering: "https://images.pexels.com/photos/1579356/pexels-photo-1579356.jpeg",
  
  // Tomteutgraving - Aerial view of excavated building site
  tomteutgraving: "https://images.pexels.com/photos/10421754/pexels-photo-10421754.jpeg",
  
  // Massetransport - Dump truck transporting gravel
  massetransport: "https://images.pexels.com/photos/9529407/pexels-photo-9529407.jpeg"
};

const services = [
  {
    id: 1,
    title: 'Graving',
    category: 'Grunnarbeid',
    shortDesc: 'Profesjonell graving for solide fundamenter',
    description: 'Vi utfører alt innen grunnarbeid og graving. Fra planering for grunnmur til grøfter for vann- og avløpsrør. Våre erfarne maskinførere sikrer presisjon i hvert eneste prosjekt.',
    image: serviceImages.graving,
    stats: '350+ fullførte prosjekter',
    details: ['Planering', 'Grøfter', 'Grunnmur', 'Vann/avløp']
  },
  {
    id: 2,
    title: 'Drenering',
    category: 'Vannhåndtering',
    shortDesc: 'Effektiv drenering mot fukt- og kondensskader',
    description: 'Profesjonell drenering som hindrer fukt- og kondensskader i grunnmuren. Vi installerer komplett dreneringssystem med drensrør, pukk og filterduk for å sikre ditt bygg mot vannskader.',
    image: serviceImages.drenering,
    stats: '200+ installasjoner',
    details: ['Drensrør', 'Fuktsikring', 'Grunnmur', 'Filterduk']
  },
  {
    id: 3,
    title: 'Tomteutgraving',
    category: 'Forberedelse',
    shortDesc: 'Presisjonsutgraving for nybygg og anlegg',
    description: 'Presisjonsutgraving for din tomt med nøyaktig planering i henhold til byggeplaner. Vi følger Norsk Standard og har lang erfaring med klargjøring av byggegrunn for både boliger og næringsbygg.',
    image: serviceImages.tomteutgraving,
    stats: '150+ tomter klargjort',
    details: ['Nivellering', 'Planering', 'Klargjøring', 'NS 3420']
  },
  {
    id: 4,
    title: 'Massetransport',
    category: 'Logistikk',
    shortDesc: 'Effektiv transport av masser til og fra prosjekt',
    description: 'Effektiv transport av overskuddsmasser og levering av jord, stein og singel. Vår moderne maskinpark sikrer rask og pålitelig håndtering av alle typer masser, fra utgraving til levering.',
    image: serviceImages.massetransport,
    stats: '1000+ leveranser',
    details: ['Overskuddsmasser', 'Levering', 'Singel', 'Jord']
  },
];

// Image loader component
function ImageWithLoader({ src, alt, className }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <div className="relative w-full h-full bg-gray-900">
      {!isLoaded && !isError && (
        <div className="absolute inset-0 flex items-center justify-center">
          <FiLoader className="w-8 h-8 text-amber-400 animate-spin" />
        </div>
      )}
      {isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
          <span className="text-gray-400 text-sm">Bilde ikke tilgjengelig</span>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} transition-all duration-700 ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsError(true)}
        loading="lazy"
      />
    </div>
  );
}

// Service card component
function ServiceCard({ service, index, isActive, onHover }) {
  const [cardRef, cardInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative h-[600px] rounded-2xl overflow-hidden cursor-pointer group bg-black"
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Image */}
      <div className="absolute inset-0">
        <ImageWithLoader
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay - matching About page style */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"
          animate={{ opacity: isActive ? 0.98 : 0.9 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-10">
        {/* Category - Inter font (matching About page body text) */}
        <motion.span
          className="font-['Inter'] text-xs font-light text-white/60 uppercase tracking-[0.3em] block mb-3"
          animate={{ y: isActive ? -5 : 0 }}
        >
          {service.category}
        </motion.span>

        {/* Title - Syne font (matching About page headings) */}
        <motion.h3
          className="font-['Syne'] text-3xl md:text-4xl font-bold text-white mb-3"
          animate={{ y: isActive ? -5 : 0 }}
        >
          {service.title}
        </motion.h3>

        {/* Short description - Inter font */}
        <motion.p
          className="font-['Inter'] text-white/80 text-base mb-6 max-w-md"
          animate={{ y: isActive ? -5 : 0 }}
        >
          {service.shortDesc}
        </motion.p>

        {/* Hover Content */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              {/* Full description - Inter font */}
              <p className="font-['Inter'] text-white/90 text-sm leading-relaxed max-w-md">
                {service.description}
              </p>

              {/* Details chips */}
              <div className="flex flex-wrap gap-2">
                {service.details.map((detail, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="font-['Inter'] text-xs bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-white/90 border border-white/10"
                  >
                    {detail}
                  </motion.span>
                ))}
              </div>

              {/* Stats and CTA */}
              <div className="flex items-center justify-between pt-5 border-t border-white/20">
                <span className="font-['Inter'] text-xs text-white/40">
                  {service.stats}
                </span>
                <motion.a
                  href="#contact"
                  className="font-['Inter'] inline-flex items-center gap-2 text-sm font-medium text-white group/link bg-amber-500/20 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10 hover:bg-amber-500/30 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <span>Be om tilbud</span>
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative corner accent - matching About page amber accents */}
      <motion.div
        className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-bl-[100px]"
        animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.8 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="services" ref={ref} className="py-32 bg-white relative overflow-hidden">
      {/* Background decoration - matching About page style */}
      <motion.div
        className="absolute top-0 right-0 w-1/3 h-1/3 bg-amber-100 rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amber-100 rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Premium background texture - matching About page */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30' stroke='%23000000' stroke-width='0.5' /%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - matching About page typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20"
        >
          <motion.span 
            className="font-['Inter'] text-amber-400 font-mono text-sm tracking-[0.3em] block mb-4"
            initial={{ x: -20, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            — VÅRE TJENESTER —
          </motion.span>
          
          <h2 className="font-['Syne'] text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Graving, drenering<br />
            <span className="text-amber-400">og transport</span>
          </h2>
          
          <p className="font-['Inter'] text-gray-500 text-lg max-w-2xl">
            i Møre og Romsdal
          </p>

          <motion.div 
            className="w-24 h-0.5 bg-amber-400/30 mt-8"
            initial={{ width: 0 }}
            animate={inView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
        </motion.div>

        {/* Services Grid - 2x2 layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isActive={activeIndex === index}
              onHover={setActiveIndex}
            />
          ))}
        </div>

        {/* Bottom CTA - matching About page style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-3 text-amber-400 font-medium group relative overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Trenger du hjelp med ditt prosjekt?</span>
            <FiArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
            <motion.div 
              className="absolute inset-0 bg-amber-500/5 rounded-lg"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <p className="font-['Inter'] text-sm text-gray-500 mt-4">
       
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;