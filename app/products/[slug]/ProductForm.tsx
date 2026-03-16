"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";

export function ProductForm({ product }: { product: any }) {
  const { addItem, isAdding } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || null);
  const [quantity, setQuantity] = useState(1);

  // We are keeping variant selection simple for the mock.
  // In a full Medusa integration we would map selected options to a variant.
  
  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    await addItem(product, selectedVariant, quantity);
  };

  return (
    <div className="space-y-8">
      {/* Price */}
      <div className="text-3xl font-bold text-primary">
        S/ {(selectedVariant?.calculated_price ?? product.price.calculated_price).toFixed(2)}
      </div>

      {/* Variants (Tallas) - Mock Implementation */}
      {product.options && product.options.map((option: any) => (
        <div key={option.id} className="space-y-4">
          <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground">{option.title}</h3>
          <div className="flex flex-wrap gap-3">
            {option.values.map((val: any) => {
              // Find if this variant is active
              const isActive = selectedVariant?.options?.some((o: any) => o.value === val.value);
              
              return (
                <button
                  key={val.id}
                  onClick={() => {
                    // Find variant that matches this option
                    const nextVar = product.variants.find((v: any) => 
                      v.options.some((o: any) => o.value === val.value)
                    );
                    if (nextVar) setSelectedVariant(nextVar);
                  }}
                  className={`min-w-12 h-12 px-4 border rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "hover:border-primary border-input"
                  }`}
                >
                  {val.value}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* Add To Cart Button */}
      <div className="pt-6 border-t flex gap-4">
        <div className="flex items-center border rounded-md h-12 w-32 border-input">
          <button 
            type="button" 
            className="flex-1 hover:bg-muted transition-colors h-full"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </button>
          <span className="flex-1 text-center font-medium">{quantity}</span>
          <button 
            type="button" 
            className="flex-1 hover:bg-muted transition-colors h-full"
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>
        </div>
        
        <Button 
          onClick={handleAddToCart} 
          disabled={!selectedVariant || isAdding}
          className="flex-1 h-12 text-lg font-semibold"
        >
          {isAdding ? "Añadiendo..." : "Añadir al Carrito"}
        </Button>
      </div>
      
      {/* Short Description */}
      <div className="pt-8 prose prose-sm text-muted-foreground">
        <h3 className="text-foreground">Descripción del Producto</h3>
        <p>{product.description}</p>
        <ul className="mt-4 space-y-2 list-disc pl-4">
          <li>Diseño exclusivo Delfer</li>
          <li>Comodidad garantizada para tu día a día</li>
          <li>Materiales de primera calidad</li>
        </ul>
      </div>
    </div>
  );
}
