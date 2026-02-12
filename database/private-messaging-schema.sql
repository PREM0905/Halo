-- ============================================
-- SAFE PRIVATE MESSAGING SCHEMA UPDATE
-- Handles existing tables and adds missing components
-- ============================================

-- 1. Create tables only if they don't exist
CREATE TABLE IF NOT EXISTS private_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user1_last_read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    user2_last_read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS private_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES private_conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_edited BOOLEAN DEFAULT FALSE,
    is_deleted BOOLEAN DEFAULT FALSE
);

-- 2. Add constraints if they don't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'check_user_order') THEN
        ALTER TABLE private_conversations ADD CONSTRAINT check_user_order CHECK (user1_id < user2_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'unique_conversation') THEN
        ALTER TABLE private_conversations ADD CONSTRAINT unique_conversation UNIQUE (user1_id, user2_id);
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'private_messages_message_type_check') THEN
        ALTER TABLE private_messages ADD CONSTRAINT private_messages_message_type_check CHECK (message_type IN ('text', 'image', 'file'));
    END IF;
END $$;

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- 3. Create indexes if they don't exist
CREATE INDEX IF NOT EXISTS idx_private_conversations_user1 ON private_conversations(user1_id);
CREATE INDEX IF NOT EXISTS idx_private_conversations_user2 ON private_conversations(user2_id);
CREATE INDEX IF NOT EXISTS idx_private_conversations_updated ON private_conversations(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_private_messages_conversation ON private_messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_private_messages_sender ON private_messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_private_messages_created ON private_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_private_messages_conversation_created ON private_messages(conversation_id, created_at DESC);

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- 4. Enable RLS
ALTER TABLE private_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_messages ENABLE ROW LEVEL SECURITY;

-- 5. Drop existing policies if they exist and recreate
DROP POLICY IF EXISTS "Users can view their own conversations" ON private_conversations;
DROP POLICY IF EXISTS "Users can create conversations" ON private_conversations;
DROP POLICY IF EXISTS "Users can update their own conversations" ON private_conversations;
DROP POLICY IF EXISTS "Users can view messages in their conversations" ON private_messages;
DROP POLICY IF EXISTS "Users can send messages in their conversations" ON private_messages;
DROP POLICY IF EXISTS "Users can update their own messages" ON private_messages;

-- 6. Create RLS policies
CREATE POLICY "Users can view their own conversations" ON private_conversations
    FOR SELECT USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

CREATE POLICY "Users can create conversations" ON private_conversations
    FOR INSERT WITH CHECK (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

CREATE POLICY "Users can update their own conversations" ON private_conversations
    FOR UPDATE USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

CREATE POLICY "Users can view messages in their conversations" ON private_messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM private_conversations 
            WHERE id = conversation_id 
            AND (user1_id = auth.uid() OR user2_id = auth.uid())
        )
    );

CREATE POLICY "Users can send messages in their conversations" ON private_messages
    FOR INSERT WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
            SELECT 1 FROM private_conversations 
            WHERE id = conversation_id 
            AND (user1_id = auth.uid() OR user2_id = auth.uid())
        )
    );

CREATE POLICY "Users can update their own messages" ON private_messages
    FOR UPDATE USING (
        auth.uid() = sender_id
    );

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- 7. Create or replace helper function
CREATE OR REPLACE FUNCTION get_or_create_conversation(user1 UUID, user2 UUID)
RETURNS UUID AS $$
DECLARE
    conv_id UUID;
    ordered_user1 UUID;
    ordered_user2 UUID;
BEGIN
    IF user1 < user2 THEN
        ordered_user1 := user1;
        ordered_user2 := user2;
    ELSE
        ordered_user1 := user2;
        ordered_user2 := user1;
    END IF;
    
    SELECT id INTO conv_id
    FROM private_conversations
    WHERE user1_id = ordered_user1 AND user2_id = ordered_user2
    AND is_deleted = FALSE;
    
    IF conv_id IS NULL THEN
        INSERT INTO private_conversations (user1_id, user2_id)
        VALUES (ordered_user1, ordered_user2)
        RETURNING id INTO conv_id;
    END IF;
    
    RETURN conv_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. Create or replace trigger function
CREATE OR REPLACE FUNCTION update_conversation_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE private_conversations
    SET updated_at = NOW()
    WHERE id = NEW.conversation_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 9. Drop and recreate trigger
DROP TRIGGER IF EXISTS update_conversation_on_message ON private_messages;
CREATE TRIGGER update_conversation_on_message
    AFTER INSERT ON private_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_conversation_timestamp();

-- ============================================
-- VIEWS FOR EASIER QUERYING
-- ============================================

-- 10. Create or replace view
DROP VIEW IF EXISTS conversation_list;
CREATE VIEW conversation_list AS
SELECT 
    c.id,
    c.user1_id,
    c.user2_id,
    c.created_at,
    c.updated_at,
    c.user1_last_read_at,
    c.user2_last_read_at,
    u1.username as user1_username,
    u1.avatar as user1_avatar,
    u2.username as user2_username,
    u2.avatar as user2_avatar,
    pm.content as last_message,
    pm.created_at as last_message_at,
    pm.sender_id as last_message_sender_id
FROM private_conversations c
LEFT JOIN users u1 ON c.user1_id = u1.id
LEFT JOIN users u2 ON c.user2_id = u2.id
LEFT JOIN LATERAL (
    SELECT content, created_at, sender_id
    FROM private_messages
    WHERE conversation_id = c.id
    AND is_deleted = FALSE
    ORDER BY created_at DESC
    LIMIT 1
) pm ON true
WHERE c.is_deleted = FALSE;

-- ============================================
-- VERIFICATION QUERIES
-- ============================================

-- 11. Verification
SELECT 'Setup complete! Tables:' as status;
SELECT 'private_conversations' as table_name, COUNT(*) as count FROM private_conversations
UNION ALL
SELECT 'private_messages', COUNT(*) FROM private_messages;