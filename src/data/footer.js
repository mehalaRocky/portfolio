import { FaGithub, FaLinkedin, FaTwitter, FaDribbble } from 'react-icons/fa';

// Consumed by FooterLinks.jsx
// navigation array: plain label strings — component calls .toLowerCase() for scroll id
// services array: plain label strings — displayed as static text
export const footerLinks = {
  navigation: [
    'Home',
    'About',
    'Skills',
    'Services',
    'Experience',
    'Projects',
    'Blog',
    'Contact',
  ],
  services: [
'Data Analysis',
'Business Intelligence',
'SQL & Database Analysis',
'GIS Mapping',
'Reporting & Visualization',
'Process Optimization',
  ],
};

// Consumed by FooterSocials.jsx
export const socialLinks = [
  { name: 'GitHub',   icon: FaGithub,   url: 'https://github.com/mehalaRocky' },
  { name: 'LinkedIn', icon: FaLinkedin, url: 'https://linkedin.com/in/mehala-ramachandran' },
  { name: 'Twitter',  icon: FaTwitter,  url: 'https://x.com/MehalaXemay5' },
  { name: 'Dribbble', icon: FaDribbble, url: 'https://dribbble.com' },
];
