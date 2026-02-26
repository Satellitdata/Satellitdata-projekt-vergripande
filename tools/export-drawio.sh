#!/bin/bash
# Export all DrawIO diagrams to SVG format
# Usage: ./export-drawio.sh [--check-only]
# 
# Supports multiple export methods:
# 1. draw.io desktop CLI (if installed at /Applications/draw.io.app)
# 2. draw.io-exporter npm package (install with: npm install -g @hediet/drawio-export)
# 3. Manual export instructions if no tool available

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
CHECK_ONLY=false
STRIP_LIGHT_DARK=true

# Parse arguments
if [[ "$1" == "--check-only" ]]; then
    CHECK_ONLY=true
fi

# Allow disabling SVG post-processing (kept on by default)
if [[ "$1" == "--no-strip-light-dark" ]]; then
    STRIP_LIGHT_DARK=false
fi

echo "📐 DrawIO Diagram Export Tool"
echo "=============================="

# Function to find drawio files
find_drawio_files() {
    find "$REPO_ROOT" -name "*.drawio" -not -path "*/node_modules/*" -not -path "*/.git/*"
}

# Function to get output path for SVG
get_svg_path() {
    local drawio_file="$1"
    local dir="$(dirname "$drawio_file")"
    local filename="$(basename "$drawio_file" .drawio)"
    echo "${dir}/${filename}.svg"
}

# Check for available export tools
EXPORT_METHOD=""
DRAWIO_CLI=""

# Method 1: Check for draw.io desktop app (macOS)
if [ -f "/Applications/draw.io.app/Contents/MacOS/draw.io" ]; then
    DRAWIO_CLI="/Applications/draw.io.app/Contents/MacOS/draw.io"
    EXPORT_METHOD="desktop"
    echo "✅ Found draw.io desktop app"
elif [ -f "/Applications/drawio.app/Contents/MacOS/drawio" ]; then
    DRAWIO_CLI="/Applications/drawio.app/Contents/MacOS/drawio"
    EXPORT_METHOD="desktop"
    echo "✅ Found draw.io desktop app"
fi

# Method 2: Check for draw.io-exporter npm package
if [ -z "$EXPORT_METHOD" ] && command -v drawio-export &> /dev/null; then
    EXPORT_METHOD="npm"
    echo "✅ Found drawio-export npm package"
fi

# Method 3: Check for Docker
if [ -z "$EXPORT_METHOD" ] && command -v docker &> /dev/null; then
    EXPORT_METHOD="docker"
    echo "⚠️  No draw.io CLI found, will use Docker (slower)"
fi

# Find all DrawIO files
echo ""
echo "🔍 Searching for .drawio files..."
DRAWIO_FILES=()
while IFS= read -r file; do
    DRAWIO_FILES+=("$file")
