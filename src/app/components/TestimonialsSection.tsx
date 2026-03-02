import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Son of Elderly Patient",
      image: "https://images.unsplash.com/photo-1653674136728-a24982136e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhdGllbnQlMjB0ZXN0aW1vbmlhbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjQ2MjUzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "SSMU's care team has been a blessing for my mother's recovery. The nurses are professional, compassionate, and treat her like family. Highly recommended!",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Post-Surgery Patient",
      image: "https://images.unsplash.com/photo-1653674136728-a24982136e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhdGllbnQlMjB0ZXN0aW1vbmlhbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjQ2MjUzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "After my surgery, I needed specialized care at home. SSMU provided exactly that—timely visits, proper medication management, and constant support.",
      rating: 5
    },
    {
      name: "Arun Menon",
      role: "Family Caregiver",
      image: "https://images.unsplash.com/photo-1653674136728-a24982136e60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBhdGllbnQlMjB0ZXN0aW1vbmlhbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjQ2MjUzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      text: "The physiotherapy sessions at home have been incredibly effective. My father can now walk independently again. Thank you, SSMU team!",
      rating: 5
    }
  ];

  return (
    <div className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1762955911769-d652ceaa94bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwd29tYW4lMjBwaHlzaWNhbCUyMHRoZXJhcHl8ZW58MXx8fHwxNzcyNDYyNTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
          filter: 'blur(3px)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1C24]/90 to-[#1E6FA9]/80"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            What Families Say
          </h2>
          <p className="text-lg text-white/80" style={{ fontFamily: 'Inter, sans-serif' }}>
            Real experiences from real families we've served
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              {/* Floating Card */}
              <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/50 h-full">
                {/* Quote Icon */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#D33A2D] to-[#D33A2D]/70 rounded-full flex items-center justify-center">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C6863B] text-[#C6863B]" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 italic" style={{ fontFamily: 'Inter, sans-serif' }}>
                  "{testimonial.text}"
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 overflow-hidden">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
