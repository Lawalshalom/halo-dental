'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages, galleryCategories } from '@/lib/data';
import type { GalleryImage } from '@/types';

export default function GalleryGrid() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const filteredImages = selectedCategory === 'all'
        ? galleryImages
        : galleryImages.filter((img) => img.category === selectedCategory);

    const openLightbox = (image: GalleryImage, index: number) => {
        setLightboxImage(image);
        setLightboxIndex(index);
    };

    const closeLightbox = () => setLightboxImage(null);

    const navigateLightbox = (direction: 'prev' | 'next') => {
        const newIndex = direction === 'next'
            ? (lightboxIndex + 1) % filteredImages.length
            : (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
        setLightboxIndex(newIndex);
        setLightboxImage(filteredImages[newIndex]);
    };

    return (
        <>
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {galleryCategories.map((cat) => (
                    <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${selectedCategory === cat.value
                                ? 'bg-teal text-white shadow-lg'
                                : 'bg-white text-gray-text hover:bg-light-green hover:text-teal border border-gray-200'
                            }`}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredImages.map((image, index) => (
                    <div
                        key={image.id}
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        onClick={() => openLightbox(image, index)}
                        role="button"
                        tabIndex={0}
                        aria-label={`View ${image.alt}`}
                        onKeyDown={(e) => e.key === 'Enter' && openLightbox(image, index)}
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-teal/80 to-teal-dark/80 flex items-center justify-center">
                            <Camera className="w-8 h-8 text-white/30" />
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <div className="glass px-4 py-2 rounded-full text-white text-xs font-semibold">
                                View Image
                            </div>
                        </div>
                        <p className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-lg px-2 py-1 text-center truncate">
                            {image.alt}
                        </p>
                    </div>
                ))}
            </div>

            {/* Lightbox */}
            {lightboxImage && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                    onClick={closeLightbox}
                    role="dialog"
                    aria-label="Image lightbox"
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2"
                        aria-label="Close lightbox"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
                        className="absolute left-4 text-white/80 hover:text-white z-10 p-2"
                        aria-label="Previous image"
                    >
                        <ChevronLeft className="w-8 h-8" />
                    </button>

                    <div
                        className="max-w-4xl max-h-[80vh] relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-gradient-to-br from-teal to-teal-dark rounded-2xl overflow-hidden aspect-video flex items-center justify-center min-w-[300px] min-h-[300px]">
                            <div className="text-center text-white p-8">
                                <Camera className="w-16 h-16 mx-auto mb-4 text-white/40" />
                                <p className="text-lg font-medium">{lightboxImage.alt}</p>
                                <p className="text-sm text-white/60 mt-2 capitalize">{lightboxImage.category}</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
                        className="absolute right-4 text-white/80 hover:text-white z-10 p-2"
                        aria-label="Next image"
                    >
                        <ChevronRight className="w-8 h-8" />
                    </button>

                    {/* Counter */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
                        {lightboxIndex + 1} / {filteredImages.length}
                    </div>
                </div>
            )}
        </>
    );
}
