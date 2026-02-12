-- ============================================
-- HALO PROJECT - ADDITIONAL FAKE USERS
-- For Suggested Users Feature
-- ============================================

-- ============================================
-- MORE DIVERSE FAKE USERS
-- ============================================
INSERT INTO users (id, username, email, avatar, bio, is_ghost_mode, last_location, created_at) VALUES
-- Tech & Gaming
('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'pixel_ninja', 'pixel@example.com', 'https://i.pravatar.cc/150?img=6', '🎮 Indie game dev | Pixel art enthusiast | Always down for co-op games', false, ST_SetSRID(ST_MakePoint(-122.4194, 37.7749), 4326)::geography, NOW() - INTERVAL '12 days'),
('f1eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'code_wizard', 'wizard@example.com', 'https://i.pravatar.cc/150?img=7', '⚡ Full-stack sorcerer | React & Node.js | Coffee-powered debugging', false, ST_SetSRID(ST_MakePoint(-122.4184, 37.7739), 4326)::geography, NOW() - INTERVAL '8 days'),
('f2eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'cyber_sage', 'sage@example.com', 'https://i.pravatar.cc/150?img=8', '🔐 Cybersecurity student | Ethical hacker | Protecting the digital realm', false, ST_SetSRID(ST_MakePoint(-122.4204, 37.7759), 4326)::geography, NOW() - INTERVAL '6 days'),

-- Creative & Arts
('f3eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'neon_dreams', 'neon@example.com', 'https://i.pravatar.cc/150?img=9', '✨ Digital artist | Synthwave vibes | Creating tomorrow''s aesthetics', false, ST_SetSRID(ST_MakePoint(-122.4174, 37.7729), 4326)::geography, NOW() - INTERVAL '14 days'),
('f4eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'vinyl_soul', 'vinyl@example.com', 'https://i.pravatar.cc/150?img=10', '🎵 Music producer | Vinyl collector | Beats that move your soul', false, ST_SetSRID(ST_MakePoint(-122.4214, 37.7769), 4326)::geography, NOW() - INTERVAL '11 days'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380bbb', 'street_canvas', 'canvas@example.com', 'https://i.pravatar.cc/150?img=11', '🎨 Street photographer | Urban explorer | Capturing raw city moments', false, ST_SetSRID(ST_MakePoint(-122.4224, 37.7779), 4326)::geography, NOW() - INTERVAL '9 days'),

-- Lifestyle & Adventure
('f6eebc99-9c0b-4ef8-bb6d-6bb9bd380ccc', 'mountain_soul', 'mountain@example.com', 'https://i.pravatar.cc/150?img=12', '🏔️ Weekend warrior | Rock climbing addict | Nature is my therapy', false, ST_SetSRID(ST_MakePoint(-122.4164, 37.7719), 4326)::geography, NOW() - INTERVAL '7 days'),
('f7eebc99-9c0b-4ef8-bb6d-6bb9bd380ddd', 'ocean_vibes', 'ocean@example.com', 'https://i.pravatar.cc/150?img=13', '🌊 Surfer | Marine biology student | Chasing waves and saving oceans', false, ST_SetSRID(ST_MakePoint(-122.4234, 37.7789), 4326)::geography, NOW() - INTERVAL '13 days'),
('f8eebc99-9c0b-4ef8-bb6d-6bb9bd380eee', 'midnight_rider', 'rider@example.com', 'https://i.pravatar.cc/150?img=14', '🏍️ Night owl | Motorcycle enthusiast | City lights and empty roads', false, ST_SetSRID(ST_MakePoint(-122.4154, 37.7709), 4326)::geography, NOW() - INTERVAL '5 days'),

-- Food & Culture
('f9eebc99-9c0b-4ef8-bb6d-6bb9bd380fff', 'spice_hunter', 'spice@example.com', 'https://i.pravatar.cc/150?img=15', '🌶️ Culinary explorer | Spice connoisseur | Finding hidden food gems', false, ST_SetSRID(ST_MakePoint(-122.4244, 37.7799), 4326)::geography, NOW() - INTERVAL '16 days'),
('g0eebc99-9c0b-4ef8-bb6d-6bb9bd380ggg', 'bubble_tea_queen', 'bubble@example.com', 'https://i.pravatar.cc/150?img=16', '🧋 Boba enthusiast | Trying every flavor combo | Sweet tooth supreme', false, ST_SetSRID(ST_MakePoint(-122.4144, 37.7699), 4326)::geography, NOW() - INTERVAL '4 days'),
('g1eebc99-9c0b-4ef8-bb6d-6bb9bd380hhh', 'ramen_sensei', 'ramen@example.com', 'https://i.pravatar.cc/150?img=17', '🍜 Ramen master | Noodle philosopher | Broth is life', false, ST_SetSRID(ST_MakePoint(-122.4254, 37.7809), 4326)::geography, NOW() - INTERVAL '18 days'),

-- Fitness & Wellness
('g2eebc99-9c0b-4ef8-bb6d-6bb9bd380iii', 'zen_warrior', 'zen@example.com', 'https://i.pravatar.cc/150?img=18', '🧘 Yoga instructor | Meditation guide | Finding peace in chaos', false, ST_SetSRID(ST_MakePoint(-122.4134, 37.7689), 4326)::geography, NOW() - INTERVAL '3 days'),
('g3eebc99-9c0b-4ef8-bb6d-6bb9bd380jjj', 'iron_phoenix', 'iron@example.com', 'https://i.pravatar.cc/150?img=19', '💪 Powerlifter | Gym motivation | Rising stronger every day', false, ST_SetSRID(ST_MakePoint(-122.4264, 37.7819), 4326)::geography, NOW() - INTERVAL '17 days'),
('g4eebc99-9c0b-4ef8-bb6d-6bb9bd380kkk', 'dance_fever', 'dance@example.com', 'https://i.pravatar.cc/150?img=20', '💃 Dance instructor | Hip-hop & salsa | Life''s too short not to dance', false, ST_SetSRID(ST_MakePoint(-122.4124, 37.7679), 4326)::geography, NOW() - INTERVAL '2 days'),

-- Academic & Intellectual
('g5eebc99-9c0b-4ef8-bb6d-6bb9bd380lll', 'quantum_mind', 'quantum@example.com', 'https://i.pravatar.cc/150?img=21', '🔬 Physics PhD | Quantum computing researcher | Unraveling universe mysteries', false, ST_SetSRID(ST_MakePoint(-122.4274, 37.7829), 4326)::geography, NOW() - INTERVAL '19 days'),
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380mmm', 'book_worm', 'books@example.com', 'https://i.pravatar.cc/150?img=22', '📚 Literature major | Poetry lover | Words are my superpower', false, ST_SetSRID(ST_MakePoint(-122.4114, 37.7669), 4326)::geography, NOW() - INTERVAL '1 day'),
('g7eebc99-9c0b-4ef8-bb6d-6bb9bd380nnn', 'eco_warrior', 'eco@example.com', 'https://i.pravatar.cc/150?img=23', '🌱 Environmental science | Climate activist | Saving Earth one step at a time', false, ST_SetSRID(ST_MakePoint(-122.4284, 37.7839), 4326)::geography, NOW() - INTERVAL '21 days'),

-- Social & Entertainment
('g8eebc99-9c0b-4ef8-bb6d-6bb9bd380ooo', 'party_starter', 'party@example.com', 'https://i.pravatar.cc/150?img=24', '🎉 Event organizer | Social butterfly | Making memories everywhere', false, ST_SetSRID(ST_MakePoint(-122.4104, 37.7659), 4326)::geography, NOW() - INTERVAL '22 days'),
('g9eebc99-9c0b-4ef8-bb6d-6bb9bd380ppp', 'meme_lord', 'memes@example.com', 'https://i.pravatar.cc/150?img=25', '😂 Meme curator | Comedy gold digger | Spreading laughs since 2020', false, ST_SetSRID(ST_MakePoint(-122.4294, 37.7849), 4326)::geography, NOW() - INTERVAL '23 days'),
('h0eebc99-9c0b-4ef8-bb6d-6bb9bd380qqq', 'night_owl', 'owl@example.com', 'https://i.pravatar.cc/150?img=26', '🦉 Insomniac | Late-night philosopher | 3AM thoughts hit different', false, ST_SetSRID(ST_MakePoint(-122.4094, 37.7649), 4326)::geography, NOW() - INTERVAL '24 days');

-- ============================================
-- USER PROFILES FOR NEW USERS
-- ============================================
INSERT INTO user_profiles (user_id, college_name, graduation_year, major, interests, social_links) VALUES
-- Tech & Gaming
('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'Academy of Art University', 2025, 'Game Development', ARRAY['indie games', 'pixel art', 'unity', 'retro gaming'], '{\"twitter\": \"@pixelninja\", \"itch\": \"pixelninja\"}'::jsonb),
('f1eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'UC Berkeley', 2024, 'Computer Science', ARRAY['react', 'nodejs', 'typescript', 'coffee'], '{\"github\": \"codewizard\", \"linkedin\": \"code-wizard\"}'::jsonb),
('f2eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'Stanford University', 2026, 'Cybersecurity', ARRAY['ethical hacking', 'cryptography', 'network security'], '{\"linkedin\": \"cyber-sage\", \"twitter\": \"@cybersage\"}'::jsonb),

-- Creative & Arts
('f3eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'California College of the Arts', 2025, 'Digital Media', ARRAY['digital art', 'synthwave', 'neon aesthetics', 'vaporwave'], '{\"instagram\": \"@neondreams\", \"behance\": \"neondreams\"}'::jsonb),
('f4eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'Berklee College of Music', 2024, 'Music Production', ARRAY['vinyl records', 'hip hop', 'jazz', 'analog synths'], '{\"soundcloud\": \"vinylsoul\", \"spotify\": \"vinyl_soul\"}'::jsonb),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380bbb', 'San Francisco Art Institute', 2026, 'Photography', ARRAY['street photography', 'urban exploration', 'film photography'], '{\"instagram\": \"@streetcanvas\", \"flickr\": \"streetcanvas\"}'::jsonb),

-- Lifestyle & Adventure
('f6eebc99-9c0b-4ef8-bb6d-6bb9bd380ccc', 'UC Davis', 2025, 'Environmental Science', ARRAY['rock climbing', 'hiking', 'mountaineering', 'nature'], '{\"instagram\": \"@mountainsoul\"}'::jsonb),
('f7eebc99-9c0b-4ef8-bb6d-6bb9bd380ddd', 'UC San Diego', 2024, 'Marine Biology', ARRAY['surfing', 'ocean conservation', 'marine life', 'diving'], '{\"instagram\": \"@oceanvibes\"}'::jsonb),
('f8eebc99-9c0b-4ef8-bb6d-6bb9bd380eee', 'San Francisco State', 2026, 'Mechanical Engineering', ARRAY['motorcycles', 'night rides', 'mechanics', 'speed'], '{\"instagram\": \"@midnightrider\"}'::jsonb),

-- Food & Culture
('f9eebc99-9c0b-4ef8-bb6d-6bb9bd380fff', 'Culinary Institute of America', 2025, 'Culinary Arts', ARRAY['spicy food', 'international cuisine', 'food photography'], '{\"instagram\": \"@spicehunter\", \"tiktok\": \"@spicehunter\"}'::jsonb),
('g0eebc99-9c0b-4ef8-bb6d-6bb9bd380ggg', 'UC Berkeley', 2026, 'Business', ARRAY['bubble tea', 'asian culture', 'food trends', 'entrepreneurship'], '{\"instagram\": \"@bubbletea_queen\", \"tiktok\": \"@bubbletea_queen\"}'::jsonb),
('g1eebc99-9c0b-4ef8-bb6d-6bb9bd380hhh', 'San Francisco State', 2024, 'Japanese Studies', ARRAY['ramen', 'japanese culture', 'cooking', 'anime'], '{\"instagram\": \"@ramensensei\"}'::jsonb),

-- Fitness & Wellness
('g2eebc99-9c0b-4ef8-bb6d-6bb9bd380iii', 'California Institute of Integral Studies', 2025, 'Psychology', ARRAY['yoga', 'meditation', 'mindfulness', 'wellness'], '{\"instagram\": \"@zenwarrior\", \"youtube\": \"zenwarrior\"}'::jsonb),
('g3eebc99-9c0b-4ef8-bb6d-6bb9bd380jjj', 'San Jose State', 2024, 'Kinesiology', ARRAY['powerlifting', 'fitness', 'nutrition', 'bodybuilding'], '{\"instagram\": \"@ironphoenix\", \"tiktok\": \"@ironphoenix\"}'::jsonb),
('g4eebc99-9c0b-4ef8-bb6d-6bb9bd380kkk', 'UC Los Angeles', 2026, 'Dance', ARRAY['hip hop', 'salsa', 'choreography', 'performance'], '{\"instagram\": \"@dancefever\", \"tiktok\": \"@dancefever\"}'::jsonb),

-- Academic & Intellectual
('g5eebc99-9c0b-4ef8-bb6d-6bb9bd380lll', 'Stanford University', 2027, 'Physics PhD', ARRAY['quantum computing', 'theoretical physics', 'research'], '{\"linkedin\": \"quantum-mind\", \"researchgate\": \"quantummind\"}'::jsonb),
('g6eebc99-9c0b-4ef8-bb6d-6bb9bd380mmm', 'UC Berkeley', 2025, 'English Literature', ARRAY['poetry', 'creative writing', 'book clubs', 'literature'], '{\"goodreads\": \"bookworm\", \"medium\": \"@bookworm\"}'::jsonb),
('g7eebc99-9c0b-4ef8-bb6d-6bb9bd380nnn', 'UC Santa Barbara', 2024, 'Environmental Science', ARRAY['climate change', 'sustainability', 'activism', 'renewable energy'], '{\"twitter\": \"@ecowarrior\", \"linkedin\": \"eco-warrior\"}'::jsonb),

-- Social & Entertainment
('g8eebc99-9c0b-4ef8-bb6d-6bb9bd380ooo', 'San Francisco State', 2025, 'Event Management', ARRAY['party planning', 'social events', 'networking', 'entertainment'], '{\"instagram\": \"@partystarter\", \"facebook\": \"partystarter\"}'::jsonb),
('g9eebc99-9c0b-4ef8-bb6d-6bb9bd380ppp', 'UC Santa Cruz', 2026, 'Media Studies', ARRAY['memes', 'internet culture', 'comedy', 'social media'], '{\"twitter\": \"@memelord\", \"reddit\": \"memelord\", \"tiktok\": \"@memelord\"}'::jsonb),
('h0eebc99-9c0b-4ef8-bb6d-6bb9bd380qqq', 'San Francisco State', 2024, 'Philosophy', ARRAY['philosophy', 'late night thoughts', 'existentialism', 'coffee'], '{\"twitter\": \"@nightowl\", \"medium\": \"@nightowl\"}'::jsonb);

-- ============================================
-- SOME FOLLOW RELATIONSHIPS
-- ============================================
INSERT INTO follows (follower_id, following_id) VALUES
-- Tech people following each other
('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66', 'f1eebc99-9c0b-4ef8-bb6d-6bb9bd380a77'),
('f1eebc99-9c0b-4ef8-bb6d-6bb9bd380a77', 'f2eebc99-9c0b-4ef8-bb6d-6bb9bd380a88'),
('f2eebc99-9c0b-4ef8-bb6d-6bb9bd380a88', 'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66'),

-- Creative people following each other
('f3eebc99-9c0b-4ef8-bb6d-6bb9bd380a99', 'f4eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa'),
('f4eebc99-9c0b-4ef8-bb6d-6bb9bd380aaa', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380bbb'),
('f5eebc99-9c0b-4ef8-bb6d-6bb9bd380bbb', 'f3eebc99-9c0b-4ef8-bb6d-6bb9bd380a99'),

-- Fitness people following each other
('g2eebc99-9c0b-4ef8-bb6d-6bb9bd380iii', 'g3eebc99-9c0b-4ef8-bb6d-6bb9bd380jjj'),
('g3eebc99-9c0b-4ef8-bb6d-6bb9bd380jjj', 'g4eebc99-9c0b-4ef8-bb6d-6bb9bd380kkk'),
('g4eebc99-9c0b-4ef8-bb6d-6bb9bd380kkk', 'g2eebc99-9c0b-4ef8-bb6d-6bb9bd380iii'),

-- Food people following each other
('f9eebc99-9c0b-4ef8-bb6d-6bb9bd380fff', 'g0eebc99-9c0b-4ef8-bb6d-6bb9bd380ggg'),
('g0eebc99-9c0b-4ef8-bb6d-6bb9bd380ggg', 'g1eebc99-9c0b-4ef8-bb6d-6bb9bd380hhh'),
('g1eebc99-9c0b-4ef8-bb6d-6bb9bd380hhh', 'f9eebc99-9c0b-4ef8-bb6d-6bb9bd380fff'),

-- Cross-interest follows
('g8eebc99-9c0b-4ef8-bb6d-6bb9bd380ooo', 'g9eebc99-9c0b-4ef8-bb6d-6bb9bd380ppp'),
('g9eebc99-9c0b-4ef8-bb6d-6bb9bd380ppp', 'h0eebc99-9c0b-4ef8-bb6d-6bb9bd380qqq'),
('h0eebc99-9c0b-4ef8-bb6d-6bb9bd380qqq', 'g5eebc99-9c0b-4ef8-bb6d-6bb9bd380lll'),

-- Some original users following new users
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380a66'),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'f3eebc99-9c0b-4ef8-bb6d-6bb9bd380a99'),
('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'f1eebc99-9c0b-4ef8-bb6d-6bb9bd380a77'),
('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'f9eebc99-9c0b-4ef8-bb6d-6bb9bd380fff'),
('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380bbb'),
('e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55', 'g3eebc99-9c0b-4ef8-bb6d-6bb9bd380jjj');

-- ============================================
-- VERIFICATION
-- ============================================
SELECT 'Total users now:' as info, COUNT(*) as count FROM users;
SELECT 'Total user profiles:' as info, COUNT(*) as count FROM user_profiles;
SELECT 'Total follows:' as info, COUNT(*) as count FROM follows;