import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { ACADEMY_INFO } from '../data/academyData';

export const WhatsAppFloatingButton: React.FC = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isAdminPage = location.pathname.startsWith('/admin');

  const [visible, setVisible] = useState(() => !isHomePage || !!(window as any).__heroVideoCompleted);

  useEffect(() => {
    if (isAdminPage) {
      setVisible(false);
      return;
    }

    if (!isHomePage) {
      setVisible(true);
      return;
    }

    setVisible(!!(window as any).__heroVideoCompleted);

    const onCompleted = () => setVisible(true);
    const onReset = () => setVisible(false);

    window.addEventListener('lenor-hero-completed', onCompleted);
    window.addEventListener('lenor-hero-reset', onReset);

    return () => {
      window.removeEventListener('lenor-hero-completed', onCompleted);
      window.removeEventListener('lenor-hero-reset', onReset);
    };
  }, [isHomePage, isAdminPage]);

  if (isAdminPage || typeof document === 'undefined') return null;

  const phoneDigits = ACADEMY_INFO.phone.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    'Hi Lenor Academy, I would like to know more about course details, fees, and admissions.'
  )}`;

  return createPortal(
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp for course details"
      title="WhatsApp for Course Details"
      className={`fixed z-40 right-4 bottom-24 lg:right-6 lg:bottom-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-black border border-black/20 shadow-[0_10px_30px_rgba(0,0,0,0.45)] flex items-center justify-center hover:bg-black hover:text-white hover:border-white/40 hover:scale-105 active:scale-95 transition-all duration-300 group ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-6 h-6 sm:w-7 sm:h-7"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.76 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.14.1-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.07.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.13.07.72-.17 1.4Z" />
      </svg>
    </a>,
    document.body
  );
};
