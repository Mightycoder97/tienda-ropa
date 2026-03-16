"use client";

import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, subtotal, totalItems } = useCartStore();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4">Checkout Vacio</h1>
        <p className="text-muted-foreground mb-8">No tienes productos en tu carrito para proceder al pago.</p>
        <Button onClick={() => router.push("/")} className="w-full">
          Volver a la tienda
        </Button>
      </div>
    );
  }

  const shipping = 15.00;
  const total = subtotal() + shipping;

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Formulario de Checkout */}
        <div className="lg:col-span-7 space-y-8">
          
          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">1. Información de Contacto</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input id="email" type="email" placeholder="ejemplo@correo.com" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">2. Dirección de Envío</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Nombre</Label>
                <Input id="firstName" placeholder="Nombre" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Apellidos</Label>
                <Input id="lastName" placeholder="Apellidos" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input id="address" placeholder="Av. Principal 123" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">Ciudad</Label>
                <Input id="city" placeholder="Lima" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono Móvil</Label>
                <Input id="phone" placeholder="987654321" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">3. Método de Pago (Local Perú)</h2>
            <div className="flex flex-col gap-4">
              <label className="flex items-center justify-between p-4 border rounded-md cursor-pointer hover:border-primary transition-colors">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="mercadopago" className="w-4 h-4 text-primary" defaultChecked />
                  <span className="font-medium">Tarjeta o Efectivo (MercadoPago)</span>
                </div>
              </label>
              
              <label className="flex items-center justify-between p-4 border rounded-md cursor-pointer hover:border-primary transition-colors bg-muted/20">
                <div className="flex items-center gap-3">
                  <input type="radio" name="payment" value="transferencia" className="w-4 h-4 text-primary" />
                  <span className="font-medium">Transferencia Directa (Bcp, Yape, Plin)</span>
                </div>
              </label>
            </div>
          </section>

          <Button className="w-full text-lg h-14" onClick={() => alert("Simulación de Pagar Orden con éxito")}>
            Pagar Orden - S/ {total.toFixed(2)}
          </Button>
        </div>

        {/* Resumen del Pedido */}
        <div className="lg:col-span-5">
          <div className="bg-muted p-6 rounded-xl sticky top-24">
            <h2 className="text-xl font-semibold mb-6">Resumen del Pedido</h2>
            
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="relative w-16 h-16 rounded-md overflow-hidden bg-background border flex-shrink-0">
                    <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary/80 text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                      {item.quantity}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium line-clamp-1">{item.title}</h3>
                  </div>
                  <div className="text-sm font-medium">
                    S/ {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({totalItems()} items)</span>
                <span className="font-medium">S/ {subtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Envío</span>
                <span className="font-medium">S/ {shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t text-lg font-bold">
                <span>Total a Pagar</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
            </div>
            
            <p className="mt-8 text-xs text-center text-muted-foreground">
              Tus datos están protegidos y encriptados de manera segura.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
