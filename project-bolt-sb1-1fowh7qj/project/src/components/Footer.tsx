import { Home, Info, Shield, FileText, Mail } from 'lucide-react';
import type { PageId } from '@/components/Header';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-brand-950 text-stone-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-brand-600 text-cream flex items-center justify-center">
              <Home size={15} />
            </span>
            <span className="font-display text-lg font-semibold text-cream">
              Hearth <span className="text-brand-300 italic">&amp;</span> Home
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors flex items-center gap-1">
              <Home size={13} /> Home
            </button>
            <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors flex items-center gap-1">
              <Info size={13} /> About
            </button>
            <button onClick={() => onNavigate('disclosure')} className="hover:text-white transition-colors flex items-center gap-1">
              <FileText size={13} /> Affiliate Disclosure
            </button>
            <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors flex items-center gap-1">
              <Shield size={13} /> Privacy Policy
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors flex items-center gap-1">
              <Mail size={13} /> Contact
            </button>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-stone-400 leading-relaxed">
          <p>
            © {new Date().getFullYear()} Hearth &amp; Home. As an affiliate, we may earn commissions from
            qualifying purchases — at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
