'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ } from '@/types';

interface FAQAccordionProps {
    faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="space-y-3">
            {faqs.map((faq, index) => (
                <div
                    key={index}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden transition-shadow hover:shadow-md"
                >
                    <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full flex items-center justify-between p-5 text-left"
                        aria-expanded={openIndex === index}
                    >
                        <span className="text-sm font-semibold text-dark pr-4">{faq.question}</span>
                        <ChevronDown
                            className={`w-5 h-5 text-teal shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''
                                }`}
                        />
                    </button>
                    <div
                        className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                            }`}
                    >
                        <p className="px-5 pb-5 text-sm text-gray-text leading-relaxed">{faq.answer}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
