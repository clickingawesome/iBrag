export interface ColorPalette {
  id: string;
  name: string;
  bg: string;
  surface: string;
  border: string;
  accent: string;
  text: string;
  textSecondary: string;
}

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    bg: '#0B0F19',
    surface: '#141B2D',
    border: '#1E293B',
    accent: '#D4A843',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
  },
  {
    id: 'clean-slate',
    name: 'Clean Slate',
    bg: '#FAFAFA',
    surface: '#FFFFFF',
    border: '#E5E7EB',
    accent: '#059669',
    text: '#111827',
    textSecondary: '#6B7280',
  },
  {
    id: 'deep-ocean',
    name: 'Deep Ocean',
    bg: '#0C1222',
    surface: '#162032',
    border: '#1E3A5F',
    accent: '#22D3EE',
    text: '#E2E8F0',
    textSecondary: '#64748B',
  },
  {
    id: 'warm-earth',
    name: 'Warm Earth',
    bg: '#FFFBF5',
    surface: '#FFFFFF',
    border: '#E7DDD3',
    accent: '#B45309',
    text: '#1C1917',
    textSecondary: '#78716C',
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    bg: '#FFFFFF',
    surface: '#F9FAFB',
    border: '#E5E7EB',
    accent: '#18181B',
    text: '#09090B',
    textSecondary: '#71717A',
  },
];

export interface FontPairing {
  id: string;
  name: string;
  heading: string;
  body: string;
}

export const FONT_PAIRINGS: FontPairing[] = [
  { id: 'outfit-inter', name: 'Outfit + Inter', heading: 'Outfit', body: 'Inter' },
  { id: 'playfair-source', name: 'Playfair Display + Source Sans 3', heading: 'Playfair Display', body: 'Source Sans 3' },
  { id: 'space-dm', name: 'Space Grotesk + DM Sans', heading: 'Space Grotesk', body: 'DM Sans' },
  { id: 'sora-nunito', name: 'Sora + Nunito', heading: 'Sora', body: 'Nunito' },
  { id: 'cormorant-lato', name: 'Cormorant Garamond + Lato', heading: 'Cormorant Garamond', body: 'Lato' },
];

export interface ProfessionTemplate {
  id: string;
  name: string;
  icon: string;
  description: string;
  sections: string[];
  defaultWritingStyle: string;
}

