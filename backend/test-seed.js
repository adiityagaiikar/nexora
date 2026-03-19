const fs = require('fs');
const path = require('path');

// Read the seed.sql file
const seedPath = path.join(__dirname, 'database', 'seed.sql');
const seedSQL = fs.readFileSync(seedPath, 'utf8');

// Split into individual statements
const statements = seedSQL
  .split(';')
  .map(stmt => stmt.trim())
  .filter(stmt => stmt.length > 0);

console.log('🔍 Analyzing seed.sql for syntax issues...\n');

statements.forEach((statement, index) => {
  console.log(`Statement ${index + 1}:`);
  console.log(statement.substring(0, 100) + (statement.length > 100 ? '...' : ''));
  console.log('---');
});

console.log(`\n✅ Found ${statements.length} SQL statements`);
console.log('\n💡 To run this seed file, you need:');
console.log('1. PostgreSQL running locally');
console.log('2. A database created');
console.log('3. Environment variables set in .env file');
console.log('4. Run: psql -d your_database_name -f database/seed.sql');
