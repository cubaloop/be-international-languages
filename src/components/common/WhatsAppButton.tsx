import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  defaultMessage?: string;
  floating?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = '971564317976',
  defaultMessage = 'Hello Carol! I am interested in learning English/Spanish at Be International Language School. Could you share more information about classes?',
  floating = true
}) => {
  const url = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(defaultMessage)}`;

  if (!floating) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold text-sm transition-all duration-200 shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span>WhatsApp: +971 564317976</span>
      </a>
    );
  }

  return (
    <aside aria-label="WhatsApp Contact" className="fixed bottom-24 md:bottom-8 right-6 z-40 flex items-center group">
      {/* Tooltip on hover */}
      <div className="hidden md:flex items-center mr-3 px-3.5 py-1.5 rounded-full bg-slate-900/90 text-white text-xs font-medium backdrop-blur-md shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
        <span>Chat with Carol on WhatsApp</span>
        <span className="w-2 h-2 bg-emerald-400 rounded-full ml-2 animate-ping"></span>
      </div>

      {/* Action Button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp chat with Carol Serra"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 hover:scale-110 active:scale-95 transition-all duration-300 ring-4 ring-white/80"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full"></span>
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </aside>
  );
};
