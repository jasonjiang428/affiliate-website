import { useEffect, useState } from 'react';
import { supabase, type Post } from '@/lib/supabase';
import { Header, type PageId } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { HomePage } from '@/pages/HomePage';
import { PostPage } from '@/pages/PostPage';
import { StaticPage } from '@/pages/StaticPage';
import { ContactPage } from '@/pages/ContactPage';
import { Loader2 } from 'lucide-react';

function App() {
  const [page, setPage] = useState<PageId>('home');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('posts')
      .select('*')
      .order('published_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) {
          setError('内容加载失败，请稍后刷新重试。');
        } else if (data) {
          setPosts(data);
        }
        setLoading(false);
      });
  }, []);

  const navigate = (p: PageId) => {
    setPage(p);
    if (p !== 'post') setActiveSlug(null);
    window.scrollTo({ top: 0 });
  };

  const openPost = (slug: string) => {
    setActiveSlug(slug);
    setPage('post');
    window.scrollTo({ top: 0 });
  };

  const activePost = posts.find((p) => p.slug === activeSlug) ?? null;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      <Header page={page} onNavigate={navigate} />

      <main className="flex-1">
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="animate-spin text-emerald-700" size={32} />
          </div>
        ) : error ? (
          <div className="max-w-2xl mx-auto px-4 py-32 text-center text-stone-600">{error}</div>
        ) : page === 'home' ? (
          <HomePage posts={posts} onOpenPost={openPost} />
        ) : page === 'post' && activePost ? (
          <PostPage post={activePost} onBack={() => navigate('home')} />
        ) : page === 'post' ? (
          <div className="max-w-2xl mx-auto px-4 py-32 text-center text-stone-600">
            文章不存在或已被移除。
          </div>
        ) : page === 'contact' ? (
          <ContactPage />
        ) : (
          <StaticPage page={page} />
        )}
      </main>

      <Footer onNavigate={navigate} />
      {page === 'home' && <AffiliateDisclosure />}
    </div>
  );
}

export default App;
