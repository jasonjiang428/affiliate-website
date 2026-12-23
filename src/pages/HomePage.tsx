import { Star, Clock, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import type { Post } from '@/lib/supabase';

interface HomePageProps {
  posts: Post[];
  onOpenPost: (slug: string) => void;
}

function PostCard({ post, onOpenPost }: { post: Post; onOpenPost: (slug: string) => void }) {
  return (
    <button
      onClick={() => onOpenPost(post.slug)}
      className="group text-left bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-950/5 transition-all duration-200 flex flex-col"
    >
      <div className="aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={post.cover_image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span className="uppercase tracking-wide text-brand-700 font-semibold">{post.category}</span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {post.read_minutes} min read
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold text-stone-900 leading-snug group-hover:text-brand-700 transition-colors">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-stone-500 leading-relaxed line-clamp-2 flex-1">{post.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          Read the review{' '}
          <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </button>
  );
}

export function HomePage({ posts, onOpenPost }: HomePageProps) {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.id !== featured?.id);

  if (!featured) return null;

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-950 text-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <p className="flex items-center gap-2 text-brand-300 text-sm font-medium">
            <Sparkles size={16} /> Only the products we've actually lived with
          </p>
          <h1 className="mt-5 font-display text-4xl sm:text-6xl font-semibold leading-[1.1] max-w-2xl">
            A better day at home starts with <em className="text-brand-300">better basics.</em>
          </h1>
          <p className="mt-6 text-stone-300 max-w-xl leading-relaxed">
            We buy, use and live with kitchen, cleaning and organization essentials — then write the
            honest reviews we wish we'd had before spending a cent.
          </p>
          <button
            onClick={() => onOpenPost(featured.slug)}
            className="mt-9 inline-flex items-center gap-2 bg-brand-600 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-brand-500 transition-colors"
          >
            Read our latest review <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Featured article */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <button
          onClick={() => onOpenPost(featured.slug)}
          className="group w-full text-left bg-white rounded-3xl border border-stone-200 shadow-xl shadow-brand-950/5 overflow-hidden grid md:grid-cols-2 hover:border-brand-300 transition-colors"
        >
          <div className="aspect-[16/10] md:aspect-auto overflow-hidden">
            <img
              src={featured.cover_image}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700 bg-brand-100 px-3 py-1 rounded-full w-fit">
              <Sparkles size={12} /> Featured
            </span>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-stone-900 leading-snug group-hover:text-brand-700 transition-colors">
              {featured.title}
            </h2>
            <p className="mt-4 text-stone-500 text-sm sm:text-base leading-relaxed line-clamp-3">
              {featured.summary}
            </p>
            <span className="mt-6 inline-flex items-center gap-1 text-brand-700 font-semibold">
              Read the review{' '}
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </button>
      </section>

      {/* Article list */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-semibold text-stone-900">All Reviews</h2>
          <p className="mt-2 text-sm text-stone-500">Every guide written after two weeks of real use</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <PostCard key={post.id} post={post} onOpenPost={onOpenPost} />
          ))}
        </div>
      </section>

      {/* Trust section */}
      <section className="bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-3 gap-10 text-center">
          {[
            { num: '14 days', label: 'Minimum testing', desc: 'Every pick is lived with, not unboxed' },
            { num: '$0 extra', label: 'Never costs more', desc: 'Affiliate links never change your price' },
            { num: 'Weekly', label: 'New guides', desc: 'One deep-dive review every week' },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-display text-4xl font-semibold text-brand-700">{item.num}</p>
              <p className="mt-2 font-semibold text-stone-900">{item.label}</p>
              <p className="mt-1 text-sm text-stone-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
