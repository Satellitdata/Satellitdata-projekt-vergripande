#!/bin/bash
# Export complete RPDS Architecture documentation to a single PDF
# Usage: ./export-architecture-pdf.sh [output_file]
# Example: ./export-architecture-pdf.sh RPDS-Architecture-v1.0.pdf

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

OUTPUT="${1:-Architecture-Complete.pdf}"
TEMP_DIR=$(mktemp -d)
MANIFEST="$TEMP_DIR/manifest.md"

echo "📚 Assembling Detailed Architecture"
echo "📦 Output: $OUTPUT"
echo "🔧 Temp directory: $TEMP_DIR"

# Check dependencies
if ! command -v pandoc &> /dev/null; then
    echo "❌ Error: pandoc is not installed"
    echo "Install with: brew install pandoc"
    exit 1
fi

# Navigate to repo root
cd "$REPO_ROOT"

# Create title page
cat > "$MANIFEST" << EOF
---
title: "${TITLE:-Architecture Documentation}"
subtitle: "${SUBTITLE:-Complete Architecture Reference}"
author: "${AUTHOR:-Architecture Team}"
date: "$(date +'%Y-%m-%d')"
toc: true
toc-depth: 2
toc-title: "Table of Contents"
papersize: a4
documentclass: report
geometry: margin=2.5cm
linkcolor: blue
urlcolor: blue
---

\newpage

EOF

echo "📄 Adding introduction documents..."

# Check if mermaid-cli is available for diagram conversion
MERMAID_AVAILABLE=false
if command -v mmdc &> /dev/null; then
    MERMAID_AVAILABLE=true
    MERMAID_OUTPUT="$TEMP_DIR/mermaid"
    mkdir -p "$MERMAID_OUTPUT"
    echo "✅ Mermaid-cli found - will convert inline diagrams"
else
    echo "⚠️  Mermaid-cli not found - inline diagrams will show as code"
    echo "   Install with: npm install -g @mermaid-js/mermaid-cli"
fi

# Function to process file and convert mermaid blocks
process_file_with_mermaid() {
    local file="$1"
    local output_var="$2"
    
    if [ "$MERMAID_AVAILABLE" = true ] && grep -q '```mermaid' "$file" 2>/dev/null; then
        # File has mermaid blocks - convert them
        local file_hash=$(echo "$file" | md5 -q)
        local temp_converted="$TEMP_DIR/converted-${file_hash}.md"
        
        python3 "$SCRIPT_DIR/preprocess-mermaid.py" "$file" "$MERMAID_OUTPUT" > "$temp_converted" 2>/dev/null || {
            # If conversion fails, use original
            cat "$file"
            return
        }
        
        if [ -s "$temp_converted" ]; then
            cat "$temp_converted"
        else
            cat "$file"
        fi
    else
        # No mermaid or converter not available - use original
        cat "$file"
    fi
}

# Function to convert relative image paths to absolute paths
fix_image_paths() {
    local file="$1"
    local file_dir=$(dirname "$file")
    local abs_dir=$(cd "$file_dir" && pwd)
    
    # Convert relative image paths to absolute
    python3 -c "
import sys
import re
import os

file_dir = sys.argv[1]
content = sys.stdin.read()

def convert_path(match):
    alt_text = match.group(1)
    rel_path = match.group(2)
    
    # Skip URLs (http://, https://)
    if rel_path.startswith('http://') or rel_path.startswith('https://'):
        return match.group(0)
    
    # Convert relative path to absolute
    abs_path = os.path.normpath(os.path.join(file_dir, rel_path))
    return f'![{alt_text}]({abs_path})'

# Match ![alt text](path) but not http:// or https://
pattern = r'!\[([^\]]*)\]\(([^)]+)\)'
content = re.sub(pattern, convert_path, content)

print(content, end='')
" "$abs_dir"
}

