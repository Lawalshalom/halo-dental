'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_BOOKING_URL } from '@/lib/constants';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-lg'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${scrolled ? 'bg-teal' : 'bg-white/20'
                            }`}>
                            <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                                <path d="M20 4C14 4 10 8 10 14C10 18 12 20 14 22L20 36L26 22C28 20 30 18 30 14C30 8 26 4 20 4Z"
                                    fill={scrolled ? 'white' : '#00A8A8'} opacity="0.9" />
                                <path d="M15 13C15 11 17 9 20 9C23 9 25 11 25 13C25 15 23 17 20 19C17 17 15 15 15 13Z"
                                    fill={scrolled ? '#00A8A8' : 'white'} />
                                <ellipse cx="20" cy="6" rx="6" ry="2" fill={scrolled ? 'white' : '#00A8A8'} opacity="0.5" />
                            </svg>
                        </div>
                        <div>
                            <span className={`text-xl font-bold font-[family-name:var(--font-heading)] transition-colors ${scrolled ? 'text-teal-dark' : 'text-white'
                                }`}>
                                Halo Dental
                            </span>
                            <span className={`block text-[10px] tracking-widest uppercase transition-colors ${scrolled ? 'text-gold' : 'text-gold-light'
                                }`}>
                                Healthy Smiles, Happy Lives
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium transition-colors relative group ${pathname === link.href
                                        ? scrolled ? 'text-teal' : 'text-accent-green'
                                        : scrolled ? 'text-dark hover:text-teal' : 'text-white/90 hover:text-white'
                                    }`}
                            >
                                {link.label}
                                <span className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                                    } ${scrolled ? 'bg-teal' : 'bg-accent-green'}`} />
                            </Link>
                        ))}
                        <a
                            href={WHATSAPP_BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-accent-green hover:bg-accent-green-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <Phone className="w-4 h-4" />
                            Book Appointment
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-dark hover:bg-gray-100' : 'text-white hover:bg-white/10'
                            }`}
                        aria-label="Toggle menu"
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-xl px-4 py-4 space-y-1">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${pathname === link.href
                                    ? 'bg-teal/10 text-teal'
                                    : 'text-dark hover:bg-gray-50'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href={WHATSAPP_BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-center bg-accent-green hover:bg-accent-green-dark text-white px-5 py-3 rounded-full text-sm font-semibold transition-all mt-3"
                    >
                        📞 Book Appointment
                    </a>
                </div>
            </div>
        </nav>
    );
}
