#!/usr/bin/env node

/**
 * Setup Verification Script
 * Run this to check if your backend is configured correctly
 * Usage: node check-setup.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Chooli Digital Backend Setup Checker\n');

const checks = [];

// Check 1: .env file exists
const envExists = fs.existsSync('.env');
checks.push({
  name: '.env file',
  passed: envExists,
  message: envExists ? '✅ .env file found' : '❌ .env file missing'
});

// Check 2: Required files exist
const requiredFiles = ['server.js', 'app.js', 'package.json'];
requiredFiles.forEach(file => {
  const exists = fs.existsSync(file);
  checks.push({
    name: file,
    passed: exists,
    message: exists ? `✅ ${file} found` : `❌ ${file} missing`
  });
});

// Check 3: node_modules exists
const nodeModulesExists = fs.existsSync('node_modules');
checks.push({
  name: 'Dependencies',
  passed: nodeModulesExists,
  message: nodeModulesExists ? '✅ node_modules found' : '❌ Run npm install'
});

// Check 4: Environment variables
if (envExists) {
  require('dotenv').config();
  
  const requiredEnvVars = [
    'PORT',
    'DB_HOST',
    'DB_NAME',
    'DB_USER',
    'DB_PASSWORD',
    'JWT_SECRET',
    'CLIENT_URL'
  ];
  
  requiredEnvVars.forEach(varName => {
    const exists = !!process.env[varName];
    checks.push({
      name: `ENV: ${varName}`,
      passed: exists,
      message: exists ? `✅ ${varName} is set` : `❌ ${varName} is missing`
    });
  });
  
  // Check JWT_SECRET is not default
  if (process.env.JWT_SECRET === 'dev_secret_key_change_in_production') {
    checks.push({
      name: 'JWT_SECRET Security',
      passed: false,
      message: '⚠️  JWT_SECRET is still using default value - CHANGE IT!'
    });
  }
}

// Check 5: uploads directory
const uploadsExists = fs.existsSync('uploads');
checks.push({
  name: 'Uploads directory',
  passed: uploadsExists,
  message: uploadsExists ? '✅ uploads/ directory found' : '⚠️  uploads/ directory missing (will be created on first upload)'
});

// Print results
console.log('Setup Check Results:\n');
checks.forEach(check => {
  console.log(check.message);
});

const allPassed = checks.filter(c => !c.passed && !c.message.includes('⚠️')).length === 0;

console.log('\n' + '='.repeat(50));
if (allPassed) {
  console.log('✅ All critical checks passed!');
  console.log('\nNext steps:');
  console.log('1. Make sure your database is created and accessible');
  console.log('2. Start the server: node server.js');
  console.log('3. Test the health endpoint: curl http://localhost:5001/api/health');
} else {
  console.log('❌ Some checks failed. Please fix the issues above.');
}
console.log('='.repeat(50) + '\n');
