"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { ThemeToggle } from "./theme-toggle";
import LocaleSwitcher from "./locale-switcher";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for dynamic background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: t("home"), href: "/" },
    { name: t("menu"), href: "/menu" },
    { name: t("gallery"), href: "/#gallery" },
    { name: t("about"), href: "/#about" },
    { name: t("contact"), href: "/#contact" },
  ];

  return (
    <header 
      className={`sticky top-0 z-[80] w-full border-b transition-all duration-500 ${
        scrolled 
          ? "border-primary/20 bg-background/80 backdrop-blur-xl py-3 shadow-lg" 
          : "border-border/10 bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-full border border-primary/30 transition-transform duration-500 group-hover:rotate-12">
            <Image 
              src="/logo.png" 
              alt="Praliné Logo" 
              fill 
              className="object-cover" 
            />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-foreground transition-all duration-300 group-hover:text-primary relative overflow-hidden">
            Praliné
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-primary -translate-x-[102%] group-hover:translate-x-0 transition-transform duration-500" />
          </span>
        </Link>
        
        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 font-medium">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link 
                key={item.href} 
                href={item.href} 
                className="relative py-2 text-sm uppercase tracking-widest text-foreground/80 hover:text-primary transition-colors smooth-hover"
              >
                {item.name}
                {isActive && (
                  <motion.span 
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Elements */}
        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          <ThemeToggle />
          
          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full hover:bg-muted transition-colors text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6 animate-pulse" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="md:hidden w-full border-t border-border/20 bg-background/95 backdrop-blur-2xl absolute top-full left-0 z-40 shadow-xl overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {navItems.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  key={item.href}
                >
                  <Link 
                    href={item.href} 
                    onClick={() => setIsOpen(false)}
                    className="block text-lg font-serif text-foreground/95 hover:text-primary border-b border-border/10 pb-2 capitalize"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
