'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/contexts/LocaleContext';

export const LanguageToggle: React.FC = () => {
  const { locale, setLocale } = useLocale();

  const toggleLanguage = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 bg-white"
      aria-label="Toggle language"
    >
      <div className="relative w-6 h-6 rounded-sm overflow-hidden flex-shrink-0">
        {locale === 'en' ? (
          <svg viewBox="0 0 640 480" className="w-full h-full">
            <path fill="#012169" d="M0 0h640v480H0z"/>
            <path fill="#FFF" d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0h75z"/>
            <path fill="#C8102E" d="m424 281 216 159v40L369 281h55zm-184 20 6 35L54 480H0l240-179zM640 0v3L391 191l2-44L590 0h50zM0 0l239 176h-60L0 42V0z"/>
            <path fill="#FFF" d="M241 0v480h160V0H241zM0 160v160h640V160H0z"/>
            <path fill="#C8102E" d="M0 193v96h640v-96H0zM273 0v480h96V0h-96z"/>
          </svg>
        ) : (
          <svg viewBox="0 0 640 480" className="w-full h-full">
            <path fill="#006C35" d="M0 0h640v160H0z"/>
            <path fill="#FFF" d="M0 160h640v160H0z"/>
            <path fill="#000" d="M0 320h640v160H0z"/>
          </svg>
        )}
      </div>
      <span className="text-sm font-semibold text-gray-700">{locale === 'en' ? 'EN' : 'AR'}</span>
    </motion.button>
  );
};
