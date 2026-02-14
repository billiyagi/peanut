#!/bin/bash

# PeanutStarter Installer
# Usage: curl -fsSL https://raw.githubusercontent.com/username/peanut/main/install.sh | bash

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}"
echo "   ___  ___  __ _ _ __  _   _| |_ "
echo "  / _ \/ _ \/ _\` | '_ \| | | | __|"
echo " |  __/  __/ (_| | | | | |_| | |_ "
echo "  \___|\___|\__,_|_| |_|\__,_|\\__|"
echo -e "${NC}"
echo -e "${GREEN}🥜 Installing PeanutStarter...${NC}"

# 1. Prerequisite Checks
command_exists() {
  command -v "$1" >/dev/null 2>&1
}

if ! command_exists node; then
  echo -e "${RED}Error: Node.js is required.${NC} Please install Node.js v18+ first."
  exit 1
fi

if ! command_exists git; then
  echo -e "${RED}Error: Git is required.${NC} Please install Git first."
  exit 1
fi

# 2. Check if installing from local source (dev mode)
if [ -f "package.json" ] && grep -q "peanut" "package.json"; then
    echo -e "${YELLOW}Local development folder detected.${NC}"
    echo "Linking locally..."
    npm install
    npm run build
    npm link
    echo -e "\n${GREEN}✅ Success! Type 'peanut' to start.${NC}"
    exit 0
fi

# 3. Install from remote source (Production-like)
INSTALL_DIR="$HOME/.peanut"
REPO_URL="https://github.com/billiyagi/peanut.git" # TO BE REPLACED with actual URL
# For this environment, we simulate by assuming the current folder IS the repo source 
# if valid remote URL isn't available yet. 

if [ -d "$INSTALL_DIR" ]; then
    echo "Updating existing installation in $INSTALL_DIR..."
    rm -rf "$INSTALL_DIR"
fi

echo "Cloning PeanutStarter to $INSTALL_DIR..."
# In a real scenario: git clone "$REPO_URL" "$INSTALL_DIR"
# For this specific task context where we are inside the project:
mkdir -p "$INSTALL_DIR"
cp -R . "$INSTALL_DIR/"

echo "Building project..."
cd "$INSTALL_DIR"
npm install --silent
npm run build --silent

# 4. create symlink or alias
BIN_PATH="/usr/local/bin/peanut"
if [ -w "/usr/local/bin" ]; then
    echo "Creating symlink at $BIN_PATH..."
    ln -sf "$INSTALL_DIR/dist/index.js" "$BIN_PATH"
    chmod +x "$BIN_PATH"
else
    echo -e "${YELLOW}Warning: /usr/local/bin is not writable.${NC}"
    echo "Please add the following to your shell config (.bashrc/.zshrc):"
    echo "alias peanut='node $INSTALL_DIR/dist/index.js'"
fi

echo -e "\n${GREEN}✅ Success! Type 'peanut' to start.${NC}"
