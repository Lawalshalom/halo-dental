import Link from 'next/link';
import { Phone, Instagram, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, COMPANY_PHONE, COMPANY_LOCATION, INSTAGRAM_URL, WHATSAPP_BOOKING_URL } from '@/lib/constants';

export default function Footer() {
    return (
        <footer className="bg-dark text-white">
            {/* CTA Strip */}
            <div className="gradient-teal py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-heading)] mb-4">
                        Ready for a Healthier Smile?
                    </h3>
                    <p className="text-white/80 mb-6 max-w-lg mx-auto">
                        Book your at-home dental care today and experience the Halo Dental difference.
                    </p>
                    <a
                        href={WHATSAPP_BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white text-teal-dark px-8 py-3.5 rounded-full font-semibold hover:bg-light-green transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                        Book on WhatsApp
                        <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center">
                                <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                                    <path d="M20 4C14 4 10 8 10 14C10 18 12 20 14 22L20 36L26 22C28 20 30 18 30 14C30 8 26 4 20 4Z" fill="white" opacity="0.9" />
                                    <path d="M15 13C15 11 17 9 20 9C23 9 25 11 25 13C25 15 23 17 20 19C17 17 15 15 15 13Z" fill="#00A8A8" />
                                </svg>
                            </div>
                            <div>
                                <span className="text-xl font-bold font-[family-name:var(--font-heading)]">Halo Dental</span>
                                <span className="block text-[10px] tracking-widest uppercase text-gold">Healthy Smiles, Happy Lives</span>
                            </div>
                        </div>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Bringing professional dental care to your doorstep in Ibadan, Nigeria. Quality treatment, comfort, and convenience — all in one.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-teal group-hover:bg-accent-green transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-6">Our Services</h4>
                        <ul className="space-y-3">
                            {['Dental Consultation', 'Scaling & Polishing', 'Teeth Whitening', 'Dental Fillings'].map((service) => (
                                <li key={service}>
                                    <Link
                                        href="/services"
                                        className="text-white/60 hover:text-white text-sm transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent-green group-hover:bg-teal-light transition-colors" />
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-6">Get In Touch</h4>
                        <ul className="space-y-4">
                            <li>
                                <a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`} className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                                    <Phone className="w-4 h-4 text-teal" />
                                    {COMPANY_PHONE}
                                </a>
                            </li>
                            <li>
                                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                                    <Instagram className="w-4 h-4 text-teal" />
                                    @halodental_care
                                </a>
                            </li>
                            <li>
                                <a href="mailto:hello@halodental.ng" className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                                    <Mail className="w-4 h-4 text-teal" />
                                    hello@halodental.ng
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-white/60 text-sm">
                                <MapPin className="w-4 h-4 text-teal" />
                                {COMPANY_LOCATION}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/40 text-sm">
                        © 2026 Halo Dental. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 hover:bg-teal flex items-center justify-center transition-colors" aria-label="Instagram">
                            <Instagram className="w-4 h-4 text-white/60 hover:text-white" />
                        </a>
                        <a href={WHATSAPP_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 hover:bg-accent-green flex items-center justify-center transition-colors" aria-label="WhatsApp">
                            <Phone className="w-4 h-4 text-white/60 hover:text-white" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
