"use client";

import { useRef, useState } from "react";
import { Clock, Flame, Download, ChefHat, Sparkles } from "lucide-react";
import html2canvas from "html2canvas";
import { motion } from "framer-motion";

interface Recipe {
  title: string;
  time: string;
  calories: number;
  macros: { protein: string; carbs: string; fat: string };
  ingredients: string[];
  instructions: string[];
}

export default function RecipeCard({ recipe, index }: { recipe: Recipe; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (cardRef.current) {
      setIsDownloading(true);
      
      // Use onclone to modify the element before capturing
      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        backgroundColor: "#000000",
        logging: false,
        useCORS: true,
        onclone: (clonedDoc) => {
          // Find the scrollable container in the cloned document
          const scrollableDiv = clonedDoc.querySelector('.recipe-content') as HTMLElement;
          if (scrollableDiv) {
            scrollableDiv.style.maxHeight = 'none';
            scrollableDiv.style.overflow = 'visible';
          }
        }
      });

      const link = document.createElement("a");
      link.download = `${recipe.title.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      setIsDownloading(false);
    }
  };

  const accentColor = index === 0 ? "border-orange-500/30" : index === 1 ? "border-emerald-500/30" : "border-blue-500/30";
  const glowColor = index === 0 ? "from-orange-500/5" : index === 1 ? "from-emerald-500/5" : "from-blue-500/5";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex-shrink-0 w-[310px] snap-item px-2 flex flex-col"
    >
      <div className={`relative group flex-grow`}>
        <div className={`absolute -inset-1 bg-gradient-to-b ${glowColor} to-transparent blur-xl opacity-50`}></div>
        
        <div
          ref={cardRef}
          className={`relative bg-white dark:bg-zinc-950 border ${accentColor} rounded-[28px] overflow-hidden shadow-xl flex flex-col`}
        >
          {/* Header */}
          <div className="p-5 bg-zinc-900 text-white">
            <div className="flex justify-between items-start gap-3">
              <h3 className="font-serif text-2xl leading-tight tracking-tight">{recipe.title}</h3>
              <ChefHat size={16} className="text-orange-500 mt-1 shrink-0" />
            </div>
            <div className="flex gap-4 mt-3 font-mono text-[9px] uppercase tracking-widest text-zinc-500">
              <span className="flex items-center gap-1.5"><Clock size={10} /> {recipe.time}</span>
              <span className="flex items-center gap-1.5"><Flame size={10} /> {recipe.calories} KCAL</span>
            </div>
          </div>
          
          {/* Body - Added 'recipe-content' class for targeted expansion during capture */}
          <div className="recipe-content p-5 space-y-6 max-h-[380px] overflow-y-auto custom-scrollbar">
            {/* Macros */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "P", val: recipe.macros.protein },
                { label: "C", val: recipe.macros.carbs },
                { label: "F", val: recipe.macros.fat }
              ].map((m, i) => (
                <div key={i} className="text-center py-2 bg-zinc-50 dark:bg-zinc-900/50 rounded-xl border border-zinc-100 dark:border-zinc-800/50">
                  <p className="font-mono text-[8px] uppercase text-zinc-400 mb-0.5">{m.label}</p>
                  <p className="text-[11px] font-bold">{m.val}</p>
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div className="space-y-2">
              <p className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-zinc-400">Ingredients</p>
              <div className="flex flex-wrap gap-1.5">
                {recipe.ingredients.map((ing, i) => (
                  <span key={i} className="text-[10px] font-medium px-2 py-1 bg-zinc-50 dark:bg-zinc-900/80 rounded-lg text-zinc-600 dark:text-zinc-400 border border-zinc-100 dark:border-zinc-800">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div className="space-y-3 pb-2">
              <p className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-zinc-400">Instructions</p>
              <ol className="space-y-2.5">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3 leading-snug">
                    <span className="flex-shrink-0 w-5 h-5 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-full flex items-center justify-center text-[9px] font-bold">
                      {i+1}
                    </span>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-300 pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="px-5 py-3 bg-zinc-50 dark:bg-zinc-900/30 border-t border-zinc-100 dark:border-zinc-800/50 flex justify-between items-center">
            <p className="font-mono text-[7px] uppercase tracking-[0.2em] text-zinc-400">Gemma 3 • 15min Chef</p>
            <Sparkles size={8} className="text-orange-500 opacity-50" />
          </div>
        </div>
      </div>
      
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="mt-4 w-full flex items-center justify-center gap-2 py-4 bg-black dark:bg-white text-white dark:text-black rounded-[20px] text-[11px] font-bold tracking-widest uppercase shadow-lg active:scale-[0.98] transition-all"
      >
        <Download size={14} />
        {isDownloading ? "Capturing..." : "Save to Photos"}
      </button>
    </motion.div>
  );
}
