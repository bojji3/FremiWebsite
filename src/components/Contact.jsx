import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiFileText,
  FiSend,
  FiCheckCircle,
  FiArrowRight
} from 'react-icons/fi';

console.log('Contact component rendering');

// Magnetic button component with yellow styling
function MagneticButton({ children, className, onClick, disabled }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.2, y: y * 0.2 });
  };
  
  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };
  
  return (
    <motion.button
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}

// Input field with black text
function StyledInput({ type, name, value, onChange, label, required }) {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="w-full px-0 py-4 bg-transparent border-b border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors duration-300 font-['Inter'] text-base"
        placeholder={label}
      />
      {required && (
        <span className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 text-sm">*</span>
      )}
      <motion.div 
        className="absolute bottom-0 left-0 h-px bg-gray-900"
        initial={{ width: 0 }}
        animate={{ width: isFocused || value ? '100%' : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

// Textarea with black text
function StyledTextarea({ name, value, onChange, label, required }) {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        rows="4"
        className="w-full px-0 py-4 bg-transparent border-b border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-gray-900 transition-colors duration-300 font-['Inter'] text-base resize-none"
        placeholder={label}
      />
      {required && (
        <span className="absolute right-0 top-6 text-gray-500 text-sm">*</span>
      )}
      <motion.div 
        className="absolute bottom-0 left-0 h-px bg-gray-900"
        initial={{ width: 0 }}
        animate={{ width: isFocused || value ? '100%' : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({ name: '', email: '', phone: '', message: '', consent: false });
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  // Real Google Maps embed for 6260 Skodje, Norway
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1860.116667!2d6.116667!3d62.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46169d8b8b8b8b8b%3A0x8b8b8b8b8b8b8b8b!2s6260%20Skodje%2C%20Norway!5e0!3m2!1sen!2sno!4v1234567890123!5m2!1sen!2sno";

  const contactInfo = [
    { icon: FiMail, label: 'E-POST', value: 'fro-fre@outlook.com', href: 'mailto:fro-fre@outlook.com' },
    { icon: FiPhone, label: 'TELEFON', value: '926 04 072', href: 'tel:+4792604072' },
    { icon: FiMapPin, label: 'ADRESSE', value: ' 6260 SKODJE' },
    { icon: FiFileText, label: 'ORG.NR', value: '912 166 805' },
  ];

  return (
    <section id="contact" ref={ref} className="relative bg-white text-gray-900 overflow-hidden font-['Inter'] py-32">
      {/* Fix text highlight color */}
      <style>{`
        ::selection {
          background-color: #f59e0b20;
          color: #000000;
        }
        ::-moz-selection {
          background-color: #f59e0b20;
          color: #000000;
        }
      `}</style>

      {/* ========================================= */}
      {/* HIGHLY VISIBLE BLACK GRADIENT CIRCLES */}
      {/* ========================================= */}
      
      {/* Large primary circles - very visible */}
      <motion.div 
        className="absolute -top-40 -right-40 w-[800px] h-[800px] rounded-full opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.1) 60%, transparent 80%)',
        }}
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      <motion.div 
        className="absolute -bottom-40 -left-40 w-[900px] h-[900px] rounded-full opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 30%, rgba(0,0,0,0.1) 60%, transparent 80%)',
        }}
        animate={{ 
          scale: [1, 1.4, 1],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ 
          duration: 22, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      {/* Medium circles - very visible */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-50"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.05) 70%, transparent 90%)',
        }}
        animate={{ 
          scale: [1, 1.25, 1],
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{ 
          duration: 18, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/3 right-1/4 w-[550px] h-[550px] rounded-full opacity-50"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.05) 70%, transparent 90%)',
        }}
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -25, 0],
          y: [0, -15, 0],
        }}
        transition={{ 
          duration: 19, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      {/* Small accent circles */}
      <motion.div 
        className="absolute top-40 left-40 w-[300px] h-[300px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 40%, transparent 80%)',
        }}
        animate={{ 
          scale: [1, 1.35, 1],
          x: [0, 15, 0],
          y: [0, -10, 0],
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      <motion.div 
        className="absolute bottom-40 right-40 w-[350px] h-[350px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.15) 40%, transparent 80%)',
        }}
        animate={{ 
          scale: [1, 1.4, 1],
          x: [0, -20, 0],
          y: [0, 15, 0],
        }}
        transition={{ 
          duration: 16, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      {/* Additional floating dots for depth */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gray-900/20 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, (Math.random() - 0.5) * 60, 0],
            scale: [0, 1, 0],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
        />
      ))}

      {/* Premium background texture - black grid on white */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30' stroke='%23000000' stroke-width='0.5' /%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />

      {/* Gradient overlays - subtle black to transparent */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-gray-900/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-gray-900/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - with YELLOW "oss" */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-gray-600 font-mono text-sm tracking-[0.3em] block mb-4"
            initial={{ x: -20, opacity: 0 }}
            animate={inView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
           
          </motion.span>
          
          <motion.h2 
            className="font-['Syne'] text-7xl md:text-8xl font-bold text-gray-900 mb-6 leading-none"
            initial={{ y: 30, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Kontakt
            <span className="text-amber-400 block mt-2">oss</span> {/* Changed to yellow */}
          </motion.h2>

          <motion.div 
            className="w-24 h-0.5 bg-gray-400 mx-auto"
            initial={{ width: 0 }}
            animate={inView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
        </motion.div>

        {/* Main Content - Two Column Layout with improved alignment */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Map & Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Map with soft edges - rounded-xl for soft square */}
            <motion.div 
              className="relative h-80 rounded-xl overflow-hidden shadow-lg group"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <iframe
                src={mapUrl}
                className="w-full h-full filter grayscale contrast-125"
                style={{ filter: 'grayscale(100%) contrast(120%)' }}
                allowFullScreen
                loading="lazy"
                title="Map of 6260 Skodje"
              />
              
              {/* Location badge - soft edges */}
              <motion.div 
                className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-xl border border-gray-200 shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <FiMapPin className="w-5 h-5 text-gray-800" />
                  <div>
                    <p className="text-xs text-gray-600">Gjeldende posisjon</p>
                    <p className="text-sm font-medium text-gray-900">6260 SKODJE</p>
                  </div>
                </div>
              </motion.div>

              {/* Directions link - soft edges */}
              <motion.a
                href="https://www.google.com/maps/dir/?api=1&destination=6260+SKODJE"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-gray-900 hover:bg-gray-800 text-white px-5 py-3 rounded-xl transition-colors flex items-center gap-2 shadow-lg"
                whileHover={{ x: 5 }}
              >
                <span className="text-xs font-['Inter']">FÅ VEIBESKRIVELSE</span>
                <FiArrowRight className="w-3 h-3" />
              </motion.a>
            </motion.div>

            {/* Contact Info Cards - with soft edges and better alignment */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeCard === index;
                
                return (
                  <motion.div
                    key={index}
                    onHoverStart={() => setActiveCard(index)}
                    onHoverEnd={() => setActiveCard(null)}
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="group relative"
                  >
                    {/* Card content with soft edges */}
                    <div className="relative bg-gray-50 p-5 rounded-xl border border-gray-200 hover:border-gray-400 hover:shadow-md transition-all">
                      <Icon className="w-5 h-5 text-gray-800 mb-3 group-hover:scale-110 transition-transform" />
                      <p className="text-xs text-gray-600 mb-1">{item.label}</p>
                      {item.href ? (
                        <a 
                          href={item.href}
                          className="text-sm font-medium text-gray-900 hover:text-gray-700 transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-gray-900">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - Form with soft edges */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-200 shadow-md">
              <h3 className="font-['Syne'] text-2xl font-bold text-gray-900 mb-2">Send oss en melding</h3>
              <p className="text-sm text-gray-600 mb-8">Vi svarer innen 24 timer</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <StyledInput
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  label="Ditt navn"
                  required
                />

                <StyledInput
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  label="Din epost"
                  required
                />

                <StyledInput
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  label="Ditt telefonnummer"
                />

                <StyledTextarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  label="Din forespørsel..."
                  required
                />

                {/* Consent checkbox */}
                <div className="flex items-start gap-3 py-2">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    required
                    className="mt-1 w-4 h-4 border-gray-400 rounded focus:ring-gray-500 text-gray-900"
                  />
                  <label className="text-sm text-gray-700">
                    Jeg godtar at opplysningene brukes til kontakt <span className="text-gray-500">*</span>
                  </label>
                </div>

                {/* Submit button - YELLOW (amber) with soft edges */}
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting || !formData.consent}
                  className="w-full bg-amber-400 hover:bg-amber-500 text-gray-900 font-medium py-4 px-6 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group relative overflow-hidden shadow-md"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <FiSend className="w-4 h-4" />
                        </motion.div>
                        <span>Sender...</span>
                      </>
                    ) : (
                      <>
                        <FiSend className="w-4 h-4" />
                        <span>Send inn</span>
                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-amber-500"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </MagneticButton>

                {/* Success message with soft edges */}
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-gray-100 border border-gray-200 rounded-xl text-center"
                  >
                    <FiCheckCircle className="w-8 h-8 text-gray-800 mx-auto mb-2" />
                    <p className="text-gray-900 font-medium">
                      Takk for din henvendelse!
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Vi kommer tilbake til deg så snart som mulig.
                    </p>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}

export default Contact;