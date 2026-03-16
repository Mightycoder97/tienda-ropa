"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Filter, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function FilterSidebar({ currentSize, currentColor }: { currentSize?: string, currentColor?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams]
  );

  const handleFilter = (key: string, value: string) => {
    // toggle off if already selected
    const isSelected = searchParams.get(key) === value;
    const queryString = createQueryString(key, isSelected ? "" : value);
    router.push(`${pathname}?${queryString}`, { scroll: false });
  };

  const sizes = ["S", "M", "L", "Única"];
  const colors = ["Negro", "Blanco", "Verde"];

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-semibold mb-4 text-lg border-b pb-2">Talla</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const isSelected = currentSize === size;
            return (
              <button
                key={size}
                onClick={() => handleFilter("size", size)}
                className={`w-10 h-10 rounded-md border text-sm font-medium transition-colors ${
                  isSelected ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-4 text-lg border-b pb-2">Color</h3>
        <div className="flex flex-col gap-3">
          {colors.map((color) => {
            const isSelected = currentColor === color;
            return (
              <label key={color} className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={isSelected}
                  onChange={() => handleFilter("color", color)}
                />
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                  isSelected ? "bg-primary border-primary text-primary-foreground" : "group-hover:border-primary border-input"
                }`}>
                  {isSelected && (
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={isSelected ? "font-medium" : "text-muted-foreground group-hover:text-foreground"}>
                  {color}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile/Tablet Filter Drawer Trigger */}
      <div className="md:hidden mb-6 flex justify-end">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger
            render={
              <Button variant="outline" className="w-full sm:w-auto h-12">
                <Filter className="w-4 h-4 mr-2" />
                Filtrar Productos
              </Button>
            }
          />
          <SheetContent side="bottom" className="h-[80vh] rounded-t-xl sm:h-full sm:rounded-none sm:max-w-md sm:side-left pt-6">
            <SheetHeader className="mb-6 text-left border-b pb-4">
              <SheetTitle className="text-2xl font-serif">Filtros</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto pr-4 h-full pb-20">
              <FilterContent />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-background">
              <Button className="w-full" onClick={() => setIsOpen(false)}>Mostrar Resultados</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Sticky Sidebar */}
      <div className="hidden md:block sticky top-32 lg:top-40">
        <FilterContent />
      </div>
    </>
  );
}
