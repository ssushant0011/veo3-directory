import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { Github, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { localesMap } from '@/i18n/routing';

type LegalLink = {
  key: string;
  href: string;
};

type LanguageLink = {
  label: string;
  href: string;
};

type FooterSection = {
  title: string;
  links: LegalLink[] | LanguageLink[];
};

const footerLinks: FooterSection[] = [
  {
    title: 'legal',
    links: [
      { key: 'terms', href: '/terms' },
      { key: 'privacy', href: '/privacy' },
      { key: 'copyright', href: '/copyright' },
    ],
  },
  {
    title: 'languages',
    links: Object.entries(localesMap).map(([locale, name]) => ({
      label: name,
      href: `/${locale}`,
    })),
  },
];

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <img src="/favicon.svg" alt="Logo" className="h-8 w-8" />
              <span className="font-noto-serif font-bold text-xl">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              {t('description')}
            </p>
            <div className="mt-6 flex space-x-4">
              <Link 
                href="https://github.com/sing1ee/veo3-directory" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link 
                href="mailto:contact@veo3.directory"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>
          
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-medium">{t(`${section.title}.title`)}</h3>
              {section.title === 'languages' ? (
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                  {(section.links as LanguageLink[]).map((link) => (
                    <Link 
                      key={link.label}
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <ul className="mt-4 space-y-2">
                  {(section.links as LegalLink[]).map((link) => (
                    <li key={link.key}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {t(`${section.title}.${link.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-12 pt-6 border-t border-border/60">
          <p className="text-sm text-muted-foreground text-center">
            {t('copyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  );
}