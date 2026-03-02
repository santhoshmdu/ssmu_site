import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";

export function EmergencyStrip() {
  const { t } = useLanguage();
  return (
    <div className="relative py-12 overflow-hidden">
      {/* Red Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#D33A2D] to-[#D33A2D]/80"></div>

      {/* Animated Pattern */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, white 10px, white 20px)`
        }}
        animate={{
          backgroundPosition: ['0px 0px', '40px 40px']
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {t('emerg.title')}
            </h3>
            <p className="text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t('emerg.subtitle')}
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="bg-white text-[#D33A2D] hover:bg-white/90 px-10 py-6 text-xl font-bold relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Phone className="w-6 h-6" />
                {t('emerg.btn')}
              </span>

              {/* Pulse Animation */}
              <motion.div
                className="absolute inset-0 bg-[#D33A2D]/20 rounded-lg"
                initial={{ scale: 1, opacity: 1 }}
                animate={{
                  scale: [1, 1.5, 1.5],
                  opacity: [0.5, 0, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
              />
              <motion.div
                className="absolute inset-0 bg-[#D33A2D]/20 rounded-lg"
                initial={{ scale: 1, opacity: 1 }}
                animate={{
                  scale: [1, 1.5, 1.5],
                  opacity: [0.5, 0, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 1
                }}
              />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
