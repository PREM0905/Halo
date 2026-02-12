# Mock Suggested Users Implementation

## Overview

This is a temporary frontend-only mock implementation of the "Suggested Users" feature for the HALO app. It displays fake users in the sidebar of circle chat views without requiring any backend or Supabase integration.

## Files Created

### `mocks/suggestedUsers.ts`
Contains the mock data and helper functions:
- **`mockSuggestedUsers`**: Array of 5 diverse fake users with realistic profiles
- **`getRandomSuggestedUsers(count)`**: Returns a random subset of users
- **`getMockSuggestedUsers(circleId)`**: Async function that simulates API delay (~300ms)

### `components/SuggestedUsers.tsx` (Modified)
Updated to use mock data instead of real API calls:
- Imports mock functions instead of `followersAPI`
- Uses `MockUser` interface instead of `SuggestedUser`
- Simulates follow/unfollow actions with UI state only
- Displays online/offline status indicators
- Shows "Connect" button instead of "Follow"

## Mock User Data Structure

```typescript
interface MockUser {
  id: string;           // Unique identifier
  name: string;         // Display name
  username: string;     // @username
  avatarUrl: string;    // Profile picture URL
  status?: 'online' | 'offline';  // Online status
  bio?: string;         // Short bio/description
}
```

## Current Mock Users

1. **Alex Chen** (@pixel_ninja) - 🎮 Indie game dev | Pixel art enthusiast
2. **Sarah Kim** (@code_wizard) - ⚡ Full-stack sorcerer | React & Node.js  
3. **Maya Patel** (@neon_dreams) - ✨ Digital artist | Synthwave vibes
4. **Jordan Lee** (@vinyl_soul) - 🎵 Music producer | Vinyl collector
5. **Riley Torres** (@street_canvas) - 🎨 Street photographer | Urban explorer

## Features Implemented

✅ **Consistent Display**: Shows 3-4 random users on every circle visit  
✅ **Realistic Avatars**: Uses pravatar.cc for diverse profile pictures  
✅ **Online Status**: Green dot indicator for online users  
✅ **Interactive Buttons**: "Connect" buttons with loading states  
✅ **Responsive Design**: Fits perfectly in 320px sidebar  
✅ **Loading Simulation**: 300ms delay to mimic real API calls  
✅ **No Empty States**: Always shows users (no "No suggested users" message)  

## Integration Points

The mock is integrated in these pages:
- `/circles/[id]/page.tsx` - Main circle view sidebar
- `/circles/[id]/chat/page.tsx` - Circle chat sidebar  
- `/home/nearby/chat/page.tsx` - Nearby chat sidebar

## How to Replace with Real API

When ready to implement real backend integration:

1. **Replace the import** in `SuggestedUsers.tsx`:
   ```typescript
   // Remove this:
   import { getMockSuggestedUsers, type MockUser } from '@/mocks/suggestedUsers';
   
   // Add this back:
   import { followersAPI } from '@/lib/api';
   ```

2. **Update the interface**:
   ```typescript
   // Change MockUser back to SuggestedUser with real API fields
   interface SuggestedUser {
     id: string;
     username: string;
     display_name: string;
     avatar_url?: string;
     bio?: string;
     followers_count: number;
     mutual_followers?: number;
   }
   ```

3. **Replace the fetch function**:
   ```typescript
   // Replace mock call:
   const mockUsers = await getMockSuggestedUsers(circleId);
   
   // With real API call:
   const result = await followersAPI.getSuggested();
   if (result.success && result.data) {
     setUsers(result.data);
   }
   ```

4. **Update follow/unfollow actions** to use real API calls instead of mock delays

## Testing

Run the test script to verify mock functionality:
```bash
npx tsx scripts/test-mock-users.ts
```

## Benefits of This Approach

- **UI/UX Validation**: Test layout and interactions without backend dependency
- **Demo Ready**: Always shows engaging content for presentations
- **Development Speed**: Frontend team can work independently
- **Easy Transition**: Clean separation makes real API integration straightforward
- **Realistic Experience**: Simulated delays and diverse user profiles

## Notes

- Mock data is hardcoded but randomized on each component mount
- Follow/unfollow actions only update local UI state
- Avatar images are served from pravatar.cc (external service)
- No data persistence - refreshing resets all states
- Designed to be completely replaced, not extended