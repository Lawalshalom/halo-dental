'use client';

import { Star } from 'lucide-react';
import { testimonials } from '@/lib/data';
import TestimonialCard from '@/components/ui/TestimonialCard';

export default function TestimonialsSection() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-light-green/50 blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-gold text-sm font-semibold uppercase tracking-wider mb-3">
                        <Star className="w-4 h-4 fill-gold" />
                        Testimonials
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-dark mb-4">
                        What Our Patients Say
                    </h2>
                    <p className="text-gray-text max-w-2xl mx-auto leading-relaxed">
                        Join hundreds of satisfied patients who trust Halo Dental for their dental care needs.
                    </p>
                </div>

                {/* Testimonial Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.slice(0, 3).map((testimonial) => (
                        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                    ))}
                </div>

                {/* More testimonials row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
                    {testimonials.slice(3, 5).map((testimonial) => (
                        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
}
