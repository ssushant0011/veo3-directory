export const siteConfig = {
  name: 'Veo 3 Directory',
  url: 'https://veo3.directory',
  
  ogImage: {
    veo3: '/og-image.png',
  },
  favicon: '/favicon.ico',
  links: {
    github: 'https://github.com/sing1ee/veo3-directory',
  },
} as const;

export type SiteConfig = typeof siteConfig; 