export const PROFESSION_TEMPLATES: ProfessionTemplate[] = [
  {
    id: 'sales',
    name: 'Sales Professional',
    icon: '💼',
    description: 'Built for closers who let results do the talking',
    sections: ['hero', 'stats', 'skills', 'certifications', 'testimonials', 'brag_board', 'contact'],
    defaultWritingStyle: 'the_closer',
  },
  {
    id: 'marketing',
    name: 'Marketing Professional',
    icon: '📊',
    description: 'Showcase campaigns, metrics, and creative impact',
    sections: ['hero', 'about', 'skills', 'portfolio', 'certifications', 'education', 'testimonials', 'contact'],
    defaultWritingStyle: 'the_proof',
  },
  {
    id: 'freelancer',
    name: 'Freelancer / Consultant',
    icon: '🎯',
    description: 'Your expertise, your rates, your reputation',
    sections: ['hero', 'services', 'portfolio', 'testimonials', 'stats', 'skills', 'contact'],
    defaultWritingStyle: 'the_hustler',
  },
  {
    id: 'home-services',
    name: 'Home Services',
    icon: '🔧',
    description: 'For contractors, electricians, plumbers, and more',
    sections: ['hero', 'services', 'certifications', 'testimonials', 'stats', 'portfolio', 'contact'],
    defaultWritingStyle: 'the_proof',
  },
  {
    id: 'business-owner',
    name: 'Business Owner',
    icon: '🏢',
    description: 'Tell your company story and showcase results',
    sections: ['hero', 'about', 'services', 'stats', 'portfolio', 'testimonials', 'contact'],
    defaultWritingStyle: 'the_closer',
  },
  {
    id: 'executive',
    name: 'Executive / Leadership',
    icon: '👔',
    description: 'Leadership experience, strategic impact, authority',
    sections: ['hero', 'about', 'stats', 'skills', 'education', 'brag_board', 'contact'],
    defaultWritingStyle: 'the_strategist',
  },
  {
    id: 'student',
    name: 'Student / Recent Grad',
    icon: '🎓',
    description: 'Projects, coursework, and your career launch',
    sections: ['hero', 'about', 'education', 'skills', 'portfolio', 'brag_board', 'contact'],
    defaultWritingStyle: 'the_storyteller',
  },
  {
    id: 'tech',
    name: 'Tech / Developer',
    icon: '💻',
    description: 'Code, projects, and technical expertise',
    sections: ['hero', 'about', 'skills', 'portfolio', 'certifications', 'education', 'brag_board', 'contact'],
    defaultWritingStyle: 'the_builder',
  },
  {
    id: 'creative',
    name: 'Creative Professional',
    icon: '🎨',
    description: 'Your work deserves a stunning showcase',
    sections: ['hero', 'portfolio', 'about', 'skills', 'testimonials', 'brag_board', 'contact'],
    defaultWritingStyle: 'the_storyteller',
  },
  {
    id: 'real-estate',
    name: 'Real Estate Agent',
    icon: '🏠',
    description: 'Listings, sales stats, and client testimonials',
    sections: ['hero', 'stats', 'testimonials', 'certifications', 'services', 'contact'],
    defaultWritingStyle: 'the_closer',
  },
  {
    id: 'healthcare',
    name: 'Healthcare Professional',
    icon: '⚕️',
    description: 'Credentials, specialties, and patient trust',
    sections: ['hero', 'about', 'certifications', 'education', 'skills', 'contact'],
    defaultWritingStyle: 'the_credentialed',
  },
  {
    id: 'fitness',
    name: 'Fitness / Wellness',
    icon: '💪',
    description: 'Transform lives. Show your results.',
    sections: ['hero', 'about', 'certifications', 'services', 'testimonials', 'contact'],
    defaultWritingStyle: 'the_hustler',
  },
  {
    id: 'custom',
    name: 'Custom',
    icon: '⚙️',
    description: 'Build your page exactly how you want it',
    sections: ['hero', 'about', 'skills', 'contact'],
    defaultWritingStyle: 'clean',
  },
];

export interface WritingStyle {
  id: string;
  label: string;
  emoji: string;
  description: string;
}

export const WRITING_STYLES: WritingStyle[] = [
  {
    id: 'clean',
    label: 'Just Clean It Up',
    emoji: '✨',
    description: 'Fix grammar, tighten sentences. No personality change.',
  },
  {
    id: 'the_closer',
    label: 'The Closer',
    emoji: '🎯',
    description: 'Bold, direct, numbers-first. For people who let results do the talking.',
  },
  {
    id: 'the_strategist',
    label: 'The Strategist',
    emoji: '📋',
    description: 'Polished and authoritative. Structured, executive-ready language.',
  },
  {
    id: 'the_builder',
    label: 'The Builder',
    emoji: '🔨',
    description: 'Clear, no-BS, technical but accessible. Show what you shipped.',
  },
  {
    id: 'the_storyteller',
    label: 'The Storyteller',
    emoji: '📖',
    description: 'Warm and human. Connect your wins to the people you helped.',
  },
  {
    id: 'the_proof',
    label: 'The Proof',
    emoji: '📊',
    description: 'Data-driven, metric-heavy. Every claim backed by a number.',
  },
  {
    id: 'the_credentialed',
    label: 'The Credentialed',
    emoji: '🎓',
    description: 'Formal, credential-forward. For fields where trust is everything.',
  },
  {
    id: 'the_hustler',
    label: 'The Hustler',
    emoji: '🔥',
    description: 'High-energy, authentic, action-packed. Built from zero? Own it.',
  },
  {
    id: 'the_mentor',
    label: 'The Mentor',
    emoji: '🧭',
    description: 'Purpose-driven, inspiring. Connect your career to your mission.',
  },
];

export const SECTION_LABELS: Record<string, string> = {
  hero: 'Hero Section',
  stats: 'Career Stats',
  about: 'About Me',
  skills: 'Skills',
  education: 'Education',
  certifications: 'Certifications',
  portfolio: 'Portfolio',
  services: 'Services',
  brag_board: 'Brag Board',
  testimonials: 'Testimonials',
  contact: 'Contact',
};
