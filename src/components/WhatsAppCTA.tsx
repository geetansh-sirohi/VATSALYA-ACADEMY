
import React from 'react';

export const WhatsAppCTA: React.FC = () => {
  const whatsappUrl = "https://wa.me/917007680668?text=Hi,%20I%20want%20to%20know%20about%20admissions%20at%20Vatsalya%20Academy.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
      aria-label="Contact us on WhatsApp"
    >
      {/* Tooltip on hover */}
      <span className="absolute right-14 bg-slate-900 border border-black/5 text-white text-xs py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-glow">
        Chat with Admissions
      </span>
      {/* WhatsApp SVG Icon */}
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 fill-current"
      >
        <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.459 3.483 1.33 5.004L2 22l5.163-1.355c1.472.802 3.125 1.227 4.843 1.227h.005c5.506 0 9.988-4.482 9.988-9.988C22 6.482 17.518 2 12.012 2zm0 17.818h-.003c-1.554 0-3.078-.419-4.406-1.21l-.316-.188-3.275.86.874-3.195-.205-.327c-.87-1.385-1.33-2.99-1.33-4.636 0-4.654 3.785-8.438 8.441-8.438 2.254 0 4.373.878 5.967 2.474 1.593 1.595 2.47 3.717 2.47 5.968-.002 4.655-3.787 8.438-8.44 8.438zm4.615-6.3c-.253-.127-1.498-.738-1.73-.822-.232-.085-.4-.127-.568.127-.168.252-.653.822-.8.99-.148.168-.295.188-.548.062-.253-.127-1.07-.394-2.037-1.258-.753-.671-1.261-1.5-1.41-1.752-.148-.252-.016-.388.11-.514.114-.113.253-.295.38-.442.127-.148.168-.252.253-.42.085-.169.042-.317-.02-.443-.064-.127-.569-1.37-.78-1.875-.206-.496-.413-.428-.568-.428-.147-.005-.316-.005-.484-.005-.169 0-.443.063-.674.316-.232.252-.885.864-.885 2.107 0 1.243.906 2.443 1.033 2.61.127.169 1.782 2.722 4.317 3.815.603.26 1.074.415 1.44.532.606.192 1.158.165 1.594.1.487-.073 1.498-.61 1.708-1.2.21-.588.21-1.093.147-1.2-.063-.105-.231-.168-.484-.295z" />
      </svg>
    </a>
  );
};

export default WhatsAppCTA;
