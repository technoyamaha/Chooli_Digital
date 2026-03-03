#!/usr/bin/env node

/**
 * Generate Admin Password Hash
 * This script generates a bcrypt hash for the admin password
 * Usage: node generate-admin-password.js [password]
 */

const bcrypt = require('bcrypt');

const password = process.argv[2] || 'admin123';

console.log('🔐 Generating password hash...\n');

bcrypt.hash(password, 10)
  .then(hash => {
    console.log('Password:', password);
    console.log('Hash:', hash);
    console.log('\n📋 SQL to insert admin user:\n');
    console.log(`INSERT INTO users (name, email, password, role) VALUES`);
    console.log(`('Admin User', 'admin@reactpress.com', '${hash}', 'Admin');`);
    console.log('\n✅ Copy the SQL above and run it in phpMyAdmin');
  })
  .catch(error => {
    console.error('❌ Error generating hash:', error);
    process.exit(1);
  });
