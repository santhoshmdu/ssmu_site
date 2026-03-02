import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { useState, useEffect } from 'react';

export function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            // Hero section is typically around 600-800px tall. Using 300 ensures it fades as they scroll past it.
            if (window.scrollY > 300) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Call it initially just in case someone refreshed mid-page
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="fixed top-4 right-4 z-[100]"
                >
                    <div
                        onClick={toggleLanguage}
                        className="flex items-center bg-white border border-gray-200 rounded-full p-1 cursor-pointer shadow-lg hover:shadow-xl transition-all"
                        style={{ width: '120px' }}
                    >
                        <div className="relative flex w-full justify-between items-center px-1 text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                            {/* Background slider */}
                            <motion.div
                                className="absolute left-1 w-[46%] h-[85%] rounded-full shadow-sm z-0"
                                layout
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                animate={{
                                    x: language === 'en' ? 0 : '100%',
                                    backgroundColor: language === 'en' ? '#1E6FA9' : '#D33A2D'
                                }}
                            />

                            <div className="flex-1 text-center py-1.5 z-10 transition-colors" style={{ color: language === 'en' ? '#fff' : '#666' }}>
                                EN
                            </div>
                            <div className="flex-1 text-center py-1.5 z-10 transition-colors" style={{ color: language === 'ta' ? '#fff' : '#666' }}>
                                தமிழ்
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
