import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ShoppingBag, Sparkles, ShieldCheck, Truck } from 'lucide-react';
import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-primary px-4 md:px-12">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left space-y-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-xs font-black text-white tracking-[0.2em] uppercase">New Collection 2024</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[1] logo italic">
              Simple. <br />
              <span className="text-accent underline decoration-white/10">Sophisticated.</span>
            </h1>
            <p className="text-lg text-gray-400 font-bold leading-relaxed max-w-md">
              Discover a curated selection of premium pieces designed for the modern lifestyle. Quality meets aesthetic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/products">
                <Button size="lg" className="h-16 px-10 gap-3 text-sm tracking-[0.2em] uppercase shadow-2xl shadow-accent/20">
                  Shop Now
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/products?category=electronics">
                <Button variant="outline" size="lg" className="h-16 px-10 border-white/20 text-white hover:bg-white hover:text-primary tracking-[0.2em] uppercase">
                  Discover Best
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:block relative h-[600px] group">
            <div className="absolute inset-0 bg-accent/10 rounded-[3rem] rotate-3 group-hover:rotate-6 transition-transform duration-700" />
            <div className="absolute inset-0 bg-white border border-white/10 rounded-[3rem] -rotate-3 group-hover:-rotate-1 transition-transform duration-700 shadow-2xl overflow-hidden">
               <Image 
                src="/hero-product.png" 
                alt="Featured Premium Backpack"
                fill
                className="object-contain p-12 scale-110 group-hover:scale-125 transition-transform duration-1000"
                priority
               />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-gray-950 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="p-6 bg-stone-50 dark:bg-gray-900 rounded-[2rem] group-hover:bg-accent/10 transition-colors">
                <Truck className="h-10 w-10 text-primary dark:text-gray-100 group-hover:text-accent" />
              </div>
              <h3 className="text-xl font-black logo italic">Fast Shipping</h3>
              <p className="text-sm text-gray-400 font-bold">Complimentary delivery on all orders over $150.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="p-6 bg-stone-50 dark:bg-gray-900 rounded-[2rem] group-hover:bg-accent/10 transition-colors">
                <ShieldCheck className="h-10 w-10 text-primary dark:text-gray-100 group-hover:text-accent" />
              </div>
              <h3 className="text-xl font-black logo italic">Secure Payment</h3>
              <p className="text-sm text-gray-400 font-bold">Your security is our priority. Encrypted Stripe payments.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="p-6 bg-stone-50 dark:bg-gray-900 rounded-[2rem] group-hover:bg-accent/10 transition-colors">
                <ShoppingBag className="h-10 w-10 text-primary dark:text-gray-100 group-hover:text-accent" />
              </div>
              <h3 className="text-xl font-black logo italic">Curated Quality</h3>
              <p className="text-sm text-gray-400 font-bold">Hand-picked collection from around the globe.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
