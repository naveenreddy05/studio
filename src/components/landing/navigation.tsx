'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Menu } from 'lucide-react';
import { navLinks } from '@/lib/data';
import { FermorLogo } from '@/components/landing/icons';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled 
          ? 'bg-background/80 backdrop-blur-lg shadow-md border-b' 
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div
          className={cn(
            'flex items-center justify-between transition-all duration-300',
            scrolled ? 'h-16' : 'h-20'
          )}
        >
          <div className="flex items-center gap-10">
            <Link href="/" className={cn(
              "flex items-center gap-2 text-xl font-bold transition-colors",
              scrolled ? 'text-foreground' : 'text-white'
            )}>
              <FermorLogo className="h-7 w-7" />
              <span className="hidden sm:inline">FERMOR</span>
            </Link>
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    scrolled ? 'text-muted-foreground hover:text-primary' : 'text-slate-300 hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <Button variant="ghost" className={cn(scrolled ? '' : 'text-slate-300 hover:text-white hover:bg-white/10')}>Sign In</Button>
            <Button className={cn(scrolled ? '' : 'bg-white/90 text-primary hover:bg-white')}>Get Verified</Button>
          </div>

          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(scrolled ? '' : 'text-white hover:bg-white/10')}>
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background">
                <div className="p-6">
                   <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
                    <FermorLogo className="h-7 w-7" />
                    <span>FERMOR</span>
                  </Link>
                  <nav className="mt-10 flex flex-col gap-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-primary"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-10 pt-6 border-t flex flex-col gap-4">
                     <Button variant="ghost" className="w-full">Sign In</Button>
                     <Button className="w-full">Get Verified</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
