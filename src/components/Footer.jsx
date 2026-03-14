import { motion } from 'framer-motion';
import { 
  FiChevronRight,
  FiArrowRight
} from 'react-icons/fi';

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About us', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const servicesLinks = [
    { label: 'Digging', href: '#services' },
    { label: 'Drainage', href: '#services' },
    { label: 'Site excavation', href: '#services' },
    { label: 'Mass transportation', href: '#services' },
  ];

  return (
    <footer className="relative bg-[#111827] border-t border-white/5 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Company name - centered */}
        <div className="mb-10 pb-6 border-b border-white/10 text-center">
          <h3 className="font-['Syne'] text-amber-400 text-2xl md:text-3xl font-bold tracking-tight">
            FREMI V/ FRODE FREMMERLID
          </h3>
        </div>

        {/* Two-column layout for navigation - centered */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl">
            {/* Navigation Column */}
            <div>
              <h4 className="text-white/60 text-sm font-medium mb-4 uppercase tracking-wider text-center md:text-left">
                Navigation
              </h4>
              <ul className="space-y-3">
                {navigationLinks.map((link, index) => (
                  <li key={index} className="text-center md:text-left">
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors text-base"
                    >
                      <FiChevronRight className="w-4 h-4 text-amber-400/50 group-hover:text-amber-400 transition-colors" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white/60 text-sm font-medium mb-4 uppercase tracking-wider text-center md:text-left">
                Services
              </h4>
              <ul className="space-y-3">
                {servicesLinks.map((link, index) => (
                  <li key={index} className="text-center md:text-left">
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors text-base"
                    >
                      <FiChevronRight className="w-4 h-4 text-amber-400/50 group-hover:text-amber-400 transition-colors" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-gray-500">
            © {currentYear} Fremi
          </p>
          
          <div className="flex items-center gap-4">
            <a 
              href="#" 
              className="text-xs text-gray-500 hover:text-amber-400 transition-colors"
            >
              Privacy
            </a>
            <span className="w-px h-3 bg-white/10" />
            <a 
              href="#" 
              className="text-xs text-gray-500 hover:text-amber-400 transition-colors"
            >
              Cookies
            </a>
          </div>

          <motion.a
            href="#home"
            className="group flex items-center gap-1 text-xs text-gray-500 hover:text-amber-400 transition-colors"
            whileHover={{ x: 3 }}
          >
            <span>Til toppen</span>
            <FiArrowRight className="w-3 h-3" />
          </motion.a>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;