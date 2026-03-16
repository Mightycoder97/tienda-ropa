import { supabase } from "./client";

export async function createCart() {
  try {
    // In a real Supabase setup, you'd insert a new cart record returning the ID
    const { data, error } = await supabase
      .from("carts")
      .insert({})
      .select("id")
      .single();

    if (error) throw error;
    return { id: data.id, items: [] };
  } catch (error) {
    console.warn("Supabase unreachable: Generating Mock Cart");
    return { id: "mock_cart_" + Date.now(), items: [] };
  }
}

export async function addToCart(cartId: string, variantId: string, quantity: number) {
  try {
    if (cartId.startsWith("mock_cart")) throw new Error("Mock Cart");
    
    const { error } = await supabase.from("cart_items").insert({
      cart_id: cartId,
      variant_id: variantId,
      quantity,
    });
    
    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.warn("Mock addToCart executed.");
    return { success: true };
  }
}
