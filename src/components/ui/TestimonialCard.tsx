'use client';

import { Star } from 'lucide-react';
import Image from 'next/image';
import { Testimonial } from '@/types';

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative">
            {/* Quote decoration */}
            <div className="absolute top-4 right-6 text-6xl leading-none text-teal/10 font-serif select-none" aria-hidden="true">
                &ldquo;
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={`w-4 h-4 ${i < testimonial.rating ? 'fill-gold text-gold' : 'fill-gray-200 text-gray-200'}`}
                    />
                ))}
            </div>

            {/* Quote */}
            <p className="text-gray-text text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                    />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-dark">{testimonial.name}</h4>
                    <p className="text-xs text-gray-text">{testimonial.role}</p>
                </div>
            </div>
        </div>
    );
}
