// Mock data for Suggested Users feature
// This file contains hardcoded fake users for UI testing
// TODO: Replace with real API calls when backend is ready

export interface MockUser {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  status?: 'online' | 'offline';
  bio?: string;
}

export const mockSuggestedUsers: MockUser[] = [
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', // Use real user IDs from your seed data
    name: 'Alex Chen',
    username: 'pixel_ninja',
    avatarUrl: 'https://i.pravatar.cc/150?img=6',
    status: 'online',
    bio: '🎮 Indie game dev | Pixel art enthusiast'
  },
  {
    id: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    name: 'Sarah Kim',
    username: 'code_wizard',
    avatarUrl: 'https://i.pravatar.cc/150?img=7',
    status: 'online',
    bio: '⚡ Full-stack sorcerer | React & Node.js'
  },
  {
    id: 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
    name: 'Maya Patel',
    username: 'neon_dreams',
    avatarUrl: 'https://i.pravatar.cc/150?img=9',
    status: 'offline',
    bio: '✨ Digital artist | Synthwave vibes'
  },
  {
    id: 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
    name: 'Jordan Lee',
    username: 'vinyl_soul',
    avatarUrl: 'https://i.pravatar.cc/150?img=10',
    status: 'online',
    bio: '🎵 Music producer | Vinyl collector'
  },
  {
    id: 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55',
    name: 'Riley Torres',
    username: 'street_canvas',
    avatarUrl: 'https://i.pravatar.cc/150?img=11',
    status: 'offline',
    bio: '🎨 Street photographer | Urban explorer'
  }
];

// Function to get a random subset of suggested users
export const getRandomSuggestedUsers = (count: number = 4): MockUser[] => {
  const shuffled = [...mockSuggestedUsers].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, mockSuggestedUsers.length));
};

// Function to simulate API delay (for realistic UX)
export const getMockSuggestedUsers = async (circleId?: string): Promise<MockUser[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Return different users based on circleId for variety
  const baseUsers = getRandomSuggestedUsers(4);
  
  // Note: These IDs correspond to real users in your seed data
  // If you want to test private messaging, make sure these users exist in your users table
  return baseUsers;
};