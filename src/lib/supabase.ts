import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export interface Post {
  id: string;
  slug: string;
  title: string;
  summary: string;
  cover_image: string;
  category: string;
  read_minutes: number;
  content: string;
  featured: boolean;
  published_at: string;
}

export interface Product {
  id: string;
  post_id: string;
  name: string;
  image_url: string;
  description: string;
  price_range: string;
  rating: number;
  affiliate_note: string;
  position: number;
}
