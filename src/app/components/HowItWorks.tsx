import { motion } from "motion/react";
import { Calendar, ClipboardCheck, UserCheck, Activity, ArrowRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export function HowItWorks() {
  const { t } = useLanguage();
  const steps = [
    {
      number: "01",
      title: "hiw.s1.title",
      description: "hiw.s1.desc",
      icon: Calendar
    },
    {
      number: "02",
      title: "hiw.s2.title",
      description: "hiw.s2.desc",
      icon: ClipboardCheck
    },
    {
      number: "03",
      title: "hiw.s3.title",
      description: "hiw.s3.desc",
      icon: UserCheck
    },
    {
      number: "04",
      title: "hiw.s4.title",
      description: "hiw.s4.desc",
      icon: Activity
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-gradient-to-b from-[#F7F9FB] to-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {t('hiw.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('hiw.subtitle')}
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative h-full"
              >
                {/* Glass Card */}
                <div className="bg-white/60 backdrop-blur-md border border-[#1E6FA9]/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-[#D33A2D] to-[#D33A2D]/70 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#0F1C24] mb-3 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t(step.title)}
                  </h3>

                  <p className="text-gray-600 text-center text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {t(step.description)}
                  </p>
                </div>

                {/* Arrow & Connecting Line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-6 w-12 transform -translate-y-1/2 z-20 items-center justify-center">
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="text-[#D33A2D] drop-shadow-sm"
                    >
                      <ArrowRight className="w-8 h-8" strokeWidth={3} />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
