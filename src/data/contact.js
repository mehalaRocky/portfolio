import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaDribbble } from 'react-icons/fa';

// ── Contact info cards ─────────────────────────────────────────
export const contactInfo = [
  {
    id: 1,
    title: 'Email',
    value: 'mehalaramachandran.66@gmail.com ',
    icon: Mail,
    link: 'mailto:mehalaramachandran.66@gmail.com ',
    description: 'Best way to reach me',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Phone',
    value: '+91 78716 05051',
    icon: Phone,
    link: 'tel:+15550000000',
    description: 'Mon – Fri, 9am – 6pm PST',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    id: 3,
    title: 'Location',
    value: '348, Kamarajar Rd, Andal Nagar, ',
    icon: MapPin,
    link: null,
    description: 'Lakshmipuram, Uppilipalayam, Coimbatore, Tamil Nadu 641015',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 4,
    title: 'Availability',
    value: 'Open to Projects',
    icon: Clock,
    link: null,
    description: 'Response within 24 hours',
    gradient: 'from-emerald-400 to-teal-500',
  },
];

// ── Social links ───────────────────────────────────────────────
export const socialLinks = [
  {
    name: 'GitHub',
    icon: FaGithub,
    url: 'https://github.com/mehalaRocky',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    url: 'https://linkedin.com/in/mehala-ramachandran',
  },
  {
    name: 'Twitter',
    icon: FaTwitter,
    url: 'https://x.com/MehalaXemay5',
  },
  {
    name: 'Dribbble',
    icon: FaDribbble,
    url: 'https://dribbble.com',
  },
];

// ── Form fields config ─────────────────────────────────────────
export const formFields = [
  {
    id: 'name',
    name: 'name',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Your full name',
    required: true,
  },
  {
    id: 'email',
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'your@email.com',
    required: true,
  },
  {
    id: 'subject',
    name: 'subject',
    label: 'Subject',
    type: 'text',
    placeholder: 'What is this about?',
    required: true,
  },
  {
    id: 'message',
    name: 'message',
    label: 'Message',
    type: 'textarea',
    placeholder: 'Tell me about your project...',
    required: true,
    rows: 6,
  },
];
