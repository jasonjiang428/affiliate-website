import { useEffect, useState } from 'react';
import { supabase, type Post, type Product } from '@/lib/supabase';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { ArrowLeft, Clock, Star, ExternalLink, ThumbsUp } from 'lucide-react';

interface PostPageProps {
  post: Post;
  onBack: () => void;
}

export function PostPage({ post, onBack }: PostPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    supabase
      .from('products')
      .select('*')
      .eq('post_id', post.id)
      .order('position', { ascending: true })
      .then(({ data }) => {
        setProducts(data ?? []);
        setLoading(false);
      });
  }, [post.id]);

  return (
    <article className="pb-8">
      {/* Cover */}
      <div className="relative h-72 sm:h-96">
        <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/40 to-brand-950/10" />
        <div className="absolute inset-0 max-w-3xl mx-auto px-4 sm:px-6 flex flex-col justify-end pb-10">
          <div className="flex items-center gap-3 text-xs text-stone-200">
            <span className="uppercase tracking-wide bg-brand-600 text-white px-2.5 py-1 rounded-full font-semibold">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {post.read_minutes} min read
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-white leading-tight max-w-2xl">
            {post.title}
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <button
          onClick={onBack}
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-brand-700 transition-colors"
        >
          <ArrowLeft size={15} /> Back to all reviews
        </button>

        <div className="mt-8 space-y-6 font-display text-lg text-stone-700 leading-[1.9]">
          {post.content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Recommended products */}
        <section className="mt-14">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-stone-900">
            <ThumbsUp size={22} className="text-brand-600" /> What we recommend
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Links below are affiliate links — buying through them never costs you extra.
          </p>

          {loading ? (
            <div className="mt-6 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-28 bg-stone-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 flex gap-4 items-start hover:border-brand-300 hover:shadow-md transition-all"
                >
                  <img
                    src={p.image_url}
                    alt={p.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover flex-shrink-0 bg-stone-100"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-semibold text-stone-900">{p.name}</h3>
                      <span className="flex items-center gap-0.5 text-sm text-brand-600 flex-shrink-0">
                        <Star size={14} fill="currentColor" /> {p.rating}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-stone-500 leading-relaxed">{p.description}</p>
                    <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
                      <span className="text-sm font-semibold text-brand-700">{p.price_range}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-400 cursor-default">
                        <ExternalLink size={14} /> Check price
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-stone-500 bg-brand-50 rounded-lg px-3 py-2 border border-brand-100">
                      <span className="font-semibold">Why we picked it:</span> {p.affiliate_note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="mt-10">
          <AffiliateDisclosure />
        </div>
      </div>
    </article>
  );
}
