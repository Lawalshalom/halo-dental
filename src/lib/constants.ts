export const WHATSAPP_NUMBER = '2347078934437';
export const INSTAGRAM_URL = 'https://www.instagram.com/halodental_care/';
export const COMPANY_PHONE = '+234 707 893 4437';
export const COMPANY_LOCATION = 'Ibadan, Nigeria';

export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function getWhatsAppUrl(message: string): string {
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_MESSAGE = "Hello Halo Dental, I'd like to book an appointment.";
export const WHATSAPP_BOOKING_URL = getWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE);

export const NAV_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
] as const;
