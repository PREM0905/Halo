"use client";

import { useState, useEffect } from 'react';
import { X, Loader2, Coffee, GraduationCap, PartyPopper, Trophy } from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from './ThemeProvider';

interface CreateCircleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

// Pre-defined "Quick Vibe" shortcuts
const quickVibes = [
    { icon: Trophy, label: 'Gully Sports', cat: 'Event', defaultName: 'Gully Cricket Match' },
    { icon: Coffee, label: 'Chai Break', cat: 'Chill', defaultName: 'Chai & Gossip at Tapri' },
    { icon: GraduationCap, label: 'Exam Grind', cat: 'Study', defaultName: 'Last Minute Study Sesh' },
    { icon: PartyPopper, label: 'House Party', cat: 'Event', defaultName: 'Weekend House Party' },
];

const categories = ['Chill', 'Study', 'Event', 'Food'];

export default function CreateCircleModal({ isOpen, onClose, onSuccess }: CreateCircleModalProps) {
  const { theme } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false); // For animation timing
  const [selectedQuickVibe, setSelectedQuickVibe] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Chill',
    durationHours: 2, // Default 2 hours
  });

  // Handle entry/exit animations
  useEffect(() => {
    if (isOpen) {
        setIsVisible(true);
        // Reset form on open
        setFormData({ name: '', description: '', category: 'Chill', durationHours: 2 });
        setSelectedQuickVibe(null);
    } else {
        setTimeout(() => setIsVisible(false), 300); // Wait for animation to finish before hiding
    }
  }, [isOpen]);

  if (!isVisible) return null;

  const handleQuickVibe = (vibe: typeof quickVibes[0]) => {
      setSelectedQuickVibe(vibe.label);
      setFormData(prev => ({
          ...prev,
          category: vibe.cat,
          name: vibe.defaultName
      }));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) return;

    setIsSubmitting(true);
    
    // Calculate expiry date based on duration slider
    const expiresAt = new Date(Date.now() + formData.durationHours * 60 * 60 * 1000).toISOString();
    
    try {
      // Replace with your actual API endpoint
      const res = await fetch('/api/circles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...formData,
            expiresAt
            // Note: Creator ID is usually handled by session on the server
        }),
      });

      if (res.ok) {
        onSuccess();
        onClose();
      } else {
         // Handle error (e.g., show a toast)
         console.error("Failed to create");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      {/* Backdrop Overlay */}
      <div 
        className={clsx(
            "absolute inset-0 backdrop-blur-sm transition-opacity duration-300",
            isOpen ? "opacity-100" : "opacity-0",
            theme === 'dark' ? 'bg-black/80' : theme === 'light' ? 'bg-white/80' : 'bg-stone-900/60'
        )} 
        onClick={onClose}
      />

      {/* Modal Content Sheet */}
      <div 
        className={clsx(
            "relative w-full max-w-2xl rounded-t-[2.5rem] md:rounded-[2.5rem] p-6 md:p-8 shadow-2xl transition-transform duration-300 ease-out-expo max-h-[90vh] overflow-y-auto no-scrollbar border-t",
            isOpen ? "translate-y-0 scale-100" : "translate-y-full md:translate-y-20 md:scale-95",
            theme === 'dark' ? 'bg-black border-gray-800' : theme === 'light' ? 'bg-white border-gray-200' : 'border-white/50'
        )}
        style={theme === 'default' ? { background: 'linear-gradient(135deg, #FFE4E6 0%, #FED7AA 50%, #FFE4E6 100%)' } : {}}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className={clsx("text-3xl font-black tracking-tight", theme === 'dark' ? 'text-white' : theme === 'light' ? 'text-black' : 'text-stone-800')}>Start a Ripple</h2>
          <button onClick={onClose} className={clsx("p-2 rounded-full transition-colors", theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : theme === 'light' ? 'bg-gray-100 hover:bg-gray-200' : 'bg-stone-100 hover:bg-stone-200')}>
            <X className={clsx("w-6 h-6", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-stone-500')} />
          </button>
        </div>

        <div className="space-y-8">
            {/* 1. QUICK VIBE SECTION (from screenshots) */}
            <div>
                <label className={clsx("text-xs font-bold tracking-wider uppercase mb-4 block", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-stone-400')}>Quick Vibe</label>
                <div className="grid grid-cols-4 gap-3">
                    {quickVibes.map((vibe) => {
                        const isSelected = selectedQuickVibe === vibe.label;
                        return (
                        <button
                            key={vibe.label}
                            onClick={() => handleQuickVibe(vibe)}
                            className={clsx(
                                "flex flex-col items-center justify-center p-4 rounded-[1.5rem] border-2 transition-all group",
                                isSelected 
                                    ? 'bg-white border-white' 
                                    : theme === 'dark' ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : theme === 'light' ? 'bg-gray-50 border-gray-200 hover:border-gray-300' : 'border-transparent hover:border-orange-300'
                            )}
                            style={!isSelected && theme === 'default' ? { background: 'linear-gradient(135deg, #FFE4E6 0%, #FED7AA 100%)' } : {}}
                        >
                            <vibe.icon className={clsx("w-8 h-8 mb-3", isSelected ? 'text-black' : theme === 'dark' ? 'text-white group-hover:text-gray-100' : theme === 'light' ? 'text-white group-hover:text-gray-100' : 'text-orange-400 group-hover:text-orange-600')} strokeWidth={1.5} />
                            <span className={clsx("text-xs font-bold", isSelected ? 'text-black' : theme === 'dark' ? 'text-white group-hover:text-gray-100' : theme === 'light' ? 'text-white group-hover:text-gray-100' : 'text-stone-700 group-hover:text-stone-900')}>{vibe.label}</span>
                        </button>
                        );
                    })}
                </div>
            </div>

            {/* 2. NAME INPUT */}
            <div>
                 <label className={clsx("text-xs font-bold tracking-wider uppercase mb-3 block", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-stone-400')}>Name</label>
                 <input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Midnight Ramen Run"
                    className={clsx(
                        "w-full border-2 rounded-2xl px-5 py-4 font-bold focus:outline-none transition-all",
                        theme === 'dark' ? 'bg-gray-800 text-white placeholder:text-gray-500 border-gray-700 focus:border-gray-600' : theme === 'light' ? 'bg-gray-50 text-black placeholder:text-gray-400 border-gray-200 focus:border-gray-400' : 'text-stone-800 placeholder:text-stone-400 border-transparent focus:border-orange-300'
                    )}
                    style={theme === 'default' ? { background: 'linear-gradient(135deg, #FFF0F3 0%, #FFF4E6 100%)' } : {}}
                 />
            </div>

             {/* 3. CATEGORY PILLS (VIBE) */}
            <div>
                <label className={clsx("text-xs font-bold tracking-wider uppercase mb-3 block", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-stone-400')}>Vibe</label>
                <div className="flex flex-wrap gap-3">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFormData({ ...formData, category: cat })}
                            className={clsx(
                                "px-6 py-3 rounded-full font-bold text-sm transition-all border-2",
                                formData.category === cat
                                    ? theme === 'dark' ? "bg-white text-black border-transparent shadow-lg shadow-white/20" : theme === 'light' ? "bg-black text-white border-transparent shadow-lg shadow-black/20" : "bg-gradient-to-r from-pink-400 to-orange-400 text-white border-transparent shadow-lg shadow-orange-200"
                                    : theme === 'dark' ? "bg-gray-800 text-gray-300 border-gray-700 hover:border-gray-600" : theme === 'light' ? "bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400" : "text-stone-600 border-transparent hover:border-orange-300"
                            )}
                            style={formData.category !== cat && theme === 'default' ? { background: 'linear-gradient(135deg, #FFE4E6 0%, #FED7AA 100%)' } : {}}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* 4. DESCRIPTION INPUT */}
            <div>
                 <label className={clsx("text-xs font-bold tracking-wider uppercase mb-3 block", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-stone-400')}>Description</label>
                 <textarea 
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="What's the plan?"
                    rows={3}
                    className={clsx(
                        "w-full border-2 rounded-3xl px-5 py-4 font-medium focus:outline-none transition-all resize-none",
                        theme === 'dark' ? 'bg-gray-800 text-white placeholder:text-gray-500 border-gray-700 focus:border-gray-600' : theme === 'light' ? 'bg-gray-50 text-black placeholder:text-gray-400 border-gray-200 focus:border-gray-400' : 'text-stone-800 placeholder:text-stone-400 border-transparent focus:border-orange-300'
                    )}
                    style={theme === 'default' ? { background: 'linear-gradient(135deg, #FFF0F3 0%, #FFF4E6 100%)' } : {}}
                 />
            </div>

            {/* 5. DURATION SLIDER (from screenshots) */}
            <div className={clsx(
                "p-6 rounded-[2rem] border",
                theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : theme === 'light' ? 'bg-gray-100/60 border-gray-300' : 'bg-orange-100/60 border-orange-200'
            )}>
                <div className="flex justify-between items-center mb-6">
                     <label className={clsx(
                         "flex items-center gap-2 text-sm font-black uppercase tracking-wider",
                         theme === 'dark' ? 'text-gray-300' : theme === 'light' ? 'text-gray-700' : 'text-orange-700'
                     )}>
                        <ClockIcon className="w-5 h-5" /> Duration
                     </label>
                     <span className={clsx("text-xl font-black", theme === 'dark' ? 'text-white' : theme === 'light' ? 'text-black' : 'text-orange-600')}>{formData.durationHours} Hours</span>
                </div>
                
                <div className="relative py-2">
                    <input 
                        type="range" 
                        min="1" 
                        max="12" 
                        step="0.5"
                        value={formData.durationHours}
                        onChange={(e) => setFormData({...formData, durationHours: parseFloat(e.target.value)})}
                        className={clsx(
                            "w-full h-3 rounded-lg appearance-none cursor-pointer relative z-10",
                            theme === 'dark' ? 'bg-gray-700 accent-white' : theme === 'light' ? 'bg-gray-300 accent-black' : 'bg-orange-300 accent-orange-600'
                        )}
                    />
                    {/* Simple visual ticks */}
                    <div className={clsx("flex justify-between text-xs font-bold mt-2 px-1", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-orange-500')}>
                        <span>1h</span>
                        <span>12h</span>
                    </div>
                </div>
                 <p className={clsx("text-center text-xs font-bold mt-4", theme === 'dark' ? 'text-gray-400' : theme === 'light' ? 'text-gray-600' : 'text-orange-500')}>Circle will disappear automatically after this time.</p>
            </div>

            {/* 6. SUBMIT BUTTON */}
            <button
                onClick={handleSubmit}
                disabled={isSubmitting || !formData.name}
                className={clsx(
                    "w-full py-5 rounded-[2rem] font-black text-xl shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center",
                    theme === 'dark' ? 'bg-white text-black hover:bg-gray-100 shadow-white/20' : theme === 'light' ? 'bg-black text-white hover:bg-gray-900 shadow-black/20' : 'bg-gradient-to-r from-orange-200 to-orange-300 hover:from-orange-300 hover:to-orange-400 text-white shadow-orange-200'
                )}
            >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Start a Ripple'}
            </button>

        </div>
      </div>
    </div>
  );
}

// Simple Clock Icon component for the slider section
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
)
