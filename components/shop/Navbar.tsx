"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, ShoppingCart, Heart, Search } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";
import { CurrencySwitcher } from "./CurrencySwitcher";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { items: cartItems } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartItemCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;
  const wishlistCount = wishlistItems?.length || 0;

  return (
    <header 
      className={cn(
        "sticky top-0 z-[100] w-full transition-all duration-300",
        isScrolled 
          ? "bg-white/80 dark:bg-gray-950/80 backdrop-blur-md shadow-sm border-b border-stone-100 dark:border-gray-800" 
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary dark:bg-accent rounded-xl group-hover:rotate-6 transition-transform">
            <ShoppingBag className="h-6 w-6 text-white dark:text-primary" />
          </div>
          <span className="text-2xl font-black tracking-tight text-primary dark:text-white logo">
            ModernStore
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-12">
          {[
            { name: "PRODUCTS", href: "/products" },
            { name: "SEARCH", href: "/search" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-xs font-black tracking-[0.2em] transition-colors",
                pathname === item.href 
                  ? "text-primary dark:text-accent font-black" 
                  : "text-gray-500 hover:text-primary dark:hover:text-accent"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <CurrencySwitcher />
          <UserMenu />
          <ThemeToggle />
          
          <Link href="/wishlist" className="relative p-2 hover:bg-stone-100 dark:hover:bg-gray-800 rounded-full transition-colors group">
            <Heart className={cn(
              "h-6 w-6 transition-colors",
              wishlistCount > 0 
                ? "text-accent fill-current" 
                : "text-gray-700 dark:text-gray-300 group-hover:text-accent"
            )} />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 bg-primary dark:bg-white text-white dark:text-primary text-[8px] font-black flex items-center justify-center rounded-full border border-white dark:border-gray-950">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" className="relative p-2 hover:bg-stone-100 dark:hover:bg-gray-800 rounded-full transition-colors group">
            <ShoppingCart className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-primary dark:group-hover:text-accent" />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 h-5 w-5 bg-accent text-primary text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white dark:border-gray-950">
                {cartItemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
