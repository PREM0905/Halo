'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, Edit3, Trash2, Copy, Reply, Heart, Smile, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';

interface MessageActionsProps {
  message: any;
  isOwn: boolean;
  onEdit: (messageId: string, newContent: string) => void;
  onDelete: (messageId: string) => void;
  onReact: (messageId: string, emoji: string) => void;
}

const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🎉'];

export default function MessageActions({ message, isOwn, onEdit, onDelete, onReact }: MessageActionsProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [showReactions, setShowReactions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = async () => {
    if (!editContent.trim() || editContent === message.content) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      await api.put(`/messages/${message.id}`, { content: editContent.trim() });
      onEdit(message.id, editContent.trim());
      setIsEditing(false);
      setShowMenu(false);
    } catch (error) {
      console.error('Failed to edit message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    setIsLoading(true);
    try {
      await api.delete(`/messages/${message.id}`);
      onDelete(message.id);
      setShowMenu(false);
    } catch (error) {
      console.error('Failed to delete message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReaction = async (emoji: string) => {
    try {
      await api.post(`/messages/${message.id}/reactions`, { emoji });
      onReact(message.id, emoji);
      setShowReactions(false);
    } catch (error) {
      console.error('Failed to add reaction:', error);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setShowMenu(false);
  };

  if (isEditing) {
    return (
      <div className="w-full max-w-[70%]">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full bg-transparent resize-none focus:outline-none"
            rows={Math.max(1, editContent.split('\n').length)}
            autoFocus
          />
          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={handleEdit}
              disabled={isLoading || !editContent.trim()}
              className="px-3 py-1 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 disabled:opacity-50 flex items-center gap-1"
            >
              {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Save'}
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditContent(message.content);
              }}
              className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Message Content */}
      <div className="group relative">
        <div
          className={`px-4 py-2 rounded-2xl ${
            isOwn
              ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-br-md'
              : 'bg-white text-gray-900 rounded-bl-md shadow-sm'
          }`}
        >
          <p className="break-words">{message.content}</p>
        </div>

        {/* Quick Actions (show on hover) */}
        <div className={`absolute top-0 ${isOwn ? 'left-0 -translate-x-full' : 'right-0 translate-x-full'} opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 px-2`}>
          <button
            onClick={() => setShowReactions(!showReactions)}
            className="p-1 hover:bg-gray-100 rounded-full"
            title="Add reaction"
          >
            <Smile className="w-4 h-4 text-gray-500" />
          </button>
          
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 hover:bg-gray-100 rounded-full"
            title="More options"
          >
            <MoreVertical className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Quick Reactions */}\n      <AnimatePresence>\n        {showReactions && (\n          <motion.div\n            initial={{ opacity: 0, scale: 0.8 }}\n            animate={{ opacity: 1, scale: 1 }}\n            exit={{ opacity: 0, scale: 0.8 }}\n            className={`absolute top-0 ${isOwn ? 'right-full mr-2' : 'left-full ml-2'} bg-white rounded-xl shadow-lg border p-2 flex gap-1 z-10`}\n          >\n            {QUICK_REACTIONS.map(emoji => (\n              <button\n                key={emoji}\n                onClick={() => handleReaction(emoji)}\n                className=\"p-2 hover:bg-gray-100 rounded-lg text-lg transition-transform hover:scale-110\"\n              >\n                {emoji}\n              </button>\n            ))}\n          </motion.div>\n        )}\n      </AnimatePresence>

      {/* Actions Menu */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`absolute top-0 ${isOwn ? 'right-full mr-2' : 'left-full ml-2'} bg-white rounded-xl shadow-lg border py-2 min-w-[150px] z-10`}
          >
            <button
              onClick={handleCopy}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm"
            >
              <Copy className="w-4 h-4" />
              Copy
            </button>
            
            {isOwn && (
              <>
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit
                </button>
                
                <button
                  onClick={handleDelete}
                  disabled={isLoading}
                  className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-2 text-sm text-red-600 disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  Delete
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Click outside to close */}
      {(showMenu || showReactions) && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => {
            setShowMenu(false);
            setShowReactions(false);
          }}
        />
      )}
    </div>
  );
}