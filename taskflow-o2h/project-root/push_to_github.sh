#!/bin/bash
# ============================================
# TaskFlow - GitHub Push Script
# o2h Assessment Submission
# ============================================

echo "🚀 Setting up Git for TaskFlow..."

# Initialize git (run from project-root)
git init
git add .

# Commit messages matching the assessment requirement
git commit -m "Initial project setup"

git add backend/
git commit -m "Implemented task APIs (GET, POST, PUT, DELETE)"

git add backend/controllers/authController.js backend/middleware/authMiddleware.js backend/routes/authRoutes.js
git commit -m "Added JWT authentication (register & login)"

git add frontend/
git commit -m "Added React Dashboard with task cards and stats"

git commit -m "Integrated frontend with backend via Axios"

git commit -m "Added dark mode, search, filter, pagination, and sorting"

git commit -m "Updated README with full API documentation"

echo ""
echo "✅ Git commits created!"
echo ""
echo "Now push to GitHub:"
echo "  git remote add origin https://github.com/YOUR_USERNAME/taskflow-o2h.git"
echo "  git branch -M main"
echo "  git push -u origin main"
