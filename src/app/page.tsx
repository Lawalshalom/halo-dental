'use client';

import dynamic from 'next/dynamic';
import HeroSection from '@/components/sections/HeroSection';
import ServicesOverview from '@/components/sections/ServicesOverview';
import TestimonialsSection from '@/components/sections/TestimonialsSection';

const ServiceAreaMap = dynamic(() => import('@/components/sections/ServiceAreaMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] gradient-teal-dark flex items-center justify-center">
      <div className="text-white/60 text-sm">Loading map...</div>
    </div>
  ),
});

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Stats Bar */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Happy Patients' },
              { number: '4', label: 'Expert Dentists' },
              { number: '8+', label: 'Areas Covered' },
              { number: '98%', label: 'Satisfaction Rate' },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-teal group-hover:text-teal-dark transition-colors">
                  {stat.number}
                </div>
                <div className="text-gray-text text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesOverview />
      <TestimonialsSection />
      <ServiceAreaMap />
    </>
  );
}