done < <(find_drawio_files)
FILE_COUNT=${#DRAWIO_FILES[@]}

if [ $FILE_COUNT -eq 0 ]; then
    echo "ℹ️  No .drawio files found"
    exit 0
fi

echo "📁 Found $FILE_COUNT .drawio file(s)"
echo ""

# List files
for drawio_file in "${DRAWIO_FILES[@]}"; do
    rel_path="${drawio_file#$REPO_ROOT/}"
    svg_path="$(get_svg_path "$drawio_file")"
    svg_rel_path="${svg_path#$REPO_ROOT/}"
    
    echo "  📄 $rel_path"
    echo "     → $svg_rel_path"
done

# If check-only mode, exit here
if [ "$CHECK_ONLY" = true ]; then
    echo ""
    echo "✅ Check complete (use without --check-only to export)"
    exit 0
fi

# Exit if no export method available
if [ -z "$EXPORT_METHOD" ]; then
    echo ""
    echo "❌ No DrawIO export tool found!"
    echo ""
    echo "Install one of the following:"
    echo "  1. draw.io desktop app: https://github.com/jgraph/drawio-desktop/releases"
    echo "  2. npm package: npm install -g @hediet/drawio-export"
    echo "  3. Docker (already have it)"
    echo ""
    echo "Then re-run this script."
    exit 1
fi

echo ""
echo "🔧 Export method: $EXPORT_METHOD"
echo ""

strip_light_dark_in_svg() {
    local svg_file="$1"
    if [ "$STRIP_LIGHT_DARK" = true ]; then
        # Rewrite `light-dark(light, dark)` to `light` to force static light-mode SVGs
        python3 "$SCRIPT_DIR/strip-light-dark-svg.py" "$svg_file" >/dev/null 2>&1 || true
    fi
}

# Export files based on method
export_with_desktop() {
    local input="$1"
    local output="$2"
    mkdir -p "$(dirname "$output")"
    
    # Draw.io CLI exports all pages by default
    # Use --page-index to export specific page, or --all-pages for all
    "$DRAWIO_CLI" --export --format svg --svg-theme light --output "$output" "$input" 2>/dev/null || {
        echo "⚠️  Warning: Export may have failed for $(basename "$input")"
        return 1
    }
}

export_with_npm() {
    local input="$1"
    local output="$2"
    mkdir -p "$(dirname "$output")"
    
    drawio-export "$input" "$output" --format svg 2>/dev/null || {
        echo "⚠️  Warning: Export may have failed for $(basename "$input")"
        return 1
    }
}

export_with_docker() {
    local input="$1"
    local output="$2"
    mkdir -p "$(dirname "$output")"
    
    # Use rlespinasse/drawio-export Docker image
    docker run --rm \
        -v "$(dirname "$input"):/data" \
        -v "$(dirname "$output"):/output" \
        rlespinasse/drawio-export:latest \
        --format svg \
        --output "/output/$(basename "$output")" \
        "/data/$(basename "$input")" 2>/dev/null || {
        echo "⚠️  Warning: Export may have failed for $(basename "$input")"
        return 1
    }
}

# Process each file
SUCCESS_COUNT=0
SKIP_COUNT=0
FAIL_COUNT=0

for drawio_file in "${DRAWIO_FILES[@]}"; do
    rel_path="${drawio_file#$REPO_ROOT/}"
    svg_path="$(get_svg_path "$drawio_file")"
    
    echo "🔨 Exporting: $rel_path"
    
    # Check if SVG already exists and is newer than source
    if [ -f "$svg_path" ] && [ "$svg_path" -nt "$drawio_file" ]; then
        echo "   ⏭️  Skipping (SVG is up-to-date)"
        # Even if the SVG is up-to-date, we may still want to post-process it:
        # - strip dynamic light/dark CSS
        # - ensure NAME placeholders render with correct casing even without foreignObject
        if [ "$STRIP_LIGHT_DARK" = true ] && ( grep -q "light-dark(" "$svg_path" 2>/dev/null || grep -q "text-transform:uppercase" "$svg_path" 2>/dev/null || grep -q "NAME:" "$svg_path" 2>/dev/null ); then
            strip_light_dark_in_svg "$svg_path"
            echo "   🧹 Post-processed SVG"
        fi
        SKIP_COUNT=$((SKIP_COUNT + 1))
        continue
    fi
    
    # Export based on method
    case "$EXPORT_METHOD" in
        desktop)
            if export_with_desktop "$drawio_file" "$svg_path"; then
                strip_light_dark_in_svg "$svg_path"
                echo "   ✅ Exported successfully"
                SUCCESS_COUNT=$((SUCCESS_COUNT + 1))
            else
                FAIL_COUNT=$((FAIL_COUNT + 1))
            fi
            ;;
        npm)
            if export_with_npm "$drawio_file" "$svg_path"; then
                strip_light_dark_in_svg "$svg_path"
                echo "   ✅ Exported successfully"
                SUCCESS_COUNT=$((SUCCESS_COUNT + 1))
            else
                FAIL_COUNT=$((FAIL_COUNT + 1))
            fi
            ;;
        docker)
            if export_with_docker "$drawio_file" "$svg_path"; then
                strip_light_dark_in_svg "$svg_path"
                echo "   ✅ Exported successfully"
                SUCCESS_COUNT=$((SUCCESS_COUNT + 1))
            else
                FAIL_COUNT=$((FAIL_COUNT + 1))
            fi
            ;;
    esac
done

echo ""
echo "📊 Export Summary"
echo "================="
echo "✅ Exported: $SUCCESS_COUNT"
echo "⏭️  Skipped:  $SKIP_COUNT (already up-to-date)"
echo "❌ Failed:   $FAIL_COUNT"
echo ""

if [ $SUCCESS_COUNT -gt 0 ]; then
    echo "💡 Tip: Commit both .drawio source files and generated .svg files"
fi

exit 0
