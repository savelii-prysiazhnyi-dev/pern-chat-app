export interface AuthUser {
  id: string;
  fullName: string;
  username: string;
  profilePic: string;
}

export interface ConversationUser {
  id: string;
  fullName: string;
  username: string;
  profilePic: string;
}

export interface ChatMessage {
  id: string;
  body: string;
  senderId: string;
  conversationId: string;
  createdAt: string;
  shouldAnimate?: boolean;
}
