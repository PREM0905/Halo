import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = 'https://zndeldrivkvugliqduvz.supabase.co';
const supabaseAnonKey = 'sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Fake users data
const fakeUsers = [
  {
    id: 'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66',
    username: 'pixel_ninja',
    email: 'pixel@example.com',
    avatar: 'https://i.pravatar.cc/150?img=6',
    bio: '🎮 Indie game dev | Pixel art enthusiast | Always down for co-op games',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f1eebc99-9c0b-4ef8-bb6d-6bb9bd380a77',
    username: 'code_wizard',
    email: 'wizard@example.com',
    avatar: 'https://i.pravatar.cc/150?img=7',
    bio: '⚡ Full-stack sorcerer | React & Node.js | Coffee-powered debugging',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f2eebc99-9c0b-4ef8-bb6d-6bb9bd380a88',
    username: 'cyber_sage',
    email: 'sage@example.com',
    avatar: 'https://i.pravatar.cc/150?img=8',
    bio: '🔐 Cybersecurity student | Ethical hacker | Protecting the digital realm',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f3eebc99-9c0b-4ef8-bb6d-6bb9bd380a99',
    username: 'neon_dreams',
    email: 'neon@example.com',
    avatar: 'https://i.pravatar.cc/150?img=9',
    bio: '✨ Digital artist | Synthwave vibes | Creating tomorrow\'s aesthetics',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f4eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa',
    username: 'vinyl_soul',
    email: 'vinyl@example.com',
    avatar: 'https://i.pravatar.cc/150?img=10',
    bio: '🎵 Music producer | Vinyl collector | Beats that move your soul',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380bbb',
    username: 'street_canvas',
    email: 'canvas@example.com',
    avatar: 'https://i.pravatar.cc/150?img=11',
    bio: '🎨 Street photographer | Urban explorer | Capturing raw city moments',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f6eebc99-9c0b-4ef8-bb6d-6bb9bd380ccc',
    username: 'mountain_soul',
    email: 'mountain@example.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: '🏔️ Weekend warrior | Rock climbing addict | Nature is my therapy',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f7eebc99-9c0b-4ef8-bb6d-6bb9bd380ddd',
    username: 'ocean_vibes',
    email: 'ocean@example.com',
    avatar: 'https://i.pravatar.cc/150?img=13',
    bio: '🌊 Surfer | Marine biology student | Chasing waves and saving oceans',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 13 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f8eebc99-9c0b-4ef8-bb6d-6bb9bd380eee',
    username: 'midnight_rider',
    email: 'rider@example.com',
    avatar: 'https://i.pravatar.cc/150?img=14',
    bio: '🏍️ Night owl | Motorcycle enthusiast | City lights and empty roads',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'f9eebc99-9c0b-4ef8-bb6d-6bb9bd380fff',
    username: 'spice_hunter',
    email: 'spice@example.com',
    avatar: 'https://i.pravatar.cc/150?img=15',
    bio: '🌶️ Culinary explorer | Spice connoisseur | Finding hidden food gems',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g0eebc99-9c0b-4ef8-bb6d-6bb9bd380ggg',
    username: 'bubble_tea_queen',
    email: 'bubble@example.com',
    avatar: 'https://i.pravatar.cc/150?img=16',
    bio: '🧋 Boba enthusiast | Trying every flavor combo | Sweet tooth supreme',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g1eebc99-9c0b-4ef8-bb6d-6bb9bd380hhh',
    username: 'ramen_sensei',
    email: 'ramen@example.com',
    avatar: 'https://i.pravatar.cc/150?img=17',
    bio: '🍜 Ramen master | Noodle philosopher | Broth is life',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g2eebc99-9c0b-4ef8-bb6d-6bb9bd380iii',
    username: 'zen_warrior',
    email: 'zen@example.com',
    avatar: 'https://i.pravatar.cc/150?img=18',
    bio: '🧘 Yoga instructor | Meditation guide | Finding peace in chaos',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g3eebc99-9c0b-4ef8-bb6d-6bb9bd380jjj',
    username: 'iron_phoenix',
    email: 'iron@example.com',
    avatar: 'https://i.pravatar.cc/150?img=19',
    bio: '💪 Powerlifter | Gym motivation | Rising stronger every day',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 17 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g4eebc99-9c0b-4ef8-bb6d-6bb9bd380kkk',
    username: 'dance_fever',
    email: 'dance@example.com',
    avatar: 'https://i.pravatar.cc/150?img=20',
    bio: '💃 Dance instructor | Hip-hop & salsa | Life\'s too short not to dance',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g5eebc99-9c0b-4ef8-bb6d-6bb9bd380lll',
    username: 'quantum_mind',
    email: 'quantum@example.com',
    avatar: 'https://i.pravatar.cc/150?img=21',
    bio: '🔬 Physics PhD | Quantum computing researcher | Unraveling universe mysteries',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 19 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g6eebc99-9c0b-4ef8-bb6d-6bb9bd380mmm',
    username: 'book_worm',
    email: 'books@example.com',
    avatar: 'https://i.pravatar.cc/150?img=22',
    bio: '📚 Literature major | Poetry lover | Words are my superpower',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g7eebc99-9c0b-4ef8-bb6d-6bb9bd380nnn',
    username: 'eco_warrior',
    email: 'eco@example.com',
    avatar: 'https://i.pravatar.cc/150?img=23',
    bio: '🌱 Environmental science | Climate activist | Saving Earth one step at a time',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g8eebc99-9c0b-4ef8-bb6d-6bb9bd380ooo',
    username: 'party_starter',
    email: 'party@example.com',
    avatar: 'https://i.pravatar.cc/150?img=24',
    bio: '🎉 Event organizer | Social butterfly | Making memories everywhere',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'g9eebc99-9c0b-4ef8-bb6d-6bb9bd380ppp',
    username: 'meme_lord',
    email: 'memes@example.com',
    avatar: 'https://i.pravatar.cc/150?img=25',
    bio: '😂 Meme curator | Comedy gold digger | Spreading laughs since 2020',
    is_ghost_mode: false,
    created_at: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000).toISOString()
  }
];

async function addFakeUsers() {
  try {
    console.log('Adding fake users to Supabase...');
    
    // Insert users in batches to avoid rate limits
    const batchSize = 5;
    for (let i = 0; i < fakeUsers.length; i += batchSize) {
      const batch = fakeUsers.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('users')
        .insert(batch)
        .select();
      
      if (error) {
        console.error(`Error inserting batch ${i / batchSize + 1}:`, error);
      } else {
        console.log(`✅ Inserted batch ${i / batchSize + 1}: ${batch.map(u => u.username).join(', ')}`);
      }
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('🎉 All fake users added successfully!');
    
    // Verify the count
    const { count } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });
    
    console.log(`📊 Total users in database: ${count}`);
    
  } catch (error) {
    console.error('❌ Error adding fake users:', error);
  }
}

addFakeUsers();