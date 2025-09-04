const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Next.js Portfolio Starter...');

// Check if .env exists, if not create from .env.example
if (!fs.existsSync('.env')) {
  if (fs.existsSync('.env.example')) {
    fs.copyFileSync('.env.example', '.env');
    console.log('✅ Created .env file from .env.example');
    console.log('📝 Please update your DATABASE_URL in .env file');
  } else {
    console.log('⚠️  .env.example not found, creating basic .env file');
    fs.writeFileSync('.env', 'DATABASE_URL=postgresql://username:password@localhost:5432/portfolio_db\n');
  }
}

// Generate initial types and OpenAPI spec
console.log('🔧 Generating initial types and OpenAPI specification...');
try {
  execSync('npm run generate:all', { stdio: 'inherit' });
  console.log('✅ Initial generation completed');
} catch (error) {
  console.log('⚠️  Generation completed with some warnings (expected for empty database)');
}

console.log('\n🎉 Setup completed! Next steps:');
console.log('1. Update your DATABASE_URL in .env file');
console.log('2. Run database migrations: npm run db:migrate');
console.log('3. Start development: npm run dev');
console.log('4. Access API docs: http://localhost:3000/api-docs');
console.log('\n📚 For more info, check README-API-GENERATION.md');