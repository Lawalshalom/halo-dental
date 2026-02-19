'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { WHATSAPP_BOOKING_URL } from '@/lib/constants';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const heroSlides = [
    {
        title: 'Healthy Smiles, Happy Lives',
        subtitle: 'Get professional dental service at your doorstep',
        cta: 'Book Now',
    },
    {
        title: 'Professional Scaling & Polishing',
        subtitle: 'Remove tartar and plaque with modern ultrasonic equipment',
        cta: 'Schedule Cleaning',
    },
    {
        title: 'Brighten Your Smile',
        subtitle: 'Professional teeth whitening in the comfort of your home',
        cta: 'Get Whiter Teeth',
    },
];

export default function HeroSection() {
    const swiperRef = useRef(null);

    return (
        <section className="relative h-screen min-h-[700px] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                    alt="Dental Care Background"
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 gradient-hero mix-blend-multiply" />
            </div>

            {/* Decorative elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute bottom-20 -left-20 w-96 h-96 rounded-full bg-accent-green/10 blur-3xl" />
                <div className="absolute top-1/2 right-1/4 w-40 h-40 rounded-full bg-gold/10 blur-2xl" />
                {/* Tooth outline decorations */}
                <svg className="absolute bottom-10 right-10 w-32 h-32 text-white/5" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M50 10C35 10 25 20 25 35C25 45 30 50 35 55L50 85L65 55C70 50 75 45 75 35C75 20 65 10 50 10ZM50 15C62 15 70 23 70 35C70 43 66 47 62 52L50 77L38 52C34 47 30 43 30 35C30 23 38 15 50 15Z" />
                </svg>
                <svg className="absolute top-32 left-10 w-20 h-20 text-white/5 rotate-12" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M50 10C35 10 25 20 25 35C25 45 30 50 35 55L50 85L65 55C70 50 75 45 75 35C75 20 65 10 50 10Z" />
                </svg>
            </div>

            <Swiper
                ref={swiperRef}
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                autoplay={false}
                pagination={{ clickable: true }}
                loop
                className="h-full"
            >
                {heroSlides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="h-full flex items-center justify-center relative z-10">
                            <div className="text-center px-4 max-w-4xl mx-auto">
                                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
                                    <CheckCircle className="w-4 h-4 text-accent-green" />
                                    <span className="text-white/90 text-sm font-medium">
                                        Mobile Dental Care in Ibadan
                                    </span>
                                </div>

                                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-[family-name:var(--font-heading)] text-white mb-6 animate-fade-in-up leading-tight">
                                    {slide.title}
                                </h1>

                                <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                                    {slide.subtitle}
                                </p>

                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                                    <a
                                        href={WHATSAPP_BOOKING_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 bg-accent-green hover:bg-accent-green-dark text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl animate-pulse-glow"
                                    >
                                        {slide.cta}
                                        <ArrowRight className="w-5 h-5" />
                                    </a>
                                    <a
                                        href="/services"
                                        className="flex items-center gap-2 glass text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300"
                                    >
                                        Our Services
                                    </a>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
                <span className="text-white/50 text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
                    <div className="w-1.5 h-3 rounded-full bg-white/60 animate-bounce" />
                </div>
            </div>
        </section>
    );
}
