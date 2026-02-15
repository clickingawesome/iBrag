import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ExternalLink, Plus, TrendingUp, Trophy, MessageSquare, CheckCircle } from 'lucide-react';

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (!profile) {
    redirect('/onboarding/profession');
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">
            Welcome back, <span className="text-gradient-accent">{profile.full_name.split(' ')[0]}</span>
          </h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Ready to add some wins to your profile?
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp size={20} style={{ color: 'var(--color-accent)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Page Views
              </p>
            </div>
            <p className="text-3xl font-black" style={{ color: 'var(--color-text)' }}>
              0
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              This month
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Trophy size={20} style={{ color: 'var(--color-accent)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Brag Points
              </p>
            </div>
            <p className="text-3xl font-black" style={{ color: 'var(--color-text)' }}>
              0
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              Lifetime
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare size={20} style={{ color: 'var(--color-accent)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Testimonials
              </p>
            </div>
            <p className="text-3xl font-black" style={{ color: 'var(--color-text)' }}>
              0
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              Pending approval
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle size={20} style={{ color: 'var(--color-accent)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                Profile Complete
              </p>
            </div>
            <p className="text-3xl font-black" style={{ color: 'var(--color-text)' }}>
              15%
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
              Keep going!
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              Quick Actions
            </h2>
            <div className="space-y-3">
              <Button
                className="w-full justify-start bg-[var(--color-accent)] text-white hover:opacity-90"
                size="lg"
              >
                <Plus className="mr-2" size={20} />
                Add a Win to Brag Board
              </Button>
              <Button
                className="w-full justify-start border-[var(--color-accent)] text-[var(--color-accent)]"
                variant="outline"
                size="lg"
              >
                <MessageSquare className="mr-2" size={20} />
                Request a Testimonial
              </Button>
              <Link href={`/${profile.username}`} target="_blank">
                <Button className="w-full justify-start" variant="outline" size="lg">
                  <ExternalLink className="mr-2" size={20} />
                  View My Public Page
                </Button>
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
              Complete Your Profile
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full border-2"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Add your bio
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full border-2"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Upload a headshot
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full border-2"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Add your first skill
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full border-2"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                  Add social links
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>
            Recent Brag Board Entries
          </h2>
          <p className="text-center py-8" style={{ color: 'var(--color-text-secondary)' }}>
            No entries yet. Start bragging!
          </p>
        </div>
      </div>
    </div>
  );
}
