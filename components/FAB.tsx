"use client";

import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface FABProps {
    onClick: () => void;
}

export default function FAB({ onClick }: FABProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className="fixed bottom-8 right-8 w-16 h-16 bg-stone-900 text-white rounded-full shadow-2xl shadow-stone-900/40 flex items-center justify-center z-50 hover:bg-stone-800 transition-colors"
        >
            <Plus className="w-8 h-8" />
        </motion.button>
    );
}
