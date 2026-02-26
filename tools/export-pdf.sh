#!/bin/bash
# Export markdown documentation to PDF using Pandoc
# Usage: ./export-pdf.sh <input_file_or_directory> [output_file]
# Example: ./export-pdf.sh iteration_3/README.md
# Example: ./export-pdf.sh iteration_3/Layer-3-Domain/ Domain-Layer-Complete.pdf

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

INPUT="$1"
OUTPUT="$2"

if [ -z "$INPUT" ]; then
    echo "Usage: $0 <input_file_or_directory> [output_file]"
    echo ""
    echo "Examples:"
    echo "  $0 iteration_3/README.md"
    echo "  $0 iteration_3/Layer-3-Domain/ Domain-Layer.pdf"
    exit 1
fi

# Check if pandoc is installed
if ! command -v pandoc &> /dev/null; then
    echo "❌ Error: pandoc is not installed"
    echo "Install with: brew install pandoc"
    exit 1
fi

# Check if librsvg is installed (for SVG support)
if ! command -v rsvg-convert &> /dev/null; then
    echo "⚠️  Warning: librsvg is not installed (SVG support limited)"
    echo "Install with: brew install librsvg"
fi

# Navigate to repo root for correct relative paths
cd "$REPO_ROOT"

# Determine if input is file or directory
if [ -f "$INPUT" ]; then
    # Single file
    if [ -z "$OUTPUT" ]; then
        OUTPUT="${INPUT%.md}.pdf"
    fi
    
    echo "📄 Exporting single document: $INPUT"
    echo "📦 Output: $OUTPUT"
    
    pandoc "$INPUT" \
        -o "$OUTPUT" \
        --pdf-engine=xelatex \
        --toc \
        --toc-depth=3 \
        --metadata title="$(basename "${INPUT%.md}")" \
        --from markdown+implicit_figures
    
    echo "✅ Exported: $OUTPUT"
    
elif [ -d "$INPUT" ]; then
    # Directory
    if [ -z "$OUTPUT" ]; then
        DIR_NAME=$(basename "$INPUT")
        OUTPUT="${DIR_NAME}.pdf"
    fi
    
    echo "📁 Exporting directory: $INPUT"
    echo "📦 Output: $OUTPUT"
    
    # Find all markdown files (excluding node_modules, .git, etc.)
    MD_FILES=$(find "$INPUT" -name "*.md" -not -path "*/node_modules/*" -not -path "*/.git/*" | sort)
    
    if [ -z "$MD_FILES" ]; then
        echo "❌ Error: No markdown files found in $INPUT"
        exit 1
    fi
    
    echo "Found $(echo "$MD_FILES" | wc -l | tr -d ' ') markdown files"
    
    pandoc $MD_FILES \
        -o "$OUTPUT" \
        --pdf-engine=xelatex \
        --toc \
        --toc-depth=3 \
        --metadata title="$(basename "$INPUT")" \
        --from markdown+implicit_figures
    
    echo "✅ Exported: $OUTPUT"
    
else
    echo "❌ Error: Input not found: $INPUT"
    exit 1
fi

# Open PDF if on macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🔍 Opening PDF..."
    open "$OUTPUT"
fi
