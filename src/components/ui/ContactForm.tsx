'use client';

import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Send, Loader2 } from 'lucide-react';
import { ContactFormData } from '@/types';
import { services } from '@/lib/data';
import { submitInquiry, openWhatsApp, buildBookingMessage } from '@/services/mockApi';
import { useState } from 'react';

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>();

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        try {
            const result = await submitInquiry(data);
            if (result.success) {
                toast.success(result.message, {
                    position: 'top-right',
                    autoClose: 3000,
                });
                reset();
                // Redirect to WhatsApp after short delay
                setTimeout(() => {
                    openWhatsApp(buildBookingMessage(data));
                }, 1500);
            }
        } catch {
            toast.error('Something went wrong. Please try again or contact us on WhatsApp directly.', {
                position: 'top-right',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            {/* Name */}
            <div>
                <label htmlFor="name" className="block text-sm font-semibold text-dark mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                </label>
                <input
                    id="name"
                    type="text"
                    placeholder="John Adebayo"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all text-sm"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-semibold text-dark mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                </label>
                <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all text-sm"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-dark mb-1.5">
                    Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                    id="phone"
                    type="tel"
                    placeholder="+234 XXX XXX XXXX"
                    {...register('phone', { required: 'Phone number is required' })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all text-sm"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>

            {/* Service */}
            <div>
                <label htmlFor="service" className="block text-sm font-semibold text-dark mb-1.5">
                    Service Interested In <span className="text-red-500">*</span>
                </label>
                <select
                    id="service"
                    {...register('service', { required: 'Please select a service' })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all text-sm bg-white"
                >
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                        <option key={s.id} value={s.title}>
                            {s.title}
                        </option>
                    ))}
                </select>
                {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-semibold text-dark mb-1.5">
                    Message
                </label>
                <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your dental needs..."
                    {...register('message')}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all text-sm resize-none"
                />
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-teal hover:bg-teal-dark text-white py-3.5 rounded-xl font-semibold transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
                {isSubmitting ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                    </>
                ) : (
                    <>
                        <Send className="w-5 h-5" />
                        Send Inquiry
                    </>
                )}
            </button>
        </form>
    );
}
