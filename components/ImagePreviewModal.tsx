"use client";

import { useRef, useEffect, useState } from 'react';
import { X, MapPin, Zap, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface ImagePreviewModalProps {
    file: File | null;
    onClose: () => void;
    onSend: (processedImage: string) => void;
    circleName?: string;
}

export default function ImagePreviewModal({ file, onClose, onSend, circleName = "Chill Vibe" }: ImagePreviewModalProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isStamped, setIsStamped] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    // Load image onto canvas
    useEffect(() => {
        if (!file || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = new Image();
        img.src = URL.createObjectURL(file);
        img.onload = () => {
            // Set canvas size to match image (capped at max width for performance)
            const MAX_WIDTH = 800;
            const scale = img.width > MAX_WIDTH ? MAX_WIDTH / img.width : 1;
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            setImageLoaded(true);
        };
    }, [file]);

    const applyStamp = () => {
        if (!canvasRef.current || !imageLoaded) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Overlay Logic
        const w = canvas.width;
        const h = canvas.height;

        // 1. Dark Gradient at bottom
        const gradient = ctx.createLinearGradient(0, h * 0.7, 0, h);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(1, 'rgba(0,0,0,0.8)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, h * 0.7, w, h * 0.3);

        // 2. Timestamp (Retro Font style)
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${w * 0.08}px "Courier New", monospace`;
        ctx.shadowColor = 'rgba(0,0,0,0.5)';
        ctx.shadowBlur = 10;

        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        ctx.fillText(timeString, w * 0.05, h * 0.92);

        // 3. Location / Vibe
        ctx.font = `bold ${w * 0.04}px sans-serif`;
        ctx.fillStyle = '#fca5a5'; // rose-300
        ctx.fillText(`📍 ${circleName}`, w * 0.05, h * 0.82);

        // 4. "Scrapbook" Watermark
        ctx.font = `italic ${w * 0.03}px serif`;
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.textAlign = 'right';
        ctx.fillText("HALO Scrapbook", w * 0.95, h * 0.95);

        setIsStamped(true);
    };

    const handleSend = () => {
        if (!canvasRef.current) return;
        const dataUrl = canvasRef.current.toDataURL('image/jpeg', 0.8);
        onSend(dataUrl);
    };

    if (!file) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative w-full max-w-lg bg-stone-900 rounded-3xl overflow-hidden shadow-2xl">

                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-white/10">
                    <h3 className="text-white font-bold">Vibe Check</h3>
                    <button onClick={onClose} className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Canvas Preview */}
                <div className="relative bg-black flex items-center justify-center overflow-hidden">
                    <canvas ref={canvasRef} className="max-h-[60vh] w-auto border border-white/10" />
                </div>

                {/* Controls */}
                <div className="p-6 flex gap-4">
                    {!isStamped ? (
                        <button
                            onClick={applyStamp}
                            className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all"
                        >
                            <Zap className="w-5 h-5" />
                            Use Smart Stamp
                        </button>
                    ) : (
                        <motion.button
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            onClick={handleSend}
                            className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-rose-900/50 transition-all"
                        >
                            <Check className="w-5 h-5" />
                            Send to Circle
                        </motion.button>
                    )}
                </div>
            </div>
        </div>
    );
}
