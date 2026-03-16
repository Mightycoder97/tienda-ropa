import { supabase } from "./client";
import { MOCK_PRODUCTS } from "./mockData";

export async function getProducts() {
  try {
    const { data: products, error } = await supabase
      .from("products")
      .select("*, categories(*), options(*), variants(*)");

    if (error) throw error;
    if (!products || products.length === 0) throw new Error("No products found");

    return products.map(formatProduct);
  } catch (error) {
    console.warn("Supabase products unreachable or empty, using MOCK_PRODUCTS");
    return MOCK_PRODUCTS;
  }
}

export async function getProductByHandle(handle: string) {
  try {
    const { data: product, error } = await supabase
      .from("products")
      .select("*, categories(*), options(*), variants(*)")
      .eq("handle", handle)
      .single();

    if (error || !product) throw error || new Error("Not found");
    
    return formatProduct(product);
  } catch (error) {
    console.warn("Supabase product unreachable, using MOCK_PRODUCTS");
    return MOCK_PRODUCTS.find((p) => p.handle === handle) || null;
  }
}

// Utility to ensure prices are accessible correctly for components regardless of the backend schema
function formatProduct(product: any) {
  return {
    ...product,
    price: {
      calculated_price: product.variants?.[0]?.calculated_price ?? 0,
      currency_code: product.metadata?.currency_code || "PEN"
    }
  };
}
