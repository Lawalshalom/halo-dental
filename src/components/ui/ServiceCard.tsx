'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Service } from '@/types';
import { getWhatsAppUrl } from '@/lib/constants';
import { buildServiceMessage } from '@/services/mockApi';

interface ServiceCardProps {
    service: Service;
    index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
    const whatsappUrl = getWhatsAppUrl(buildServiceMessage(service.title));

    return (
        <div
            className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up stagger-${index + 1}`}
            style={{ opacity: 0, animationFillMode: 'forwards', animationDelay: `${index * 0.15}s` }}
        >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Hover Overlay CTA */}
                <div className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-accent-green text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-accent-green-dark transition-colors shadow-lg"
                    >
                        Schedule This Service
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-dark mb-2 group-hover:text-teal transition-colors">
                    {service.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed mb-4">
                    {service.shortDescription}
                </p>
                <div className="flex items-center text-teal text-sm font-semibold group-hover:gap-3 gap-1 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
        </div>
    );
}
