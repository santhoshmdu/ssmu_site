import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Heart, Stethoscope, Activity, Baby, Accessibility, HeartPulse, Calendar, MapPin, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useLanguage } from "../contexts/LanguageContext";

export function BookingWizard() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    { id: "elderly", name: "services.s1.title", icon: Heart },
    { id: "nursing", name: "services.s2.title", icon: Stethoscope },
    { id: "surgery", name: "services.s3.title", icon: Activity },
    { id: "baby", name: "services.s4.title", icon: Baby },
    { id: "physio", name: "services.s5.title", icon: Accessibility },
    { id: "icu", name: "services.s6.title", icon: HeartPulse }
  ];

  const totalSteps = 4;

  return (
    <div className="py-20 md:py-32 relative overflow-hidden">
      {/* Blurred Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1765896387377-e293914d1e69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwY2FyZSUyMG51cnNlJTIwaG9tZSUyMGFzc2lzdGFuY2V8ZW58MXx8fHwxNzcyNDYyNTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)`,
          filter: 'blur(8px)',
          opacity: 0.3
        }}
      />

      <div className="relative z-10 container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F1C24] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {t('bw.title')}
          </h2>
          <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('bw.subtitle')}
          </p>
        </motion.div>

        {/* Wizard Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-[#1E6FA9]/20 overflow-hidden"
        >
          {/* Progress Bar */}
          <div className="bg-gradient-to-r from-[#1E6FA9] to-[#1E6FA9]/70 p-6">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= step ? 'bg-white text-[#1E6FA9]' : 'bg-white/30 text-white'
                    } font-bold transition-all duration-300`}>
                    {currentStep > step ? <Check className="w-5 h-5" /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`h-1 w-16 mx-2 ${currentStep > step ? 'bg-white' : 'bg-white/30'
                      } transition-all duration-300`} />
                  )}
                </div>
              ))}
            </div>
            <p className="text-white text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
              Step {currentStep} of {totalSteps}
            </p>
          </div>

          {/* Step Content */}
          <div className="p-8 md:p-12">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t('bw.step1')}
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service.id)}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${selectedService === service.id
                            ? 'border-[#1E6FA9] bg-[#1E6FA9]/10'
                            : 'border-gray-200 hover:border-[#1E6FA9]/50'
                          }`}
                      >
                        <service.icon className={`w-8 h-8 mx-auto mb-2 ${selectedService === service.id ? 'text-[#1E6FA9]' : 'text-gray-600'
                          }`} />
                        <p className={`text-sm font-medium ${selectedService === service.id ? 'text-[#1E6FA9]' : 'text-gray-700'
                          }`} style={{ fontFamily: 'Inter, sans-serif' }}>
                          {t(service.name)}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t('bw.step2')}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="date">Preferred Date</Label>
                      <Input id="date" type="date" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred Time</Label>
                      <Input id="time" type="time" className="mt-2" />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t('bw.step3')}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Complete Address</Label>
                      <Input id="address" placeholder="Enter your address in Chennai" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input id="pincode" placeholder="600001" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="landmark">Landmark (Optional)</Label>
                      <Input id="landmark" placeholder="Near..." className="mt-2" />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-[#0F1C24] mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {t('bw.step4')}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="Your name" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+91 98765 43210" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="notes">Special Instructions (Optional)</Label>
                      <Input id="notes" placeholder="Any specific requirements..." className="mt-2" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
              >
                {t('bw.btn.prev')}
              </Button>
              {currentStep < totalSteps ? (
                <Button
                  onClick={() => setCurrentStep(Math.min(totalSteps, currentStep + 1))}
                  className="bg-[#1E6FA9] hover:bg-[#1E6FA9]/90 text-white"
                >
                  {t('bw.btn.next')}
                </Button>
              ) : (
                <Button className="bg-[#D33A2D] hover:bg-[#D33A2D]/90 text-white relative overflow-hidden group">
                  <span className="relative z-10">{t('bw.btn.confirm')}</span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 2, 2], opacity: [1, 0.5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
