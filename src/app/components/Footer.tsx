import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

import ssmuLogo from "../../ssmu.png";
import { useLanguage } from "../contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-gradient-to-b from-[#0F1C24] to-[#0A1319]">
      {/* Main Footer */}
      <div className="container mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Tagline */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={ssmuLogo}
                alt="SSMU Home Care"
                className="h-16 brightness-200 object-contain"
              />
            </div>
            <p className="text-[#9DA3A6] mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t('footer.compassion')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {t('services.title')}
            </h3>
            <ul className="space-y-3" style={{ fontFamily: 'Inter, sans-serif' }}>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('services.s1.title')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('services.s2.title')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('services.s3.title')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('services.s4.title')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('services.s5.title')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('services.s6.title')}
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {t('footer.company')}
            </h3>
            <ul className="space-y-3" style={{ fontFamily: 'Inter, sans-serif' }}>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('footer.about')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('footer.team')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('footer.careers')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('footer.blog')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className="text-[#9DA3A6] hover:text-white transition-colors duration-300">
                  {t('footer.terms')}
                </a>
              </li>
            </ul>
          </div>

          {/* Emergency Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {t('footer.emergency')}
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D33A2D] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                    +91 98765 43210
                  </p>
                  <p className="text-[#9DA3A6] text-sm">{t('contact.support')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C6863B] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                    care@ssmuhomecare.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1E6FA9] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {t('contact.address')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#9DA3A6] text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              © {new Date().getFullYear()} {t('footer.rights')}
            </p>
            <p className="text-[#9DA3A6] text-sm flex items-center gap-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              {t('footer.made')} <Heart className="w-4 h-4 text-[#D33A2D] fill-[#D33A2D]" /> {t('footer.inchennai')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
