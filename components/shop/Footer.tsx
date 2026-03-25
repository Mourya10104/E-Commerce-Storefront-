import Link from "next/link";
import { Store, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20 px-4 mt-20">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 text-2xl font-black text-accent logo">
              <Store className="h-7 w-7" />
              <span>ModernStore</span>
            </Link>
            <p className="text-gray-400 text-sm font-bold leading-relaxed">
              Curating the finest pieces for the modern lifestyle. Quality and aesthetics redefined.
            </p>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-accent">Navigation</h3>
            <ul className="space-y-4 text-sm font-bold text-gray-400">
              <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/products?category=electronics" className="hover:text-white transition-colors">Tech & Gear</Link></li>
              <li><Link href="/products?category=jewelery" className="hover:text-white transition-colors">House & Home</Link></li>
              <li><Link href="/search" className="hover:text-white transition-colors">Search Store</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-accent">Support</h3>
            <ul className="space-y-4 text-sm font-bold text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-accent">Newsletter</h3>
            <p className="text-xs text-gray-400 font-bold">Secure a 10% discount on your first acquisition.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-[10px] font-black tracking-widest flex-1 focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-primary rounded-full px-6 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-white transition-colors">
                JOIN
              </button>
            </div>
            <div className="flex gap-4 pt-4">
              <Twitter className="h-4 w-4 text-gray-400 hover:text-accent cursor-pointer transition-colors" />
              <Instagram className="h-4 w-4 text-gray-400 hover:text-accent cursor-pointer transition-colors" />
              <Facebook className="h-4 w-4 text-gray-400 hover:text-accent cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase text-center">
          © 2024 MODERNSTORE — ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
