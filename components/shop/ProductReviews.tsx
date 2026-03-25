"use client";

import { useState, useEffect } from "react";
import { useReviewsStore, Review } from "@/store/reviews";
import { Star, MessageSquare, Send, User, ChevronDown, Filter } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";

interface ProductReviewsProps {
  productId: number;
}

export function ProductReviews({ productId }: ProductReviewsProps) {
  const { data: session } = useSession();
  const { reviews, addReview } = useReviewsStore();
  const [mounted, setMounted] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const productReviews = reviews.filter((r) => r.productId === productId);
  const averageRating = productReviews.length > 0 
    ? productReviews.reduce((acc, r) => acc + r.rating, 0) / productReviews.length 
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newReview: Review = {
        id: Math.random().toString(36).substr(2, 9),
        productId,
        userName: session?.user?.name || "Anonymous User",
        rating,
        comment,
        date: new Date().toISOString(),
      };
      
      addReview(newReview);
      setComment("");
      setRating(5);
      setIsSubmitting(false);
    }, 800);
  };

  if (!mounted) return null;

  return (
    <div className="mt-20 border-t border-stone-100 dark:border-gray-800 pt-16">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Review Summary */}
        <div className="lg:w-1/3 space-y-8">
          <h2 className="text-4xl font-black text-primary dark:text-white logo tracking-tight">
            Customer Reviews.
          </h2>
          <div className="p-8 bg-stone-50 dark:bg-gray-900 rounded-[2.5rem] border border-stone-100 dark:border-gray-800">
            <div className="flex items-center gap-6 mb-8">
              <div className="text-6xl font-black text-primary dark:text-white font-mono">
                {averageRating.toFixed(1)}
              </div>
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={cn(
                        "h-5 w-5",
                        s <= Math.round(averageRating) ? "text-accent fill-accent" : "text-stone-300 dark:text-gray-700"
                      )}
                    />
                  ))}
                </div>
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">
                  Based on {productReviews.length} reviews
                </p>
              </div>
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = productReviews.filter(r => r.rating === star).length;
                const percentage = productReviews.length > 0 ? (count / productReviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-4">
                    <span className="text-[10px] font-black w-4 text-gray-500">{star}</span>
                    <div className="flex-1 h-2 bg-stone-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent transition-all duration-1000" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-black w-6 text-gray-400">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-8 bg-primary dark:bg-accent rounded-[2.5rem] text-white dark:text-primary">
            <h3 className="text-xl font-black mb-4 italic font-serif">Share your thoughts.</h3>
            <p className="text-sm font-medium opacity-80 mb-6 leading-relaxed">
              If you've purchased this item, we'd love to hear your feedback. Your review helps others make informed choices.
            </p>
            {session ? (
              <button 
                onClick={() => document.getElementById('review-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full py-4 bg-white dark:bg-primary text-primary dark:text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:scale-105 transition-transform"
              >
                WRITE A REVIEW
              </button>
            ) : (
              <Link href="/auth/signin">
                <Button variant="secondary" className="w-full rounded-full">SIGN IN TO REVIEW</Button>
              </Link>
            )}
          </div>
        </div>

        {/* Reviews List & Form */}
        <div className="lg:w-2/3 space-y-12">
          {/* Review Form */}
          {session && (
            <div id="review-form" className="bg-white dark:bg-gray-900 border border-stone-100 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
              <h3 className="text-xl font-black text-primary dark:text-white mb-6 logo">Write your review.</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Rate this product:</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-125 focus:outline-none"
                      >
                        <Star className={cn(
                          "h-6 w-6",
                          star <= rating ? "text-accent fill-accent" : "text-stone-200 dark:text-gray-700"
                        )} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Describe your experience with this product..."
                    className="w-full h-32 p-6 bg-stone-50 dark:bg-gray-800 rounded-3xl border-none focus-visible:ring-accent text-sm resize-none"
                    required
                  />
                  <div className="absolute bottom-4 right-4">
                    <Button 
                      type="submit" 
                      disabled={isSubmitting} 
                      className="rounded-full px-8 py-2 h-auto text-[10px] tracking-widest gap-2"
                    >
                      {isSubmitting ? "POSTING..." : "POST REVIEW"}
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Reviews list */}
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-stone-50 dark:border-gray-800 pb-4">
              <h3 className="text-lg font-black text-primary dark:text-white uppercase tracking-widest">
                All Reviews <span className="text-accent">({productReviews.length})</span>
              </h3>
              <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest cursor-pointer hover:text-accent transition-colors">
                <Filter className="h-3 w-3" />
                Sort By Newest
              </div>
            </div>

            <div className="space-y-10">
              {productReviews.map((review) => (
                <div key={review.id} className="group animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-start gap-6">
                    <div className="h-12 w-12 rounded-full overflow-hidden bg-stone-100 dark:bg-gray-800 flex-shrink-0 flex items-center justify-center p-2 border border-stone-100 dark:border-gray-700">
                      <User className="h-6 w-6 text-stone-300 dark:text-gray-600" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <p className="font-black text-primary dark:text-white text-sm">{review.userName}</p>
                          <div className="flex gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={cn(
                                "h-3 w-3",
                                s <= review.rating ? "text-accent fill-accent" : "text-stone-200 dark:text-gray-800"
                              )} />
                            ))}
                          </div>
                        </div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          {new Date(review.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic border-l-2 border-stone-100 dark:border-gray-800 pl-6 group-hover:border-accent transition-colors">
                        "{review.comment}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
