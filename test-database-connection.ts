// Database Connection Test Script
// Run with: npx tsx test-database-connection.ts

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://fyjvccprspgsmpwozqmj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ5anZjY3Byc3Bnc21wd296cW1qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI2MDMyOTEsImV4cCI6MjA2ODE3OTI5MX0.B4YS4sb8178XuQ5c-nCbeNZ0Vz5dyawkIEZslRdKmmM";

async function testDatabaseConnection() {
  console.log('🔍 Testing Supabase Database Connection...\n');
  
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  try {
    // Test 1: Check connection
    console.log('1️⃣ Testing basic connection...');
    const { data: healthCheck, error: healthError } = await supabase
      .from('profiles')
      .select('count')
      .limit(1);
    
    if (healthError) {
      console.error('❌ Connection failed:', healthError.message);
      return false;
    }
    console.log('✅ Connection successful!\n');

    // Test 2: Check tables exist
    console.log('2️⃣ Checking database tables...');
    const tables = ['profiles', 'comics', 'episodes', 'favorites', 'reading_progress', 'rewards'];
    
    for (const table of tables) {
      const { error } = await supabase.from(table).select('count').limit(1);
      if (error) {
        console.error(`❌ Table '${table}' check failed:`, error.message);
      } else {
        console.log(`✅ Table '${table}' exists`);
      }
    }
    console.log('');

    // Test 3: Check comics data
    console.log('3️⃣ Checking comics data...');
    const { data: comics, error: comicsError } = await supabase
      .from('comics')
      .select('id, title, slug, genre')
      .limit(5);
    
    if (comicsError) {
      console.error('❌ Comics query failed:', comicsError.message);
    } else {
      console.log(`✅ Found ${comics?.length || 0} comics in database`);
      comics?.forEach((comic: any) => {
        console.log(`   - ${comic.title} (${comic.genre})`);
      });
    }
    console.log('');

    // Test 4: Check episodes data
    console.log('4️⃣ Checking episodes data...');
    const { data: episodes, error: episodesError } = await supabase
      .from('episodes')
      .select('id, title, episode_number, is_published')
      .limit(5);
    
    if (episodesError) {
      console.error('❌ Episodes query failed:', episodesError.message);
    } else {
      console.log(`✅ Found ${episodes?.length || 0} episodes in database`);
      episodes?.forEach((ep: any) => {
        console.log(`   - Episode ${ep.episode_number}: ${ep.title} (${ep.is_published ? 'Published' : 'Draft'})`);
      });
    }
    console.log('');

    // Test 5: Check authentication
    console.log('5️⃣ Testing authentication...');
    const { data: authData } = await supabase.auth.getSession();
    console.log(authData.session ? '✅ Active session found' : '⚠️  No active session (expected for test)');
    console.log('');

    console.log('========================================');
    console.log('🎉 Database connection test complete!');
    console.log('========================================\n');
    
    return true;
  } catch (error) {
    console.error('❌ Unexpected error:', error);
    return false;
  }
}

// Run the test
testDatabaseConnection()
  .then((success) => {
    process.exit(success ? 0 : 1);
  })
  .catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
