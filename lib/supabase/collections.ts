import { supabase } from "./client";
import { MOCK_COLLECTIONS } from "./mockData";

export async function getCollections() {
  try {
    const { data: collections, error } = await supabase.from("collections").select("*");
    
    if (error) throw error;
    if (!collections || collections.length === 0) throw new Error("No collections");

    return collections;
  } catch (error) {
    console.warn("Supabase collections unreachable, using MOCK_COLLECTIONS");
    return MOCK_COLLECTIONS;
  }
}

export async function getCollectionByHandle(handle: string) {
  try {
    const { data: collection, error } = await supabase
      .from("collections")
      .select("*")
      .eq("handle", handle)
      .single();

    if (error || !collection) throw error || new Error("Not found");
    return collection;
  } catch (error) {
    console.warn("Supabase collection unreachable, using MOCK_COLLECTIONS");
    return MOCK_COLLECTIONS.find((c) => c.handle === handle) || null;
  }
}
