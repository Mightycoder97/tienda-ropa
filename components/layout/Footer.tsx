import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t">
      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="text-3xl font-bold tracking-tighter">
              DELFER
            </Link>
            <p className="text-primary-foreground/80 max-w-sm text-sm">
              Tu tienda de ropa interior y pijamas de confianza. Diseños exclusivos y comodidad inigualable para tu día a día.
            </p>
            <div className="pt-4">
              <p className="font-semibold mb-2 text-sm">Suscríbete a nuestro boletín</p>
              <form className="flex flex-col sm:flex-row max-w-sm gap-2">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  className="flex h-10 w-full rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-3 py-2 text-sm placeholder:text-primary-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary-foreground"
                  required
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-primary-foreground text-primary h-10 px-6 py-2 text-sm font-medium hover:bg-primary-foreground/90 transition-colors w-full sm:w-auto mt-2 sm:mt-0"
                >
                  Suscribir
                </button>
              </form>
            </div>
          </div>

          {/* Links: Shop */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Tienda</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/collections/novedades" className="hover:text-primary-foreground transition-colors">
                  Novedades
                </Link>
              </li>
              <li>
                <Link href="/collections/ropa-interior" className="hover:text-primary-foreground transition-colors">
                  Ropa Interior
                </Link>
              </li>
              <li>
                <Link href="/collections/pijamas" className="hover:text-primary-foreground transition-colors">
                  Pijamas
                </Link>
              </li>
              <li>
                <Link href="/collections/ofertas" className="hover:text-primary-foreground transition-colors">
                  Ofertas
                </Link>
              </li>
            </ul>
          </div>

          {/* Links: Support */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Soporte</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link href="/faq" className="hover:text-primary-foreground transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/envios" className="hover:text-primary-foreground transition-colors">
                  Envíos y Devoluciones
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-primary-foreground transition-colors">
                  Contáctanos
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-primary-foreground transition-colors">
                  Términos y Condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/70">
            © {new Date().getFullYear()} Delfer Store. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4 text-primary-foreground/80">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
