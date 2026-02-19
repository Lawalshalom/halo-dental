'use client';

import Image from 'next/image';
import { Linkedin, Award } from 'lucide-react';
import { teamMembers } from '@/lib/data';

export default function TeamSection() {
    return (
        <section className="py-24 bg-light-teal-bg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-teal/5 blur-3xl -translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="inline-flex items-center gap-2 text-teal text-sm font-semibold uppercase tracking-wider mb-3">
                        <Award className="w-4 h-4" />
                        Our Team
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-dark mb-4">
                        Meet Our Dental Experts
                    </h2>
                    <p className="text-gray-text max-w-2xl mx-auto leading-relaxed">
                        Our team of experienced professionals is dedicated to delivering exceptional dental care at your convenience.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <div
                            key={member.id}
                            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                            style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.15}s forwards`, opacity: 0 }}
                        >
                            {/* Photo */}
                            <div className="relative h-72 overflow-hidden">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>

                            {/* Info */}
                            <div className="p-6 text-center">
                                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-dark mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-teal text-sm font-semibold mb-3">{member.role}</p>
                                <p className="text-gray-text text-sm leading-relaxed">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
