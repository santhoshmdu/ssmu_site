import { motion } from "motion/react";
import { X, Check, ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ProblemSolution() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const problems = [
    "Travel stress for elderly and post-surgery patients",
    "Long waiting hours in crowded facilities",
    "High medical expenses and hidden costs",
    "Lack of personalized, one-on-one care"
  ];

  const solutions = [
    "Care delivered in the comfort of your home",
    "Scheduled appointments with zero waiting",
    "Transparent pricing with no surprises",
    "Dedicated caregiver focused on you alone"
  ];

  return (
    <div ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Image with Blur */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1581982231900-6a1a46b744c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMHdhaXRpbmclMjBhcmVhJTIwZW1wdHl8ZW58MXx8fHwxNzcyNDYyNTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
          filter: 'blur(2px)'
        }}
      >
        <div className="absolute inset-0 bg-[#0F1C24]/85"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          {/* Problem Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20 mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Hospital Visits Aren't Always the Best Option.
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {problems.map((problem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center mt-1">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                  <p className="text-white/90" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {problem}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Transition Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col items-center justify-center mb-8 gap-4"
          >
            <div className="bg-[#C6863B] text-white px-6 py-2 rounded-full text-base font-semibold shadow-md inline-block text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              With SSMU, Care Comes Home
            </div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-[#1E6FA9]"
            >
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </motion.div>

          {/* Solution Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-gradient-to-br from-[#1E6FA9]/90 to-[#1E6FA9]/70 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              The SSMU Difference
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-green-400/30 rounded-full flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-green-300" />
                  </div>
                  <p className="text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {solution}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
