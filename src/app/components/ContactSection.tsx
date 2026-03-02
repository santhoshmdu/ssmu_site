import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

export function ContactSection() {
  return (
    <div className="py-20 md:py-32 bg-[#F7F9FB]">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            We're here to answer your questions and help you get started
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: Contact Info & Map Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#1E6FA9]/20">
              <h3 className="text-2xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      Phone
                    </p>
                    <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                      +91 98765 43210
                    </p>
                    <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      24/7 Support Available
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D33A2D] to-[#D33A2D]/70 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      Email
                    </p>
                    <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                      care@ssmuhomecare.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#C6863B] to-[#C6863B]/70 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      Headquarters
                    </p>
                    <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Anna Nagar, Chennai - 600040
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chennai Map Illustration */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#1E6FA9]/20">
              <div className="w-full h-64 bg-gradient-to-br from-[#1E6FA9]/10 to-[#C6863B]/10 rounded-xl flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-48 h-48 text-[#1E6FA9] opacity-30">
                  <circle cx="100" cy="100" r="5" fill="currentColor" />
                  <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5,5" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                  <MapPin className="w-8 h-8" x="90" y="75" fill="currentColor" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#1E6FA9]/20">
              <h3 className="text-2xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Request a Callback
              </h3>

              <form className="space-y-6">
                <div>
                  <Label htmlFor="contact-name">Full Name</Label>
                  <Input 
                    id="contact-name" 
                    placeholder="Your name" 
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-phone">Phone Number</Label>
                  <Input 
                    id="contact-phone" 
                    type="tel"
                    placeholder="+91 98765 43210" 
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-service">Service Required</Label>
                  <Input 
                    id="contact-service" 
                    placeholder="e.g., Elderly Care, Home Nursing" 
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea 
                    id="contact-message" 
                    placeholder="Tell us about your requirements..." 
                    className="mt-2 min-h-32"
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#1E6FA9] to-[#1E6FA9]/80 hover:from-[#1E6FA9]/90 hover:to-[#1E6FA9]/70 text-white py-6 text-lg"
                  >
                    Request Callback
                  </Button>
                </motion.div>
              </form>

              <p className="text-sm text-gray-600 mt-4 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                We'll get back to you within 24 hours
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
