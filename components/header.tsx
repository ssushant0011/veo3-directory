"use client";

import { useState, useEffect } from 'react';
import { Link } from '@/i18n/navigation';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { 
  Moon, 
  Sun, 
  Menu, 
  X 
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useTranslations } from 'next-intl';
import LocaleSwitcher from './locale-switcher';


export default function Header() {
  const t = useTranslations('header');
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className={`fixed w-full top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/80 backdrop-blur-md shadow-sm py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <img src="/favicon.svg" alt="Logo" className="h-8 w-8" />
          <span className="font-noto-serif font-bold text-xl">{siteConfig.name}</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-4">
          <LocaleSwitcher />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">{t("toggleTheme")}</span>
          </Button>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleMobileMenu}
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
          <div className="container mx-auto px-4 max-w-7xl py-4">
            <div className="flex justify-between items-center">
              <Link href="/" className="flex items-center space-x-2">
                <img src="/favicon.svg" alt="Logo" className="h-6 w-6" />
                <span className="font-noto-serif font-bold text-xl">{siteConfig.name}</span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMobileMenu}
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            
            <div className="mt-10 flex flex-col space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium text-muted-foreground">{t("language")}</h3>
                <LocaleSwitcher />
              </div>
              
              <div>
                <h3 className="font-medium text-muted-foreground mb-4">{t("theme")}</h3>
                <div className="flex space-x-2">
                  <Button
                    variant={theme === "light" ? "default" : "outline"}
                    onClick={() => setTheme("light")}
                    className="flex-1"
                  >
                    <Sun className="h-5 w-5 mr-2" />
                    {t("light")}
                  </Button>
                  
                  <Button
                    variant={theme === "dark" ? "default" : "outline"}
                    onClick={() => setTheme("dark")}
                    className="flex-1"
                  >
                    <Moon className="h-5 w-5 mr-2" />
                    {t("dark")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}