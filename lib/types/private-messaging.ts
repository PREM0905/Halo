// Private messaging types
export interface PrivateConversation {
  id: string;
  user1_id: string;
  user2_id: string;
  created_at: string;
  updated_at: string;
  user1_last_read_at: string;
  user2_last_read_at: string;
  is_deleted: boolean;
}

export interface PrivateMessage {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  message_type: 'text' | 'image' | 'file';
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
  is_edited: boolean;
  is_deleted: boolean;
}

export interface ConversationWithUsers {
  id: string;
  user1_id: string;
  user2_id: string;
  created_at: string;
  updated_at: string;
  user1_last_read_at: string;
  user2_last_read_at: string;
  user1_username: string;
  user1_avatar: string;
  user2_username: string;
  user2_avatar: string;
  last_message: string;
  last_message_at: string;
  last_message_sender_id: string;
}

export interface PrivateMessageWithSender extends PrivateMessage {
  sender?: {
    id: string;
    username: string;
    avatar: string;
  };
}