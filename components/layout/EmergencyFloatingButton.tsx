'use client';

import { useState } from 'react';
import { AlertCircle, Phone, MessageCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/lib/config';
import { getWhatsAppLink } from '@/lib/whatsapp';
import { trackEmergencyButtonClick, trackPhoneClick, trackWhatsAppClick } from '@/lib/analytics';

export function EmergencyFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!isOpen) {
      trackEmergencyButtonClick();
    }
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <div className="mb-4 bg-white rounded-lg shadow-2xl border-2 border-[#FFC857] p-6 w-80 animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[#003366] text-lg">Emergenza 24h</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              Siamo disponibili 24 ore su 24 per emergenze idrauliche
            </p>

            <div className="space-y-3">
              <a
                href={`tel:${siteConfig.phone}`}
                onClick={() => trackPhoneClick('floating_emergency')}
                className="flex items-center justify-center space-x-3 w-full bg-[#003366] text-white py-3 px-4 rounded-lg hover:bg-[#002347] transition-colors font-semibold"
              >
                <Phone className="h-5 w-5" />
                <span>Chiama Ora</span>
              </a>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('floating_emergency')}
                className="flex items-center justify-center space-x-3 w-full bg-[#00AAFF] text-white py-3 px-4 rounded-lg hover:bg-[#0088CC] transition-colors font-semibold"
              >
                <MessageCircle className="h-5 w-5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-4 text-center">
              <div className="text-2xl font-bold text-[#003366]">
                {siteConfig.phoneDisplay}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Disponibile 7 giorni su 7
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleToggle}
          className={cn(
            'group flex items-center space-x-3 bg-[#FFC857] text-[#003366] px-6 py-4 rounded-full shadow-2xl hover:bg-[#FFB627] transition-all duration-200',
            isOpen && 'bg-[#FFB627]'
          )}
        >
          <AlertCircle className="h-6 w-6 animate-pulse" />
          <span className="font-bold text-lg">Emergenza 24h</span>
        </button>
      </div>
    </>
  );
}
