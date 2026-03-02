import { motion } from "motion/react";
import { Phone, Calendar } from "lucide-react";
import { Button } from "./ui/button";

export function HeroSection() {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1765896387377-e293914d1e69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMG51cnNlJTIwaG9tZSUyMGFzc2lzdGFuY2V8ZW58MXx8fHwxNzcyNDYyNTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E6FA9]/90 via-[#1E6FA9]/70 to-transparent"></div>
      </div>

      {/* Animated ECG Line */}
      <svg className="absolute top-1/2 left-0 w-full h-32 opacity-20" viewBox="0 0 1200 100">
        <motion.path
          d="M 0 50 L 200 50 L 220 30 L 240 70 L 260 20 L 280 50 L 1200 50"
          stroke="#D33A2D"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>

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
                src="figma:asset/03fc1cdaa96909c837beef458bd762f356286499.png" 
                alt="SSMU Home Care"
                className="h-24 md:h-32"
              />
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Care That Feels Like Family.
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-10" style={{ fontFamily: 'Inter, sans-serif' }}>
              Premium, Verified Home Healthcare Across Chennai.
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
                    Book Care Now
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 2, 2], opacity: [1, 0.5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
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
                  Speak to Care Advisor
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
                <span>500+ Families Served</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#C6863B] rounded-full"></div>
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#C6863B] rounded-full"></div>
                <span>Certified Professionals</span>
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
