// Simple runtime check to diagnose missing environment variables
// Usage: node env_check.js (run from Backend folder)

if (!process.env.MONGODB_URI) {
  console.error('Missing env var: MONGODB_URI');
  console.error('Create Backend/.env with: MONGODB_URI=...');
  process.exit(1);
}

console.log('OK: MONGODB_URI is set');

