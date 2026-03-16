import { Hero } from "@/components/home/Hero";
import { getProducts } from "@/lib/supabase/products";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export default async function Home() {
  // Fetch products from our data layer
  const products = await getProducts();
  const featured = products.slice(0, 4); // Take first 4 for the homepage

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      {/* Featured Products Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeIn className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight">Colección Destacada</h2>
            <Link href="/collections/novedades" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Ver todo &rarr;
            </Link>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product) => (
              <StaggerItem key={product.id} className="group flex flex-col">
                <Link href={`/products/${product.handle}`} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted mb-4 block">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  {/* Quick Add Overlay Mobile/Desktop */}
                  <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                    <Button variant="secondary" className="w-full bg-white/90 backdrop-blur-sm text-black hover:bg-white shadow-lg">
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Ver Detalles
                    </Button>
                  </div>
                </Link>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-base line-clamp-1 group-hover:text-primary transition-colors">
                    <Link href={`/products/${product.handle}`}>
                      {product.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium">
                    {product.price.currency_code} {(product.price.calculated_price).toFixed(2)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Categories Banner */}
      <section className="py-12 bg-muted">
        <FadeIn className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/collections/ropa-interior" className="relative h-[400px] rounded-xl overflow-hidden group">
              <Image 
                src="https://images.unsplash.com/photo-1617331140180-e8262094733a?q=80&w=1000&auto=format&fit=crop" 
                alt="Ropa Interior" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center flex-col text-white">
                <h3 className="text-3xl md:text-5xl font-serif font-bold mb-4">Ropa Interior</h3>
                <span className="text-sm font-medium uppercase tracking-widest border-b border-white pb-1">Comprar Ahora</span>
              </div>
            </Link>
            <Link href="/collections/pijamas" className="relative h-[400px] rounded-xl overflow-hidden group">
              <Image 
                src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop" 
                alt="Pijamas" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center flex-col text-white">
                <h3 className="text-3xl md:text-5xl font-serif font-bold mb-4">Pijamas</h3>
                <span className="text-sm font-medium uppercase tracking-widest border-b border-white pb-1">Comprar Ahora</span>
              </div>
            </Link>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
