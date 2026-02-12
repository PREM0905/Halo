import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { join } from 'path';

const supabaseUrl = 'https://zndeldrivkvugliqduvz.supabase.co';
const supabaseServiceKey = 'sb_publishable_6SpadNLfAraovkvfsvGiJw_iE-ICs2_'; // Note: In production, use service role key

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function setupPrivateMessaging() {
  try {
    console.log('🚀 Setting up private messaging schema...');
    
    // Read the SQL file
    const sqlPath = join(process.cwd(), 'database', 'private-messaging-schema.sql');
    const sql = readFileSync(sqlPath, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = sql.split(';').filter(stmt => stmt.trim().length > 0);
    
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i].trim();
      if (statement) {
        console.log(`Executing statement ${i + 1}/${statements.length}...`);
        
        const { error } = await supabase.rpc('exec_sql', { sql_query: statement });
        
        if (error) {
          console.error(`Error in statement ${i + 1}:`, error);
          // Continue with other statements
        } else {
          console.log(`✅ Statement ${i + 1} executed successfully`);
        }
      }
    }
    
    console.log('🎉 Private messaging schema setup complete!');
    
    // Test the setup
    console.log('🧪 Testing schema...');
    const { data: conversations, error: convError } = await supabase
      .from('private_conversations')
      .select('count');
    
    const { data: messages, error: msgError } = await supabase
      .from('private_messages')
      .select('count');
    
    if (!convError && !msgError) {
      console.log('✅ Schema test passed - tables are accessible');
    } else {
      console.log('❌ Schema test failed:', convError || msgError);
    }
    
  } catch (error) {
    console.error('❌ Setup failed:', error);
  }
}

setupPrivateMessaging();