# Add root-level introduction documents
for doc in README.md PROGRAM-CHARTER.md; do
    if [ -f "$doc" ]; then
        echo "  - $doc"
        echo "" >> "$MANIFEST"
        # Don't add duplicate heading - file has its own H1
        # Convert relative markdown links to section anchors
        process_file_with_mermaid "$doc" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
        echo "" >> "$MANIFEST"
        echo "\\newpage" >> "$MANIFEST"
        echo "" >> "$MANIFEST"
    fi
done

# Function to add a section with all its markdown files
add_section() {
    local section_dir="$1"
    local section_name="$2"
    local level="$3"
    local max_depth="${4:-2}"  # Maximum depth to recurse
    
    if [ ! -d "$section_dir" ]; then
        return
    fi
    
    # Don't go deeper than max_depth
    if [ $level -gt $max_depth ]; then
        return
    fi
    
    echo "📁 Adding section: $section_name (level $level)"
    
    # Add section header
    echo "" >> "$MANIFEST"
    echo "$(printf '#%.0s' $(seq 1 $level)) $section_name" >> "$MANIFEST"
    echo "" >> "$MANIFEST"
    
    # Add README.md first if it exists
    if [ -f "$section_dir/README.md" ]; then
        echo "  - README.md"
        # Convert relative markdown links to section anchors and fix image paths
        process_file_with_mermaid "$section_dir/README.md" | fix_image_paths "$section_dir/README.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
        echo "" >> "$MANIFEST"
    fi
    
    # Add other markdown files in this directory (sorted)
    local files=$(find "$section_dir" -maxdepth 1 -name "*.md" ! -name "README.md" | sort)
    for file in $files; do
        if [ -f "$file" ]; then
            echo "  - $(basename "$file")"
            echo "" >> "$MANIFEST"
            # Don't add duplicate heading - file has its own H1
            # Convert relative markdown links to section anchors and fix image paths
            process_file_with_mermaid "$file" | fix_image_paths "$file" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
            echo "" >> "$MANIFEST"
        fi
    done
    
    # Process subdirectories only if we haven't reached max depth
    if [ $level -lt $max_depth ]; then
        local subdirs=$(find "$section_dir" -maxdepth 1 -type d ! -path "$section_dir" | sort)
        for subdir in $subdirs; do
            local subdir_name=$(basename "$subdir")
            
            # Skip certain directories
            case "$subdir_name" in
                tmp|node_modules|.git|__pycache__|architecture-work)
                    continue
                    ;;
            esac
            
            add_section "$subdir" "$subdir_name" $((level+1)) $max_depth
        done
    fi
}

# Add main sections in order (excluding detailed methodology and reference materials)
# For detailed architecture, go deeper (4 levels) to include IO-XX/logical/attributes.md etc
add_section "0-EXECUTIVE-DASHBOARD" "Executive Dashboard" 1 4
echo "" >> "$MANIFEST"
echo "# Foundations" >> "$MANIFEST"
echo "" >> "$MANIFEST"
if [ -f "1-FOUNDATIONS/README.md" ]; then
    process_file_with_mermaid "1-FOUNDATIONS/README.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
    echo "" >> "$MANIFEST"
fi
if [ -f "1-FOUNDATIONS/ARTIFACT-ID-SCHEME.md" ]; then
    process_file_with_mermaid "1-FOUNDATIONS/ARTIFACT-ID-SCHEME.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
    echo "" >> "$MANIFEST"
fi
if [ -f "1-FOUNDATIONS/INFORMATION-MODELLING-FRAMEWORK.md" ]; then
    process_file_with_mermaid "1-FOUNDATIONS/INFORMATION-MODELLING-FRAMEWORK.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
    echo "" >> "$MANIFEST"
fi
if [ -f "1-FOUNDATIONS/PROGRAM-MANAGEMENT/PROGRAM-CHARTER.md" ]; then
    process_file_with_mermaid "1-FOUNDATIONS/PROGRAM-MANAGEMENT/PROGRAM-CHARTER.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
    echo "" >> "$MANIFEST"
