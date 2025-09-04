const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting automatic API generation...');

// 1. Generate OpenAPI specification
console.log('📝 Generating OpenAPI specification...');
try {
  execSync('node scripts/generate-openapi.js', { stdio: 'inherit' });
  console.log('✅ OpenAPI generation completed');
} catch (error) {
  console.error('❌ OpenAPI generation failed:', error.message);
  process.exit(1);
}

// 2. Generate Kubb types and hooks
console.log('🔧 Generating Kubb types and hooks...');
try {
  execSync('npx kubb generate', { stdio: 'inherit' });
  console.log('✅ Kubb generation completed');
} catch (error) {
  console.error('❌ Kubb generation failed:', error.message);
}

// 3. Run existing type generation script
console.log('📦 Running additional type generation...');
try {
  execSync('node scripts/generate-types.js', { stdio: 'inherit' });
  console.log('✅ Additional type generation completed');
} catch (error) {
  console.error('❌ Additional type generation failed:', error.message);
}

console.log('🎉 All generation processes completed!');
console.log('📁 Files generated:');
console.log('   - openapi.yaml');
console.log('   - openapi.json');
console.log('   - src/generated/ (Kubb types, hooks, schemas)');