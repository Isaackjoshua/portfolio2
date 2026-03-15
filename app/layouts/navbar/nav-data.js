import config from '~/config.json';

export const navLinks = [
  {
    label: 'Projects',
    pathname: '/#project-1',
  },
  {
    label: 'About',
    pathname: '/#details',
  },
  {
    label: 'Contact',
    pathname: '/contact',
  },
];

export const socialLinks = [
  {
    label: 'LinkedIn',
    url: config.linkedin,
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    url: config.github,
    icon: 'github',
  },
  {
    label: 'WhatsApp',
    url: `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`,
    icon: 'whatsapp',
  },
];
