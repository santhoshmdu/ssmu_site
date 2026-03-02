import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function ChennaiSection() {
  const { t } = useLanguage();
  const localities = [
    "Adyar", "T Nagar", "Anna Nagar", "Velachery", "Tambaram",
    "OMR", "Porur", "Vadapalani", "Mylapore", "Besant Nagar",
    "Thiruvanmiyur", "Sholinganallur", "Guindy", "Nungambakkam", "Egmore"
  ];

  return (
    <div className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-b from-white to-[#F7F9FB]">
      {/* Marina Beach Silhouette Background */}
      <div className="absolute inset-0 opacity-5">
        <svg viewBox="0 0 1200 400" className="w-full h-full">
          <path d="M 0 300 Q 300 250 600 280 T 1200 300 L 1200 400 L 0 400 Z" fill="currentColor" className="text-[#1E6FA9]" />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="w-8 h-8 text-[#D33A2D]" />
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24]" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {t('chennai.title')}
            </h2>
          </div>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('chennai.subtitle')}
          </p>
        </motion.div>

        {/* Scrolling Locality Ticker */}
        <div className="relative overflow-hidden py-8">
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -1800]
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {/* First set */}
            {localities.map((locality, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 bg-white/80 backdrop-blur-sm border border-[#1E6FA9]/20 rounded-full px-6 py-3 shadow-md"
              >
                <p className="text-[#0F1C24] font-medium whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {locality}
                </p>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {localities.map((locality, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 bg-white/80 backdrop-blur-sm border border-[#1E6FA9]/20 rounded-full px-6 py-3 shadow-md"
              >
                <p className="text-[#0F1C24] font-medium whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {locality}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {[
            { number: "15+", label: t('chennai.stat1') },
            { number: "500+", label: t('chennai.stat2') },
            { number: "24/7", label: t('chennai.stat3') },
            { number: "100%", label: t('chennai.stat4') }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#1E6FA9] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {stat.number}
              </div>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
