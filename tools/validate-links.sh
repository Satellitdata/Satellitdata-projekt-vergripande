#!/bin/bash
# Validate cross-references in markdown documentation
# Usage: ./validate-links.sh [directory]
# Example: ./validate-links.sh iteration_3

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"

DIR="${1:-.}"
FULL_PATH="${REPO_ROOT}/${DIR}"

if [ ! -d "$FULL_PATH" ]; then
    echo "❌ Error: Directory not found: $FULL_PATH"
    exit 1
fi

echo "🔍 Validating cross-references in ${DIR}..."
echo ""

# Navigate to target directory
cd "$FULL_PATH"

ERRORS=0
WARNINGS=0

# Find all markdown files
echo "📄 Checking markdown files..."
MD_FILES=$(find . -name "*.md" -not -path "*/node_modules/*" -not -path "*/.git/*")

# Check for broken relative links
echo ""
echo "🔗 Checking relative links..."
while IFS= read -r file; do
    # Extract markdown links: [text](path)
    grep -oE '\[([^\]]+)\]\(([^)]+)\)' "$file" 2>/dev/null | while read -r link; do
        # Extract path from link
        path=$(echo "$link" | sed -E 's/.*\(([^)]+)\).*/\1/')
        
        # Skip URLs (http, https, ftp)
        if [[ "$path" =~ ^https?:// ]] || [[ "$path" =~ ^ftp:// ]]; then
            continue
        fi
        
        # Skip anchors only (#section)
        if [[ "$path" =~ ^# ]]; then
            continue
        fi
        
        # Remove anchor from path
        path_no_anchor="${path%%#*}"
        
        # Resolve relative path
        dir_name=$(dirname "$file")
        full_link_path="${dir_name}/${path_no_anchor}"
        
        # Normalize path (remove ./ and resolve ../)
        full_link_path=$(cd "$dir_name" && realpath --relative-to="." "$path_no_anchor" 2>/dev/null || echo "$path_no_anchor")
        
        # Check if target exists
        if [ ! -e "$full_link_path" ]; then
            echo "  ❌ Broken link in $file"
            echo "     Link: $path"
            echo "     Resolved to: $full_link_path"
            echo "     Target does not exist"
            echo ""
            ERRORS=$((ERRORS + 1))
        fi
    done
done <<< "$MD_FILES"

# Check for images with absolute paths
echo ""
echo "🖼️  Checking image links..."
while IFS= read -r file; do
    # Extract image links: ![alt](path)
    grep -oE '!\[([^\]]*)\]\(([^)]+)\)' "$file" 2>/dev/null | while read -r img; do
        path=$(echo "$img" | sed -E 's/.*\(([^)]+)\).*/\1/')
        
        # Skip URLs
        if [[ "$path" =~ ^https?:// ]]; then
            continue
        fi
        
        # Check for absolute paths (bad for exports)
        if [[ "$path" =~ ^/ ]]; then
            echo "  ⚠️  Absolute path in $file"
            echo "     Image: $path"
            echo "     Use relative path for export compatibility"
            echo ""
            WARNINGS=$((WARNINGS + 1))
        fi
        
        # Check if image file exists
        dir_name=$(dirname "$file")
        full_img_path="${dir_name}/${path}"
        
        # Normalize path
        full_img_path=$(cd "$dir_name" && realpath --relative-to="." "$path" 2>/dev/null || echo "$path")
        
        if [ ! -e "$full_img_path" ]; then
            echo "  ❌ Missing image in $file"
            echo "     Image: $path"
            echo "     Resolved to: $full_img_path"
            echo "     File does not exist"
            echo ""
            ERRORS=$((ERRORS + 1))
        fi
    done
done <<< "$MD_FILES"

# Check for duplicate artifact IDs
echo ""
echo "🔢 Checking for duplicate artifact IDs..."
ARTIFACT_PATTERNS=("IO-[0-9]+" "OG-[0-9]+" "PAT-[0-9]+" "ADR-[0-9]+" "GUIDE-[0-9]+")

for pattern in "${ARTIFACT_PATTERNS[@]}"; do
    # Find all occurrences of artifact IDs in filenames
    DUPLICATES=$(find . -name "*.md" | grep -oE "$pattern" | sort | uniq -c | awk '$1 > 1 {print $2}')
    
    if [ -n "$DUPLICATES" ]; then
        echo "  ⚠️  Duplicate artifact IDs found: $DUPLICATES"
        WARNINGS=$((WARNINGS + 1))
    fi
done

# Summary
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 Validation Summary"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo "✅ All checks passed!"
    exit 0
elif [ $ERRORS -eq 0 ]; then
    echo "⚠️  ${WARNINGS} warning(s) found"
    exit 0
else
    echo "❌ ${ERRORS} error(s) found"
    echo "⚠️  ${WARNINGS} warning(s) found"
    exit 1
fi
