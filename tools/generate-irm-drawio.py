#!/usr/bin/env python3
import os
import re
import math
import datetime

# Base directory for Information Objects
BASE_DIR = "2-CONCEPTUAL-ARCHITECTURE/information-objects"
OUTPUT_FILE = "2-CONCEPTUAL-ARCHITECTURE/IRM-Model.drawio"

# IRM Notation Constants
ENTITY_WIDTH = 120
ENTITY_HEIGHT = 80
GRID_SPACING_X = 200
GRID_SPACING_Y = 150
COLUMNS = 5

def parse_conceptual_files():
    entities = {}
    relationships = []
    
    print(f"🔍 Scanning {BASE_DIR} for conceptual.md files...")
    
    for root, dirs, files in os.walk(BASE_DIR):
        if "conceptual.md" in files:
            io_dir = os.path.basename(root)
            match = re.match(r"(IO-\d+)-(.*)", io_dir)
            if not match:
                # Try just IO-XXX
                match = re.match(r"(IO-\d+)", io_dir)
                if not match:
                    continue
                io_id = match.group(1)
                io_name = io_dir  # Fallback
            else:
                io_id = match.group(1)
                io_name = match.group(2).replace("-", " ")
            
            # Clean up name
            io_name = io_name.strip()
            
            # Store entity
            entities[io_id] = {
                "id": io_id,
                "name": io_name,
                "numeric_id": int(io_id.replace("IO-", ""))
            }
            
            # Parse relationships
            md_path = os.path.join(root, "conceptual.md")
            with open(md_path, "r") as f:
                content = f.read()
                
            # Find relationships table
            # Look for | Relationship | Target IO | Type |
            rel_pattern = r"\|(.*?)\|(.*?)\|(.*?)\|(.*?)\|"
            
            lines = content.splitlines()
            in_rel_section = False
            
            for line in lines:
                if "## Relationships" in line:
                    in_rel_section = True
                    continue
                
                if in_rel_section:
                    # Stop if we hit next section
                    if line.strip().startswith("#"):
                        in_rel_section = False
                        continue
                        
                    if line.strip().startswith("|"):
                        if "---" in line or "Relationship" in line:
                            continue
                            
                        parts = [p.strip() for p in line.split("|")]
                        if len(parts) >= 5:
                            rel_name = parts[1].replace("**", "") # Clean bold
                            target_io = parts[2]
                            rel_type = parts[3]
                            
                            # Extract IO-XXX from target
                            target_match = re.search(r"(IO-\d+)", target_io)
                            if target_match:
                                target_id = target_match.group(1)
                                relationships.append({
                                    "source": io_id,
                                    "target": target_id,
                                    "label": rel_name,
                                    "type": rel_type
                                })

    return entities, relationships

def generate_drawio_xml(entities, relationships):
    # Header
    xml = """<mxfile host="Electron" modified="{date}" agent="Architecture-Tool" version="24.0.0" type="device">
  <diagram id="IRM-Model" name="Information Model">
    <mxGraphModel dx="1420" dy="1000" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
""".format(date=datetime.datetime.now().isoformat())

    # Generate Entities
    sorted_ids = sorted(entities.keys(), key=lambda k: entities[k]["numeric_id"])
    
    for i, io_id in enumerate(sorted_ids):
        entity = entities[io_id]
        
        # Calculate grid position
        col = i % COLUMNS
        row = math.floor(i / COLUMNS)
        x = 100 + (col * GRID_SPACING_X)
        y = 100 + (row * GRID_SPACING_Y)
        
        # Entity Object
        xml += f"""
        <object OBJECT_ID="{entity['numeric_id']}" OBJECT_NAME="{entity['name'].upper()}" placeholders="1" tooltip="ID: %OBJECT_ID%&#xa;NAME: %OBJECT_NAME%" placeholder="OBJECT_NAME" label="{entity['name'].upper()}" id="{io_id}">
          <mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=12;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" vertex="1" parent="1">
            <mxGeometry x="{x}" y="{y}" width="{ENTITY_WIDTH}" height="{ENTITY_HEIGHT}" as="geometry" />
          </mxCell>
        </object>
        <object placeholders="1" placeholder="OBJECT_ID" label="{entity['numeric_id']}" id="{io_id}-id">
          <mxCell style="rounded=0;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="{io_id}">
            <mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry">
              <mxPoint x="-29" y="-19" as="offset" />
            </mxGeometry>
          </mxCell>
        </object>
"""

    # Generate Relationships
    for i, rel in enumerate(relationships):
        source = rel["source"]
        target = rel["target"]
        
        # Skip if target doesn't exist in our set
        if target not in entities:
            continue
            
        # Determine arrow style based on type
        # Default to simple association
        start_arrow = "none"
        end_arrow = "none"
        
        if "contains" in rel["type"].lower():
            end_arrow = "diamond" # Composition
        elif "references" in rel["type"].lower():
            end_arrow = "classic"
        elif "specializes" in rel["type"].lower():
            end_arrow = "block" # Inheritance
            
        # IRM specific arrows if we wanted to be strict:
        # startArrow=none;endArrow=irmMany;
        
        xml += f"""
        <mxCell id="rel-{i}" value="{rel['label']}" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;entryX=0.5;entryY=0;entryDx=0;entryDy=0;startArrow={start_arrow};endArrow={end_arrow};" edge="1" parent="1" source="{source}" target="{target}">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
"""

    # Footer
    xml += """
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
"""
    return xml

def main():
    entities, relationships = parse_conceptual_files()
    print(f"✅ Found {len(entities)} entities and {len(relationships)} relationships")
    
    xml_content = generate_drawio_xml(entities, relationships)
    
    with open(OUTPUT_FILE, "w") as f:
        f.write(xml_content)
        
    print(f"💾 Generated DrawIO model at: {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
