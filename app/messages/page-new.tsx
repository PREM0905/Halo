"use client";
import React, { useState } from 'react';
import { Search, MoreVertical, Send, Paperclip, Mic, Bell, User, Volume2, LogOut, Play, Phone, Video, Smile } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

interface Chat {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread?: number;
  online: boolean;
}

interface Message {
  id: number;
  type: 'text' | 'image' | 'voice';
  content: string;
  sender: 'me' | 'other';
  time: string;
  reactions?: string[];
  duration?: string;
}

interface MediaItem {
  id: number;
  type: 'image' | 'video';
  url: string;
  duration?: string;
}

interface LinkItem {
  id: number;
  favicon: string;
  title: string;
  url: string;
}

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const { theme } = useTheme();

  const chats: Chat[] = [
    { id: 1, name: 'Friendly chat', avatar: 'https://i.pravatar.cc/150?img=1', lastMessage: 'That sounds great!', time: '2m', unread: 3, online: true },
    { id: 2, name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?img=2', lastMessage: 'See you tomorrow', time: '15m', online: true },
    { id: 3, name: 'Design Team', avatar: 'https://i.pravatar.cc/150?img=3', lastMessage: 'New mockups ready', time: '1h', unread: 1, online: false },
    { id: 4, name: 'Sarah Miller', avatar: 'https://i.pravatar.cc/150?img=4', lastMessage: 'Thank you!', time: '3h', online: true },
    { id: 5, name: 'Project Team', avatar: 'https://i.pravatar.cc/150?img=5', lastMessage: 'Meeting at 3pm', time: '5h', online: false },
    { id: 6, name: 'Emma Wilson', avatar: 'https://i.pravatar.cc/150?img=6', lastMessage: 'Perfect!', time: '1d', online: true },
    { id: 7, name: 'Tech Support', avatar: 'https://i.pravatar.cc/150?img=7', lastMessage: 'Issue resolved', time: '2d', online: false },
    { id: 8, name: 'Mike Chen', avatar: 'https://i.pravatar.cc/150?img=8', lastMessage: 'Great work!', time: '3d', online: true },
  ];

  const stories = [
    { id: 1, name: 'Alex', avatar: 'https://i.pravatar.cc/150?img=11', online: true },
    { id: 2, name: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=12', online: true },
    { id: 3, name: 'Mike', avatar: 'https://i.pravatar.cc/150?img=13', online: false },
    { id: 4, name: 'Emma', avatar: 'https://i.pravatar.cc/150?img=14', online: true },
    { id: 5, name: 'John', avatar: 'https://i.pravatar.cc/150?img=15', online: false },
    { id: 6, name: 'Lisa', avatar: 'https://i.pravatar.cc/150?img=16', online: true },
  ];

  const messages: Message[] = [
    { id: 1, type: 'text', content: 'Hey everyone! How\'s the project going?', sender: 'other', time: '10:30', reactions: ['👍', '❤️'] },
    { id: 2, type: 'text', content: 'Going great! We\'re almost done with the new features.', sender: 'me', time: '10:32' },
    { id: 3, type: 'image', content: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80', sender: 'other', time: '10:35', reactions: ['🔥', '😍', '👏'] },
    { id: 4, type: 'text', content: 'Wow, that design looks amazing! Love the colors.', sender: 'me', time: '10:36' },
    { id: 5, type: 'voice', content: '', sender: 'other', time: '10:40', duration: '0:45' },
    { id: 6, type: ' text', content: 'Thanks! I\'ll send over the final files by end of day.', sender: 'other', time: '10:42' },
    { id: 7, type: 'text', content: 'Perfect! Looking forward to seeing them. 🎉', sender: 'me', time: '10:43', reactions: ['🎉'] },
  ];

  const sharedPhotos: MediaItem[] = [
    { id: 1, type: 'image', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80' },
    { id: 2, type: 'image', url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80' },
    { id: 3, type: 'image', url: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400&q=80' },
    { id: 4, type: 'image', url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80' },
  ];

  const sharedVideos: MediaItem[] = [
    { id: 1, type: 'video', url: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=400&q=80', duration: '2:30' },
    { id: 2, type: 'video', url: 'https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=400&q=80', duration: '1:45' },
  ];

  const sharedLinks: LinkItem[] = [
    { id: 1, favicon: '🌐', title: 'Design System Documentation', url: 'figma.com/design-system' },
    { id: 2, favicon: '📁', title: 'Project Files - Dropbox', url: 'dropbox.com/project-files' },
    { id: 3, favicon: '🎨',title: 'Color Palette Generator', url: 'coolors.co/palette' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background Gradient */}
      {theme === 'light' ? (
        <>
          <div 
            className="absolute inset-0" 
            style={{
              background: 'linear-gradient(to bottom, #0D1D25 0%, #104C64 20%, #C6C6D0 40%, #D59D80 60%, #C0754D 80%, #B6410F 100%)'
            }}
          />
          {/* Glass effect layer */}
          <div className="absolute inset-0 backdrop-blur-3xl bg-white/5" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#F6A57A] via-[#D9835C] to-[#0B0B0B]" />
      )}
      
      {/* Main Container */}
      <div className="relative w-full max-w-[1600px] h-[900px] rounded-[28px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
        <div className="absolute inset-0 bg-white/[0.08] backdrop-blur-[30px] border border-white/[0.15]" />
        
        <div className="relative h-full grid grid-cols-[340px_1fr_340px]">
          {/* LEFT SIDEBAR - Chat List */}
          <div className="border-r border-white/[0.15] flex flex-col">
            {/* Search Bar */}
            <div className="p-6 border-b border-white/[0.1]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/70" />
                <input
                  type="text"
                  placeholder="Search chats..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] text-white placeholder-white/45 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF8A4C]/50 transition-all"
                />
              </div>
            </div>

            {/* Stories Row */}
            <div className="px-6 py-4 border-b border-white/[0.1]">
              <div className="flex gap-3 overflow-x-auto no-scrollbar">
                {stories.map((story) => (
                  <div key={story.id} className="flex-shrink-0 relative group cursor-pointer">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF8A4C] to-[#FF6B4A] p-[2px] shadow-lg shadow-[#FF8A4C]/20 group-hover:scale-105 transition-transform">
                      <div className="w-full h-full rounded-full border-[3px] border-[#0B0B0B] overflow-hidden">
                        <img src={story.avatar} alt={story.name} className="w-full h-full object-cover" />
                      </div>
                    </div>
                    {story.online && (
                      <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0B0B0B]" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`px-6 py-4 flex items-center gap-4 cursor-pointer transition-all hover:bg-white/[0.05] ${
                    selectedChat === chat.id ? 'bg-white/[0.08] border-l-2 border-[#FF8A4C]' : ''
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full overflow-hidden ${selectedChat === chat.id ? 'ring-2 ring-[#FF8A4C] ring-offset-2 ring-offset-transparent' : ''}`}>
                      <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                    </div>
                    {chat.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0B0B0B]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-white text-sm font-semibold truncate">{chat.name}</h4>
                      <span className="text-white/45 text-xs">{chat.time}</span>
                    </div>
                    <p className="text-white/65 text-xs truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread && chat.unread > 0 && (
                    <div className="flex-shrink-0 w-5 h-5 bg-[#FF8A4C] rounded-full flex items-center justify-center">
                      <span className="text-white text-[10px] font-semibold">{chat.unread}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CENTER - Chat Area */}
          <div className="flex flex-col">
            {/* Chat Header */}
            <div className="px-8 py-5 border-b border-white/[0.1] flex items-center justify-between bg-white/[0.03]">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 z-10">
                      <img src="https://i.pravatar.cc/150?img=21" alt="Member" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 z-20">
                      <img src="https://i.pravatar.cc/150?img=22" alt="Member" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 z-30">
                      <img src="https://i.pravatar.cc/150?img=23" alt="Member" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-white text-base font-semibold">Friendly chat</h3>
                  <p className="text-white/65 text-xs">9 members, 4 online</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <Phone className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </button>
                <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <Video className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </button>
                <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <Search className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </button>
                <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <MoreVertical className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] ${message.sender === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    {message.type === 'text' && (
                      <div
                        className={`px-5 py-3 rounded-2xl ${
                          message.sender === 'me'
                            ? 'bg-[#FF8A4C] text-white rounded-br-md'
                            : 'bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] text-white rounded-bl-md'
                        } shadow-lg transition-all hover:scale-[1.02]`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    )}

                    {message.type === 'image' && (
                      <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/[0.15] transition-all hover:scale-[1.02] cursor-pointer">
                        <img src={message.content} alt="Shared" className="w-80 h-60 object-cover" />
                      </div>
                    )}

                    {message.type === 'voice' && (
                      <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] shadow-lg min-w-[280px]">
                        <button className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FF8A4C] hover:bg-[#FF7A3C] transition-all group">
                          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                        </button>
                        <div className="flex-1 flex items-center gap-1 h-8">
                          {[...Array(32)].map((_, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-white/30 rounded-full"
                              style={{ height: `${Math.random() * 100}%` }}
                            />
                          ))}
                        </div>
                        <span className="text-white/65 text-xs font-medium">{message.duration}</span>
                      </div>
                    )}

                    {message.reactions && message.reactions.length > 0 && (
                      <div className="flex gap-1 px-2">
                        {message.reactions.map((reaction, idx) => (
                          <div
                            key={idx}
                            className="px-2 py-0.5 bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] rounded-full text-xs cursor-pointer hover:scale-110 transition-transform"
                          >
                            {reaction}
                          </div>
                        ))}
                      </div>
                    )}

                    <span className="text-white/45 text-xs px-2">{message.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="px-8 py-5 border-t border-white/[0.1] bg-white/[0.03]">
              <div className="relative flex items-center gap-3">
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <Paperclip className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <Smile className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
                </button>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  className="flex-1 px-6 py-3 rounded-full bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] text-white placeholder-white/45 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF8A4C]/50 focus:border-[#FF8A4C]/50 transition-all"
                />
                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FF8A4C] hover:bg-[#FF7A3C] transition-all group shadow-lg shadow-[#FF8A4C]/30">
                  <Send className="w-5 h-5 text-white" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                  <Mic className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR - Chat Details */}
          <div className="border-l border-white/[0.15] flex flex-col overflow-y-auto">
            {/* Action Icons */}
            <div className="px-6 py-5 border-b border-white/[0.1] flex items-center justify-around">
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                <Bell className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                <User className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                <Volume2 className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/[0.08] transition-all group">
                <LogOut className="w-5 h-5 text-white/70 group-hover:text-[#FF8A4C] transition-colors" />
              </button>
            </div>

            {/* Shared Photos */}
            <div className="px-6 py-5 border-b border-white/[0.1]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-base font-semibold">Shared Photos</h3>
                <button className="text-[#FF8A4C] text-xs font-medium hover:underline">See all</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {sharedPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="aspect-square rounded-xl overflow-hidden shadow-lg border border-white/[0.1] cursor-pointer hover:scale-105 transition-transform"
                  >
                    <img src={photo.url} alt="Shared" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Videos */}
            <div className="px-6 py-5 border-b border-white/[0.1]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-base font-semibold">Shared Videos</h3>
                <button className="text-[#FF8A4C] text-xs font-medium hover:underline">See all</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {sharedVideos.map((video) => (
                  <div
                    key={video.id}
                    className="relative aspect-square rounded-xl overflow-hidden shadow-lg border border-white/[0.1] cursor-pointer hover:scale-105 transition-transform group"
                  >
                    <img src={video.url} alt="Video" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-white text-[10px] font-medium">
                      {video.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Links */}
            <div className="px-6 py-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-base font-semibold">Shared Links</h3>
                <button className="text-[#FF8A4C] text-xs font-medium hover:underline">See all</button>
              </div>
              <div className="space-y-3">
                {sharedLinks.map((link) => (
                  <div
                    key={link.id}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.1] cursor-pointer transition-all"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/[0.08] text-xl flex-shrink-0">
                      {link.favicon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white text-sm font-medium mb-1 truncate">{link.title}</h4>
                      <p className="text-white/45 text-xs truncate">{link.url}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
}
