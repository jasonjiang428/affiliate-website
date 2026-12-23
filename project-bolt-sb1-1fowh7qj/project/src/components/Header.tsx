import { useState } from 'react';
import { Home, BookOpen, Info, Shield, FileText, Mail, Menu, X } from 'lucide-react';

export type PageId = 'home' | 'post' | 'about' | 'privacy' | 'disclosure' | 'contact';

interface HeaderProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: Info },
  { id: 'disclosure', label: 'Affiliate Disclosure', icon: FileText },
  { id: 'privacy', label: 'Privacy Policy', icon: Shield },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export function Header({ page, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const go = (p: PageId) => {
    onNavigate(p);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => go('home')}
            className="flex items-center gap-2.5 group"
            aria-label="Back to homepage"
          >
            <span className="w-9 h-9 rounded-full bg-brand-700 text-cream flex items-center justify-center group-hover:bg-brand-800 transition-colors">
              <Home size={17} strokeWidth={2.2} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-stone-900">
              Hearth <span className="text-brand-600 italic">&amp;</span> Home
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => go(id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  page === id
                    ? 'bg-brand-100 text-brand-800'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                }`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-stone-200 bg-cream px-4 py-3 space-y-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => go(id)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                page === id ? 'bg-brand-100 text-brand-800' : 'text-stone-600'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
