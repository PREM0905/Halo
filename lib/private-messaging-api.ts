import { getAccessToken } from '@/lib/api';
import type { ConversationWithUsers, PrivateMessageWithSender } from '@/lib/types/private-messaging';

type ApiResult<T> = { success: true; data: T } | { success: false; error: unknown };

async function privateRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResult<T>> {
  const accessToken = getAccessToken();
  
  // DEV MODE: Include test user ID from localStorage
  const testUserId = typeof window !== 'undefined' ? localStorage.getItem('userId') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...(testUserId ? { 'x-test-user-id': testUserId } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(endpoint, {
      ...options,
      headers,
    });

    const json = await response.json().catch(() => null);
    if (!response.ok || !json?.success) {
      return { success: false, error: json?.error ?? json ?? 'Request failed' };
    }

    return { success: true, data: json.data as T };
  } catch (error) {
    return { success: false, error };
  }
}

export const privateMessagingAPI = {
  // Get or create conversation between two users
  async getOrCreateConversation(otherUserId: string) {
    return privateRequest<string>('/api/private-messaging/conversations', {
      method: 'POST',
      body: JSON.stringify({ otherUserId }),
    });
  },

  // Get user's conversations
  async getConversations() {
    return privateRequest<ConversationWithUsers[]>('/api/private-messaging/conversations');
  },

  // Get messages for a conversation
  async getMessages(conversationId: string, limit = 50) {
    return privateRequest<PrivateMessageWithSender[]>(
      `/api/private-messaging/conversations/${encodeURIComponent(conversationId)}/messages?limit=${limit}`
    );
  },

  // Send a message
  async sendMessage(conversationId: string, content: string, messageType: 'text' | 'image' | 'file' = 'text') {
    return privateRequest<PrivateMessageWithSender>(
      `/api/private-messaging/conversations/${encodeURIComponent(conversationId)}/messages`,
      {
        method: 'POST',
        body: JSON.stringify({ content, messageType }),
      }
    );
  },

  // Mark conversation as read
  async markAsRead(conversationId: string) {
    return privateRequest<null>(
      `/api/private-messaging/conversations/${encodeURIComponent(conversationId)}/read`,
      { method: 'POST', body: JSON.stringify({}) }
    );
  },

  // Subscribe to new messages in a conversation
  subscribeToMessages(conversationId: string, callback: (message: PrivateMessageWithSender) => void) {
    // Realtime is not available with this auth model (backend JWT != Supabase Auth).
    // Callers should poll `getMessages` while open.
    return {
      unsubscribe() {
        void callback;
        void conversationId;
      },
    };
  },

  // Subscribe to conversation updates
  subscribeToConversations(callback: (conversation: ConversationWithUsers) => void) {
    return {
      unsubscribe() {
        void callback;
      },
    };
  }
};