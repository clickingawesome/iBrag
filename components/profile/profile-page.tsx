'use client';

import { ThemeProvider } from '@/components/shared/theme-provider';
import { HeroSection } from './sections/hero-section';
import { StatsSection } from './sections/stats-section';
import { AboutSection } from './sections/about-section';
import { SkillsSection } from './sections/skills-section';
import { EducationSection } from './sections/education-section';
import { CertificationsSection } from './sections/certifications-section';
import { PortfolioSection } from './sections/portfolio-section';
import { ServicesSection } from './sections/services-section';
import { BragBoardSection } from './sections/brag-board-section';
import { TestimonialsSection } from './sections/testimonials-section';
import { ContactSection } from './sections/contact-section';
import { ProfileFooter } from './sections/profile-footer';
import type {
  Profile,
  Skill,
  Education,
  Certification,
  CareerMilestone,
  Service,
  PortfolioItem,
  BragBoardEntry,
  Testimonial,
} from '@/lib/types';

interface ProfilePageProps {
  profile: Profile;
  skills: Skill[];
  education: Education[];
  certifications: Certification[];
  milestones: CareerMilestone[];
  services: Service[];
  portfolio: PortfolioItem[];
  bragBoard: BragBoardEntry[];
  testimonials: Testimonial[];
}

export function ProfilePage({
  profile,
  skills,
  education,
  certifications,
  milestones,
  services,
  portfolio,
  bragBoard,
  testimonials,
}: ProfilePageProps) {
  const sectionComponents: Record<string, JSX.Element | null> = {
    hero: <HeroSection key="hero" profile={profile} />,
    stats: profile.show_stats && milestones.length > 0 ? (
      <StatsSection key="stats" milestones={milestones} />
    ) : null,
    about: profile.show_about && profile.bio ? (
      <AboutSection key="about" bio={profile.bio} />
    ) : null,
    skills: profile.show_skills && skills.length > 0 ? (
      <SkillsSection key="skills" skills={skills} displayMode={profile.skill_display_mode} />
    ) : null,
    education: profile.show_education && education.length > 0 ? (
      <EducationSection key="education" education={education} />
    ) : null,
    certifications: profile.show_certifications && certifications.length > 0 ? (
      <CertificationsSection key="certifications" certifications={certifications} />
    ) : null,
    portfolio: profile.show_portfolio && portfolio.length > 0 ? (
      <PortfolioSection key="portfolio" portfolio={portfolio} />
    ) : null,
    services: profile.show_services && services.length > 0 ? (
      <ServicesSection key="services" services={services} />
    ) : null,
    brag_board: profile.show_brag_board && bragBoard.length > 0 ? (
      <BragBoardSection key="brag_board" entries={bragBoard} />
    ) : null,
    testimonials: profile.show_testimonials && testimonials.length > 0 ? (
      <TestimonialsSection key="testimonials" testimonials={testimonials} />
    ) : null,
    contact: profile.show_contact ? (
      <ContactSection key="contact" profile={profile} />
    ) : null,
  };

  return (
    <ThemeProvider initialPalette={profile.color_palette} customAccent={profile.custom_accent_color}>
      <div className="min-h-screen">
        {profile.section_order.map((section) => sectionComponents[section] || null)}
        <ProfileFooter tier={profile.tier} />
      </div>
    </ThemeProvider>
  );
}
