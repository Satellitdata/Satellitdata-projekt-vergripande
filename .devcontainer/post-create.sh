#!/bin/bash
set -e

echo "🚀 Setting up RECON development environment..."

# Install global tools
echo "📦 Installing global development tools..."
npm install -g npm@latest

# Frontend setup
echo "🎨 Setting up frontend environment..."
cd /workspaces/sdl-spade/frontend
npm install

# Backend setup (if exists)
if [ -d "/workspaces/sdl-spade/backend" ]; then
  echo "⚙️ Setting up backend environment..."
  cd /workspaces/sdl-spade/backend
  npm install
fi

# Git configuration
echo "🔧 Configuring Git..."
git config --global --add safe.directory /workspaces/sdl-spade

echo "✅ Development environment ready!"
echo ""
echo "Quick start commands:"
echo "  cd frontend && npm run dev    # Start frontend dev server"
echo "  cd frontend && npm run build  # Build for production"
echo "  cd frontend && npm run lint   # Run linter"
echo ""
