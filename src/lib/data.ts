import { Service, Testimonial, TeamMember, GalleryImage } from '@/types';

// Images sourced from LoremFlickr
export const services: Service[] = [
    {
        id: 'dental-consultation',
        title: 'Dental Consultation',
        shortDescription: 'Comprehensive oral health assessment at your convenience.',
        fullDescription:
            'Our professional dental consultation brings the clinic to your doorstep. Our experienced dentists perform thorough oral examinations, digital assessments, and provide personalized treatment plans — all in the comfort of your home or office.',
        benefits: [
            'Comprehensive oral examination',
            'Personalized treatment plan',
            'Digital health records',
            'No clinic wait times',
            'Follow-up recommendations',
        ],
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop',
        icon: 'stethoscope',
        faqs: [
            {
                question: 'What does a consultation include?',
                answer:
                    'A full mouth examination, assessment of gum health, check for cavities, bite analysis, and a personalized oral health report with recommended treatments.',
            },
            {
                question: 'How long does a consultation take?',
                answer: 'Approximately 30–45 minutes, depending on the complexity of your dental needs.',
            },
            {
                question: 'Do I need to prepare anything?',
                answer:
                    'No special preparation is needed. Just have a clean, well-lit space ready and let us know about any medications you\'re currently taking.',
            },
        ],
    },
    {
        id: 'scaling-polishing',
        title: 'Routine Cleaning (Scaling & Polishing)',
        shortDescription: 'Professional deep cleaning for a brighter, healthier smile.',
        fullDescription:
            'Our scaling and polishing service removes stubborn tartar, plaque, and surface stains that regular brushing misses. Using professional ultrasonic equipment, we restore your teeth\'s natural shine and protect against gum disease — right at your location.',
        benefits: [
            'Removes tartar & plaque buildup',
            'Prevents gum disease',
            'Fresher breath',
            'Brighter, smoother teeth',
            'Pain-free modern techniques',
        ],
        image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
        icon: 'sparkles',
        faqs: [
            {
                question: 'How long does scaling take?',
                answer:
                    'A typical scaling and polishing session takes 45–60 minutes. Some cases may require a follow-up session.',
            },
            {
                question: 'Is scaling painful?',
                answer:
                    'Most patients experience minimal discomfort. We use modern ultrasonic scalers and can apply local anesthesia if needed.',
            },
            {
                question: 'How often should I get scaling done?',
                answer:
                    'We recommend professional scaling every 6 months, but your dentist may suggest more frequent visits based on your oral health.',
            },
        ],
    },
    {
        id: 'teeth-whitening',
        title: 'Teeth Whitening',
        shortDescription: 'Achieve a dazzling white smile with professional whitening.',
        fullDescription:
            'Transform your smile with our professional teeth whitening service. We use safe, clinically-proven whitening agents that can lighten your teeth by several shades in a single session, giving you a brilliant, confident smile.',
        benefits: [
            'Visibly whiter teeth in one session',
            'Safe, clinically-proven products',
            'Long-lasting results',
            'Boosts confidence',
            'Custom treatment intensity',
        ],
        image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
        icon: 'sun',
        faqs: [
            {
                question: 'How many shades whiter can I expect?',
                answer:
                    'Results vary, but most patients see 3–8 shades of improvement in a single professional whitening session.',
            },
            {
                question: 'Does whitening damage teeth?',
                answer:
                    'No. Our professional-grade products are specially formulated to whiten safely without damaging enamel or causing sensitivity.',
            },
            {
                question: 'How long do results last?',
                answer:
                    'With proper care (avoiding excessive coffee, red wine, and tobacco), results can last 6–12 months. Touch-ups can extend the brightness.',
            },
        ],
    },
    {
        id: 'dental-fillings',
        title: 'Dental Fillings',
        shortDescription: 'Restore damaged teeth with durable, natural-looking fillings.',
        fullDescription:
            'Our dental filling service repairs cavities and restores teeth to their original shape and function. Using tooth-colored composite materials, we create seamless restorations that blend naturally with your existing teeth — all performed at your chosen location.',
        benefits: [
            'Natural, tooth-colored materials',
            'Restores tooth function',
            'Prevents further decay',
            'Durable & long-lasting',
            'Minimal discomfort',
        ],
        image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80',
        icon: 'shield',
        faqs: [
            {
                question: 'What type of filling materials do you use?',
                answer:
                    'We use composite resin (tooth-colored) fillings that match your natural tooth color for a seamless, aesthetic restoration.',
            },
            {
                question: 'How long does a filling procedure take?',
                answer:
                    'A single filling typically takes 30–45 minutes. Multiple fillings may require an extended session or follow-up visit.',
            },
            {
                question: 'Are fillings permanent?',
                answer:
                    'Composite fillings typically last 5–10 years with proper care. Regular check-ups help monitor their condition.',
            },
        ],
    },
];

