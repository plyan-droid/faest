// WhatsApp float button. Replace the placeholder number below with the real one.
const WA_NUMBER = "6581234567"; // placeholder — needs the real FæST WhatsApp number
const WA_TEXT = encodeURIComponent("Hi FæST, I'd like to find out more about your AI agents.");

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FæST on WhatsApp"
      className="whatsapp-fab fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-glow transition hover:scale-105 md:right-8 md:bottom-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M16.04 5C10.02 5 5.13 9.89 5.13 15.91c0 1.92.5 3.72 1.38 5.29L5 27.5l6.44-1.69a10.86 10.86 0 0 0 4.6 1.02h.01c6.02 0 10.91-4.89 10.91-10.91S22.06 5 16.04 5Zm6.38 15.42c-.27.75-1.56 1.44-2.15 1.49-.6.05-1.15.24-3.87-.81-3.27-1.29-5.34-4.66-5.5-4.88-.16-.22-1.31-1.75-1.31-3.33 0-1.59.83-2.37 1.13-2.69.29-.32.64-.4.85-.4h.61c.2 0 .46-.03.72.55.27.6.92 2.16 1 2.32.08.16.14.35.03.56-.11.22-.17.35-.33.54-.16.19-.34.43-.49.57-.16.16-.33.34-.14.66.19.32.84 1.38 1.8 2.24 1.23 1.1 2.27 1.44 2.59 1.6.32.16.51.14.7-.08.19-.22.8-.94 1.02-1.26.21-.32.43-.27.72-.16.29.11 1.85.87 2.17 1.03.32.16.53.24.61.38.08.13.08.77-.19 1.52Z" />
      </svg>
    </a>
  );
}
