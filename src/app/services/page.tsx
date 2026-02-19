'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle, ArrowRight, Stethoscope, Sparkles, Sun, Shield } from 'lucide-react';
import { services } from '@/lib/data';
import FAQAccordion from '@/components/ui/FAQAccordion';
import { getWhatsAppUrl } from '@/lib/constants';
import { buildServiceMessage } from '@/services/mockApi';

const iconMap: Record<string, React.ReactNode> = {
    stethoscope: <Stethoscope className="w-6 h-6" />,
    sparkles: <Sparkles className="w-6 h-6" />,
    sun: <Sun className="w-6 h-6" />,
    shield: <Shield className="w-6 h-6" />,
};

export default function ServicesPage() {
    const [activeService, setActiveService] = useState(services[0].id);

    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-white/90 text-sm">
                        <Sparkles className="w-4 h-4 text-accent-green" />
                        Professional Care
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
                        Our Dental Services
                    </h1>
                    <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                        Comprehensive dental care delivered to your doorstep with professional-grade equipment and experienced dentists.
                    </p>
                </div>
            </section>

            {/* Service Tabs */}
            <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-40 backdrop-blur-md bg-white/95">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
                        {services.map((service) => (
                            <button
                                key={service.id}
                                onClick={() => {
                                    setActiveService(service.id);
                                    document.getElementById(service.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${activeService === service.id
                                    ? 'bg-teal text-white shadow-lg'
                                    : 'bg-gray-light text-gray-text hover:bg-light-green hover:text-teal'
                                    }`}
                            >
                                {iconMap[service.icon]}
                                {service.title}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Details */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            id={service.id}
                            className="scroll-mt-40"
                        >
                            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                                }`}>
                                {/* Image */}
                                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover hover:scale-105 transition-transform duration-700"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                                    </div>
                                    {/* Decorative */}
                                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent-green/10 rounded-2xl -z-10" />
                                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-teal/10 rounded-full -z-10" />
                                </div>

                                {/* Content */}
                                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                                    <div className="inline-flex items-center gap-2 text-teal text-sm font-semibold uppercase tracking-wider mb-3">
                                        {iconMap[service.icon]}
                                        Service
                                    </div>
                                    <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-dark mb-4">
                                        {service.title}
                                    </h2>
                                    <p className="text-gray-text leading-relaxed mb-6">
                                        {service.fullDescription}
                                    </p>

                                    {/* Benefits */}
                                    <div className="space-y-3 mb-8">
                                        {service.benefits.map((benefit, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <CheckCircle className="w-5 h-5 text-accent-green shrink-0" />
                                                <span className="text-sm text-dark">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA */}
                                    <a
                                        href={getWhatsAppUrl(buildServiceMessage(service.title))}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 bg-teal hover:bg-teal-dark text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                                    >
                                        Schedule This Service
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            {/* FAQs */}
                            <div className="mt-12 max-w-2xl mx-auto">
                                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-dark mb-6 text-center">
                                    Frequently Asked Questions
                                </h3>
                                <FAQAccordion faqs={service.faqs} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
