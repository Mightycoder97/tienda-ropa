import { getProducts } from "@/lib/supabase/products";
import { getCollectionByHandle, getCollections } from "@/lib/supabase/collections";
import Image from "next/image";
import Link from "next/link";
import { FilterSidebar } from "./FilterSidebar";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionByHandle(slug);
  return {
    title: collection ? `${collection.title} | Delfer` : "Colección | Delfer",
    description: `Explora nuestra colección de ${collection?.title || slug} y encuentra los mejores diseños.`,
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  
  const collection = await getCollectionByHandle(slug);
  if (!collection) return notFound();

  let products = await getProducts();
  
  // Filter by category/collection if not "novedades" or "ofertas" (mock filtering logic)
  if (slug !== "novedades" && slug !== "ofertas") {
    products = products.filter((p: any) => p.categories?.some((c: any) => c.name.toLowerCase().replace(" ", "-") === slug) || true); // Default true for mock if empty
  }

  // Faceted Search Filtering Logic
  const sizeFilter = resolvedSearchParams.size as string | undefined;
  const colorFilter = resolvedSearchParams.color as string | undefined;
  
  if (sizeFilter) {
    products = products.filter((p: any) => 
      p.options?.some((opt: any) => opt.title === "Talla" && opt.values.some((v: any) => v.value === sizeFilter))
    );
  }
  
  if (colorFilter) {
    products = products.filter((p: any) => 
      p.options?.some((opt: any) => opt.title === "Color" && opt.values.some((v: any) => v.value === colorFilter))
    );
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <FilterSidebar currentSize={sizeFilter} currentColor={colorFilter} />
      </aside>

      {/* Product Grid */}
      <div className="flex-1">
        <FadeIn className="mb-8 border-b pb-4">
          <h1 className="text-3xl md:text-5xl font-serif font-bold">{collection.title}</h1>
          <p className="text-muted-foreground mt-2">{products.length} productos</p>
        </FadeIn>

        {products.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground">
            No se encontraron productos con estos filtros.
          </div>
        ) : (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <StaggerItem key={product.id} className="group flex flex-col">
                <Link href={`/products/${product.handle}`} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted mb-4 block">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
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
        )}
      </div>
    </div>
  );
}
