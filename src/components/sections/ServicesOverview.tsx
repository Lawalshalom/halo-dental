'use client';

import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '@/lib/data';
import ServiceCard from '@/components/ui/ServiceCard';

export default function ServicesOverview() {
    return (
        <section className="py-24 bg-light-teal-bg relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-teal text-sm font-semibold uppercase tracking-wider mb-3">
                        <CheckCircle className="w-4 h-4" />
                        What We Offer
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-dark mb-4">
                        Our Dental Services
                    </h2>
                    <p className="text-gray-text max-w-2xl mx-auto leading-relaxed">
                        From routine cleanings to cosmetic procedures, we bring comprehensive dental care right to your home or office — all with professional-grade equipment.
                    </p>
                </div>

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {services.map((service, index) => (
                        <ServiceCard key={service.id} service={service} index={index} />
                    ))}
                </div>

                {/* View All CTA */}
                <div className="text-center">
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 text-teal hover:text-teal-dark font-semibold transition-colors group"
                    >
                        View All Services
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
