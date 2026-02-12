export type HaloType = 'Food' | 'Tech' | 'Non-Tech';

export type HaloMember = {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'away' | 'offline';
  role?: string;
};

export type HaloEvent = {
  id: string;
  name: string;
  type: HaloType;
  angleDeg: number;
  radiusPct: number;
  date: string; // ISO date string
  time: string; // 24h string
  location: string;
  host: string;
  description: string;
  members: HaloMember[];
};

export const haloEvents: HaloEvent[] = [
  {
    id: 'h1',
    name: 'Midnight Ramen',
    type: 'Food',
    angleDeg: 0,
    radiusPct: 0.85,
    date: '2026-01-30',
    time: '22:30',
    location: 'Shibuya Alley, Sector 29',
    host: 'Nami Ito',
    description: 'Steam, neon, and slurps. We grab bowls from a pop-up ramen cart, trade playlists, and share travel stories.',
    members: [
      { id: 'u1', name: 'Anya', avatar: 'https://i.pravatar.cc/120?img=1', status: 'online', role: 'Host' },
      { id: 'u2', name: 'Ishaan', avatar: 'https://i.pravatar.cc/120?img=12', status: 'away' },
      { id: 'u3', name: 'Mahira', avatar: 'https://i.pravatar.cc/120?img=21', status: 'online' },
      { id: 'u4', name: 'Leo', avatar: 'https://i.pravatar.cc/120?img=18', status: 'offline' },
    ],
  },
  {
    id: 'h2',
    name: 'Campus Hack',
    type: 'Tech',
    angleDeg: 30,
    radiusPct: 0.85,
    date: '2026-02-01',
    time: '14:00',
    location: 'Innovation Lab, Block C',
    host: 'Maya Singh',
    description: 'Rapid prototyping, API roulette, and pizza-fuelled focus. Bring your favourite framework — or a wild idea.',
    members: [
      { id: 'u5', name: 'Maya', avatar: 'https://i.pravatar.cc/120?img=30', status: 'online', role: 'Host' },
      { id: 'u6', name: 'Karan', avatar: 'https://i.pravatar.cc/120?img=9', status: 'online' },
      { id: 'u7', name: 'Riya', avatar: 'https://i.pravatar.cc/120?img=32', status: 'away' },
      { id: 'u8', name: 'Zell', avatar: 'https://i.pravatar.cc/120?img=24', status: 'offline' },
    ],
  },
  {
    id: 'h3',
    name: 'Open Mic',
    type: 'Non-Tech',
    angleDeg: 60,
    radiusPct: 0.85,
    date: '2026-01-29',
    time: '19:00',
    location: 'The Lantern Courtyard',
    host: 'Devika Rao',
    description: 'Poetry riffs, acoustic loops, impromptu collabs. Sign up when you enter, vibes stay honest.',
    members: [
      { id: 'u9', name: 'Devika', avatar: 'https://i.pravatar.cc/120?img=37', status: 'online', role: 'Host' },
      { id: 'u10', name: 'Arjun', avatar: 'https://i.pravatar.cc/120?img=15', status: 'online' },
      { id: 'u11', name: 'Mila', avatar: 'https://i.pravatar.cc/120?img=11', status: 'away' },
      { id: 'u12', name: 'Sage', avatar: 'https://i.pravatar.cc/120?img=44', status: 'offline' },
    ],
  },
  {
    id: 'h4',
    name: 'Byte & Brew',
    type: 'Tech',
    angleDeg: 90,
    radiusPct: 0.85,
    date: '2026-02-04',
    time: '10:30',
    location: 'Third Wave Roasters, Sector 15',
    host: 'Noah Patel',
    description: 'Morning drop-in standup: founders, product folks, devs. Espresso on the house, demos welcome.',
    members: [
      { id: 'u13', name: 'Noah', avatar: 'https://i.pravatar.cc/120?img=47', status: 'online', role: 'Host' },
      { id: 'u14', name: 'Priya', avatar: 'https://i.pravatar.cc/120?img=16', status: 'online' },
      { id: 'u15', name: 'Tara', avatar: 'https://i.pravatar.cc/120?img=49', status: 'away' },
      { id: 'u16', name: 'Jonas', avatar: 'https://i.pravatar.cc/120?img=6', status: 'offline' },
    ],
  },
  {
    id: 'h5',
    name: 'Sunset Bazaar',
    type: 'Food',
    angleDeg: 120,
    radiusPct: 0.85,
    date: '2026-02-02',
    time: '18:45',
    location: 'Sector 22 Market Square',
    host: 'Lina Chen',
    description: 'Street food crawl, live beats, and hidden gems. Come hungry, leave inspired.',
    members: [
      { id: 'u17', name: 'Lina', avatar: 'https://i.pravatar.cc/120?img=2', status: 'online', role: 'Host' },
      { id: 'u18', name: 'Ethan', avatar: 'https://i.pravatar.cc/120?img=8', status: 'online' },
      { id: 'u19', name: 'Zara', avatar: 'https://i.pravatar.cc/120?img=19', status: 'away' },
      { id: 'u20', name: 'Omar', avatar: 'https://i.pravatar.cc/120?img=20', status: 'offline' },
    ],
  },
  {
    id: 'h6',
    name: 'Retro Game Night',
    type: 'Non-Tech',
    angleDeg: 150,
    radiusPct: 0.85,
    date: '2026-02-03',
    time: '20:00',
    location: 'The Arcade Lounge, Sector 8',
    host: 'Jin Park',
    description: '8-bit nostalgia, high scores, and co-op chaos. Bring your quarters and your best trash talk.',
    members: [
      { id: 'u21', name: 'Jin', avatar: 'https://i.pravatar.cc/120?img=13', status: 'online', role: 'Host' },
      { id: 'u22', name: 'Nia', avatar: 'https://i.pravatar.cc/120?img=14', status: 'online' },
      { id: 'u23', name: 'Rex', avatar: 'https://i.pravatar.cc/120?img=17', status: 'away' },
      { id: 'u24', name: 'Luna', avatar: 'https://i.pravatar.cc/120?img=22', status: 'offline' },
    ],
  },
  {
    id: 'h7',
    name: 'AI Art Jam',
    type: 'Tech',
    angleDeg: 180,
    radiusPct: 0.85,
    date: '2026-02-05',
    time: '16:30',
    location: 'Creative Studio, Block A',
    host: 'Sofia Reyes',
    description: 'Generative art showdown: prompts, models, and wild outputs. No coding required — just imagination.',
    members: [
      { id: 'u25', name: 'Sofia', avatar: 'https://i.pravatar.cc/120?img=23', status: 'online', role: 'Host' },
      { id: 'u26', name: 'Kai', avatar: 'https://i.pravatar.cc/120?img=25', status: 'online' },
      { id: 'u27', name: 'Mira', avatar: 'https://i.pravatar.cc/120?img=26', status: 'away' },
      { id: 'u28', name: 'Finn', avatar: 'https://i.pravatar.cc/120?img=27', status: 'offline' },
    ],
  },
  {
    id: 'h8',
    name: 'Dawn Yoga Flow',
    type: 'Non-Tech',
    angleDeg: 210,
    radiusPct: 0.85,
    date: '2026-02-06',
    time: '06:00',
    location: 'Rooftop Garden, Sector 11',
    host: 'Aria Kim',
    description: 'Sunrise vinyasa, breathwork, and tea. All levels welcome — mats provided.',
    members: [
      { id: 'u29', name: 'Aria', avatar: 'https://i.pravatar.cc/120?img=28', status: 'online', role: 'Host' },
      { id: 'u30', name: 'Eli', avatar: 'https://i.pravatar.cc/120?img=29', status: 'online' },
      { id: 'u31', name: 'Zoe', avatar: 'https://i.pravatar.cc/120?img=31', status: 'away' },
      { id: 'u32', name: 'Sam', avatar: 'https://i.pravatar.cc/120?img=33', status: 'offline' },
    ],
  },
  {
    id: 'h9',
    name: 'Burger Battle',
    type: 'Food',
    angleDeg: 240,
    radiusPct: 0.85,
    date: '2026-02-07',
    time: '19:30',
    location: 'Grill House, Sector 5',
    host: 'Mike Torres',
    description: 'DIY burger showdown: secret sauces, wild toppings, and a judge’s panel of hungry locals.',
    members: [
      { id: 'u33', name: 'Mike', avatar: 'https://i.pravatar.cc/120?img=34', status: 'online', role: 'Host' },
      { id: 'u34', name: 'Leah', avatar: 'https://i.pravatar.cc/120?img=35', status: 'online' },
      { id: 'u35', name: 'Gus', avatar: 'https://i.pravatar.cc/120?img=36', status: 'away' },
      { id: 'u36', name: 'Nina', avatar: 'https://i.pravatar.cc/120?img=38', status: 'offline' },
    ],
  },
  {
    id: 'h10',
    name: 'Blockchain Basics',
    type: 'Tech',
    angleDeg: 270,
    radiusPct: 0.85,
    date: '2026-02-08',
    time: '13:00',
    location: 'Tech Hub, Sector 3',
    host: 'Carlos Mendez',
    description: 'From wallets to dApps: a gentle intro to web3. No prior knowledge needed — just curiosity.',
    members: [
      { id: 'u37', name: 'Carlos', avatar: 'https://i.pravatar.cc/120?img=39', status: 'online', role: 'Host' },
      { id: 'u38', name: 'Tia', avatar: 'https://i.pravatar.cc/120?img=40', status: 'online' },
      { id: 'u39', name: 'Raj', avatar: 'https://i.pravatar.cc/120?img=41', status: 'away' },
      { id: 'u40', name: 'Eva', avatar: 'https://i.pravatar.cc/120?img=42', status: 'offline' },
    ],
  },
  {
    id: 'h11',
    name: 'Karaoke Night',
    type: 'Non-Tech',
    angleDeg: 300,
    radiusPct: 0.85,
    date: '2026-02-09',
    time: '21:00',
    location: 'The Mic Bar, Sector 12',
    host: 'Drew Lee',
    description: 'Belting ballads, guilty pleasures, and group anthems. Liquid courage optional.',
    members: [
      { id: 'u41', name: 'Drew', avatar: 'https://i.pravatar.cc/120?img=43', status: 'online', role: 'Host' },
      { id: 'u42', name: 'Mia', avatar: 'https://i.pravatar.cc/120?img=45', status: 'online' },
      { id: 'u43', name: 'Ben', avatar: 'https://i.pravatar.cc/120?img=46', status: 'away' },
      { id: 'u44', name: 'Lila', avatar: 'https://i.pravatar.cc/120?img=48', status: 'offline' },
    ],
  },
  {
    id: 'h12',
    name: 'Taco Tuesday',
    type: 'Food',
    angleDeg: 330,
    radiusPct: 0.85,
    date: '2026-02-10',
    time: '18:00',
    location: 'Cantina Verde, Sector 7',
    host: 'Paco Ruiz',
    description: 'All-you-can-eat tacos, salsa bar, and cerveza. Bring your appetite and your best dance moves.',
    members: [
      { id: 'u45', name: 'Paco', avatar: 'https://i.pravatar.cc/120?img=50', status: 'online', role: 'Host' },
      { id: 'u46', name: 'Nina', avatar: 'https://i.pravatar.cc/120?img=51', status: 'online' },
      { id: 'u47', name: 'Javi', avatar: 'https://i.pravatar.cc/120?img=52', status: 'away' },
      { id: 'u48', name: 'Luis', avatar: 'https://i.pravatar.cc/120?img=53', status: 'offline' },
    ],
  },
];
