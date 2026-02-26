#!/bin/bash
# Export Executive Summary PDF - high-level overview for stakeholders
# Usage: ./export-executive-pdf.sh [output_file]
# Example: ./export-executive-pdf.sh RPDS-Executive-Summary-2025-12-30.pdf

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

OUTPUT="${1:-Executive-Summary.pdf}"
TEMP_DIR=$(mktemp -d)
MANIFEST="$TEMP_DIR/manifest.md"

echo "📚 Assembling Executive Summary"
echo "📦 Output: $OUTPUT"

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
title: "Executive Summary"
subtitle: "${SUBTITLE:-Architecture Overview}"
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

echo "📄 Adding executive documents..."

# Check if mermaid-cli is available
MERMAID_AVAILABLE=false
if command -v mmdc &> /dev/null; then
    MERMAID_AVAILABLE=true
    MERMAID_OUTPUT="$TEMP_DIR/mermaid"
    mkdir -p "$MERMAID_OUTPUT"
fi

# Function to process file with mermaid conversion
process_file_with_mermaid() {
    local file="$1"
    
    if [ "$MERMAID_AVAILABLE" = true ] && grep -q '```mermaid' "$file" 2>/dev/null; then
        local file_hash=$(echo "$file" | md5 -q)
        local temp_converted="$TEMP_DIR/converted-${file_hash}.md"
        
        python3 "$SCRIPT_DIR/preprocess-mermaid.py" "$file" "$MERMAID_OUTPUT" > "$temp_converted" 2>/dev/null || {
            cat "$file"
            return
        }
        
        if [ -s "$temp_converted" ]; then
            cat "$temp_converted"
        else
            cat "$file"
        fi
    else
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

# Add root-level overview documents
for doc in README.md; do
    if [ -f "$doc" ]; then
        echo "  - $doc"
        process_file_with_mermaid "$doc" | fix_image_paths "$doc" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
        echo "" >> "$MANIFEST"
        echo "\\newpage" >> "$MANIFEST"
        echo "" >> "$MANIFEST"
    fi
done

# Add Executive Dashboard (full section)
if [ -d "0-EXECUTIVE-DASHBOARD" ]; then
    echo "📊 Adding Executive Dashboard..."
    echo "" >> "$MANIFEST"
    echo "# Executive Dashboard" >> "$MANIFEST"
    echo "" >> "$MANIFEST"
    
    # Add all files from dashboard
    for file in 0-EXECUTIVE-DASHBOARD/*.md; do
        if [ -f "$file" ]; then
            echo "  - $(basename "$file")"
            process_file_with_mermaid "$file" | fix_image_paths "$file" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
            echo "" >> "$MANIFEST"
        fi
    done
    
    # Add stakeholder reports
    if [ -d "0-EXECUTIVE-DASHBOARD/STAKEHOLDER-REPORTS" ]; then
        for file in 0-EXECUTIVE-DASHBOARD/STAKEHOLDER-REPORTS/*.md; do
            if [ -f "$file" ]; then
                echo "  - $(basename "$file")"
                process_file_with_mermaid "$file" | fix_image_paths "$file" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
                echo "" >> "$MANIFEST"
            fi
        done
    fi
fi

# Add high-level foundations only (Program Charter, key principles)
if [ -d "1-FOUNDATIONS" ]; then
    echo "📋 Adding Foundations (overview only)..."
    echo "" >> "$MANIFEST"
    echo "# Foundations" >> "$MANIFEST"
    echo "" >> "$MANIFEST"
    
    # Program Charter
    if [ -f "1-FOUNDATIONS/PROGRAM-MANAGEMENT/PROGRAM-CHARTER.md" ]; then
        echo "  - PROGRAM-CHARTER.md"
        process_file_with_mermaid "1-FOUNDATIONS/PROGRAM-MANAGEMENT/PROGRAM-CHARTER.md" | fix_image_paths "1-FOUNDATIONS/PROGRAM-MANAGEMENT/PROGRAM-CHARTER.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
        echo "" >> "$MANIFEST"
    fi
    
    # Architecture Principles (high-level only)
    if [ -f "1-FOUNDATIONS/GOVERNANCE/ARCHITECTURE-PRINCIPLES.md" ]; then
        echo "  - ARCHITECTURE-PRINCIPLES.md"
        process_file_with_mermaid "1-FOUNDATIONS/GOVERNANCE/ARCHITECTURE-PRINCIPLES.md" | fix_image_paths "1-FOUNDATIONS/GOVERNANCE/ARCHITECTURE-PRINCIPLES.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
        echo "" >> "$MANIFEST"
    fi
fi

# Add conceptual architecture overview (not detailed artifacts)
if [ -d "2-CONCEPTUAL-ARCHITECTURE" ]; then
    echo "🏗️  Adding Conceptual Architecture (overview only)..."
    echo "" >> "$MANIFEST"
    echo "# Conceptual Architecture" >> "$MANIFEST"
    echo "" >> "$MANIFEST"
    
    if [ -f "2-CONCEPTUAL-ARCHITECTURE/README.md" ]; then
        process_file_with_mermaid "2-CONCEPTUAL-ARCHITECTURE/README.md" | sed -E 's|\[([^]]+)\]\(([^)]+\.md)(#[^)]+)?\)|[\1](#\2\3)|g' >> "$MANIFEST"
        echo "" >> "$MANIFEST"
    fi
fi

echo ""
echo "📝 Manifest created: $(wc -l < "$MANIFEST") lines"
echo ""
echo "🔨 Generating HTML intermediate..."

# Generate HTML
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
    --metadata title="${TITLE:-Executive Summary}" \
    --metadata linkReferences=true \
    2>&1 | grep -v "Could not fetch resource"

if [ $? -ne 0 ]; then
    echo "❌ HTML generation failed"
    exit 1
fi

echo "🔨 Converting HTML to PDF with weasyprint..."

# Use python weasyprint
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
    echo "⚠️  weasyprint not available"
    echo "Install with: pip3 install weasyprint"
    exit 1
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
