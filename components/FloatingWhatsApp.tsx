"use client";

const PHONE = "60197732988";

export default function FloatingWhatsApp() {
  const msg = encodeURIComponent("Hi Megalink System, I would like to enquire about your services.");
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-soft hover:scale-105 transition-transform"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.12 1.6 5.92L0 24l6.38-1.67a11.82 11.82 0 005.66 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.45zM12.05 21.5h-.01a9.66 9.66 0 01-4.93-1.35l-.35-.21-3.78.99 1.01-3.69-.23-.38a9.6 9.6 0 01-1.47-5.12c0-5.32 4.33-9.66 9.66-9.66 2.58 0 5 1.01 6.82 2.83a9.6 9.6 0 012.83 6.83c0 5.33-4.33 9.66-9.55 9.66zm5.55-7.23c-.3-.15-1.79-.88-2.07-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.24-.24-.58-.49-.5-.68-.51l-.58-.01c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.51 0 1.48 1.08 2.91 1.23 3.11.15.2 2.13 3.25 5.17 4.55.72.31 1.29.5 1.73.64.72.23 1.38.2 1.9.12.58-.09 1.79-.73 2.04-1.44.25-.7.25-1.3.18-1.44-.07-.13-.27-.2-.57-.35z"/>
      </svg>
    </a>
  );
}
