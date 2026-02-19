import type { Metadata } from 'next';
import { Heart, Shield, Truck, Users, Play, CheckCircle } from 'lucide-react';
import TeamSection from '@/components/sections/TeamSection';
import { WHATSAPP_BOOKING_URL } from '@/lib/constants';

export const metadata: Metadata = {
    title: 'About Us',
    description:
        'Learn about Halo Dental — bringing professional dental care to your doorstep in Ibadan, Nigeria. Meet our team of experienced dentists.',
};

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
                    <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-accent-green/10 blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-white/90 text-sm">
                        <Heart className="w-4 h-4 text-accent-green" />
                        Our Story
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
                        About Halo Dental
                    </h1>
                    <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                        Bringing professional dental care to your doorstep in Ibadan, Nigeria.
                        We believe everyone deserves access to quality dental care — without the hassle of clinic visits.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Content */}
                        <div>
                            <span className="text-teal text-sm font-semibold uppercase tracking-wider">Our Mission</span>
                            <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-dark mt-3 mb-6">
                                Healthy Smiles, <span className="text-teal">Happy Lives</span>
                            </h2>
                            <div className="space-y-4 text-gray-text leading-relaxed">
                                <p>
                                    Founded in Ibadan, Halo Dental was born from a simple yet powerful idea: quality dental
                                    care should come to you, not the other way around. We understand that busy schedules,
                                    mobility challenges, and the anxiety of visiting a clinic can prevent people from getting
                                    the dental care they need.
                                </p>
                                <p>
                                    Our team of experienced, licensed dentists brings state-of-the-art equipment and years
                                    of expertise right to your home or office. From routine cleanings and consultations to
                                    aesthetic treatments like teeth whitening, we deliver the same professional standard
                                    you&apos;d expect from a top-tier dental clinic.
                                </p>
                                <p>
                                    At Halo Dental, we don&apos;t just treat teeth — we build relationships, trust, and healthier
                                    communities across Ibadan and beyond.
                                </p>
                            </div>
                        </div>

                        {/* Video Placeholder */}
                        <div className="relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-gradient-to-br from-teal to-teal-dark">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <button
                                            className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 hover:bg-white/30 transition-colors hover:scale-110 duration-300 shadow-xl"
                                            aria-label="Play video"
                                        >
                                            <Play className="w-8 h-8 text-white ml-1" fill="white" />
                                        </button>
                                        <p className="text-sm text-white/70 font-medium">Watch Our Story</p>
                                    </div>
                                </div>
                                {/* Decorative teeth outlines */}
                                <svg className="absolute bottom-4 right-4 w-16 h-16 text-white/10" viewBox="0 0 100 100" fill="currentColor">
                                    <path d="M50 10C35 10 25 20 25 35C25 45 30 50 35 55L50 85L65 55C70 50 75 45 75 35C75 20 65 10 50 10Z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-light-teal-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-dark mb-4">
                            Why Choose Halo Dental?
                        </h2>
                        <p className="text-gray-text max-w-2xl mx-auto">
                            Our commitment to excellence sets us apart in mobile dental care.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <Truck className="w-8 h-8" />,
                                title: 'Doorstep Service',
                                description: 'We come to your home or office with all necessary professional equipment.',
                            },
                            {
                                icon: <Shield className="w-8 h-8" />,
                                title: 'Strict Hygiene',
                                description: 'Hospital-grade sterilization protocols and single-use disposable materials.',
                            },
                            {
                                icon: <Users className="w-8 h-8" />,
                                title: 'Expert Team',
                                description: 'Licensed, experienced dentists and hygienists with years of clinical practice.',
                            },
                            {
                                icon: <CheckCircle className="w-8 h-8" />,
                                title: 'Quality Care',
                                description: 'State-of-the-art equipment and clinically-proven treatment methods.',
                            },
                        ].map((value, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:-translate-y-2"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-teal/10 group-hover:bg-teal text-teal group-hover:text-white flex items-center justify-center mx-auto mb-5 transition-all duration-300">
                                    {value.icon}
                                </div>
                                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-dark mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-gray-text text-sm leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <TeamSection />

            {/* CTA */}
            <section className="py-20 gradient-teal text-center">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-4">
                        Ready to Experience the Difference?
                    </h2>
                    <p className="text-white/80 mb-8 max-w-xl mx-auto">
                        Join hundreds of satisfied patients who trust Halo Dental for their dental care needs.
                    </p>
                    <a
                        href={WHATSAPP_BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-accent-green hover:bg-accent-green-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-xl"
                    >
                        Book Your Appointment
                    </a>
                </div>
            </section>
        </>
    );
}
