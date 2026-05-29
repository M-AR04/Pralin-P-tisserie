"use client";

import { useTranslations } from "next-intl";
import { IntroAnimation } from "@/components/intro-animation";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { MapPin, Clock, Phone, ArrowDown, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { PerspectiveCard } from "@/components/perspective-card";
import { MagneticButton } from "@/components/magnetic-button";
import { ScrollRevealText } from "@/components/scroll-reveal-text";

export default function HomePage() {
  const t = useTranslations("Index");

  // State for inquiry form
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  // State for interactive gallery lightbox
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featured = [
    { 
      id: "p1", 
      name: "Signature Praliné Chocolate", 
      desc: "A decadent blend of rich cocoa, premium cream, and roasted caramel hazelnuts.", 
      img: "/images/pastry_1.png",
      price: "$8.50"
    },
    { 
      id: "p2", 
      name: "Seasonal Fruit Tart", 
      desc: "Crisp buttery artisanal crust filled with Madagascar vanilla cream and fresh seasonal berries.", 
      img: "/images/pastry_2.png",
      price: "$7.00"
    },
    { 
      id: "c1", 
      name: "Café au Lait & Croissant", 
      desc: "Perfect classic Parisian morning pairing featuring a flaky pure butter croissant and rich specialty espresso.", 
      img: "/images/pastry_3.png",
      price: "$8.00"
    },
  ];

  const galleryImages = [
    { src: "/images/pastry_1.png", title: "Praliné Chocolate", category: "Pastry Art" },
    { src: "/images/pastry_2.png", title: "Berry Tart", category: "Seasonal" },
    { src: "/images/pastry_3.png", title: "Specialty Café", category: "Brewing" },
    { src: "/images/hero.png", title: "Artisanal Baking", category: "Bakehouse" },
    { src: "/images/pastry_1.png", title: "Hazelnut Paris-Brest", category: "Classic" },
    { src: "/images/pastry_2.png", title: "Vanilla Mille-Feuille", category: "Layered" },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormState("submitting");
    setTimeout(() => {
      setFormState("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1800);
  };

  return (
    <>
      <IntroAnimation />
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background image with Ken Burns slow-scale loop */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="relative w-full h-full"
          >
            <Image 
              src="/images/hero.png" 
              alt="Praliné Pâtisserie Hero"
              fill
              className="object-cover object-center brightness-[0.45]"
              priority
            />
          </motion.div>
          {/* Elegant gold radial dark vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background z-10" />
        </div>
        
        {/* Hero Copy Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          {/* Subtle gold badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-md mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest text-primary font-semibold font-sans">
              Premium Pastry Boutique
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight select-none">
            <ScrollRevealText text={t("title")} delay={2.7} />
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ delay: 3.4, duration: 1, ease: "easeOut" }}
            className="text-lg md:text-xl text-stone-200/90 mb-12 font-light max-w-2xl select-none"
          >
            {t("subtitle")}
          </motion.p>
          
          {/* Magnetic CTA button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.7, duration: 0.8, type: "spring" }}
            className="z-30"
          >
            <MagneticButton href="/menu">
              <Link 
                href="/menu" 
                className="relative inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold uppercase tracking-wider text-sm rounded-full overflow-hidden w-52 h-14 transition-transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(212,175,55,0.4)] group"
              >
                {/* Gold glossy hover wave */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                <span>{t("cta")}</span>
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Floating luxury mouse scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 4.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer select-none"
          onClick={() => {
            document.getElementById("creations")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-[9px] uppercase tracking-widest text-stone-400 font-sans">
            {t("scrollDown")}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Interactive Signature Creations Section */}
      <section id="creations" className="py-32 bg-background relative z-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-24 max-w-2xl mx-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 font-sans"
            >
              Pure French Heritage
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
              {t("signatureTitle")}
            </h2>
            <div className="w-20 h-[2px] bg-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t("signatureSub")}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
                key={item.id}
                data-cursor="order"
                className="group h-[480px] w-full"
              >
                {/* 3D Perspective Card Tilt */}
                <PerspectiveCard className="bg-card border border-border/10">
                  <div className="relative h-[260px] overflow-hidden bg-muted">
                    <Image 
                      src={item.img} 
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-[1200ms] group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Price tag */}
                    <span className="absolute top-4 right-4 bg-background/80 backdrop-blur-md text-primary font-sans font-bold text-sm px-4 py-1.5 rounded-full border border-primary/20 shadow-md">
                      {item.price}
                    </span>
                  </div>
                  
                  <div className="p-8 flex flex-col flex-grow justify-between bg-card text-card-foreground">
                    <div>
                      <h3 className="font-serif text-xl font-bold mb-3 transition-colors group-hover:text-primary">
                        {item.name}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                        {item.desc}
                      </p>
                    </div>

                    <button 
                      onClick={() => {
                        const msg = encodeURIComponent(`Bonjour Praliné, I would love to pre-order: ${item.name}`);
                        window.open(`https://wa.me/962795793002?text=${msg}`, "_blank");
                      }}
                      className="mt-6 w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-sm border border-border/10 smooth-hover"
                    >
                      Pre-Order via WhatsApp
                    </button>
                  </div>
                </PerspectiveCard>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-20">
            <Link 
              href="/menu" 
              className="inline-flex items-center gap-2 group text-primary font-medium text-sm uppercase tracking-widest hover:text-primary/80 transition-colors"
            >
              <span>{t("viewFullMenu")}</span>
              <motion.span 
                className="rtl:rotate-180"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              >
                &rarr;
              </motion.span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Luxury Editorial About Section */}
      <section id="about" className="py-32 bg-secondary/15 relative z-20 border-y border-border/5 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Texts */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block font-sans">
                La Pâtisserie Fine
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-8 leading-tight">
                {t("aboutTitle")}
              </h2>
              
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                {t("aboutText1")}
              </p>
              <p className="text-base text-muted-foreground mb-12 leading-relaxed">
                {t("aboutText2")}
              </p>

              {/* Staggered features grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border/10">
                <div>
                  <h4 className="font-serif text-sm font-bold text-primary mb-2">{t("feature1Title")}</h4>
                  <p className="text-[11px] text-muted-foreground/80 leading-relaxed">{t("feature1Desc")}</p>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-primary mb-2">{t("feature2Title")}</h4>
                  <p className="text-[11px] text-muted-foreground/80 leading-relaxed">{t("feature2Desc")}</p>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-primary mb-2">{t("feature3Title")}</h4>
                  <p className="text-[11px] text-muted-foreground/80 leading-relaxed">{t("feature3Desc")}</p>
                </div>
              </div>
            </motion.div>

            {/* Overlapping Parallax Images Grid */}
            <div className="relative w-full h-[450px] md:h-[550px] flex items-center justify-center">
              
              {/* Back Image (Large) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute w-[70%] h-[75%] bg-muted rounded-2xl overflow-hidden shadow-xl left-4 bottom-4 border border-border/10"
              >
                <Image 
                  src="/images/hero.png"
                  alt="Pastry baking craft"
                  fill
                  className="object-cover brightness-95"
                />
              </motion.div>

              {/* Front Image (Small Overlapping) */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: -30 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
                className="absolute w-[50%] h-[60%] bg-muted rounded-2xl overflow-hidden shadow-2xl right-4 top-4 border-2 border-background"
              >
                <Image 
                  src="/images/pastry_2.png"
                  alt="Decorating seasonal fruit tart"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Elegant floating circular tag */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[40%] left-[25%] hidden sm:flex items-center justify-center w-28 h-28 rounded-full bg-background border border-primary/20 shadow-xl z-20"
              >
                <div className="absolute inset-2 rounded-full border border-dashed border-primary/30 flex items-center justify-center text-center">
                  <span className="font-serif text-[10px] font-bold text-primary uppercase leading-tight tracking-wider">
                    Pure Art<br/>Since 2026
                  </span>
                </div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. Luxury Photo Gallery Masonry with Fullscreen Lightbox */}
      <section id="gallery" className="py-32 bg-background relative z-20">
        <div className="container mx-auto px-4 md:px-8">
          
          <div className="text-center mb-20 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block font-sans">
              Visual Elegance
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-4">
              {t("galleryTitle")}
            </h2>
            <div className="w-16 h-[2px] bg-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-xs">{t("gallerySub")}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((img, index) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                onClick={() => setLightboxIndex(index)}
                key={index}
                data-cursor="view"
                className="group relative aspect-square md:aspect-[4/5] bg-muted rounded-2xl overflow-hidden cursor-pointer border border-border/10 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <Image 
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Sleek hover dark gradient card */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex justify-between items-end z-20">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-primary font-semibold block mb-1">
                      {img.category}
                    </span>
                    <h4 className="font-serif text-lg text-white font-bold leading-tight">
                      {img.title}
                    </h4>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-md flex items-center justify-center text-primary text-xs">
                    +
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* 4.1 Interactive Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 pointer-events-auto"
            >
              <button 
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full border border-white/20 hover:border-white/50 text-white flex items-center justify-center transition-colors text-lg"
              >
                &times;
              </button>
              
              <div className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="relative aspect-square md:aspect-video w-full h-[50vh] md:h-[60vh] overflow-hidden rounded-2xl shadow-2xl border border-white/10"
                >
                  <Image 
                    src={galleryImages[lightboxIndex].src}
                    alt={galleryImages[lightboxIndex].title}
                    fill
                    className="object-contain"
                  />
                </motion.div>

                {/* Lightbox descriptors */}
                <div className="text-center mt-6 text-white">
                  <span className="text-xs uppercase tracking-widest text-primary font-semibold font-sans mb-1 block">
                    {galleryImages[lightboxIndex].category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold">
                    {galleryImages[lightboxIndex].title}
                  </h3>
                </div>

                {/* Left/Right navigators */}
                <div className="absolute inset-y-0 -left-4 -right-4 flex justify-between items-center pointer-events-none px-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((prev) => (prev! === 0 ? galleryImages.length - 1 : prev! - 1));
                    }}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/10 pointer-events-auto hover:bg-white/25 transition-colors flex items-center justify-center"
                  >
                    &#8592;
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex((prev) => (prev! === galleryImages.length - 1 ? 0 : prev! + 1));
                    }}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/10 pointer-events-auto hover:bg-white/25 transition-colors flex items-center justify-center"
                  >
                    &#8594;
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 5. Luxury Location & Inquiry Section */}
      <section id="contact" className="py-32 bg-secondary/15 relative z-20 border-t border-border/5 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
            
            {/* Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-card border border-border/15 p-8 md:p-12 rounded-3xl shadow-xl flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block font-sans">
                  Exclusive Requests
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                  {t("contactTitle")}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-10">
                  {t("contactSub")}
                </p>
                
                <AnimatePresence mode="wait">
                  {formState !== "success" ? (
                    <motion.form 
                      key="contact-form"
                      onSubmit={handleFormSubmit} 
                      className="space-y-6"
                      exit={{ opacity: 0 }}
                    >
                      <div className="relative">
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-transparent border-b border-border/40 py-3.5 focus:border-primary outline-none transition-colors text-sm placeholder:text-muted-foreground/60 focus:placeholder:-translate-y-2 transition-all duration-300" 
                          placeholder={t("formName")}
                        />
                      </div>
                      <div className="relative">
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-transparent border-b border-border/40 py-3.5 focus:border-primary outline-none transition-colors text-sm placeholder:text-muted-foreground/60" 
                          placeholder={t("formEmail")}
                        />
                      </div>
                      <div className="relative">
                        <textarea 
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-transparent border-b border-border/40 py-3.5 focus:border-primary outline-none transition-colors text-sm placeholder:text-muted-foreground/60 resize-none" 
                          placeholder={t("formMsg")}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={formState === "submitting"}
                        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-4 rounded-xl text-xs uppercase tracking-widest shadow-md transition-all hover:bg-primary/95 disabled:bg-primary/50 disabled:cursor-not-allowed"
                      >
                        {formState === "submitting" ? (
                          <>
                            <motion.div 
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-background border-t-transparent rounded-full"
                            />
                            <span>{t("formSending")}</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>{t("formSubmit")}</span>
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success-banner"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="flex flex-col items-center justify-center py-12 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.2, 1] }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      >
                        <CheckCircle2 className="w-16 h-16 text-primary mb-6" />
                      </motion.div>
                      <h4 className="font-serif text-xl font-bold text-foreground mb-2">
                        Message Sent!
                      </h4>
                      <p className="text-muted-foreground text-xs leading-relaxed max-w-xs">
                        {t("formSuccess")}
                      </p>
                      
                      <button
                        onClick={() => setFormState("idle")}
                        className="mt-8 text-xs font-semibold text-primary uppercase tracking-widest hover:underline"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Form bottom decorative details */}
              <div className="mt-12 pt-6 border-t border-border/10 grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-1">
                  <Phone className="w-4 h-4 text-primary" />
                  <span className="text-[10px] text-muted-foreground font-sans mt-1">{t("phone")}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-[10px] text-muted-foreground font-sans mt-1">{t("hours")}</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-[9px] text-muted-foreground font-sans mt-1 leading-tight">{t("address")}</span>
                </div>
              </div>
            </motion.div>

            {/* Premium Google Map Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/10 flex-grow min-h-[400px]"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3384.8875502206775!2d35.8821033!3d31.9542749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca1e2e9c2f6d5%3A0x8e8bb365fb93c307!2sAmman%2C%20Jordan!5e0!3m2!1sen!2sus!4v1716301234567!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Praliné Pâtisserie Location Map"
                className="absolute inset-0 grayscale contrast-110 hover:grayscale-0 transition-all duration-[1000ms] brightness-90 dark:brightness-75"
              />
              
              {/* Overlaid details indicator */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/80 dark:bg-card/90 backdrop-blur-xl border border-border/15 p-6 rounded-2xl shadow-xl flex items-center justify-between pointer-events-none">
                <div>
                  <h4 className="font-serif text-sm font-bold text-foreground">
                    Praliné Amman
                  </h4>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Al-Ezz Ben Abd As-Salam St.
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary text-xs animate-bounce">
                  📍
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
