import { getProduct, getProducts } from "@/lib/products";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, Truck, ShieldCheck, ArrowLeft, ChevronRight, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ProductActions } from "./ProductActions";
import { ProductReviews } from "@/components/shop/ProductReviews";
import { StarRating } from "@/components/shop/StarRating";
import { Price } from "@/components/shop/Price";

interface ProductPageProps {
  params: { id: string };
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <Link 
        href="/products" 
        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-accent mb-12 transition-all group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
        <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-stone-50 dark:bg-gray-900/50 p-12 md:p-20 shadow-sm border border-stone-100 dark:border-gray-800">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority={true}
            className="object-contain p-12 transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute top-8 right-8">
             <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-stone-100 dark:border-gray-700">
                <ShieldCheck className="h-6 w-6 text-accent" />
             </div>
          </div>
        </div>

        <div className="flex flex-col py-4">
          <p className="text-[10px] font-black text-accent uppercase tracking-[0.4em] mb-6">
            {product.category}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-primary dark:text-gray-100 mb-8 leading-[1.1] logo tracking-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-6 mb-10">
            <StarRating rate={product.rating.rate} count={product.rating.count} size={18} />
            <div className="h-4 w-[1px] bg-stone-200 dark:bg-gray-800" />
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{product.rating.count} Verified Reviews</span>
          </div>

          <div className="flex items-baseline gap-4 mb-10">
            <Price amount={product.price} className="text-5xl font-black text-primary dark:text-gray-100 font-mono tracking-tighter" />
            <Price amount={product.price * 1.2} className="text-sm font-bold text-gray-400 line-through font-mono" />
          </div>

          <div className="prose prose-sm dark:prose-invert max-w-none mb-12 text-gray-600 dark:text-gray-400 leading-relaxed italic border-l-4 border-accent/20 pl-6">
            {product.description}
          </div>

          <div className="mb-12">
            <ProductActions product={product} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-12 border-t border-stone-100 dark:border-gray-800">
            <div className="flex items-start gap-4 p-6 bg-stone-50 dark:bg-gray-900 rounded-[2rem] border border-stone-100 dark:border-gray-800 group hover:border-accent/20 transition-colors">
              <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                <Truck className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs font-black text-primary dark:text-white uppercase tracking-widest mb-1">Express Shipping</p>
                <p className="text-[10px] font-bold text-gray-400 leading-tight">Free delivery on orders over $100</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-stone-50 dark:bg-gray-900 rounded-[2rem] border border-stone-100 dark:border-gray-800 group hover:border-accent/20 transition-colors">
              <div className="p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                <RefreshCcw className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs font-black text-primary dark:text-white uppercase tracking-widest mb-1">Free Returns</p>
                <p className="text-[10px] font-bold text-gray-400 leading-tight">30-day no-questions-asked returns</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductReviews productId={product.id} />
    </div>
  );
}
