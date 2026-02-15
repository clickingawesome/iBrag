export type UserTier = 'free' | 'pro' | 'premium';
export type UserRole = 'user' | 'admin' | 'superadmin';
export type ProfileVisibility = 'public' | 'invite_only' | 'private';
export type SkillProficiency = 'learning' | 'proficient' | 'expert' | 'master';
export type DisplayMode = 'bar' | 'card';

export interface Profile {
  id: string;
  user_id: string;
  username: string;
  full_name: string;
  headline: string | null;
  bio: string | null;
  headshot_url: string | null;
  location: string | null;
  public_email: string | null;
  public_phone: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;
  website_url: string | null;
  profession_type: string | null;
  color_palette: string;
  font_pairing: string;
  custom_accent_color: string | null;
  section_order: string[];
  show_stats: boolean;
  show_about: boolean;
  show_skills: boolean;
  show_education: boolean;
  show_certifications: boolean;
  show_portfolio: boolean;
  show_services: boolean;
  show_brag_board: boolean;
  show_testimonials: boolean;
  show_contact: boolean;
  skill_display_mode: DisplayMode;
  visibility: ProfileVisibility;
  invite_code: string | null;
  tier: UserTier;
  role: UserRole;
  cta_primary_text: string;
  cta_secondary_text: string;
  cta_primary_url: string | null;
  cta_secondary_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  name: string;
  proficiency: SkillProficiency;
  years_experience: number | null;
  category: string | null;
  evidence_url: string | null;
  narrative: string | null;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface Education {
  id: string;
  user_id: string;
  institution: string;
  degree_type: string;
  field_of_study: string;
  year_started: number | null;
  year_completed: number | null;
  honors: string | null;
  gpa: string | null;
  key_coursework: string[];
  activities: string | null;
  thesis_capstone: string | null;
  narrative: string | null;
  is_braggadocious: boolean;
  display_order: number;
  logo_url: string | null;
  created_at: string;
}

export interface Certification {
  id: string;
  user_id: string;
  name: string;
  issuing_organization: string;
  date_earned: string | null;
  expiration_date: string | null;
  renewal_requirements: string | null;
  credential_id: string | null;
  verification_url: string | null;
  industry_category: string | null;
  relevance_tags: string[];
  is_braggadocious: boolean;
  display_order: number;
  logo_url: string | null;
  created_at: string;
}

export interface CareerMilestone {
  id: string;
  user_id: string;
  type: string;
  label: string;
  value: string;
  icon: string | null;
  display_order: number;
  created_at: string;
}

export interface BragBoardEntry {
  id: string;
  user_id: string;
  title: string;
  content: string;
  entry_type: string;
  tags: string[];
  is_public: boolean;
  is_pinned: boolean;
  is_braggadocious: boolean;
  created_at: string;
  updated_at: string;
}

export interface BragJournalEntry {
  id: string;
  user_id: string;
  content: string;
  mood: string | null;
  tags: string[];
  entry_date: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  user_id: string;
  author_name: string;
  author_title: string | null;
  author_company: string | null;
  author_photo_url: string | null;
  content: string;
  rating: number;
  is_approved: boolean;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface TestimonialRequest {
  id: string;
  user_id: string;
  recipient_name: string;
  recipient_email: string | null;
  custom_message: string | null;
  skill_tags: string[];
  unique_token: string;
  status: 'pending' | 'completed' | 'expired';
  created_at: string;
}

export interface PortfolioItem {
  id: string;
  user_id: string;
  title: string;
  description: string;
  cover_image_url: string | null;
  project_url: string | null;
  category: string | null;
  tags: string[];
  display_order: number;
  created_at: string;
}

export interface Service {
  id: string;
  user_id: string;
  name: string;
  description: string;
  icon: string | null;
  price_range: string | null;
  is_featured: boolean;
  display_order: number;
  created_at: string;
}

export interface BragWriterUsage {
  id: string;
  user_id: string;
  content_type: string;
  original_text: string;
  rewritten_text: string;
  style_used: string;
  created_at: string;
}
