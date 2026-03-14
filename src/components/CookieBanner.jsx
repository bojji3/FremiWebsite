import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        id="cookieBanner"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
        className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl z-50"
      >
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-1">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold text-gray-900">Denne nettsiden anvender cookies</span>
                <br />
                Vi bruker informasjonskapsler for å gi innhold og annonser et personlig preg, for å levere sosiale mediefunksjoner og for å analysere trafikken vår. Vi deler dessuten informasjon om hvordan du bruker nettstedet vårt, med partnerne våre innen sosiale medier, annonsering og analysearbeid, som kan kombinere den med annen informasjon du har gjort tilgjengelig for dem, eller som de har samlet inn gjennom din bruk av tjenestene deres.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsVisible(false)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg"
              >
                Godta alle
              </motion.button>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-sm text-gray-600 underline hover:text-orange-500 transition-colors"
              >
                {showDetails ? 'Skjul detaljer' : 'Vis detaljer'}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Detaljer om cookies</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-gray-900">Nødvendige cookies:</p>
                      <ul className="list-disc list-inside text-gray-600 mt-1">
                        <li>CookieConsent - Lagrer brukerens samtykke</li>
                        <li>__cf_bm - Brukes for å skille mellom bot og menneske (hCaptcha)</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Statistikk-cookies:</p>
                      <ul className="list-disc list-inside text-gray-600 mt-1">
                        <li>_ga - Google Analytics, sporer brukeratferd</li>
                        <li>_ga_# - Google Analytics, sporer på tvers av enheter</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    <strong>Preferanse-cookies, Markedsførings-cookies og Uklassifiserte cookies:</strong> Vi bruker ikke denne typen cookies.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default CookieBanner;