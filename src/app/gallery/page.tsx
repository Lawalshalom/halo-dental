import type { Metadata } from 'next';
import { Camera } from 'lucide-react';
import GalleryGrid from '@/components/sections/GalleryGrid';

export const metadata: Metadata = {
    title: 'Gallery',
    description:
        'Browse our gallery of dental procedures, before/after results, and mobile setup photos. See the quality of Halo Dental\'s work.',
};

export default function GalleryPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-white/90 text-sm">
                        <Camera className="w-4 h-4 text-accent-green" />
                        Our Work
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] text-white mb-6">
                        Gallery
                    </h1>
                    <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
                        Explore our collection of dental procedures, results, and mobile setup photos.
                    </p>
                </div>
            </section>

            {/* Gallery */}
            <section className="py-24 bg-light-teal-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <GalleryGrid />
                </div>
            </section>
        </>
    );
}
