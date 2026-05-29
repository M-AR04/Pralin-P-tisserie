"use client";

import { useState } from "react";
import Image from "next/image";
import { categories, products, Product } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Phone, Eye, X, Check } from "lucide-react";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.categoryId === activeCategory);

  const handleOrder = (productName: string) => {
    const msg = encodeURIComponent(`Bonjour Praliné, I would love to order: ${productName}`);
    window.open(`https://wa.me/962795793002?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background py-24 relative overflow-hidden">
      {/* Decorative luxury vector design */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center mb-20 max-w-xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs uppercase tracking-widest text-primary font-semibold font-sans">
              La Carte Exclusive
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif text-foreground mb-4"
          >
            Our Menu
          </motion.h1>
          <div className="w-16 h-[2px] bg-primary mx-auto rounded-full mb-6" />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.3 }}
            className="text-xs text-muted-foreground leading-relaxed"
          >
            Explore our curated selection of classic French delicacies and locally roasted specialty coffees.
          </motion.p>
        </div>

        {/* Elegant Category Navigation Pills */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 md:gap-4 mb-20 max-w-3xl mx-auto"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive 
                    ? "text-primary-foreground font-bold shadow-md shadow-primary/25" 
                    : "bg-muted/40 hover:bg-secondary/40 text-muted-foreground hover:text-foreground border border-border/10"
                }`}
              >
                {/* Smooth liquid slide-background indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryIndicator"
                    className="absolute inset-0 bg-primary rounded-full z-0"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat.name}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Animated Fluid Grid Layout */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                key={product.id}
                className="bg-card border border-border/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col justify-between"
              >
                {/* Product Image Panel */}
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={product.img}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Floating Action Badge: Quick View */}
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-md text-foreground border border-border/10 flex items-center justify-center translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md hover:text-primary"
                    aria-label="Quick view"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <span className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-md text-primary font-bold text-xs px-3.5 py-1.5 rounded-full border border-primary/20 shadow-sm font-sans">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                {/* Content Panel */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Highlights/Ingredients */}
                  <div className="mb-6 pt-4 border-t border-border/5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground mb-2 block">
                      Featured Ingredients:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={i} className="text-[10px] bg-muted px-2.5 py-0.5 rounded-full text-muted-foreground font-sans">
                          {ing}
                        </span>
                      ))}
                      {product.ingredients.length > 3 && (
                        <span className="text-[10px] text-primary font-bold">+{product.ingredients.length - 3}</span>
                      )}
                    </div>
                  </div>
                  
                  {/* WhatsApp Order Action */}
                  <button 
                    onClick={() => handleOrder(product.name)}
                    className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border border-border/10 shadow-sm smooth-hover mt-auto"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Order via WhatsApp</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Premium Quick View Glassmorphic Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 26 }}
              className="bg-card border border-border/15 max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row text-foreground"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/80 backdrop-blur-md border border-border/10 text-foreground flex items-center justify-center hover:text-primary transition-colors z-20"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Side: Product Image */}
              <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto md:min-h-[400px] bg-muted">
                <Image 
                  src={selectedProduct.img}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Right Side: Product Details */}
              <div className="p-8 md:p-10 w-full md:w-1/2 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-primary font-bold font-sans block mb-2">
                    Artisanal Creation
                  </span>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                    {selectedProduct.name}
                  </h2>
                  
                  {/* Price Tag */}
                  <span className="inline-block text-xl font-sans font-bold text-primary mb-6">
                    ${selectedProduct.price.toFixed(2)}
                  </span>
                  
                  <p className="text-muted-foreground text-xs leading-relaxed mb-6">
                    {selectedProduct.description}
                  </p>

                  {/* Complete Ingredients List */}
                  <div className="mb-8">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-3 block">
                      Ingredients & Allergens:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.ingredients.map((ing, i) => (
                        <div key={i} className="flex items-center gap-1 bg-muted px-3 py-1 rounded-full text-xs text-muted-foreground">
                          <Check className="w-3 h-3 text-primary" />
                          <span>{ing}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    handleOrder(selectedProduct.name);
                    setSelectedProduct(null);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:bg-primary/95"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Order instantly via WhatsApp</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
