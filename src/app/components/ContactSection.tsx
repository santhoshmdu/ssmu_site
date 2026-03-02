import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { useLanguage } from "../contexts/LanguageContext";

export function ContactSection() {
  const { t } = useLanguage();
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
            {t('contact.title')}
          </h2>
          <p className="text-lg text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            {t('contact.subtitle')}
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
                {t('contact.info')}
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E6FA9] to-[#1E6FA9]/70 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {t('contact.phone')}
                    </p>
                    <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                      +91 98765 43210
                    </p>
                    <p className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {t('contact.support')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D33A2D] to-[#D33A2D]/70 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F1C24] mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {t('contact.email')}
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
                      {t('contact.hq')}
                    </p>
                    <p className="text-gray-700" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {t('contact.address')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chennai Map Embed */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 border border-[#1E6FA9]/20 shadow-sm overflow-hidden h-64 md:h-[18rem]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.655827361543!2d80.1983086!3d13.0841961!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52641fcdc2ba39%3A0xc665fd2ba3bdcd05!2sAnna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1711111111111!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '0.75rem' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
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
                {t('contact.callback')}
              </h3>

              <form className="space-y-6">
                <div>
                  <Label htmlFor="contact-name">{t('contact.name')}</Label>
                  <Input
                    id="contact-name"
                    placeholder={t('contact.name_ph')}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-phone">{t('contact.phone_lbl')}</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder={t('contact.phone_ph')}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-service">{t('contact.service')}</Label>
                  <Input
                    id="contact-service"
                    placeholder={t('contact.service_ph')}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="contact-message">{t('contact.message')}</Label>
                  <Textarea
                    id="contact-message"
                    placeholder={t('contact.message_ph')}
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
                    {t('contact.btn')}
                  </Button>
                </motion.div>
              </form>

              <p className="text-sm text-gray-600 mt-4 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                {t('contact.footer')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