fi
add_section "1-FOUNDATIONS/GOVERNANCE" "Governance" 2 4
add_section "1-FOUNDATIONS/ARCHITECTURE-PRINCIPLES" "Architecture Principles" 2 4
add_section "1-FOUNDATIONS/PROGRAM-MANAGEMENT" "Program Management" 2 4
add_section "2-CONCEPTUAL-ARCHITECTURE" "Conceptual Architecture" 1 4
add_section "4-PHYSICAL-ARCHITECTURE" "Physical Architecture" 1 4
add_section "5-TECHNOLOGY-ARCHITECTURE" "Technology Architecture" 1 4
add_section "6-INTEGRATION-ARCHITECTURE" "Integration Architecture" 1 4
add_section "7-OPERATIONS-ARCHITECTURE" "Operations Architecture" 1 4

echo ""
echo "📝 Manifest created: $(wc -l < "$MANIFEST") lines"
echo ""
echo "🔨 Generating HTML intermediate..."

# First generate standalone HTML with proper link resolution
HTML_OUTPUT="$TEMP_DIR/output.html"
pandoc "$MANIFEST" \
    -o "$HTML_OUTPUT" \
    --standalone \
    --toc \
    --toc-depth=2 \
    --number-sections \
    --highlight-style=tango \
    --from markdown+implicit_figures+pipe_tables+table_captions+autolink_bare_uris \
    --css="$SCRIPT_DIR/assets/techseed-pdf-styles.css" \
    --metadata title="RPDS Architecture" \
    --metadata linkReferences=true \
    2>&1 | grep -v "Could not fetch resource"

if [ $? -ne 0 ]; then
    echo "❌ HTML generation failed"
    exit 1
fi

echo "🔨 Converting HTML to PDF with weasyprint..."

# Use python weasyprint if available
if python3 -c "import weasyprint" 2>/dev/null; then
    python3 << PYEOF
from weasyprint import HTML, CSS
from pathlib import Path

html_file = Path('$HTML_OUTPUT')
output_file = Path('$OUTPUT')

print(f"📖 Reading HTML from: {html_file}")
print(f"📊 File size: {html_file.stat().st_size} bytes")

try:
    doc = HTML(filename=str(html_file))
    doc.write_pdf(str(output_file))
    print(f"✅ PDF generated: {output_file}")
    print(f"📊 PDF size: {output_file.stat().st_size} bytes")
except Exception as e:
    print(f"❌ Error generating PDF: {e}")
    import traceback
    traceback.print_exc()
    exit(1)
PYEOF
    
    if [ $? -ne 0 ]; then
        echo "❌ PDF generation failed"
        echo "📄 HTML file preserved at: $HTML_OUTPUT"
        exit 1
    fi
else
    echo "⚠️  weasyprint not available. Options:"
    echo "   1. Install weasyprint: pip3 install weasyprint"
    echo "   2. Add /Library/TeX/texbin to PATH for xelatex"
    echo "   3. Open the HTML file and print to PDF manually"
    echo ""
    echo "📄 HTML file created: $HTML_OUTPUT"
    echo "   Opening in browser for manual PDF export..."
    open "$HTML_OUTPUT"
    exit 0
fi

if [ $? -eq 0 ]; then
    echo "✅ PDF generated successfully: $OUTPUT"
    
    # Get file size
    FILE_SIZE=$(du -h "$OUTPUT" | cut -f1)
    echo "📊 File size: $FILE_SIZE"
    
    # Cleanup
    echo "🧹 Cleaning up temporary files..."
    rm -rf "$TEMP_DIR"
    
    # Open PDF if on macOS
    if [[ "$OSTYPE" == "darwin"* ]]; then
        echo "🔍 Opening PDF..."
        open "$OUTPUT"
    fi
else
    echo "❌ PDF generation failed"
    echo "💾 Manifest preserved at: $MANIFEST"
    exit 1
fi
