import type { PageId } from '@/components/Header';

interface StaticPageProps {
  page: PageId;
}

const CONTENT: Record<
  Exclude<PageId, 'home' | 'post' | 'contact'>,
  { title: string; updated?: string; sections: { heading: string; body: string[] }[] }
> = {
  about: {
    title: 'About Us',
    sections: [
      {
        heading: 'Who we are',
        body: [
          'Hearth & Home is an independent review site for everyday household products — kitchen tools, cleaning gear and organization essentials. We believe a better home doesn\'t come from spending more money. It comes from spending it a little more carefully.',
          'We are a small team of people who care genuinely (perhaps too much) about the objects we use every day. We compare, we buy, and we live with every product long enough to have a real opinion before we write a word about it.',
        ],
      },
      {
        heading: 'How we review',
        body: [
          'Every guide goes through the same three stages: we start from real problems readers tell us about, we buy and use the candidate products ourselves, and only then do we write up our findings — including the ones the manufacturer would rather we skipped.',
          'We don\'t accept paid placements or "sponsored opinions," and commission rates never influence which product comes out on top. If something isn\'t worth buying, we say exactly that.',
        ],
      },
      {
        heading: 'How we make money',
        body: [
          'Hearth & Home is funded through affiliate links. When you click through to a retailer and complete a purchase, the retailer pays us a small commission.',
          'This costs you nothing — the price you pay is identical either way. That income covers the products we buy for testing and the time it takes to write honestly, and it is the only way we make money from this site.',
        ],
      },
    ],
  },
  disclosure: {
    title: 'Affiliate Disclosure',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'What affiliate links are',
        body: [
          'Some links on this site that point to online retailers are affiliate links. If you click one and make a purchase, we may receive a commission from the retailer.',
        ],
      },
      {
        heading: 'What this means for you',
        body: [
          'Buying through an affiliate link costs you nothing extra. The price is exactly the same as if you had found the product yourself.',
          'The commission is paid by the retailer out of its own margin. It never changes what you pay.',
        ],
      },
      {
        heading: 'Our editorial promise',
        body: [
          'Commissions never determine our recommendations. Every "why we picked it" note comes from genuine, hands-on experience, and the drawbacks are included alongside the strengths.',
          'We only place affiliate links on products we would recommend to a friend with no link attached at all.',
        ],
      },
      {
        heading: 'Programs we participate in',
        body: [
          'As a participant in affiliate programs including the Amazon Services LLC Associates Program, we earn from qualifying purchases made through links on this site. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.',
          'This site is not part of, or endorsed by, any of these platforms. Per program requirements, this disclosure appears on every page where affiliate links appear.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'What we collect',
        body: [
          'When you use the contact form, we collect what you choose to tell us: your name, email address and message. We use it for one purpose only — replying to you.',
          'This site requires no account, and we collect no other personal information.',
        ],
      },
      {
        heading: 'Cookies and third-party services',
        body: [
          'Retailers and affiliate networks may set cookies when you follow an affiliate link, so that purchases can be attributed. Those cookies are governed by the retailer\'s own privacy policy, not ours.',
          'We do not sell, rent or share your personal information with anyone.',
        ],
      },
      {
        heading: 'Storage and security',
        body: [
          'Messages are stored in an access-controlled cloud database. Only site administrators can read them, and all traffic is encrypted in transit.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can ask us to show you or delete any message you have sent, at any time, by emailing hello@hearthandhome.review. We will act on every request promptly.',
        ],
      },
    ],
  },
};

export function StaticPage({ page }: StaticPageProps) {
  const content = CONTENT[page as Exclude<PageId, 'home' | 'post' | 'contact'>];
  if (!content) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-4xl font-semibold text-stone-900">{content.title}</h1>
      {content.updated && <p className="mt-3 text-sm text-stone-400">{content.updated}</p>}

      <div className="mt-10 space-y-10">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl font-semibold text-stone-900">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-stone-600 leading-[1.9]">
              {section.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
