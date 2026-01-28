"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";
import { Mail, Loader2, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'info' | 'error' } | null>(null);
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Supabase Auth Error:", error);
      setMessage({ text: error.message, type: 'error' });
    } else {
      setMessage({ text: "Magic link sent! Check your inbox.", type: 'info' });
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-white dark:bg-black">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-12 text-center"
      >
        <div className="space-y-4">
          <div className="inline-block p-4 bg-zinc-50 dark:bg-zinc-900 rounded-3xl mb-4">
            <Sparkles size={32} className="text-orange-500" />
          </div>
          <h1 className="font-serif text-5xl tracking-tight">15-Minute Chef</h1>
          <p className="text-zinc-500 font-medium">The ultimate zero-retention cooking assistant.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative group">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-6 py-5 rounded-[24px] border border-zinc-100 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-900/50 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all text-center font-medium"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-5 bg-black dark:bg-white text-white dark:text-black rounded-[24px] font-bold uppercase text-xs tracking-widest hover:opacity-90 disabled:opacity-50 shadow-2xl active:scale-[0.98] transition-all"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : (
              <>
                Send Magic Link
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {message && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-xs font-bold uppercase tracking-widest ${message.type === 'error' ? 'text-red-500' : 'text-orange-500'}`}
          >
            {message.text}
          </motion.p>
        )}

        <div className="pt-12">
          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400">Secured by Supabase Auth</p>
        </div>
      </motion.div>
    </div>
  );
}