// API Client for Halo Backend
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// Token management
export const getAccessToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
};

export const getRefreshToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('refreshToken');
};

export const setTokens = (accessToken: string, refreshToken: string) => {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

export const clearTokens = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
};

export const getStoredUser = () => {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user: any) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// API Request helper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ data?: T; error?: string; success: boolean }> {
  const accessToken = getAccessToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const result = await response.json();

    // Handle token refresh if unauthorized
    if (response.status === 401 && getRefreshToken()) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        // Retry the request with new token
        return apiRequest(endpoint, options);
      }
    }

    if (!response.ok) {
      return {
        success: false,
        error: result.error?.message || 'Request failed',
      };
    }

    return {
      success: true,
      data: result.data,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Network error',
    };
  }
}

// Refresh access token
async function refreshAccessToken(): Promise<boolean> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    const result = await response.json();

    if (result.success && result.data) {
      setTokens(result.data.accessToken, result.data.refreshToken);
      setStoredUser(result.data.user);
      return true;
    }
  } catch (error) {
    console.error('Token refresh failed:', error);
  }

  clearTokens();
  return false;
}

// ============================================
// AUTH API
// ============================================

export const authAPI = {
  register: async (data: { username: string; email: string; password: string }) => {
    const result = await apiRequest<{
      user: any;
      accessToken: string;
      refreshToken: string;
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (result.success && result.data) {
      setTokens(result.data.accessToken, result.data.refreshToken);
      setStoredUser(result.data.user);
    }

    return result;
  },

  login: async (data: { email: string; password: string }) => {
    const result = await apiRequest<{
      user: any;
      accessToken: string;
      refreshToken: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (result.success && result.data) {
      setTokens(result.data.accessToken, result.data.refreshToken);
      setStoredUser(result.data.user);
    }

    return result;
  },

  logout: async () => {
    const refreshToken = getRefreshToken();
    await apiRequest('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
    clearTokens();
  },

  me: () => apiRequest<any>('/auth/me'),
};

// ============================================
// USERS API
// ============================================

export const usersAPI = {
  getMe: () => apiRequest<any>('/users/me'),

  getUser: (id: string) => apiRequest<any>(`/users/${id}`),

  updateMe: (data: any) =>
    apiRequest<any>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  search: (query: string, page = 1, limit = 20) =>
    apiRequest<any[]>(`/users/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`),

  getNotifications: (page = 1, limit = 50) =>
    apiRequest<any>(`/users/me/notifications?page=${page}&limit=${limit}`),

  markNotificationsRead: (notificationIds?: string[]) =>
    apiRequest('/users/me/notifications/read', {
      method: 'POST',
      body: JSON.stringify({ notificationIds }),
    }),
};

// ============================================
// FOLLOWERS API
// ============================================

export const followersAPI = {
  follow: (userId: string) =>
    apiRequest(`/users/${userId}/follow`, { method: 'POST' }),

  unfollow: (userId: string) =>
    apiRequest(`/users/${userId}/follow`, { method: 'DELETE' }),

  getFollowers: (userId: string, page = 1, limit = 50) =>
    apiRequest<any[]>(`/users/${userId}/followers?page=${page}&limit=${limit}`),

  getFollowing: (userId: string, page = 1, limit = 50) =>
    apiRequest<any[]>(`/users/${userId}/following?page=${page}&limit=${limit}`),

  getSuggested: (limit = 10) =>
    apiRequest<any[]>(`/users/me/suggested?limit=${limit}`),
};

// ============================================
// CIRCLES API
// ============================================

export const circlesAPI = {
  create: (data: {
    name: string;
    description?: string;
    latitude: number;
    longitude: number;
    locationName?: string;
    category?: string;
    vibeTags?: string[];
    expiresIn?: number;
  }) =>
    apiRequest<any>('/circles', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getById: (id: string) => apiRequest<any>(`/circles/${id}`),

  getNearby: (lat: number, lng: number, radius = 5, page = 1, limit = 50) =>
    apiRequest<any[]>(`/circles/nearby?lat=${lat}&lng=${lng}&radius=${radius}&page=${page}&limit=${limit}`),

  getByCategory: (category: string, page = 1, limit = 50) =>
    apiRequest<any[]>(`/circles/category/${category}?page=${page}&limit=${limit}`),

  getMy: (page = 1, limit = 50) =>
    apiRequest<any[]>(`/circles/my?page=${page}&limit=${limit}`),

  getSaved: (page = 1, limit = 50) =>
    apiRequest<any[]>(`/circles/saved?page=${page}&limit=${limit}`),

  join: (circleId: string) =>
    apiRequest(`/circles/${circleId}/join`, { method: 'POST' }),

  leave: (circleId: string) =>
    apiRequest(`/circles/${circleId}/leave`, { method: 'DELETE' }),

  update: (circleId: string, data: any) =>
    apiRequest<any>(`/circles/${circleId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (circleId: string) =>
    apiRequest(`/circles/${circleId}`, { method: 'DELETE' }),

  save: (circleId: string) =>
    apiRequest(`/circles/${circleId}/save`, { method: 'POST' }),

  unsave: (circleId: string) =>
    apiRequest(`/circles/${circleId}/save`, { method: 'DELETE' }),
};

// ============================================
// MESSAGES API
// ============================================

export const messagesAPI = {
  send: (circleId: string, data: {
    content: string;
    messageType?: string;
    metadata?: any;
    replyToId?: string;
  }) =>
    apiRequest<any>(`/circles/${circleId}/messages`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getMessages: (circleId: string, limit = 50, before?: string) => {
    let url = `/circles/${circleId}/messages?limit=${limit}`;
    if (before) url += `&before=${before}`;
    return apiRequest<any[]>(url);
  },

  getUnreadCount: (circleId: string) =>
    apiRequest<{ unreadCount: number }>(`/circles/${circleId}/unread`),

  addReaction: (messageId: string, emoji: string) =>
    apiRequest(`/messages/${messageId}/reactions`, {
      method: 'POST',
      body: JSON.stringify({ emoji }),
    }),

  removeReaction: (messageId: string, emoji: string) =>
    apiRequest(`/messages/${messageId}/reactions/${encodeURIComponent(emoji)}`, {
      method: 'DELETE',
    }),

  edit: (messageId: string, content: string) =>
    apiRequest<any>(`/messages/${messageId}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    }),

  delete: (messageId: string) =>
    apiRequest(`/messages/${messageId}`, { method: 'DELETE' }),
};

// ============================================
// HEALTH CHECK
// ============================================

export const healthAPI = {
  check: () => apiRequest<any>('/health'),
};

export default {
  auth: authAPI,
  users: usersAPI,
  followers: followersAPI,
  circles: circlesAPI,
  messages: messagesAPI,
  health: healthAPI,
};
