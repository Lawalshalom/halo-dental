export interface Service {
    id: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    benefits: string[];
    image: string;
    icon: string;
    faqs: FAQ[];
}

export interface FAQ {
    question: string;
    answer: string;
}

export interface Testimonial {
    id: string;
    name: string;
    role: string;
    quote: string;
    rating: number;
    avatar: string;
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    image: string;
}

export interface GalleryImage {
    id: string;
    src: string;
    alt: string;
    category: 'scaling' | 'whitening' | 'fillings' | 'consultation' | 'setup';
    width: number;
    height: number;
}

export interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    service: string;
    message: string;
}
