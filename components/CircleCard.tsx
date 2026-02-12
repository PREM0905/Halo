"use client";

import { useEffect, useState } from 'react';
import { Clock, MapPin, Coffee, Zap, BookOpen, Utensils } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

interface CircleCardProps {
    id: string;
    name: string;
    creatorName: string;
    expiresAt: string;
    category: 'Study' | 'Event' | 'Chill' | 'Food';
    description?: string;
    distance?: string; // pre-calculated or mocked
    activeUsers?: number; // Active users count
}

const CategoryIcons = {
    Study: <BookOpen className="w-4 h-4" />,
    Event: <Zap className="w-4 h-4" />,
    Chill: <Coffee className="w-4 h-4" />,
    Food: <Utensils className="w-4 h-4" />,
};

const CategoryColors = {
    Study: 'bg-blue-100 text-blue-600',
    Event: 'bg-purple-100 text-purple-600',
    Chill: 'bg-amber-100 text-amber-600',
    Food: 'bg-rose-100 text-rose-600',
};

export default function CircleCard({ id, name, creatorName, expiresAt, category, description, distance = "0.5km", activeUsers = 0 }: CircleCardProps) {
    const [timeLeft, setTimeLeft] = useState('');
    
    // Use provided activeUsers prop directly (no random generation here)
    const displayActiveUsers = activeUsers;

    useEffect(() => {
        const updateTimer = () => {
            const now = new Date();
            const end = new Date(expiresAt);
            const diff = end.getTime() - now.getTime();

            if (diff <= 0) {
                setTimeLeft('Expired');
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            setTimeLeft(`${hours}h ${minutes}m`);
        };

        updateTimer();
        const interval = setInterval(updateTimer, 60000);
        return () => clearInterval(interval);
    }, [expiresAt]);

    if (timeLeft === 'Expired') return null;

    return (
        <Link href={`/circles/${id}`}>
            <div className="group relative bg-white/60 backdrop-blur-md rounded-[2rem] p-6 shadow-xl shadow-stone-200/50 hover:shadow-2xl hover:shadow-stone-200/70 hover:-translate-y-1 transition-all duration-300 border border-stone-100">
                <div className="flex justify-between items-start mb-4">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${CategoryColors[category]}`}>
                        {CategoryIcons[category]}
                        <span>{category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-rose-500 font-bold bg-rose-50 px-3 py-1.5 rounded-full text-xs">
                        <Clock className="w-3 h-3" />
                        <span>{timeLeft} left</span>
                    </div>
                </div>

                <h3 className="text-xl font-bold text-stone-800 mb-1 group-hover:text-rose-500 transition-colors">{name}</h3>
                {description && <p className="text-stone-500 text-sm mb-4 line-clamp-2">{description}</p>}

                <div className="flex items-center justify-between text-xs text-stone-400 mt-auto pt-4 border-t border-stone-100">
                    <div className="flex items-center gap-1">
                        <div className="w-5 h-5 rounded-full bg-stone-200 flex items-center justify-center text-[10px] font-bold text-stone-500">
                            {creatorName[0]}
                        </div>
                        <span>{creatorName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{distance}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-gradient-to-r from-pink-100 to-orange-100">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="font-bold text-orange-600">{displayActiveUsers}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
