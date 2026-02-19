import { ContactFormData } from '@/types';
import { getWhatsAppUrl } from '@/lib/constants';

export async function submitInquiry(data: ContactFormData): Promise<{ success: boolean; message: string }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Always returns success (mocked)
    return {
        success: true,
        message: 'Your inquiry has been sent! Redirecting to WhatsApp...',
    };
}

export function openWhatsApp(message: string): void {
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
}

export function buildBookingMessage(data: ContactFormData): string {
    return `Hello Halo Dental! My name is ${data.name}. I'm interested in ${data.service}. ${data.message ? `Additional details: ${data.message}` : ''} Please contact me at ${data.phone} or ${data.email}.`;
}

export function buildServiceMessage(serviceName: string): string {
    return `Hello Halo Dental, I'd like to schedule a ${serviceName}. Please let me know available slots.`;
}
