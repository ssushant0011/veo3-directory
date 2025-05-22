import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { Video, Github, Mail } from 'lucide-react';

const footerLinks = [
  {
    title: '关于我们',
    links: [
      { label: '公司简介', href: '#' },
      { label: '技术团队', href: '#' },
      { label: '联系我们', href: '#' },
    ],
  },
  {
    title: '法律信息',
    links: [
      { label: '使用条款', href: '#' },
      { label: '隐私政策', href: '#' },
      { label: '版权声明', href: '#' },
    ],
  },
  {
    title: '资源',
    links: [
      { label: '开发者文档', href: '#' },
      { label: '技术博客', href: '#' },
      { label: '常见问题', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <Video className="h-6 w-6 text-primary" />
              <span className="font-noto-serif font-bold text-xl">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              探索由 Google Veo3 模型生成的精彩视频内容，随时发现新奇与创意。
            </p>
            <div className="mt-6 flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Mail className="h-5 w-5" />
                <span className="sr-only">Email</span>
              </Link>
            </div>
          </div>
          
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-medium">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="mt-12 pt-6 border-t border-border/60">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Veo3 视频聚合平台. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  );
}