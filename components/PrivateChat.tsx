'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ArrowLeft, Loader2, Image, Smile, Paperclip } from 'lucide-react';
import { privateMessagingAPI } from '@/lib/private-messaging-api';
import type { PrivateMessageWithSender, ConversationWithUsers } from '@/lib/types/private-messaging';
import { useAuth } from '@/lib/AuthContext';

interface PrivateChatProps {
  otherUserId: string;
  otherUserName: string;
  otherUserAvatar: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivateChat({ otherUserId, otherUserName, otherUserAvatar, isOpen, onClose }: PrivateChatProps) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<PrivateMessageWithSender[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && otherUserId) {
      initializeConversation();
    }
  }, [isOpen, otherUserId]);

  useEffect(() => {
    if (conversationId) {
      loadMessages();
      const intervalId = window.setInterval(() => {
        loadMessages();
      }, 2500);

      return () => window.clearInterval(intervalId);
    }
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeConversation = async () => {
    setLoading(true);
    setError(null);

    // Check both AuthContext user and localStorage test user
    const currentUserId = user?.id || localStorage.getItem('userId');
    
    if (!currentUserId) {
      setError('Please sign in to start a private chat.');
      setLoading(false);
      return;
    }

    // DEV MODE: If test user, create mock conversation
    if (currentUserId === 'test-user-123' || localStorage.getItem('userId')) {
      console.log('🧪 DEV MODE: Using mock conversation for test user');
      setConversationId(`mock-conversation-${currentUserId}-${otherUserId}`);
      setMessages([
        {
          id: 'mock-1',
          conversation_id: 'mock',
          sender_id: otherUserId,
          content: `Hey! This is a test conversation.`,
          message_type: 'text',
          created_at: new Date(Date.now() - 60000).toISOString(),
          is_deleted: false,
          sender: {
            id: otherUserId,
            username: otherUserName,
            avatar: otherUserAvatar
          }
        }
      ]);
      setLoading(false);
      return;
    }

    const result = await privateMessagingAPI.getOrCreateConversation(otherUserId);
    if (result.success) {
      setConversationId(result.data);
    } else {
      const message =
        typeof (result as any)?.error?.message === 'string'
          ? (result as any).error.message
          : 'Failed to initialize conversation. Please try again.';
      setError(message);
      console.error('Conversation init error:', result.error);
    }
    setLoading(false);
  };

  const loadMessages = async () => {
    if (!conversationId) return;
    
    // Skip loading for mock conversations
    if (conversationId.startsWith('mock-conversation-')) {
      return;
    }
    
    const result = await privateMessagingAPI.getMessages(conversationId);
    if (result.success) {
      setMessages(result.data);
      // Mark as read
      privateMessagingAPI.markAsRead(conversationId);
    } else {
      console.error('Load messages error:', result.error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getAutoReply = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    // Contextual replies
    if (msg.includes('hello') || msg.includes('hi') || msg === 'hey') {
      return ['Hey! How are you doing?', 'Hi there! 👋', 'Hello! Nice to hear from you!'][Math.floor(Math.random() * 3)];
    }
    if (msg.includes('how are you') || msg.includes('how r u')) {
      return ['I\'m doing great! Just got back from the campus event 😊', 'Pretty good! How about you?', 'Awesome! This circle is so fun!'][Math.floor(Math.random() * 3)];
    }
    if (msg.includes('what') && msg.includes('doing')) {
      return ['Just chilling, wanna grab food later?', 'Studying for finals 📚', 'At the library, hit me up if you\'re around!'][Math.floor(Math.random() * 3)];
    }
    if (msg.includes('where') || msg.includes('location')) {
      return ['I\'m at the student center!', 'Near the main quad', 'Just left the coffee shop'][Math.floor(Math.random() * 3)];
    }
    if (msg.includes('food') || msg.includes('eat') || msg.includes('hungry')) {
      return ['Yess! I\'m starving 😋', 'Let\'s hit up that ramen place!', 'Down for pizza?'][Math.floor(Math.random() * 3)];
    }
    if (msg.includes('thanks') || msg.includes('thank you')) {
      return ['No problem! 😊', 'Anytime!', 'You got it!'][Math.floor(Math.random() * 3)];
    }
    if (msg.includes('😂') || msg.includes('lol') || msg.includes('haha')) {
      return ['😂😂', 'Ikr!! 🤣', 'Hahaha that\'s hilarious'][Math.floor(Math.random() * 3)];
    }
    
    // Default replies
    const defaultReplies = [
      'That sounds cool!',
      'For sure! 👍',
      'Haha nice',
      'I feel you!',
      'Same here tbh',
      'Let\'s do it!',
      'Omw! 🏃',
      'Bet!',
      'Say less 💯',
      'Absolutely!',
      'Count me in!',
      'Sounds good to me',
    ];
    
    return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !conversationId || sending) return;

    setSending(true);
    const messageContent = newMessage.trim();
    
    // DEV MODE: Handle mock conversations
    if (conversationId.startsWith('mock-conversation-')) {
      const currentUserId = user?.id || localStorage.getItem('userId') || 'test-user-123';
      const currentUsername = user?.username || localStorage.getItem('username') || 'TestUser';
      const currentAvatar = user?.avatar || localStorage.getItem('avatar') || 'https://api.dicebear.com/7.x/avataaars/svg?seed=TestUser';
      
      const mockMessage: PrivateMessageWithSender = {
        id: `mock-${Date.now()}`,
        conversation_id: conversationId,
        sender_id: currentUserId,
        content: messageContent,
        message_type: 'text',
        created_at: new Date().toISOString(),
        is_deleted: false,
        sender: {
          id: currentUserId,
          username: currentUsername,
          avatar: currentAvatar
        }
      };
      
      setMessages((prev) => [...prev, mockMessage]);
      setNewMessage('');
      scrollToBottom();
      setSending(false);
      
      // Auto-reply from other user after 1-3 seconds
      const replyDelay = 1000 + Math.random() * 2000;
      setTimeout(() => {
        const autoReply: PrivateMessageWithSender = {
          id: `mock-reply-${Date.now()}`,
          conversation_id: conversationId,
          sender_id: otherUserId,
          content: getAutoReply(messageContent),
          message_type: 'text',
          created_at: new Date().toISOString(),
          is_deleted: false,
          sender: {
            id: otherUserId,
            username: otherUserName,
            avatar: otherUserAvatar
          }
        };
        setMessages((prev) => [...prev, autoReply]);
        scrollToBottom();
      }, replyDelay);
      
      return;
    }
    
    const result = await privateMessagingAPI.sendMessage(conversationId, messageContent);
    
    if (result.success) {
      setNewMessage('');
      setMessages((prev) => [...prev, result.data]);
      scrollToBottom();
    }
    setSending(false);
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#efeae2] dark:bg-[#0b141a] rounded-2xl w-full max-w-md h-[600px] flex flex-col shadow-2xl overflow-hidden"
          >
            {/* Header - WhatsApp Style */}
            <div className="flex items-center gap-3 px-4 py-3 bg-[#f0f2f5] dark:bg-[#1f2c33]">
              <button
                onClick={onClose}
                className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
              
              <div className="flex items-center gap-3 flex-1">
                <img
                  src={otherUserAvatar}
                  alt={otherUserName}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling!.style.display = 'flex';
                  }}
                />
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-bold" style={{display: 'none'}}>
                  {otherUserName.charAt(0).toUpperCase()}
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{otherUserName}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Private chat</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 hover:bg-white/50 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages - WhatsApp Style Background */}
            <div 
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#efeae2] dark:bg-[#0b141a]"
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
              }}
            >
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
                </div>
              ) : error ? (
                <div className="text-center py-8 text-red-500">
                  <p>{error}</p>
                  <button 
                    onClick={initializeConversation}
                    className="mt-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>Start your conversation with {otherUserName}!</p>
                </div>
              ) : (
                messages.map((message) => {
                  const currentUserId = user?.id || localStorage.getItem('userId') || 'test-user-123';
                  const isOwn = message.sender_id === currentUserId || message.sender_id === 'me';
                  return (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-2 items-end ${isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isOwn && (
                        <img
                          src={otherUserAvatar}
                          alt={otherUserName}
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                        />
                      )}
                      
                      <div className={`max-w-[70%]`}>
                        <div
                          className={`px-3 py-2 rounded-lg shadow-sm ${
                            isOwn
                              ? 'bg-[#d9fdd3] dark:bg-[#005c4b] text-gray-900 dark:text-white'
                              : 'bg-white dark:bg-[#1f2c33] text-gray-900 dark:text-white'
                          }`}
                        >
                          <p className="text-sm break-words">{message.content}</p>
                          <p className={`text-[10px] mt-1 text-right ${
                            isOwn ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {formatTime(message.created_at)}
                          </p>
                        </div>
                      </div>
                      
                      {isOwn && (
                        <img
                          src="https://i.pravatar.cc/120?img=5"
                          alt="You"
                          className="w-8 h-8 rounded-full object-cover flex-shrink-0 border-2 border-green-500"
                        />
                      )}
                    </motion.div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input - WhatsApp Style */}
            <form onSubmit={handleSendMessage} className="p-3 bg-[#f0f2f5] dark:bg-[#1f2c33]">
              <div className="flex items-center gap-2 bg-white dark:bg-[#2a3942] rounded-full px-3 py-2">
                {/* Attachment buttons */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = 'image/*';
                      input.onchange = (e: any) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          // For now, just show a notification
                          alert(`📸 Photo selected: ${file.name}\n\nImage sharing coming soon!`);
                        }
                      };
                      input.click();
                    }}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                    title="Send photo"
                  >
                    <Image className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      // Mock sticker picker
                      const stickers = ['😊', '❤️', '🔥', '👍', '🎉', '😂', '🥰', '✨'];
                      const sticker = stickers[Math.floor(Math.random() * stickers.length)];
                      setNewMessage(newMessage + sticker);
                    }}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                    title="Add sticker/emoji"
                  >
                    <Smile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.onchange = (e: any) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          alert(`📎 File selected: ${file.name}\n\nFile sharing coming soon!`);
                        }
                      };
                      input.click();
                    }}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                    title="Attach file"
                  >
                    <Paperclip className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                {/* Message input */}
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message"
                  className="flex-1 px-2 py-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-sm"
                  disabled={loading || !conversationId}
                />
                
                {/* Send button */}
                <button
                  type="submit"
                  disabled={!newMessage.trim() || sending || loading || !conversationId}
                  className="p-2 bg-[#00a884] hover:bg-[#06cf9c] text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {sending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}