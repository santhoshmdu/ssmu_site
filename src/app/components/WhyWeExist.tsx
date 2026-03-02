import { motion } from "motion/react";
import { Heart, Award, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function WhyWeExist() {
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

  const pillars = [
    {
      icon: Heart,
      title: "Compassion First",
      description: "Every care plan is built with empathy and understanding"
    },
    {
      icon: Award,
      title: "Clinical Excellence",
      description: "Hospital-quality care delivered by certified professionals"
    },
    {
      icon: Users,
      title: "Dedicated Chennai Team",
      description: "Local experts who understand your community and culture"
    }
  ];

  return (
    <div ref={sectionRef} className="py-20 md:py-32 bg-[#F7F9FB]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1589061434060-a05a5335bfbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYXNzaW9uYXRlJTIwY2FyZWdpdmVyJTIwaG9sZGluZyUyMGhhbmRzfGVufDF8fHx8MTc3MjQ2MjUyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Compassionate Care"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E6FA9]/30 to-transparent"></div>
            </div>
            
            {/* Floating accent */}
            <motion.div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#C6863B] rounded-full opacity-20 blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Why We Exist
            </h2>
            
            <p className="text-lg text-gray-700 mb-10 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              We believe recovery should happen with dignity and comfort. SSMU brings hospital-quality care into your home — delivered with compassion and professionalism.
            </p>

            <div className="space-y-6">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex gap-4 items-start bg-white/60 backdrop-blur-sm p-6 rounded-xl border border-[#1E6FA9]/10 hover:border-[#1E6FA9]/30 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 rounded-lg flex items-center justify-center">
                    <pillar.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0F1C24] mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {pillar.title}
                    </h3>
                    <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
