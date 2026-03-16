import { getProductByHandle } from "@/lib/supabase/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Metadata } from "next";
import { ProductForm } from "./ProductForm";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductByHandle(slug);
  if (!product) return { title: "Producto no encontrado | Delfer" };

  return {
    title: `${product.title} | Delfer`,
    description: product.description || `Comprar ${product.title} en Delfer Store.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductByHandle(slug);
  
  if (!product) {
    return notFound();
  }

  // JSON-LD Schema for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.thumbnail,
    description: product.description,
    sku: product.variants?.[0]?.id || product.id,
    offers: {
      "@type": "Offer",
      url: `https://www.delfer.com/products/${product.handle}`,
      priceCurrency: product.price?.currency_code || "PEN",
      price: product.price?.calculated_price || 0,
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Delfer"
      }
    }
  };

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Breadcrumbs */}
      <nav className="text-sm text-muted-foreground mb-8">
        <ol className="flex items-center gap-2">
          <li><a href="/" className="hover:text-foreground transition-colors">Inicio</a></li>
          <li>/</li>
          <li><a href="/collections/novedades" className="hover:text-foreground transition-colors">Productos</a></li>
          <li>/</li>
          <li className="text-foreground font-medium truncate max-w-[200px]">{product.title}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Product Images */}
        <FadeIn className="space-y-4">
          <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-muted">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Mock secondary images (using same thumbnail for demo) */}
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square rounded-md overflow-hidden bg-muted cursor-pointer hover:opacity-80 transition-opacity ring-1 ring-border">
                <Image
                  src={product.thumbnail}
                  alt={`${product.title} view ${i}`}
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Product Info & Actions */}
        <FadeIn delay={0.2} className="flex flex-col">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight mb-4">
            {product.title}
          </h1>
          
          {/* Client Component handling AddToCart and Variants */}
          <ProductForm product={product} />

        </FadeIn>
      </div>
    </div>
  );
}
