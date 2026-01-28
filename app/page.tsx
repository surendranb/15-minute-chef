"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { Camera, LogOut, Loader2, Sparkles, Utensils, User, ChefHat } from "lucide-react";
import RecipeCard from "@/components/RecipeCard";
import { motion, AnimatePresence } from "framer-motion";

const CHEF_LOGS = [
  "Scanning ingredients...",
  "Consulting the archives...",
  "Checking spice levels...",
  "Plating 3 healthy options...",
  "Finishing touches..."
];

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [logIndex, setLogIndex] = useState(0);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return router.push("/login");
      setUser(user);
      fetchCredits();
      setLoading(false);
    };
    checkUser();
  }, []);

  useEffect(() => {
    if (analyzing) {
      const interval = setInterval(() => {
        setLogIndex((prev) => (prev + 1) % CHEF_LOGS.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [analyzing]);

  const fetchCredits = async () => {
    try {
      const res = await fetch("/api/credits");
      const data = await res.json();
      setCredits(data.credits || 0);
    } catch (err) {
      console.error("Failed to fetch credits");
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    setRecipes([]);
    setLogIndex(0);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          body: JSON.stringify({ image: base64 }),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.error || "Chef encountered an error.");
        }

        if (data.recipes) {
          setRecipes(data.recipes);
          fetchCredits();
        } else {
          throw new Error("Invalid response from Chef.");
        }
      } catch (err: any) {
        alert(err.message || "Failed to connect to chef.");
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  if (loading) return null;

  return (
    <main className="min-h-screen bg-white dark:bg-black overflow-x-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-zinc-100 dark:border-zinc-900 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
              <Utensils size={16} className="text-white dark:text-black" />
            </div>
            <h1 className="font-serif text-xl tracking-tight hidden sm:block">15-Minute Chef</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">Balance</span>
              <span className="font-bold text-sm tracking-tighter">{credits} Credits</span>
            </div>
            <button 
              onClick={() => supabase.auth.signOut().then(() => router.push("/login"))}
              className="p-2.5 bg-zinc-100 dark:bg-zinc-900 rounded-full hover:opacity-70 transition-all"
            >
              <LogOut size={16} className="text-zinc-500" />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        {!recipes.length && !analyzing ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center space-y-10"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-orange-500/20 blur-3xl rounded-full animate-pulse"></div>
              <h2 className="relative font-serif text-6xl sm:text-8xl tracking-tighter leading-none">
                Stop Thinking. <br />
                <span className="text-gradient italic">Start Eating.</span>
              </h2>
            </div>
            
            <p className="max-w-md mx-auto text-zinc-500 text-lg sm:text-xl font-medium leading-relaxed">
              Upload a photo of your fridge and let Gemma 3 craft your 15-minute healthy dinner.
            </p>

            <label className="cursor-pointer group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-[28px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-black dark:bg-white text-white dark:text-black px-10 py-6 rounded-[24px] font-bold text-lg flex items-center gap-3 shadow-2xl active:scale-95 transition-transform">
                <Camera size={24} />
                Analyze Fridge
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </div>
            </label>
          </motion.div>
        ) : analyzing ? (
          <div className="flex flex-col items-center justify-center py-40 space-y-8">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-zinc-100 dark:border-zinc-900 border-t-orange-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <ChefHat size={24} className="text-orange-500" />
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.p 
                key={logIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-mono text-xs uppercase tracking-[0.3em] text-orange-500 font-bold"
              >
                {CHEF_LOGS[logIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-20">
            <div className="text-center space-y-4">
              <h2 className="font-serif text-5xl tracking-tight">Today's Plating</h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">Select your healthy 15-minute option</p>
            </div>

            <div className="flex snap-carousel gap-6 overflow-x-auto pb-12 px-4 -mx-6">
              {recipes.map((r, i) => (
                <RecipeCard key={i} recipe={r} index={i} />
              ))}
            </div>

            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              onClick={() => { setRecipes([]); setAnalyzing(false); }}
              className="w-full py-6 text-zinc-400 text-[10px] font-bold uppercase tracking-[0.3em] border border-dashed border-zinc-200 dark:border-zinc-800 rounded-[32px] hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-all"
            >
              Flush Memory & Start Over
            </motion.button>
          </div>
        )}
      </div>
    </main>
  );
}
