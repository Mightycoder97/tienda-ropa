"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavProduct {
  title: string;
  href: string;
  thumbnail: string;
  price: string;
}

interface NavCategory {
  name: string;
  href: string;
  products: NavProduct[];
}

const megaMenuData: NavCategory[] = [
  {
    name: "Novedades",
    href: "/collections/novedades",
    products: [
      {
        title: "Conjunto Lencería Encaje",
        href: "/products/conjunto-lenceria-encaje-negro",
        thumbnail: "https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=300&auto=format&fit=crop",
        price: "PEN 89.00",
      },
      {
        title: "Pijama de Seda Clásica",
        href: "/products/pijama-seda-blanca",
        thumbnail: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=300&auto=format&fit=crop",
        price: "PEN 120.00",
      },
      {
        title: "Bata de Descanso Premium",
        href: "/products/bata-descanso-verde",
        thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=300&auto=format&fit=crop",
        price: "PEN 145.00",
      },
      {
        title: "Top Deportivo Transpirable",
        href: "/products/top-deportivo-transpirable",
        thumbnail: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=300&auto=format&fit=crop",
        price: "PEN 65.00",
      },
    ],
  },
  {
    name: "Ropa Interior",
    href: "/collections/ropa-interior",
    products: [
      {
        title: "Conjunto Lencería Encaje",
        href: "/products/conjunto-lenceria-encaje-negro",
        thumbnail: "https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=300&auto=format&fit=crop",
        price: "PEN 89.00",
      },
      {
        title: "Top Deportivo Transpirable",
        href: "/products/top-deportivo-transpirable",
        thumbnail: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=300&auto=format&fit=crop",
        price: "PEN 65.00",
      },
    ],
  },
  {
    name: "Pijamas",
    href: "/collections/pijamas",
    products: [
      {
        title: "Pijama de Seda Clásica",
        href: "/products/pijama-seda-blanca",
        thumbnail: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=300&auto=format&fit=crop",
        price: "PEN 120.00",
      },
      {
        title: "Bata de Descanso Premium",
        href: "/products/bata-descanso-verde",
        thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=300&auto=format&fit=crop",
        price: "PEN 145.00",
      },
    ],
  },
  {
    name: "Ofertas",
    href: "/collections/ofertas",
    products: [
      {
        title: "Top Deportivo Transpirable",
        href: "/products/top-deportivo-transpirable",
        thumbnail: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=300&auto=format&fit=crop",
        price: "PEN 65.00",
      },
      {
        title: "Conjunto Lencería Encaje",
        href: "/products/conjunto-lenceria-encaje-negro",
        thumbnail: "https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=300&auto=format&fit=crop",
        price: "PEN 89.00",
      },
    ],
  },
];

export function Navbar() {
  const { openCart, totalItems } = useCartStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  const toggleMobileCategory = (name: string) => {
    setExpandedMobileCategory(expandedMobileCategory === name ? null : name);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 -ml-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Logo */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 flex items-center h-full">
              <Image
                src="/img/logo.jpeg"
                alt="Delfer Logo"
                width={160}
                height={50}
                className="object-contain h-[40px] lg:h-[50px] w-auto mix-blend-multiply"
                priority
              />
            </Link>

            {/* Desktop Navigation with Mega Menu */}
            <nav className="hidden lg:flex items-center gap-1">
              {megaMenuData.map((category) => (
                <div
                  key={category.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(category.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={category.href}
                    className={`px-4 py-2 text-sm font-medium uppercase tracking-wide transition-colors flex items-center gap-1 rounded-md ${
                      activeMenu === category.name
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {category.name}
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${
                      activeMenu === category.name ? "rotate-180" : ""
                    }`} />
                  </Link>
                </div>
              ))}
            </nav>

            {/* Icons Navigation */}
            <div className="flex items-center gap-4">
              <button className="p-2 text-foreground hover:text-primary transition-colors" aria-label="Buscar">
                <Search className="w-5 h-5" />
              </button>
              <button
                className="relative p-2 text-foreground hover:text-primary transition-colors"
                onClick={openCart}
                aria-label="Ver Carrito"
              >
                <ShoppingBag className="w-5 h-5" />
                {mounted && totalItems() > 0 && (
                  <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-primary-foreground bg-primary rounded-full">
                    {totalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 bg-background border-b shadow-xl z-40 hidden lg:block"
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={handleMouseLeave}
            >
              <div className="container mx-auto px-4 lg:px-8 py-8">
                {megaMenuData
                  .filter((cat) => cat.name === activeMenu)
                  .map((category) => (
                    <div key={category.name}>
                      {/* Category Header */}
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-serif font-bold text-foreground">
                          {category.name}
                        </h3>
                        <Link
                          href={category.href}
                          className="text-sm text-primary hover:underline font-medium"
                          onClick={() => setActiveMenu(null)}
                        >
                          Ver todos &rarr;
                        </Link>
                      </div>

                      {/* Product List */}
                      <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3">
                        {category.products.map((product) => (
                          <li key={product.href}>
                            <Link
                              href={product.href}
                              className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-muted transition-colors group"
                              onClick={() => setActiveMenu(null)}
                            >
                              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                                {product.title}
                              </span>
                              <span className="text-xs text-muted-foreground ml-2 whitespace-nowrap">
                                {product.price}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-background lg:hidden flex flex-col"
          >
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                <Image
                  src="/img/logo.jpeg"
                  alt="Delfer Logo"
                  width={120}
                  height={40}
                  className="object-contain h-[36px] w-auto mix-blend-multiply"
                />
              </Link>
              <button
                className="p-2 text-muted-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Menu Nav with Accordions */}
            <nav className="flex-1 overflow-y-auto px-4 py-6">
              {megaMenuData.map((category) => (
                <div key={category.name} className="border-b border-border/50">
                  <button
                    className="flex items-center justify-between w-full py-4 text-left"
                    onClick={() => toggleMobileCategory(category.name)}
                  >
                    <span className="text-lg font-serif font-semibold tracking-tight text-foreground">
                      {category.name}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                        expandedMobileCategory === category.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expandedMobileCategory === category.name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 space-y-3">
                          {category.products.map((product) => (
                            <Link
                              key={product.href}
                              href={product.href}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors"
                              onClick={() => setIsMobileMenuOpen(false)}
                            >
                              <div className="relative w-14 h-14 rounded-md overflow-hidden bg-muted flex-shrink-0">
                                <Image
                                  src={product.thumbnail}
                                  alt={product.title}
                                  fill
                                  className="object-cover"
                                  sizes="56px"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-medium text-foreground line-clamp-1">
                                  {product.title}
                                </h4>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {product.price}
                                </p>
                              </div>
                            </Link>
                          ))}

                          {/* View All link */}
                          <Link
                            href={category.href}
                            className="block text-center text-sm font-medium text-primary hover:underline py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Ver toda la colección →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            <div className="p-4 bg-muted border-t">
              <p className="text-sm text-muted-foreground text-center">© 2026 Delfer Store</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
