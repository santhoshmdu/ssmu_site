import { motion } from "motion/react";
import { Phone, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "../contexts/LanguageContext";

import ssmuLogo from "../../ssmu.png";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/hero_home.webp')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C24]/95 via-[#1E6FA9]/80 to-[#0F1C24]/50"></div>
      </div>
      {/* Pulse Animation from User Reference */}
      <style>{`
        .pulse-container {
          height: 35vh;
          width: 100%;
          overflow: hidden;
          position: absolute;
          top: 60%; 
          left: 0; 
          right: 0;
          transform: translateY(-50%);
          margin: auto;
          opacity: 0.6;
          pointer-events: none;
          z-index: 1;
        }
        @media (min-width: 768px) {
          .pulse-container {
            height: 40vh;
          }
        }
        .pulse-gfx {
          width: 100%;
          height: 100%;
          position: absolute;
          animation: 2s pulse infinite linear;
        }
        .pulse-line {
          background: rgba(30, 111, 169, 0.4);
          position: absolute;
          z-index: -1;
          left: 0; right: 0; bottom: 0; top: 16%; 
          margin: auto;
          height: 2px;
        }
        @keyframes pulse {
          0%   { clip-path: inset(0 100% 0 0); }
          10%  { clip-path: inset(0 66.66% 0 0); }
          38%  { clip-path: inset(0 33.33% 0 0); }
          48%  { clip-path: inset(0 0 0 0); }
          52%  { clip-path: inset(0 0 0 0); }
          62%  { clip-path: inset(0 0 0 33.33%); }
          90%  { clip-path: inset(0 0 0 66.66%); }
          100% { clip-path: inset(0 0 0 100%); }
        }
      `}</style>
      <div className="pulse-container">
        <div className="pulse-line"></div>
        <div className="pulse-gfx">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="none">
            <polyline
              fill="none"
              strokeWidth="4"
              stroke="#D33A2D"
              vectorEffect="non-scaling-stroke"
              points="0,58.7 2.4,58.7 70.8,58.7 76.1,46.2 81.1,58.7 89.9,58.7 93.8,66.5 102.8,22.7 110.6,78.7 115.3,58.7 126.4,58.7 134.4,54.7 142.4,58.7 197.8,58.7 200,58.7"
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <img
                src={ssmuLogo}
                alt="SSMU Home Care"
                className="h-24 md:h-32"
              />
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 whitespace-pre-line" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {t('hero.title')}
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-10" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-[#D33A2D] hover:bg-[#D33A2D]/90 text-white px-8 py-6 text-lg relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    {t('hero.book_now')}
                  </span>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 px-8 py-6 text-lg"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  {t('hero.speak_advisor')}
                </Button>
              </motion.div>
            </div>

            {/* Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="flex flex-wrap gap-6 text-white/80 text-sm md:text-base"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#C6863B] rounded-full"></div>
                <span>{t('hero.families_served')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#C6863B] rounded-full"></div>
                <span>{t('hero.support')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#C6863B] rounded-full"></div>
                <span>{t('hero.certified')}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
}
