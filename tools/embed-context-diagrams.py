#!/usr/bin/env python3
import os
import re

# Base directory for Information Objects
BASE_DIR = "2-CONCEPTUAL-ARCHITECTURE/information-objects"

def embed_diagrams():
    print(f"🔍 Scanning {BASE_DIR} for conceptual.md files...")
    
    # Walk through the directory structure
    for root, dirs, files in os.walk(BASE_DIR):
        if "conceptual.md" in files:
            io_dir = os.path.basename(root)
            
            # Extract IO ID (e.g., IO-030)
            match = re.match(r"(IO-\d+)", io_dir)
            if not match:
                continue
                
            io_id = match.group(1)
            md_path = os.path.join(root, "conceptual.md")
            svg_filename = f"{io_id}-conceptual-context.svg"
            svg_path = os.path.join(root, "diagrams", svg_filename)
            
            # Check if the SVG exists
            if not os.path.exists(svg_path):
                print(f"⚠️  SVG not found for {io_id}: {svg_path}")
                continue
                
            # Read the markdown file
            with open(md_path, "r") as f:
                content = f.read()
            
            # Check if diagram is already embedded
            if svg_filename in content:
                print(f"✅ Diagram already embedded in {io_id}")
                continue
                
            # Prepare the image link
            image_link = f"\n![Context Diagram](diagrams/{svg_filename})\n"
            
            # Insert the image link
            # Strategy: Insert after the first H1 header, or at the top if no H1
            lines = content.splitlines()
            new_lines = []
            inserted = False
            
            for i, line in enumerate(lines):
                new_lines.append(line)
                # Look for the title line (e.g., "# IO-030: Work Order")
                if not inserted and line.startswith(f"# {io_id}"):
                    new_lines.append(image_link)
                    inserted = True
            
            if not inserted:
                # Fallback: Prepend if no matching header found
                new_lines.insert(0, image_link)
                
            # Write back to file
            with open(md_path, "w") as f:
                f.write("\n".join(new_lines))
                
            print(f"🔨 Embedded diagram in {io_id}")

if __name__ == "__main__":
    embed_diagrams()
