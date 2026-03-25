"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ShoppingBag, Lock, Mail, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        callbackUrl: "/",
        redirect: true,
      });
      if (result?.error) {
        setError("Invalid email or password. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8 bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-2xl shadow-primary/5 dark:shadow-none border border-stone-100 dark:border-gray-800 transition-all">
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-primary dark:bg-accent rounded-2xl shadow-lg shadow-primary/20 dark:shadow-none mb-4">
            <ShoppingBag className="h-8 w-8 text-white dark:text-primary" />
          </div>
          <h1 className="text-4xl font-black text-primary dark:text-white logo tracking-tight">
            Welcome Back
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Sign in to access your curated wishlist and order history.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-11 bg-stone-50 dark:bg-gray-800 border-none focus-visible:ring-accent h-12"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-11 bg-stone-50 dark:bg-gray-800 border-none focus-visible:ring-accent h-12"
                required
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-bold text-red-500 text-center animate-bounce">
              {error}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full h-14 text-sm tracking-widest gap-2 bg-primary dark:bg-accent text-white dark:text-primary hover:scale-[1.02] active:scale-[0.98]"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                SIGN IN <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>

        <div className="pt-6 text-center">
          <p className="text-xs text-gray-400">
            For demo purposes, use <span className="text-accent font-bold">any email</span> and <span className="text-accent font-bold">password</span>
          </p>
        </div>
      </div>
    </div>
  );
}
