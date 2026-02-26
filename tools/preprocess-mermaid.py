#!/usr/bin/env python3
"""
Preprocess markdown to render mermaid diagrams as images for PDF export.
This script finds mermaid code blocks and converts them to image references.
"""

import re
import subprocess
import tempfile
import hashlib
from pathlib import Path
import sys

def extract_mermaid_blocks(content):
    """Extract all mermaid code blocks from markdown content."""
    pattern = r'```mermaid\n(.*?)```'
    matches = re.finditer(pattern, content, re.DOTALL)
    return [(m.group(0), m.group(1), m.start(), m.end()) for m in matches]

def generate_mermaid_svg(mermaid_code, output_path):
    """Generate SVG from mermaid code using mermaid-cli."""
    try:
        # Create temporary input file
        with tempfile.NamedTemporaryFile(mode='w', suffix='.mmd', delete=False) as f:
            f.write(mermaid_code)
            temp_input = f.name
        
        # Run mermaid-cli
        result = subprocess.run(
            ['mmdc', '-i', temp_input, '-o', str(output_path), '-t', 'neutral', '-b', 'transparent'],
            capture_output=True,
            text=True
        )
        
        # Clean up temp file
        Path(temp_input).unlink()
        
        return result.returncode == 0
    except FileNotFoundError:
        print("❌ mermaid-cli (mmdc) not found. Install with: npm install -g @mermaid-js/mermaid-cli")
        return False
    except Exception as e:
        print(f"❌ Error generating mermaid diagram: {e}")
        return False

def process_markdown_file(input_path, output_dir):
    """Process a markdown file, converting mermaid blocks to images."""
    input_path = Path(input_path)
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    
    # Read content
    content = input_path.read_text()
    
    # Find all mermaid blocks
    blocks = extract_mermaid_blocks(content)
    
    if not blocks:
        return content, []
    
    print(f"📊 Found {len(blocks)} mermaid diagram(s) in {input_path}")
    
    # Process blocks in reverse order to maintain string positions
    modified_content = content
    generated_images = []
    
    for i, (full_match, mermaid_code, start, end) in enumerate(reversed(blocks), 1):
        block_num = len(blocks) - i + 1
        
        # Generate unique filename based on content hash
        code_hash = hashlib.md5(mermaid_code.encode()).hexdigest()[:8]
        filename = f"{input_path.stem}-mermaid-{block_num}-{code_hash}.svg"
        output_path = output_dir / filename
        
        # Generate SVG
        print(f"  → Block {block_num}: {filename}")
        
        if generate_mermaid_svg(mermaid_code, output_path):
            # Replace mermaid block with image reference
            relative_path = output_path.relative_to(input_path.parent.parent)
            image_ref = f"![Mermaid Diagram {block_num}]({relative_path})"
            
            modified_content = modified_content[:start] + image_ref + modified_content[end:]
            generated_images.append(output_path)
        else:
            print(f"    ⚠️  Failed to generate, keeping code block")
    
    return modified_content, generated_images

if __name__ == '__main__':
    if len(sys.argv) < 2:
        print("Usage: ./preprocess-mermaid.py <markdown_file> [output_dir]")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_dir = sys.argv[2] if len(sys.argv) > 2 else 'diagrams/generated/mermaid'
    
    content, images = process_markdown_file(input_file, output_dir)
    
    if images:
        print(f"\n✅ Generated {len(images)} image(s)")
        # Print modified content to stdout
        print("\n--- Modified Content ---")
        print(content)
    else:
        print("\n✅ No mermaid blocks to process")
