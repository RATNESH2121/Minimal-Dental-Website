import React from 'react';
import { Sparkles, Activity, Smile, Users, ShieldCheck, Clock, Award, Heart } from 'lucide-react';
import { Service, Testimonial } from './types';

export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Doctors', href: '#doctor' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'General Dentistry',
    description: 'Routine checkups, cleanings, and preventative care to keep your smile healthy year-round.',
    icon: 'Activity',
  },
  {
    id: 2,
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with professional whitening, veneers, and bonding tailored to you.',
    icon: 'Sparkles',
  },
  {
    id: 3,
    title: 'Orthodontics',
    description: 'Straighten teeth discreetly with modern clear aligners and traditional brace options.',
    icon: 'Smile',
  },
  {
    id: 4,
    title: 'Pediatric Care',
    description: 'Gentle, fun, and specialized dental care designed specifically for children and teens.',
    icon: 'Users',
  },
];

export const FEATURES = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary-600" />,
    title: 'Advanced Technology',
    desc: 'State-of-the-art digital X-rays and 3D imaging.',
  },
  {
    icon: <Clock className="w-6 h-6 text-primary-600" />,
    title: 'Flexible Hours',
    desc: 'Evening and weekend appointments available.',
  },
  {
    icon: <Award className="w-6 h-6 text-primary-600" />,
    title: 'Top Rated Team',
    desc: 'Consistently voted best dental clinic in the city.',
  },
  {
    icon: <Heart className="w-6 h-6 text-primary-600" />,
    title: 'Compassionate Care',
    desc: 'Anxiety-free dentistry with sedation options.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Emily Roberts',
    role: 'Patient',
    comment: 'The most comfortable dental experience I have ever had. Dr. Bennett is incredibly gentle and explains everything.',
    rating: 5,
    image: 'https://picsum.photos/seed/face1/100/100',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Patient',
    comment: 'I did the teeth whitening procedure and the results are stunning. Highly recommend Lumina for cosmetic work!',
    rating: 5,
    image: 'https://picsum.photos/seed/face2/100/100',
  },
  {
    id: 3,
    name: 'Sarah Johnson',
    role: 'Mother of two',
    comment: 'My kids actually look forward to going to the dentist now. The pediatric team is simply amazing.',
    rating: 5,
    image: 'https://picsum.photos/seed/face3/100/100',
  },
];
