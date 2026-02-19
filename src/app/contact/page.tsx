import type { Metadata } from 'next';
import { Phone, MessageCircle, Instagram, MapPin, Clock, Mail } from 'lucide-react';
import ContactForm from '@/components/ui/ContactForm';
import { WHATSAPP_BOOKING_URL, COMPANY_PHONE, INSTAGRAM_URL, COMPANY_LOCATION } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'Contact Us',
    description:
        'Get in touch with Halo Dental. Book your mobile dental appointment in Ibadan via WhatsApp, phone, or our contact form.',
};

export default function ContactPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-white/90 text-sm">
                        <MessageCircle className="w-4 h-4 text-accent-green" />
                        Get In Touch
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
                        Contact Us
                    </h1>
                    <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                        Ready to book an appointment or have questions? Reach out to us through any channel below.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-light-teal-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                        {/* Form */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-xl">
                                <h2 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-dark mb-2">
                                    Send Us a Message
                                </h2>
                                <p className="text-gray-text text-sm mb-8">
                                    Fill out the form and we&apos;ll redirect you to WhatsApp for instant confirmation.
                                </p>
                                <ContactForm />
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Quick Contact Cards */}
                            <a
                                href={WHATSAPP_BOOKING_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block bg-accent-green text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                        <MessageCircle className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Chat on WhatsApp</h3>
                                        <p className="text-white/80 text-sm">Fastest response • Tap to chat</p>
                                    </div>
                                </div>
                            </a>

                            <a
                                href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`}
                                className="block bg-teal text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                        <Phone className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Call Us</h3>
                                        <p className="text-white/80 text-sm">{COMPANY_PHONE}</p>
                                    </div>
                                </div>
                            </a>

                            <a
                                href={INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                        <Instagram className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">Instagram</h3>
                                        <p className="text-white/80 text-sm">@halodental_care</p>
                                    </div>
                                </div>
                            </a>

                            {/* Info Cards */}
                            <div className="bg-white rounded-2xl p-6 shadow-lg space-y-5">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-teal" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-dark">Location</h4>
                                        <p className="text-gray-text text-sm">{COMPANY_LOCATION}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                                        <Clock className="w-5 h-5 text-teal" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-dark">Working Hours</h4>
                                        <p className="text-gray-text text-sm">Mon - Sat: 8:00 AM - 6:00 PM</p>
                                        <p className="text-gray-text text-sm">Sunday: By appointment</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5 text-teal" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-dark">Email</h4>
                                        <p className="text-gray-text text-sm">hello@halodental.ng</p>
                                    </div>
                                </div>
                            </div>

                            {/* Static Map */}
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                                <div className="h-48 bg-gradient-to-br from-teal/20 to-light-green flex items-center justify-center relative">
                                    <MapPin className="w-10 h-10 text-teal" />
                                    <p className="absolute bottom-3 left-0 right-0 text-center text-xs text-gray-text">
                                        Ibadan, Oyo State, Nigeria
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
