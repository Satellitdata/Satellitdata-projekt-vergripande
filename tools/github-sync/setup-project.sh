#!/bin/bash
# Setup GitHub Project with custom fields and link to repository

set -e

# Configuration
ORG="${GH_ORG:-techseed-cloud}"
REPO="${GH_REPO:-shs-architecture}"
TITLE="${PROJECT_TITLE:-SHS Heat Pilot Program}"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo ""
echo "============================================================"
echo "  GitHub Project Setup Tool"
echo "============================================================"
echo ""
echo "Organization: $ORG"
echo "Repository:   $REPO"
echo "Project:      $TITLE"
echo ""

# Check prerequisites
echo "🔍 Checking prerequisites..."

if ! command -v gh &> /dev/null; then
    echo -e "${RED}❌ GitHub CLI (gh) is not installed${NC}"
    echo "   Install from: https://cli.github.com/"
    exit 1
fi

if ! gh auth status &> /dev/null; then
    echo -e "${RED}❌ GitHub CLI is not authenticated${NC}"
    echo "   Run: gh auth login"
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    echo -e "${RED}❌ Python 3 is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✅ All prerequisites met${NC}"
echo ""

# Confirm with user
echo -e "${YELLOW}This will create a new GitHub Project with:${NC}"
echo "  • Custom fields: Priority, Work Stream, Effort Days"
echo "  • Repository link to $ORG/$REPO"
echo "  • Project in organization: $ORG"
echo ""
read -p "Continue? (y/N) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Aborted."
    exit 0
fi

# Run Python script to create project
echo ""
python3 "$SCRIPT_DIR/create-project.py" \
    --org "$ORG" \
    --title "$TITLE" \
    --repo "$REPO"

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
