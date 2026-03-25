#!/usr/bin/env node

import { spawn } from 'child_process';
import path from 'path';

console.log('🚀 Starting Ecofriendly Games Backend...');

// Check if MongoDB is running
async function checkMongoDB() {
  return new Promise((resolve) => {
    const mongod = spawn('mongod', ['--version'], { stdio: 'pipe' });
    mongod.on('close', (code) => {
      resolve(code === 0);
    });
    mongod.on('error', () => {
      resolve(false);
    });
  });
}

async function startApp() {
  try {
    // Check if MongoDB is installed
    const mongoInstalled = await checkMongoDB();
    if (!mongoInstalled) {
      console.error('❌ MongoDB is not installed or not in PATH');
      console.log('Please install MongoDB from: https://www.mongodb.com/try/download/community');
      process.exit(1);
    }

    console.log('✅ MongoDB is installed');
    console.log('📦 Starting server with MongoDB connection...');
    
    // Start server
    const server = spawn('node', ['server.mjs'], {
      stdio: 'inherit',
      cwd: process.cwd()
    });

    server.on('close', (code) => {
      console.log(`Server exited with code ${code}`);
    });

    server.on('error', (error) => {
      console.error('❌ Failed to start server:', error);
      process.exit(1);
    });

  } catch (error) {
    console.error('❌ Startup error:', error);
    process.exit(1);
  }
}

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n👋 Shutting down gracefully...');
  process.exit(0);
});

startApp();