export const testimonials: Testimonial[] = [
    {
        id: '1',
        name: 'Adebayo Johnson',
        role: 'Business Owner',
        quote:
            'Halo Dental made dental care so easy! They came right to my office and the scaling was painless. My teeth have never felt this clean. Highly recommended!',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    },
    {
        id: '2',
        name: 'Chioma Okafor',
        role: 'University Lecturer',
        quote:
            'I was nervous about whitening, but the Halo Dental team was so professional and gentle. The results are amazing — my smile has never looked better!',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    },
    {
        id: '3',
        name: 'Oluwaseun Adeyemi',
        role: 'Software Developer',
        quote:
            'The door-to-door convenience is unmatched. No more sitting in waiting rooms! The dentist was thorough and explained everything clearly during my consultation.',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1537511446984-935f663eb1f4?auto=format&fit=crop&w=200&q=80',
    },
    {
        id: '4',
        name: 'Fatimah Ibrahim',
        role: 'Entrepreneur',
        quote:
            'From booking to procedure, everything was seamless. The WhatsApp booking is so convenient, and the team arrived right on time. True professionals!',
        rating: 4,
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    },
    {
        id: '5',
        name: 'Emeka Nwachukwu',
        role: 'Civil Engineer',
        quote:
            'Had a cavity filled at home — I couldn\'t believe how comfortable the whole experience was. The filling looks completely natural. Thank you, Halo Dental!',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
];

export const teamMembers: TeamMember[] = [
    {
        id: '1',
        name: 'Dr. Adesola Ogundimu',
        role: 'Lead Dentist & Founder',
        bio: 'With over 12 years of experience in general and cosmetic dentistry, Dr. Ogundimu founded Halo Dental to bring quality dental care directly to homes and offices across Ibadan.',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: '2',
        name: 'Dr. Ngozi Eze',
        role: 'Cosmetic Dentist',
        bio: 'Specializing in teeth whitening and aesthetic dental procedures, Dr. Eze is passionate about crafting beautiful smiles with a gentle, patient-focused approach.',
        image: 'https://images.unsplash.com/photo-1594824476960-e78a91485ff1?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: '3',
        name: 'Dr. Ibrahim Musa',
        role: 'General Dentist',
        bio: 'Dr. Musa brings 8 years of clinical expertise in restorative dentistry. He is known for his meticulous attention to detail and calm bedside manner.',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: '4',
        name: 'Funke Adebisi',
        role: 'Dental Hygienist',
        bio: 'A certified dental hygienist with 6 years of experience, Funke ensures every patient receives thorough, comfortable cleaning treatments with personalized care.',
        image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=400&q=80',
    },
];

export const galleryImages: GalleryImage[] = [
    { id: 'g1', src: 'https://loremflickr.com/800/600/dentist,clinic?random=40', alt: 'Professional dental scaling procedure', category: 'scaling', width: 800, height: 600 },
    { id: 'g2', src: 'https://loremflickr.com/800/600/dentist,tools?random=41', alt: 'Before and after scaling results', category: 'scaling', width: 800, height: 600 },
    { id: 'g3', src: 'https://loremflickr.com/800/600/dental,chair?random=42', alt: 'Ultrasonic scaling in progress', category: 'scaling', width: 800, height: 600 },
    { id: 'g4', src: 'https://loremflickr.com/800/600/teeth,cleaning?random=43', alt: 'Patient teeth after professional cleaning', category: 'scaling', width: 800, height: 600 },
    { id: 'g5', src: 'https://loremflickr.com/800/600/smile,white?random=44', alt: 'Professional teeth whitening session', category: 'whitening', width: 800, height: 600 },
    { id: 'g6', src: 'https://loremflickr.com/800/600/teeth,whitening?random=45', alt: 'Teeth whitening before and after', category: 'whitening', width: 800, height: 600 },
    { id: 'g7', src: 'https://loremflickr.com/800/600/dental,gel?random=46', alt: 'Whitening gel application', category: 'whitening', width: 800, height: 600 },
    { id: 'g8', src: 'https://loremflickr.com/800/600/smile,happy?random=47', alt: 'Beautiful white smile result', category: 'whitening', width: 800, height: 600 },
    { id: 'g9', src: 'https://loremflickr.com/800/600/dental,filling?random=48', alt: 'Dental filling procedure', category: 'fillings', width: 800, height: 600 },
    { id: 'g10', src: 'https://loremflickr.com/800/600/dentist,work?random=49', alt: 'Composite filling application', category: 'fillings', width: 800, height: 600 },
    { id: 'g11', src: 'https://loremflickr.com/800/600/tooth,repair?random=50', alt: 'Natural-looking dental restoration', category: 'fillings', width: 800, height: 600 },
    { id: 'g12', src: 'https://loremflickr.com/800/600/dental,patient?random=51', alt: 'Before and after filling treatment', category: 'fillings', width: 800, height: 600 },
    { id: 'g13', src: 'https://loremflickr.com/800/600/doctor,talk?random=52', alt: 'Doctor consulting with patient', category: 'consultation', width: 800, height: 600 },
    { id: 'g14', src: 'https://loremflickr.com/800/600/exam,mouth?random=53', alt: 'Oral examination in progress', category: 'consultation', width: 800, height: 600 },
    { id: 'g15', src: 'https://loremflickr.com/800/600/digital,tablet?random=54', alt: 'Digital dental assessment', category: 'consultation', width: 800, height: 600 },
    { id: 'g16', src: 'https://loremflickr.com/800/600/planning,meeting?random=55', alt: 'Treatment planning session', category: 'consultation', width: 800, height: 600 },
    { id: 'g17', src: 'https://loremflickr.com/800/600/mobile,kit?random=56', alt: 'Mobile dental setup at home', category: 'setup', width: 800, height: 600 },
    { id: 'g18', src: 'https://loremflickr.com/800/600/dental,tools?random=57', alt: 'Professional dental equipment', category: 'setup', width: 800, height: 600 },
    { id: 'g19', src: 'https://loremflickr.com/800/600/home,visit?random=58', alt: 'Halo Dental home visit', category: 'setup', width: 800, height: 600 },
    { id: 'g20', src: 'https://loremflickr.com/800/600/medical,bag?random=59', alt: 'Mobile dental station organized', category: 'setup', width: 800, height: 600 },
];

export const galleryCategories = [
    { value: 'all', label: 'All' },
    { value: 'scaling', label: 'Scaling & Polishing' },
    { value: 'whitening', label: 'Teeth Whitening' },
    { value: 'fillings', label: 'Dental Fillings' },
    { value: 'consultation', label: 'Consultation' },
    { value: 'setup', label: 'Mobile Setup' },
] as const;
