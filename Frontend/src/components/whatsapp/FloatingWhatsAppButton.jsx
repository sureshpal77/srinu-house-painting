import React from 'react';

export default function FloatingWhatsAppButton({
  phone = '918096480155',
  message = 'Hello! I would like to chat',
  position = 'left',
  size = 60,
  label = 'Chat with us',
  className = '',
  openInNewTab = true,
}) {
  // sanitize phone to digits only (wa.me expects digits, no plus signs or spaces)
  const sanitizedPhone = String(phone).replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message || '');

  const isMobile = typeof navigator !== 'undefined' && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  // mobile deep link vs web link fallback
  const mobileHref = `whatsapp://send?phone=${sanitizedPhone}&text=${encodedMessage}`;
  const webHref = `https://wa.me/${sanitizedPhone}${encodedMessage ? `?text=${encodedMessage}` : ''}`;
  const href = isMobile ? mobileHref : webHref;

  const posClass = position === 'left' ? 'left-6' : 'right-6';

  // accessible label
  const ariaLabel = label ? `${label} on WhatsApp` : 'Open WhatsApp chat';

  return (
    <a
      href={href}
      target={openInNewTab ? '_blank' : '_self'}
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`fixed bottom-6 ${posClass} z-50 flex items-center gap-3 ${className}`}
    >
      {/* circle icon */}
      <div
        className="rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-105"
        style={{ width: size, height: size }}
      >
        <div className="bg-green-600 rounded-full flex items-center justify-center" style={{ width: size - 8, height: size - 8 }}>
          {/* WhatsApp SVG (kept small) */}
          <svg
            viewBox="0 0 24 24"
            width={(size - 12)}
            height={(size - 12)}
            fill="white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M20.52 3.48A11.9 11.9 0 0012 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.95L0 24l6.34-1.64A11.95 11.95 0 0012 24c6.63 0 12-5.37 12-12 0-3.2-1.24-6.19-3.48-8.52zM12 22.13c-1.8 0-3.55-.47-5.08-1.36l-.36-.21-3.76 .97.97-3.66-.23-.38A9.93 9.93 0 012 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10zm5.4-6.58c-.3-.15-1.78-.88-2.05-.98-.27-.1-.46-.15-.65.15-.19.3-.73.98-.9 1.18-.16.19-.32.21-.59.07-.27-.15-1.13-.42-2.15-1.32-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.42.12-.58.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.15-.65-1.56-.89-2.14-.23-.56-.47-.48-.65-.49-.17-.01-.37-.01-.57-.01s-.48.07-.73.34c-.24.27-.93.91-.93 2.21 0 1.3.95 2.56 1.08 2.74.12.18 1.86 2.98 4.52 4.18 1.64.71 2.36.86 3.2.69.52-.1 1.78-.72 2.03-1.42.25-.71.25-1.31.18-1.42-.07-.12-.27-.19-.57-.34z" />
          </svg>
        </div>
      </div>

      {/* label (hidden on very small screens) */}
      {label && (
        <span style={{ backgroundColor: "#CADCAE" }} className="hidden sm:inline-block  text-green-800 px-3 py-2 rounded-full font-medium shadow">
          {label}
        </span>
      )}
    </a>
  );
}
