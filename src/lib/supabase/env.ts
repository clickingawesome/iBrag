export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/** True once the Supabase project's URL and public key are set in the environment. */
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const REFERRAL_COOKIE = "ibrag_ref";
