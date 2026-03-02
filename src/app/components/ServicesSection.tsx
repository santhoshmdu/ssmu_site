import { motion } from "motion/react";
import { Heart, Stethoscope, Activity, Baby, Accessibility, HeartPulse, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      title: "Elderly Care",
      description: "Compassionate care for seniors with daily living assistance, companionship, and medical monitoring.",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1765896387377-e293914d1e69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMG51cnNlJTIwaG9tZSUyMGFzc2lzdGFuY2V8ZW58MXx8fHwxNzcyNDYyNTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#1E6FA9]/90 to-[#1E6FA9]/60"
    },
    {
      title: "Home Nursing",
      description: "Professional nursing services including medication management, wound care, and vital monitoring.",
      icon: Stethoscope,
      image: "https://images.unsplash.com/photo-1765896387387-0538bc9f997e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwbnVyc2luZyUyMGNhcmUlMjBtZWRpY2FsfGVufDF8fHx8MTc3MjQ2MjUyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#D33A2D]/90 to-[#D33A2D]/60"
    },
    {
      title: "Post-Surgery Care",
      description: "Specialized recovery support with expert care plans tailored to your surgical needs.",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1765222385062-11262da1ff2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcmVjb3ZlcnklMjBwYXRpZW50JTIwYmVkfGVufDF8fHx8MTc3MjQ2MjUzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#C6863B]/90 to-[#C6863B]/60"
    },
    {
      title: "Baby Care",
      description: "Expert newborn and infant care with certified professionals for your little ones.",
      icon: Baby,
      image: "https://images.unsplash.com/photo-1769836215168-2c90327d786d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdib3JuJTIwYmFieSUyMGNhcmUlMjBudXJzZXJ5fGVufDF8fHx8MTc3MjQ2MjUyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-purple-600/90 to-purple-600/60"
    },
    {
      title: "Physiotherapy at Home",
      description: "Rehabilitation and mobility support from experienced physiotherapists in your home.",
      icon: Accessibility,
      image: "https://images.unsplash.com/photo-1717500252010-d708ec89a0a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaHlzaW90aGVyYXB5JTIwcmVoYWJpbGl0YXRpb24lMjBob21lfGVufDF8fHx8MTc3MjQ2MjUyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-teal-600/90 to-teal-600/60"
    },
    {
      title: "ICU Setup at Home",
      description: "Advanced critical care equipment and 24/7 monitoring in the comfort of your home.",
      icon: HeartPulse,
      image: "https://images.unsplash.com/photo-1770836037622-11643462bc1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlbnNpdmUlMjBjYXJlJTIwbWVkaWNhbCUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzI0NjI1Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-red-600/90 to-red-600/60"
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Comprehensive home healthcare solutions designed for every stage of life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} transition-opacity duration-300`} />

              {/* Red Pulse Border on Hover */}
              {hoveredIndex === index && (
                <motion.div
                  className="absolute inset-0 border-4 border-[#D33A2D] rounded-2xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <div className="mb-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {service.title}
                  </h3>
                  
                  <p className="text-white/90 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {service.description}
                  </p>

                  <Button 
                    variant="ghost" 
                    className="text-white hover:bg-white/20 p-0 h-auto group/btn"
                  >
                    <span className="flex items-center gap-2">
                      Know More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </div>
              </div>

              {/* 3D Tilt Effect */}
              <motion.div
                className="absolute inset-0 bg-white/5"
                style={{
                  transform: hoveredIndex === index ? 'rotateY(2deg) rotateX(-2deg)' : 'rotateY(0deg) rotateX(0deg)',
                  transition: 'transform 0.3s ease-out'
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
