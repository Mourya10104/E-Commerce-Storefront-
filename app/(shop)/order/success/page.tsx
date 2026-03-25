"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { useOrdersStore, Order } from "@/store/orders";
import { CheckCircle2, Package, Calendar, ArrowRight, History, Mail, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Suspense, useState, useEffect as useMountEffect } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const { addOrder, orders } = useOrdersStore();
  const orderId = searchParams.get("orderId");
  const hasSaved = useRef(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    if (orderId && emailStatus === "idle") {
      const timer = setTimeout(() => {
        setEmailStatus("sending");
        setTimeout(() => {
          setEmailStatus("sent");
        }, 3000);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [orderId, emailStatus]);

  useEffect(() => {
    if (!orderId) {
      router.push("/products");
      return;
    }

    // Only save if we haven't already saved this specific orderId
    const isAlreadySaved = orders.some(o => o.id === orderId);

    if (!hasSaved.current && !isAlreadySaved && items.length > 0) {
      const newOrder: Order = {
        id: orderId,
        items: items.map(item => ({
          product: {
            id: item.id,
            title: item.title,
            price: item.price,
            description: "", // Simplified
            category: item.category,
            image: item.image,
            rating: { rate: 0, count: 0 }
          },
          quantity: item.quantity
        })),
        total: getTotal(),
        date: new Date().toISOString(),
        status: "processing"
      };

      addOrder(newOrder);
      hasSaved.current = true;
      clearCart();
    }
  }, [orderId, router, clearCart, items, getTotal, addOrder, orders]);

  if (!orderId) return null;

  // In a real app, we'd fetch order details from an API/DB using orderId
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

  return (
    <div className="max-w-2xl w-full text-center">
      <div className="mb-8 flex justify-center">
        <div className="rounded-full bg-green-100 dark:bg-green-900/30 p-4">
          <CheckCircle2 className="h-16 w-16 text-green-600 dark:text-green-500" />
        </div>
      </div>
      
      <h1 className="text-4xl font-extrabold mb-4">Order Confirmed!</h1>
      <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
        Thank you for your purchase. Your order has been placed successfully.
      </p>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 mb-8 text-left border border-gray-100 dark:border-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Package className="h-5 w-5 text-blue-500" />
              <div>
                <p className="font-semibold">Order ID</p>
                <p className="text-gray-500">{orderId}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="h-5 w-5 text-blue-500" />
              <div>
                <p className="font-semibold">Estimated Delivery</p>
                <p className="text-gray-500">{estimatedDelivery.toLocaleDateString()}</p>
              </div>
            </div>
          </div>
            <div className="space-y-2">
            <p className="font-semibold text-sm">Status</p>
            <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 uppercase tracking-widest">
              Processing
            </span>
          </div>
        </div>

        {/* Email Simulation Banner */}
        <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className={cn(
                "p-2 rounded-lg transition-colors",
                emailStatus === "sent" ? "bg-green-100 dark:bg-green-900/30 text-green-600" : "bg-stone-100 dark:bg-gray-800 text-gray-400"
              )}>
                 <Mail className="h-4 w-4" />
              </div>
              <div className="text-left">
                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Confirmation Email</p>
                 <p className="text-xs font-bold text-primary dark:text-white">
                    {emailStatus === "idle" && "Queueing email..."}
                    {emailStatus === "sending" && "Sending to your inbox..."}
                    {emailStatus === "sent" && "Sent successfully!"}
                 </p>
              </div>
           </div>
           {emailStatus === "sending" && <Loader2 className="h-4 w-4 animate-spin text-accent" />}
           {emailStatus === "sent" && <Check className="h-4 w-4 text-green-500" />}
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-4">
        <Link href="/products">
          <Button size="lg" className="px-8 shadow-lg shadow-blue-500/20 w-full md:w-auto">
            Continue Shopping
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
        <Link href="/order/history">
          <Button variant="outline" size="lg" className="px-8 w-full md:w-auto gap-2">
            <History className="h-4 w-4" />
            View Order History
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16 flex flex-col items-center">
      <Suspense fallback={<div className="text-center p-12">Confirming order details...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
