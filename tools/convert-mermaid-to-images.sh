#!/bin/bash
# Convert inline mermaid diagrams to images for PDF export
# Usage: ./convert-mermaid-to-images.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
OUTPUT_DIR="$REPO_ROOT/diagrams/generated/mermaid"

echo "🔍 Finding mermaid diagrams in markdown files..."

# Check if mermaid-cli is installed
if ! command -v mmdc &> /dev/null; then
    echo "❌ mermaid-cli not found"
    echo "Install with: npm install -g @mermaid-js/mermaid-cli"
    exit 1
fi

# Create output directory
mkdir -p "$OUTPUT_DIR"

# Find all markdown files with mermaid blocks
cd "$REPO_ROOT"

MERMAID_FILES=$(grep -l '```mermaid' --include="*.md" -r . 2>/dev/null | grep -v node_modules || true)

if [ -z "$MERMAID_FILES" ]; then
    echo "✅ No mermaid diagrams found"
    exit 0
fi

echo "📊 Found mermaid diagrams in:"
echo "$MERMAID_FILES"
echo ""

# Process each file
for file in $MERMAID_FILES; do
    echo "📄 Processing: $file"
    
    # Extract relative path for naming
    rel_path="${file#./}"
    base_name="${rel_path//\//-}"
    base_name="${base_name%.md}"
    
    # Count mermaid blocks in this file
    block_count=$(grep -c '```mermaid' "$file" || true)
    
    if [ "$block_count" -eq 0 ]; then
        continue
    fi
    
    echo "  Found $block_count mermaid block(s)"
    
    # Extract each mermaid block
    awk '/```mermaid/,/```/' "$file" | \
        awk 'BEGIN{block=0} /```mermaid/{block++; next} /```/{next} block>0{print}' | \
        split -l 1000 - "$OUTPUT_DIR/${base_name}-block-"
    
    # Convert each block to SVG
    block_num=1
    for block_file in "$OUTPUT_DIR/${base_name}-block-"*; do
        if [ -f "$block_file" ]; then
            output_svg="$OUTPUT_DIR/${base_name}-${block_num}.svg"
            echo "  → Generating: $output_svg"
            
            # Use mermaid-cli to convert
            mmdc -i "$block_file" -o "$output_svg" -t neutral -b transparent 2>/dev/null || {
                echo "    ⚠️  Failed to convert block $block_num"
            }
            
            rm "$block_file"
            block_num=$((block_num + 1))
        fi
    done
done

echo ""
echo "✅ Mermaid conversion complete"
echo "📁 Output directory: $OUTPUT_DIR"
echo ""
echo "💡 To use in markdown, replace mermaid blocks with:"
echo "   ![Diagram Description](diagrams/generated/mermaid/filename.svg)"
