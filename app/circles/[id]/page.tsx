"use client";

import { useState, useEffect, useRef, useMemo } from 'react';
import useSWR from 'swr';
import { ArrowLeft, Send, Clock, Shield, Flame, BarChart2, Sparkles, Paperclip, Zap } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';
import ThemeToggle from '@/components/ThemeToggle';
<<<<<<< HEAD
import SuggestedUsers from '@/components/SuggestedUsers';
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
// Ensure you have this component or remove it if testing without it
import ImagePreviewModal from '@/components/ImagePreviewModal'; 

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface Message {
  _id: string;
  type: 'vibe_card' | 'text' | 'poll' | 'image' | 'flash_card';
  content: string;
  sender: {
    username: string;
  };
  metadata?: {
    bgGradient?: string;
    options?: string[];
    caption?: string;
    front?: string;
    back?: string;
  };
}

export default function ChatPage() {
    const { theme } = useTheme();
    const params = useParams();
    const id = params?.id as string;
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Image Modal State
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);

    // Fetch Circle Details
    // NOTE: Replace with your actual API endpoint
    const { data: circleData, error: circleError } = useSWR(id ? `/api/circles/${id}` : null, fetcher);

    // Fetch Messages (Poll every 1s)
    // NOTE: Replace with your actual API endpoint
    const { data: messagesData, mutate: mutateMessages } = useSWR(
        id ? `/api/circles/${id}/messages` : null,
        fetcher,
        { refreshInterval: 1000 }
    );

    const circle = circleData?.data;
    
    const messages = useMemo(() => {
        const dummyMessages: Message[] = [
            { _id: '1', type: 'vibe_card', content: "Let's get tacos! 🌮", sender: { username: 'CozyExplorer' }, metadata: { bgGradient: 'bg-gradient-to-r from-pink-300 to-rose-300' } },
            { _id: '2', type: 'text', content: "Sounds good!", sender: { username: 'AlexD' } },
            { _id: '3', type: 'poll', content: 'Quick Poll?', sender: { username: 'CozyExplorer' }, metadata: { options: ['Yes', 'No'] } },
            { _id: '4', type: 'image', content: 'https://source.unsplash.com/random/300x200?tacos', sender: { username: 'CozyExplorer' }, metadata: { caption: 'Via Smart Stamp' } },
        ];
        return messagesData?.data || (id === 'demo' ? dummyMessages : []);
    }, [messagesData, id]);

    const [timeLeft, setTimeLeft] = useState('');
    // Default theme set to pastel pink and orange
    const [backgroundTheme, setBackgroundTheme] = useState('bg-gradient-to-br from-pink-50 via-orange-50 to-pink-50');

    const [isGhostMode, setIsGhostMode] = useState(true); // Defaulting to true to match image
    const [showVibeCreator, setShowVibeCreator] = useState(false);
    
    const [showHypeMenu, ] = useState(false);

    // Flash Card State
    const [showFlashCardCreator, setShowFlashCardCreator] = useState(false);
    const [flashCardFront, setFlashCardFront] = useState('');
    const [flashCardBack, setFlashCardBack] = useState('');

    // Active users state (updates every 10 seconds)
    const [activeUsersCount, setActiveUsersCount] = useState(0);
    useEffect(() => {
        setActiveUsersCount(Math.floor(Math.random() * 500) + 5);
    }, []);

    // Hype Mode State
    const [hypeEmojis, setHypeEmojis] = useState<{ id: number, left: string, emoji: string }[]>([]);

    // Death Clock and Dynamic Theme based on time left
    useEffect(() => {
        // If no expiry data, just set a default time for visuals
        if (!circle?.expiresAt) {
             setTimeLeft('0h 25m 10s');
             return;
        }

        const updateTimer = () => {
            const now = new Date();
            const end = new Date(circle.expiresAt);
            const diff = end.getTime() - now.getTime();
            const minutesLeft = diff / (1000 * 60);

            if (diff <= 0) {
                setTimeLeft('Expired');
                // Expiration theme
                setBackgroundTheme('bg-pink-100'); 
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);

            // Dynamic Theme Logic - Adapted for Pink & Orange Theme
            if (minutesLeft < 5) {
                // "Midnight" / Urgent tone becomes darker orange-red
                setBackgroundTheme('bg-gradient-to-br from-orange-900 via-red-900 to-orange-900 text-orange-50'); 
            } else if (minutesLeft < 30) {
                // "Sunset" / Warning tone becomes deeper pink-orange gradient
                setBackgroundTheme('bg-gradient-to-br from-pink-200 via-orange-200 to-pink-200'); 
            } else {
                // Default Cozy Pink & Orange
                setBackgroundTheme('bg-gradient-to-br from-pink-50 via-orange-50 to-pink-50'); 
            }
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    }, [circle?.expiresAt]);


    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent | null, type: 'text' | 'vibe_card' | 'poll' | 'flash_card' = 'text', metadata?: Record<string, any>, contentOverride?: string) => {
        e?.preventDefault();
        const content = contentOverride || newMessage;

        if (!content.trim() && type === 'text') return;

        setNewMessage(''); // Optimistic clear
        setShowVibeCreator(false);
        setShowFlashCardCreator(false);

        if (!id || id === 'demo') {
             console.log("Demo mode: Message sent locally", { content, type, metadata });
             // In a real app, you'd optimistically add to messages state here
             return;
        }

        try {
            await fetch(`/api/circles/${id}/messages`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content, type, metadata }),
            });
            mutateMessages();
        } catch (error) {
            console.error("Failed to send", error);
        }
    };

    const handleSendFlashCard = () => {
        if (!flashCardFront.trim() || !flashCardBack.trim()) return;
        
        handleSendMessage(null, 'flash_card', { 
            front: flashCardFront, 
            back: flashCardBack 
        }, flashCardFront);
        
        setFlashCardFront('');
        setFlashCardBack('');
        setShowFlashCardCreator(false);
    };

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
            setIsImageModalOpen(true);
        }
    };

    const handleSendImage = async (base64Image: string) => {
        setIsImageModalOpen(false);
        
        if (!id || id === 'demo') return;

        await fetch(`/api/circles/${id}/messages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                content: base64Image,
                type: 'image',
                metadata: { caption: 'Via Smart Stamp' }
            }),
        });
        mutateMessages();
    };

    const triggerHype = (emoji: string) => {
        const newEmojis = Array.from({ length: 5 }).map((_, i) => ({
            id: Date.now() + i,
            left: `${20 + Math.random() * 40}%`, // Adjusted position near the flame button
            emoji: emoji
        }));

        setHypeEmojis(prev => [...prev, ...newEmojis]);
        setTimeout(() => {
            setHypeEmojis(prev => prev.filter(e => !newEmojis.some(ne => ne.id === e.id)));
        }, 3000);
        // Don't close menu immediately for rapid clicking
        // setShowHypeMenu(false); 
    };

    // Poll Vote Simulation
    const [, setVotedPolls] = useState<Record<string, string>>({});
    const handleVote = (msgId: string, option: string) => {
        setVotedPolls(prev => ({ ...prev, [msgId]: option }));
    };

    // Update active users count every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveUsersCount(Math.floor(Math.random() * 500) + 5);
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    // Check for error only if not in demo mode
    if (id !== 'demo' && (circleError || circleData?.success === false)) return (
        <div className={`flex flex-col items-center justify-center h-screen space-y-4 ${theme === 'dark' ? 'bg-black' : theme === 'light' ? 'bg-white' : ''}`} style={theme === 'default' ? { background: 'linear-gradient(135deg, #FFE4E6 0%, #FED7AA 50%, #FFE4E6 100%)' } : {}}>
            <div className={`p-8 text-center font-bold ${theme === 'dark' ? 'text-white' : theme === 'light' ? 'text-black' : 'text-orange-600'}`}>Circle not found or expired.</div>
            <Link href="/" className={`px-6 py-3 rounded-full font-bold shadow-lg transition-colors ${theme === 'dark' ? 'bg-white text-black hover:bg-gray-100' : theme === 'light' ? 'bg-black text-white hover:bg-gray-900' : 'bg-gradient-to-r from-pink-400 to-orange-400 text-white hover:from-pink-500 hover:to-orange-500'}`}>
                Go Home
            </Link>
        </div>
    );
    
    // Loading state
    if (id !== 'demo' && !circle && !messagesData) return <div className={`p-8 text-center h-screen ${theme === 'dark' ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : 'text-orange-400'}`} style={theme === 'default' ? { background: 'linear-gradient(135deg, #FFE4E6 0%, #FED7AA 50%, #FFE4E6 100%)' } : {}}>Loading circle...</div>;

    const circleName = circle?.name || "Weekend Vibes";
    const isMidnight = backgroundTheme.includes('orange-900');

    return (
<<<<<<< HEAD
        <div className={`flex h-screen transition-colors duration-1000 font-sans ${theme === 'dark' ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : backgroundTheme}`}>
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className={`px-4 py-3 backdrop-blur-xl shadow-sm sticky top-0 z-10 flex items-center justify-between border-b ${
                    theme === 'dark' ? 'bg-gray-900/80 border-gray-800 text-white' : 
                    theme === 'light' ? 'bg-gray-50/80 border-gray-200 text-black' : 
                    isMidnight ? 'bg-orange-900/80 border-orange-800 text-orange-50' : 'bg-gradient-to-r from-pink-100/80 to-orange-100/80 border-pink-200 text-orange-700'
                }`}>
=======
        <div className={`flex flex-col h-screen transition-colors duration-1000 font-sans ${theme === 'dark' ? 'bg-black text-white' : theme === 'light' ? 'bg-white text-black' : backgroundTheme}`}>
            {/* Header */}
            <header className={`px-4 py-3 backdrop-blur-xl shadow-sm sticky top-0 z-10 flex items-center justify-between border-b ${
                theme === 'dark' ? 'bg-gray-900/80 border-gray-800 text-white' : 
                theme === 'light' ? 'bg-gray-50/80 border-gray-200 text-black' : 
                isMidnight ? 'bg-orange-900/80 border-orange-800 text-orange-50' : 'bg-gradient-to-r from-pink-100/80 to-orange-100/80 border-pink-200 text-orange-700'
            }`}>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                <div className="flex items-center gap-3">
                    <Link href="/home" className={`p-2 -ml-2 rounded-full transition-colors ${theme === 'dark' ? 'hover:bg-gray-800' : theme === 'light' ? 'hover:bg-gray-200' : 'hover:bg-orange-200/50'}`}>
                        <ArrowLeft className={`w-6 h-6 ${
                            theme === 'dark' ? 'text-white' : 
                            theme === 'light' ? 'text-black' : 
                            isMidnight ? 'text-orange-50' : 'text-orange-600'
                        }`} />
                    </Link>
                    <div>
                        <h1 className="font-bold leading-tight text-lg">{circleName}</h1>
                        <div className="flex items-center gap-3">
                            <div className={`flex items-center gap-1 text-xs font-medium ${
                                theme === 'dark' ? 'text-gray-400' : 
                                theme === 'light' ? 'text-gray-600' : 
                                isMidnight ? 'text-orange-200' : 'text-orange-500'
                            }`}>
                                <Clock className="w-3 h-3" />
                                <span>{timeLeft}</span>
                            </div>
                            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full ${
                                theme === 'dark' ? 'bg-gray-800' : 
                                theme === 'light' ? 'bg-gray-200' : 
                                isMidnight ? 'bg-orange-800' : 'bg-gradient-to-r from-pink-100 to-orange-100'
                            }`}>
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                <span className={`text-xs font-bold ${
                                    theme === 'dark' ? 'text-white' : 
                                    theme === 'light' ? 'text-black' : 
                                    isMidnight ? 'text-orange-100' : 'text-orange-700'
                                }`}>{activeUsersCount} active</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsGhostMode(!isGhostMode)}
                        className={`p-1.5 pl-3 pr-2 rounded-full transition-all flex items-center gap-2 ${
                            isGhostMode ? (
                                theme === 'dark' ? 'bg-gray-800 text-white' : 
                                theme === 'light' ? 'bg-gray-200 text-black' : 
                                isMidnight ? 'bg-orange-800 text-orange-50' : 'bg-orange-200 text-orange-700'
                            ) : (
                                theme === 'dark' ? 'hover:bg-gray-800 text-gray-400' : 
                                theme === 'light' ? 'hover:bg-gray-200 text-gray-600' : 
                                'hover:bg-orange-200/50 text-orange-400'
                            )
                        }`}
                    >
                        {isGhostMode ? <Shield className="w-4 h-4 fill-current" /> : <Shield className="w-5 h-5" />}
                        {isGhostMode && <span className="text-xs font-bold mr-1">Ghost Mode</span>}
                        {/* Simple toggle visual */}
                        <div className={`w-8 h-5 rounded-full p-0.5 flex items-center transition-colors ${
                            isGhostMode ? (
                                theme === 'dark' ? 'bg-white justify-end' : 
                                theme === 'light' ? 'bg-black justify-end' : 
                                'bg-orange-400 justify-end'
                            ) : (
                                theme === 'dark' ? 'bg-gray-700 justify-start' : 
                                theme === 'light' ? 'bg-gray-300 justify-start' : 
                                'bg-orange-300 justify-start'
                            )
                        }`}>
                            <div className={`w-4 h-4 rounded-full shadow-sm ${
                                theme === 'dark' ? 'bg-gray-900' : 
                                theme === 'light' ? 'bg-white' : 
                                'bg-white'
                            }`}></div>
                        </div>
                    </button>
                </div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 relative">
                {/* Hype Emojis Layer */}
                <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                    {hypeEmojis.map(e => (
                        <div
                            key={e.id}
                            className="absolute bottom-32 text-5xl animate-float-up drop-shadow-md"
                            style={{ left: e.left }}
                        >
                            {e.emoji}
                        </div>
                    ))}
                </div>

                {/* Welcome Messages / Banners */}
                <div className="space-y-4 sticky top-0 z-20 -mt-2 pt-2">
                    {isGhostMode && (
                        <div className="flex justify-center">
                            <div className={`backdrop-blur-md text-xs px-4 py-2 rounded-full font-bold shadow-sm flex items-center gap-2 ${
                                theme === 'dark' ? 'bg-gray-800/80 text-white' : 
                                theme === 'light' ? 'bg-gray-200/80 text-black' : 
                                isMidnight ? 'bg-orange-800/80 text-orange-100' : 'bg-orange-200/80 text-orange-700'
                            }`}>
                                👻 You are viewing anonymously
                            </div>
                        </div>
                    )}

                    <div className="flex justify-center">
                        <div className={`text-xs px-6 py-3 rounded-[2rem] flex items-center gap-2 shadow-sm ${
                            theme === 'dark' ? 'bg-gray-800/60 text-gray-300' : 
                            theme === 'light' ? 'bg-gray-200/60 text-gray-700' : 
                            isMidnight ? 'bg-orange-800/60 text-orange-200' : 'bg-orange-200/60 text-orange-600 backdrop-blur-sm'
                        }`}>
                            <Shield className="w-4 h-4" />
                            <span className="font-medium">This circle is temporary. Use it wisely.</span>
                        </div>
                    </div>
                </div>

                {/* Messages */}
                <div className="space-y-6 py-4">
                {messages.map((msg: Message) => {
                    // Assuming CozyExplorer is the current user for the demo layout
                    const isMe = msg.sender?.username === 'CozyExplorer';

                    return (
                        <div key={msg._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[75%] space-y-1 ${isMe ? 'items-end' : 'items-start'}`}>
                                {!isMe && <span className={`text-[10px] font-bold ml-3 mb-1 block ${
                                    theme === 'dark' ? 'text-gray-400' : 
                                    theme === 'light' ? 'text-gray-600' : 
                                    isMidnight ? 'text-orange-300' : 'text-orange-500'
                                }`}>{msg.sender?.username}</span>}

                                {msg.type === 'vibe_card' ? (
                                    // Vibe Card with theme support
                                    <div className={`p-8 rounded-[2.5rem] shadow-lg min-w-[240px] ${
                                        theme === 'dark' ? 'bg-gradient-to-r from-gray-800 to-gray-700 text-white' : 
                                        theme === 'light' ? 'bg-gradient-to-r from-gray-200 to-gray-100 text-black' : 
                                        msg.metadata?.bgGradient || 'bg-gradient-to-r from-pink-200 to-orange-200 text-orange-800'
                                    }`}>
                                        <p className="font-black text-3xl leading-tight">{msg.content}</p>
                                    </div>
                                ) : msg.type === 'poll' ? (
                                    // Poll with theme support
                                    <div className={`p-5 rounded-[2.5rem] shadow-sm border w-[260px] ${
                                        theme === 'dark' ? 'bg-gray-900 border-gray-800 text-white' : 
                                        theme === 'light' ? 'bg-gray-100 border-gray-300 text-black' : 
                                        isMidnight ? 'bg-orange-900 border-orange-800 text-white' : 'bg-gradient-to-br from-pink-100 to-orange-100 border-orange-200 text-orange-800'
                                    }`}>
                                        <div className={`flex items-center gap-2 mb-4 font-bold text-xs uppercase tracking-wider ${
                                            theme === 'dark' ? 'text-gray-400' : 
                                            theme === 'light' ? 'text-gray-600' : 
                                            'text-orange-500'
                                        }`}>
                                            <Flame className="w-4 h-4 fill-current" /> Flash Poll
                                        </div>
                                        <p className="font-bold text-xl mb-5">{msg.content}</p>
                                        <div className="flex gap-3">
                                            {msg.metadata?.options?.map((opt: string) => (
                                                <button
                                                    key={opt}
                                                    onClick={() => handleVote(msg._id, opt)}
                                                    className={`flex-1 py-3 rounded-2xl text-sm font-bold transition-all shadow-sm ${
                                                        theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-white' : 
                                                        theme === 'light' ? 'bg-gray-300 hover:bg-gray-400 text-black' : 
                                                        'bg-orange-200 hover:bg-orange-300 text-orange-700'
                                                    }`}
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ) : msg.type === 'image' ? (
                                    // Image Frame with theme support
                                    <div className={`rounded-[2.5rem] overflow-hidden shadow-sm border-2 max-w-[280px] ${
                                        theme === 'dark' ? 'bg-gray-900 border-gray-800' : 
                                        theme === 'light' ? 'bg-white border-gray-300' : 
                                        'bg-white border-orange-200'
                                    }`}>
                                        <Image src={msg.content} alt="Stamp" className="w-full h-auto object-cover" width={280} height={180} />
                                        {msg.metadata?.caption && <div className={`px-4 py-3 text-xs font-bold text-center ${
                                            theme === 'dark' ? 'bg-gray-800 text-white' : 
                                            theme === 'light' ? 'bg-gray-100 text-black' : 
                                            'bg-gradient-to-r from-pink-100 to-orange-100 text-orange-600'
                                        }`}>{msg.metadata.caption}</div>}
                                    </div>
                                ) : msg.type === 'flash_card' ? (
                                    // Flash Card with theme support
                                    <div className={`w-[280px] h-[180px] relative group cursor-pointer rounded-[2rem] shadow-lg border-2 p-6 transition-all hover:scale-105 ${
                                        theme === 'dark' ? 'bg-gray-900 border-gray-800' : 
                                        theme === 'light' ? 'bg-gray-100 border-gray-300' : 
                                        isMidnight ? 'bg-orange-800 border-orange-700' : 'bg-gradient-to-br from-pink-100 to-orange-100 border-orange-200'
                                    }`}>
                                        <div className="absolute top-3 right-3">
                                            <Zap className={`w-5 h-5 ${
                                                theme === 'dark' ? 'text-white' : 
                                                theme === 'light' ? 'text-black' : 
                                                'text-orange-500'
                                            }`} />
                                        </div>
                                        <div className="h-full flex flex-col justify-center">
                                            <div className="text-center">
                                                <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                                                    theme === 'dark' ? 'text-gray-400' : 
                                                    theme === 'light' ? 'text-gray-600' : 
                                                    isMidnight ? 'text-orange-300' : 'text-orange-500'
                                                }`}>Front</p>
                                                <p className={`font-bold text-lg leading-tight ${
                                                    theme === 'dark' ? 'text-white' : 
                                                    theme === 'light' ? 'text-black' : 
                                                    isMidnight ? 'text-orange-50' : 'text-orange-800'
                                                }`}>{msg.metadata?.front || msg.content}</p>
                                            </div>
                                            <div className={`mt-4 pt-4 border-t ${
                                                theme === 'dark' ? 'border-gray-700' : 
                                                theme === 'light' ? 'border-gray-300' : 
                                                'border-orange-200'
                                            }`}>
                                                <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                                                    theme === 'dark' ? 'text-gray-400' : 
                                                    theme === 'light' ? 'text-gray-600' : 
                                                    isMidnight ? 'text-orange-300' : 'text-orange-500'
                                                }`}>Back</p>
                                                <p className={`text-sm ${
                                                    theme === 'dark' ? 'text-gray-300' : 
                                                    theme === 'light' ? 'text-gray-700' : 
                                                    isMidnight ? 'text-orange-100' : 'text-orange-700'
                                                }`}>{msg.metadata?.back}</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    // Standard Text Bubbles with theme support
                                    <div
                                        className={`px-6 py-3 shadow-sm text-[15px] font-medium leading-relaxed ${isMe
                                            ? (
                                                theme === 'dark' ? 'bg-white text-black' : 
                                                theme === 'light' ? 'bg-black text-white' : 
                                                'bg-gradient-to-r from-pink-400 to-orange-400 text-white'
                                            ) + ' rounded-[2rem] rounded-br-md'
                                            : (
                                                theme === 'dark' ? 'bg-gray-800 text-white border border-gray-700' : 
                                                theme === 'light' ? 'bg-gray-100 text-black border border-gray-300' : 
                                                isMidnight ? 'bg-orange-900 text-orange-50 border border-orange-800' : 'bg-white text-orange-800 border border-orange-200'
                                            ) + ' rounded-[2rem] rounded-bl-md'
                                            }`}
                                    >
                                        {msg.content}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
                </div>
                <div ref={messagesEndRef} />
<<<<<<< HEAD
                </div>

                {/* Input Area & Hype Menu */}
                <div className={`p-3 pb-6 relative ${
                    theme === 'dark' ? 'bg-gray-900' : 
                    theme === 'light' ? 'bg-gray-100' : 
                    isMidnight ? 'bg-orange-900' : 'bg-gradient-to-r from-pink-100 to-orange-100'
                }`}>
=======
            </div>

            {/* Input Area & Hype Menu */}
            <div className={`p-3 pb-6 relative ${
                theme === 'dark' ? 'bg-gray-900' : 
                theme === 'light' ? 'bg-gray-100' : 
                isMidnight ? 'bg-orange-900' : 'bg-gradient-to-r from-pink-100 to-orange-100'
            }`}>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                
                 {/* Hype Menu Popover */}
                 <div className={`absolute bottom-full left-4 mb-4 p-2 rounded-[2rem] shadow-xl border animate-in slide-in-from-bottom-2 z-40 flex gap-2 ${
                     theme === 'dark' ? 'bg-gray-900 border-gray-800' : 
                     theme === 'light' ? 'bg-gray-100 border-gray-300' : 
                     isMidnight ? 'bg-orange-900 border-orange-800' : 'bg-gradient-to-r from-pink-100 to-orange-100 border-orange-200'
                 }`}>
                    {['🔥', '❤️', '✨', '🚀', '💯'].map(e => (
                        <button
                            key={e}
                            onClick={() => triggerHype(e)}
                            className={`w-12 h-12 shadow-sm rounded-full flex items-center justify-center text-2xl hover:scale-110 transition-transform active:scale-95 ${
                                theme === 'dark' ? 'bg-gray-800' : 
                                theme === 'light' ? 'bg-white' : 
                                'bg-white/80'
                            }`}
                        >
                            {e}
                        </button>
                    ))}
                </div>

                {/* Vibe Card Creator Popover */}
                {showVibeCreator && (
                    <div className={`absolute bottom-full right-4 mb-4 rounded-[2rem] shadow-xl p-3 border animate-in slide-in-from-bottom-2 z-40 ${
                        theme === 'dark' ? 'bg-gray-900 border-gray-800' : 
                        theme === 'light' ? 'bg-gray-100 border-gray-300' : 
                        isMidnight ? 'bg-orange-900 border-orange-800' : 'bg-gradient-to-r from-pink-100 to-orange-100 border-orange-200'
                    }`}>
                        <div className="flex gap-3">
                            <button className={`px-6 py-3 rounded-2xl font-bold shadow-md transition-colors ${
                                theme === 'dark' ? 'bg-white text-black hover:bg-gray-100' : 
                                theme === 'light' ? 'bg-black text-white hover:bg-gray-900' : 
                                'bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white'
<<<<<<< HEAD
                            }`} onClick={() => handleSendMessage(null, 'vibe_card', { bgGradient: 'bg-gradient-to-r from-pink-300 to-rose-300' })}>Send Vibe Card</button>
=======
                            }`} onClick={() => handleSendMessage(null, 'vibe_card', { bgGradient: selectedGradient })}>Send Vibe Card</button>
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08
                            <button className={`px-6 py-3 rounded-2xl font-bold transition-colors flex items-center gap-2 ${
                                theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-white' : 
                                theme === 'light' ? 'bg-gray-200 hover:bg-gray-300 text-black' : 
                                'bg-orange-100 hover:bg-orange-200 text-orange-700'
                            }`} onClick={() => handleSendMessage(null, 'poll', { options: ['Yes', 'No'] }, 'Quick Poll?')}>
                                <BarChart2 className="w-4 h-4" /> Quick Poll
                            </button>
                            <button className={`px-6 py-3 rounded-2xl font-bold transition-colors flex items-center gap-2 ${
                                theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700 text-white' : 
                                theme === 'light' ? 'bg-gray-200 hover:bg-gray-300 text-black' : 
                                'bg-orange-100 hover:bg-orange-200 text-orange-700'
                            }`} onClick={() => { setShowVibeCreator(false); setShowFlashCardCreator(true); }}>
                                <Zap className="w-4 h-4" /> Flash Card
                            </button>
                        </div>
                    </div>
                )}

                {/* Flash Card Creator Modal */}
                {showFlashCardCreator && (
                    <div className={`absolute bottom-full right-4 mb-4 rounded-[2rem] shadow-xl p-4 border animate-in slide-in-from-bottom-2 z-40 w-80 ${
                        theme === 'dark' ? 'bg-gray-900 border-gray-800' : 
                        theme === 'light' ? 'bg-gray-100 border-gray-300' : 
                        isMidnight ? 'bg-orange-900 border-orange-800' : 'bg-gradient-to-br from-pink-100 to-orange-100 border-orange-200'
                    }`}>
                        <div className="flex justify-between items-center mb-3">
                            <h3 className={`font-bold text-sm flex items-center gap-2 ${
                                theme === 'dark' ? 'text-white' : 
                                theme === 'light' ? 'text-black' : 
                                isMidnight ? 'text-orange-100' : 'text-orange-800'
                            }`}>
                                <Zap className="w-4 h-4" /> Create Flash Card
                            </h3>
                            <button onClick={() => setShowFlashCardCreator(false)} className={`${
                                theme === 'dark' ? 'text-gray-400 hover:text-white' : 
                                theme === 'light' ? 'text-gray-600 hover:text-black' : 
                                'text-orange-500 hover:text-orange-700'
                            }`}>
                                ✕
                            </button>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <label className={`text-xs font-bold uppercase tracking-wider mb-1 block ${
                                    theme === 'dark' ? 'text-gray-400' : 
                                    theme === 'light' ? 'text-gray-600' : 
                                    isMidnight ? 'text-orange-300' : 'text-orange-600'
                                }`}>Front</label>
                                <input
                                    type="text"
                                    value={flashCardFront}
                                    onChange={(e) => setFlashCardFront(e.target.value)}
                                    placeholder="Question or term"
                                    className={`w-full px-3 py-2 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 ${
                                        theme === 'dark' ? 'bg-gray-800 text-white placeholder-gray-500 focus:ring-gray-600' : 
                                        theme === 'light' ? 'bg-white text-black placeholder-gray-400 focus:ring-gray-300' : 
                                        isMidnight ? 'bg-orange-800 text-orange-50 placeholder-orange-300 focus:ring-orange-600' : 'bg-white text-orange-800 placeholder-orange-400 focus:ring-orange-300'
                                    }`}
                                />
                            </div>
                            <div>
                                <label className={`text-xs font-bold uppercase tracking-wider mb-1 block ${
                                    theme === 'dark' ? 'text-gray-400' : 
                                    theme === 'light' ? 'text-gray-600' : 
                                    isMidnight ? 'text-orange-300' : 'text-orange-600'
                                }`}>Back</label>
                                <textarea
                                    value={flashCardBack}
                                    onChange={(e) => setFlashCardBack(e.target.value)}
                                    placeholder="Answer or definition"
                                    rows={3}
                                    className={`w-full px-3 py-2 rounded-xl text-sm font-medium resize-none focus:outline-none focus:ring-2 ${
                                        theme === 'dark' ? 'bg-gray-800 text-white placeholder-gray-500 focus:ring-gray-600' : 
                                        theme === 'light' ? 'bg-white text-black placeholder-gray-400 focus:ring-gray-300' : 
                                        isMidnight ? 'bg-orange-800 text-orange-50 placeholder-orange-300 focus:ring-orange-600' : 'bg-white text-orange-800 placeholder-orange-400 focus:ring-orange-300'
                                    }`}
                                />
                            </div>
                            <button
                                onClick={handleSendFlashCard}
                                disabled={!flashCardFront.trim() || !flashCardBack.trim()}
                                className={`w-full py-2 rounded-xl font-bold shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                                    theme === 'dark' ? 'bg-white text-black hover:bg-gray-100' : 
                                    theme === 'light' ? 'bg-black text-white hover:bg-gray-900' : 
                                    'bg-gradient-to-r from-pink-400 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white'
                                }`}
                            >
                                Send Flash Card
                            </button>
                        </div>
                    </div>
                )}

                <div className="flex items-end gap-3 relative z-50">
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageSelect}
                    />

                    {/* Hype Button (Always active in image) */}
                    <button
                        // onClick={() => setShowHypeMenu(!showHypeMenu)} // Keep menu open for demo aesthetics
                        className={`p-3 h-14 w-14 rounded-[2rem] flex-shrink-0 shadow-md transition-all flex items-center justify-center ${
                            theme === 'dark' ? 'bg-white text-black' : 
                            theme === 'light' ? 'bg-black text-white' : 
                            'bg-gradient-to-br from-pink-400 to-orange-400 text-white'
                        }`}
                    >
                        <Flame className="w-7 h-7 fill-current" />
                    </button>

                    {/* Input Field Container */}
                    <div className={`flex-1 rounded-[2rem] flex items-center px-4 py-1.5 shadow-inner border ${
                        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 
                        theme === 'light' ? 'bg-white border-gray-300' : 
                        isMidnight ? 'bg-orange-900 border-orange-800' : 'bg-gradient-to-r from-pink-50 to-orange-50 border-orange-200'
                    }`}>
                        {/* Vibe Card Creator Button */}
                        <button
                            onClick={() => setShowVibeCreator(!showVibeCreator)}
                            className={`p-2 transition-colors ${
                                theme === 'dark' ? 'text-gray-400 hover:text-white' : 
                                theme === 'light' ? 'text-gray-600 hover:text-black' : 
                                'text-orange-500 hover:text-orange-700'
                            }`}
                        >
                            <Sparkles className="w-6 h-6" />
                        </button>

                        {/* Text Area */}
                        <textarea
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSendMessage(null);
                                }
                            }}
                            placeholder="Type a message..."
                            className={`flex-1 bg-transparent border-none resize-none focus:ring-0 py-3 px-3 max-h-32 text-[15px] font-medium ${
                                theme === 'dark' ? 'text-white placeholder-gray-500' : 
                                theme === 'light' ? 'text-black placeholder-gray-400' : 
                                isMidnight ? 'text-orange-50 placeholder-orange-400' : 'text-orange-800 placeholder-orange-300'
                            }`}
                            rows={1}
                        />

                        {/* Camera/File Button */}
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className={`p-2 transition-colors rotate-45 ${
                                theme === 'dark' ? 'text-gray-400 hover:text-white' : 
                                theme === 'light' ? 'text-gray-600 hover:text-black' : 
                                'text-orange-500 hover:text-orange-700'
                            }`}
                        >
                            <Paperclip className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Send Button */}
                    <button
                        onClick={(e) => handleSendMessage(e)}
                        disabled={!newMessage.trim()}
                        className={`p-3 h-14 w-14 rounded-[2rem] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md flex-shrink-0 flex items-center justify-center ${
                            !newMessage.trim() ? (
                                theme === 'dark' ? 'bg-gray-700 text-gray-500' : 
                                theme === 'light' ? 'bg-gray-200 text-gray-400' : 
                                'bg-orange-200 text-orange-400'
                            ) : (
                                theme === 'dark' ? 'bg-white text-black hover:bg-gray-100' : 
                                theme === 'light' ? 'bg-black text-white hover:bg-gray-900' : 
                                'bg-gradient-to-r from-pink-400 to-orange-400 text-white hover:from-pink-500 hover:to-orange-500'
                            )
                        }`}
                    >
                        <Send className="w-6 h-6" />
                    </button>
                </div>
            </div>
<<<<<<< HEAD
            </div>

            {/* Sidebar with Suggested Users */}
            <div className={`w-80 border-l overflow-y-auto ${
                theme === 'dark' ? 'bg-gray-900 border-gray-800' : 
                theme === 'light' ? 'bg-gray-50 border-gray-200' : 
                'bg-gradient-to-b from-pink-50 to-orange-50 border-orange-200'
            }`}>
                <div className="p-4">
                    <SuggestedUsers circleId={id} />
                </div>
            </div>
=======
>>>>>>> 0714459dba7b218f709955f6fa86205c74f89b08

            {/* Smart Stamp Modal (If you have it) */}
            {isImageModalOpen && ImagePreviewModal && (
                <ImagePreviewModal
                    file={selectedFile}
                    onClose={() => setIsImageModalOpen(false)}
                    onSend={handleSendImage}
                    circleName={circleName}
                />
            )}
        </div>
    );
}
