import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ProfilePage } from '@/components/profile/profile-page';
import type { Metadata } from 'next';

interface PageProps {
  params: { username: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, headline')
    .eq('username', params.username)
    .single();

  if (!profile) {
    return {
      title: 'Profile Not Found - iBrag',
    };
  }

  return {
    title: `${profile.full_name} - iBrag`,
    description: profile.headline || `Check out ${profile.full_name}'s professional profile on iBrag`,
    openGraph: {
      title: profile.full_name,
      description: profile.headline || '',
    },
  };
}

export default async function UserProfilePage({ params }: PageProps) {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', params.username)
    .single();

  if (!profile) {
    notFound();
  }

  if (profile.visibility === 'private') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-4">Private Profile</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            This profile is not publicly available.
          </p>
        </div>
      </div>
    );
  }

  const [skillsData, educationData, certificationsData, milestonesData, servicesData, portfolioData, bragBoardData, testimonialsData] = await Promise.all([
    supabase.from('skills').select('*').eq('user_id', profile.user_id).order('display_order'),
    supabase.from('education').select('*').eq('user_id', profile.user_id).order('display_order'),
    supabase.from('certifications').select('*').eq('user_id', profile.user_id).order('display_order'),
    supabase.from('career_milestones').select('*').eq('user_id', profile.user_id).order('display_order'),
    supabase.from('services').select('*').eq('user_id', profile.user_id).order('display_order'),
    supabase.from('portfolio_items').select('*').eq('user_id', profile.user_id).order('display_order'),
    supabase.from('brag_board_entries').select('*').eq('user_id', profile.user_id).eq('is_public', true).order('created_at', { ascending: false }),
    supabase.from('testimonials').select('*').eq('user_id', profile.user_id).eq('is_approved', true).order('display_order'),
  ]);

  return (
    <ProfilePage
      profile={profile}
      skills={skillsData.data || []}
      education={educationData.data || []}
      certifications={certificationsData.data || []}
      milestones={milestonesData.data || []}
      services={servicesData.data || []}
      portfolio={portfolioData.data || []}
      bragBoard={bragBoardData.data || []}
      testimonials={testimonialsData.data || []}
    />
  );
}
