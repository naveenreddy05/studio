import { footerLinks } from '@/lib/data';
import Link from 'next/link';
import { FermorLogo } from '@/components/landing/icons';
import { Linkedin, Twitter, Github, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Github, href: '#' },
  { icon: Mail, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
             <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
              <FermorLogo className="h-8 w-8" />
              <span>FERMOR</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Building India's digital trust infrastructure.
            </p>
          </div>
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="font-semibold text-foreground">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p className="text-center md:text-left">
            © 2025 FERMOR Trust Authority. All rights reserved. <br className="sm:hidden" />
            Operated in accordance with ISO 27001, NIST Framework, and CERT-In guidelines.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {socialLinks.map((link, index) => (
              <Link href={link.href} key={index} aria-label={`Follow us on ${link.icon.displayName}`}>
                <link.icon className="h-5 w-5 hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
