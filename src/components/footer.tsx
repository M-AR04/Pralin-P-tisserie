"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Phone, MapPin, Clock } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const t = useTranslations("Navigation");

  return (
    <footer className="relative border-t border-primary/20 bg-card py-20 overflow-hidden z-20">
      
      {/* Decorative background glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand Presentation */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="relative w-9 h-9 overflow-hidden rounded-full border border-primary/30">
                <Image src="/logo.png" alt="Praliné Logo" fill className="object-cover" />
              </div>
              <span className="font-serif text-xl font-bold tracking-wider text-foreground">
                Praliné Pâtisserie
              </span>
            </Link>
            <p className="text-muted-foreground text-xs leading-relaxed max-w-sm">
              Where coffee love meets sweet moments. Explore our premium French-inspired pastries and masterfully roasted coffees handcrafted with passion in Amman, Jordan.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-8">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full border border-border/15 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all smooth-hover"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full border border-border/15 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all smooth-hover"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-primary mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-all smooth-hover block">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-muted-foreground hover:text-primary transition-all smooth-hover block">
                  {t("menu")}
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="text-muted-foreground hover:text-primary transition-all smooth-hover block">
                  {t("gallery")}
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-muted-foreground hover:text-primary transition-all smooth-hover block">
                  {t("about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-serif text-sm font-bold uppercase tracking-widest text-primary mb-6">
              Boutique Info
            </h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Abdeen International complex,<br />Al-Ezz Ben Abd As-Salam St.,<br />Amman, Jordan
                </span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Daily 8:00 AM – 11:30 PM</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>0795793002</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="mt-16 pt-8 border-t border-border/10 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-[10px] uppercase tracking-wider">
          <div>
            &copy; {new Date().getFullYear()} Praliné Pâtisserie. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
