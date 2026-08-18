#!/bin/bash
# Generate all PlantUML diagrams in the architecture repository
# Usage: ./generate-plantuml.sh
# Note: Current architecture is at root level (no iteration folder)

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🎨 Generating PlantUML diagrams for architecture repository..."

# Check if plantuml is installed
if ! command -v plantuml &> /dev/null; then
    echo "❌ Error: plantuml is not installed"
    echo "Install with: brew install plantuml"
    exit 1
fi

# Find all .puml files in the repository (excluding hidden folders and node_modules)
echo "📁 Searching for .puml files in ${REPO_ROOT}..."
PUML_COUNT=0

find "$REPO_ROOT" -type f -name "*.puml" -not -path "*/node_modules/*" -not -path "*/.*/*" | while read -r puml_file; do
    dir_path="$(dirname "$puml_file")"
    file_name="$(basename "$puml_file")"
    
    echo "  🔨 Generating SVG for ${file_name} in ${dir_path}"
    
    # Generate SVG alongside the source file
    plantuml -tsvg "$puml_file"
    
    PUML_COUNT=$((PUML_COUNT + 1))
done

echo "✅ Generated ${PUML_COUNT} diagrams"
