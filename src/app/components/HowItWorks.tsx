import { motion } from "motion/react";
import { Calendar, ClipboardCheck, UserCheck, Activity } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Book Online",
      description: "Choose your service and schedule through our easy booking system",
      icon: Calendar
    },
    {
      number: "02",
      title: "Care Assessment",
      description: "Our team evaluates your needs and creates a personalized care plan",
      icon: ClipboardCheck
    },
    {
      number: "03",
      title: "Nurse Assigned",
      description: "Meet your dedicated, verified healthcare professional",
      icon: UserCheck
    },
    {
      number: "04",
      title: "Ongoing Monitoring",
      description: "24/7 support with regular health updates and family communication",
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
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Your journey to quality home healthcare in four simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#1E6FA9]/20 via-[#1E6FA9] to-[#1E6FA9]/20 transform -translate-y-1/2" />
          
          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative"
              >
                {/* Glass Card */}
                <div className="bg-white/60 backdrop-blur-md border border-[#1E6FA9]/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-[#D33A2D] to-[#D33A2D]/70 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 rounded-xl flex items-center justify-center mb-4 mx-auto">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#0F1C24] mb-3 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 text-center text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {step.description}
                  </p>
                </div>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 translate-x-1/2 z-20">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-[#1E6FA9]"
                    >
                      →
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
