'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Send, Smile, Image, MoreVertical, Users, Settings,
  Loader2, Clock, MapPin, UserPlus, LogOut
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { circlesAPI, messagesAPI } from '@/lib/api';
import SuggestedUsers from '@/components/SuggestedUsers';
import {
  initSocket, joinCircle, leaveCircle, sendMessage as socketSendMessage,
  onNewMessage, onUserTyping, onUserStoppedTyping, startTyping, stopTyping
} from '@/lib/socket';

const EMOJI_LIST = ['👍', '❤️', '😂', '😮', '😢', '🎉', '🔥', '👏'];

export default function CircleChatPage() {
  const router = useRouter();
  const params = useParams();
  const circleId = params.id as string;
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  
  const [circle, setCircle] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showMembers, setShowMembers] = useState(false);
  const [typingUsers, setTypingUsers] = useState<Map<string, string>>(new Map());
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth/login');
      return;
    }

    if (isAuthenticated && circleId) {
      loadCircle();
      loadMessages();
      setupSocket();
    }

    return () => {
      if (circleId) {
        leaveCircle(circleId);
      }
    };
  }, [authLoading, isAuthenticated, circleId]);

  const setupSocket = () => {
    const socket = initSocket();
    if (socket && circleId) {
      joinCircle(circleId);

      // Listen for new messages
      const unsubMessage = onNewMessage((message) => {
        setMessages(prev => [...prev, message]);
        scrollToBottom();
      });

      // Listen for typing
      const unsubTyping = onUserTyping(({ userId, username }) => {
        if (userId !== user?.id) {
          setTypingUsers(prev => new Map(prev).set(userId, username));
        }
      });

      const unsubStoppedTyping = onUserStoppedTyping(({ userId }) => {
        setTypingUsers(prev => {
          const next = new Map(prev);
          next.delete(userId);
          return next;
        });
      });

      return () => {
        unsubMessage();
        unsubTyping();
        unsubStoppedTyping();
      };
    }
  };

  const loadCircle = async () => {
    const result = await circlesAPI.getById(circleId);
    if (result.success && result.data) {
      setCircle(result.data);
    }
  };

  const loadMessages = async () => {
    setIsLoading(true);
    const result = await messagesAPI.getMessages(circleId, 100);
    if (result.success && result.data) {
      setMessages(result.data);
      setTimeout(scrollToBottom, 100);
    }
    setIsLoading(false);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTyping = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    startTyping(circleId);
    typingTimeoutRef.current = setTimeout(() => {
      stopTyping(circleId);
    }, 2000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || isSending) return;

    setIsSending(true);
    stopTyping(circleId);

    // Try socket first
    socketSendMessage({
      circleId,
      content: newMessage.trim(),
      messageType: 'text',
    });

    // Also use API as fallback
    const result = await messagesAPI.send(circleId, {
      content: newMessage.trim(),
    });

    if (result.success && result.data) {
      // Only add if not already added by socket
      setMessages(prev => {
        if (!prev.find(m => m.id === result.data.id)) {
          return [...prev, result.data];
        }
        return prev;
      });
      scrollToBottom();
    }

    setNewMessage('');
    setIsSending(false);
    inputRef.current?.focus();
  };

  const handleAddEmoji = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  };

  const handleReaction = async (messageId: string, emoji: string) => {
    await messagesAPI.addReaction(messageId, emoji);
  };

  const handleLeaveCircle = async () => {
    if (confirm('Are you sure you want to leave this circle?')) {
      await circlesAPI.leave(circleId);
      router.push('/dashboard');
    }
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatTimeLeft = (expiresAt: string) => {
    const diff = new Date(expiresAt).getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-xl">
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <div className="flex-1 min-w-0" onClick={() => router.push(`/circles/${circleId}`)}>
          <h1 className="font-bold text-gray-900 truncate cursor-pointer hover:text-orange-600">
            {circle?.name || 'Loading...'}
          </h1>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {circle?.member_count || 0} members
            </span>
            {circle?.expires_at && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTimeLeft(circle.expires_at)} left
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => setShowMembers(true)}
          className="p-2 hover:bg-gray-100 rounded-xl"
        >
          <Users className="w-6 h-6 text-gray-600" />
        </button>
        
        <button
          onClick={handleLeaveCircle}
          className="p-2 hover:bg-red-50 rounded-xl"
        >
          <LogOut className="w-6 h-6 text-red-500" />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p>No messages yet. Be the first to say hi! 👋</p>
          </div>
        ) : (
          messages.map((message, index) => {
            const isOwn = message.sender?.id === user?.id || message.sender_id === user?.id;
            const showAvatar = !isOwn && (
              index === 0 || 
              messages[index - 1]?.sender?.id !== message.sender?.id
            );
            
            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${isOwn ? 'justify-end' : 'justify-start'}`}
              >
                {!isOwn && showAvatar && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {message.sender?.username?.[0]?.toUpperCase() || '?'}
                  </div>
                )}
                {!isOwn && !showAvatar && <div className="w-8" />}
                
                <div className={`max-w-[70%] ${isOwn ? 'order-first' : ''}`}>
                  {!isOwn && showAvatar && (
                    <p className="text-xs text-gray-500 mb-1 ml-1">
                      {message.sender?.username}
                    </p>
                  )}
                  <div
                    className={`px-4 py-2 rounded-2xl ${
                      isOwn
                        ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-br-md'
                        : 'bg-white text-gray-900 rounded-bl-md shadow-sm'
                    }`}
                  >
                    <p className="break-words">{message.content}</p>
                  </div>
                  <p className={`text-xs text-gray-400 mt-1 ${isOwn ? 'text-right' : ''}`}>
                    {formatTime(message.created_at)}
                    {message.is_edited && ' (edited)'}
                  </p>
                  
                  {/* Reactions */}
                  {message.reactions?.length > 0 && (
                    <div className={`flex gap-1 mt-1 ${isOwn ? 'justify-end' : ''}`}>
                      {message.reactions.map((r: any) => (
                        <span
                          key={r.emoji}
                          className="px-2 py-0.5 bg-gray-100 rounded-full text-xs"
                        >
                          {r.emoji} {r.count}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
        
        {/* Typing indicator */}
        {typingUsers.size > 0 && (
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span className="flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
            </span>
            {Array.from(typingUsers.values()).join(', ')} typing...
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSendMessage}
        className="bg-white border-t border-gray-200 p-4"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 hover:bg-gray-100 rounded-xl"
            >
              <Smile className="w-6 h-6 text-gray-500" />
            </button>
            
            {showEmojiPicker && (
              <div className="absolute bottom-full left-0 mb-2 p-2 bg-white rounded-xl shadow-lg border flex gap-1">
                {EMOJI_LIST.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleAddEmoji(emoji)}
                    className="p-2 hover:bg-gray-100 rounded-lg text-xl"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <input
            ref={inputRef}
            type="text"
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          
          <button
            type="submit"
            disabled={!newMessage.trim() || isSending}
            className="p-3 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl disabled:opacity-50"
          >
            {isSending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </form>
      </div>

      {/* Sidebar with Suggested Users */}
      <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-4">
          <SuggestedUsers circleId={circleId} />
        </div>
      </div>

      {/* Members Modal */}
      <AnimatePresence>
        {showMembers && circle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center"
            onClick={() => setShowMembers(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={e => e.stopPropagation()}
              className="bg-white w-full sm:w-96 rounded-t-3xl sm:rounded-3xl max-h-[70vh] overflow-hidden"
            >
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="font-bold text-lg">Members ({circle.members?.length || 0})</h3>
                <button onClick={() => setShowMembers(false)} className="p-2 hover:bg-gray-100 rounded-xl">
                  ✕
                </button>
              </div>
              <div className="overflow-y-auto max-h-96 p-4 space-y-3">
                {circle.members?.map((member: any) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 flex items-center justify-center text-white font-bold">
                      {member.username?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{member.username}</p>
                      <p className="text-xs text-gray-500">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
