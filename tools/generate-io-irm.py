#!/usr/bin/env python3
import os
import re
import math
import datetime
import argparse
import sys

# Base directory for Information Objects
BASE_DIR = "2-CONCEPTUAL-ARCHITECTURE/information-objects"

# IRM Notation Constants
ENTITY_WIDTH = 120
ENTITY_HEIGHT = 80
CENTER_X = 400
CENTER_Y = 300
RADIUS = 250

# Color Scheme based on Classification
COLORS = {
    "WHO": "#DAE8FC",   # Blue
    "WHERE": "#D5E8D4", # Green
    "HOW": "#FFE6CC",   # Orange
    "WHAT": "#FFF2CC",  # Yellow
    "OTHER": "#F5F5F5"  # Grey
}

def parse_conceptual_files():
    entities = {}
    relationships = []
    
    print(f"🔍 Scanning {BASE_DIR} for conceptual.md files...")
    
    for root, dirs, files in os.walk(BASE_DIR):
        if "conceptual.md" in files:
            io_dir = os.path.basename(root)
            match = re.match(r"(IO-\d+)-(.*)", io_dir)
            if not match:
                match = re.match(r"(IO-\d+)", io_dir)
                if not match:
                    continue
                io_id = match.group(1)
                io_name = io_dir
            else:
                io_id = match.group(1)
                io_name = match.group(2).replace("-", " ")
            
            io_name = io_name.strip()
            
            # Default classification
            classification = "OTHER"
            
            md_path = os.path.join(root, "conceptual.md")
            with open(md_path, "r") as f:
                content = f.read()
                
            lines = content.splitlines()
            in_rel_section = False
            
            for line in lines:
                # Extract Classification
                # **Classification**: HOW (Process/Event)
                if "**Classification**" in line:
                    class_match = re.search(r"\*\*Classification\*\*:\s*([A-Z]+)", line)
                    if class_match:
                        classification = class_match.group(1)
                
                if "## Relationships" in line:
                    in_rel_section = True
                    continue
                
                if in_rel_section:
                    if line.strip().startswith("#"):
                        in_rel_section = False
                        continue
                        
                    if line.strip().startswith("|"):
                        if "---" in line or "Relationship" in line:
                            continue
                            
                        parts = [p.strip() for p in line.split("|")]
                        if len(parts) >= 5:
                            rel_name = parts[1].replace("**", "")
                            target_io = parts[2]
                            rel_type = parts[3]
                            cardinality = parts[4] if len(parts) > 4 else ""
                            
                            target_match = re.search(r"(IO-\d+)", target_io)
                            if target_match:
                                target_id = target_match.group(1)
                                relationships.append({
                                    "source": io_id,
                                    "target": target_id,
                                    "label": rel_name,
                                    "type": rel_type,
                                    "cardinality": cardinality
                                })
            
            entities[io_id] = {
                "id": io_id,
                "name": io_name,
                "numeric_id": int(io_id.replace("IO-", "")),
                "classification": classification
            }

    return entities, relationships

def get_irm_arrow(cardinality):
    # Normalize cardinality string
    c = cardinality.strip().replace(" ", "")
    
    if c in ["0:1", "0..1", "0-1"]:
        return "none"
    elif c in ["1:1", "1", "1..1"]:
        return "irmRequired"
    elif c in ["0:N", "0:*", "0..*", "0:M"]:
        return "irmMany"
    elif c in ["1:N", "1:*", "1..*", "1:M"]:
        return "irmManyRequired"
    
    # Default to none if unknown
    return "none"

def generate_context_drawio(target_io_id, entities, relationships):
    if target_io_id not in entities:
        print(f"❌ Error: IO {target_io_id} not found.")
        return None

    # Filter relationships involving target_io_id
    relevant_rels = []
    related_entity_ids = set()
    
    for rel in relationships:
        if rel["source"] == target_io_id:
            relevant_rels.append(rel)
            related_entity_ids.add(rel["target"])
        elif rel["target"] == target_io_id:
            relevant_rels.append(rel)
            related_entity_ids.add(rel["source"])
            
    # Header
    xml = """<mxfile host="Electron" modified="{date}" agent="Architecture-Tool" version="24.0.0" type="device">
  <diagram id="{id}-Context" name="{name} Context">
    <mxGraphModel dx="1420" dy="1000" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
""".format(date=datetime.datetime.now().isoformat(), id=target_io_id, name=entities[target_io_id]["name"])

    # Place Central Entity
    center_entity = entities[target_io_id]
    center_color = COLORS.get(center_entity.get("classification", "OTHER"), "#F5F5F5")
    
    # Store positions for routing
    node_positions = {target_io_id: (CENTER_X, CENTER_Y)}
    
    xml += f"""
        <object OBJECT_ID="{center_entity['numeric_id']}" OBJECT_NAME="{center_entity['name'].upper()}" placeholders="1" tooltip="ID: %OBJECT_ID%&#xa;NAME: %OBJECT_NAME%" placeholder="OBJECT_NAME" label="{center_entity['name'].upper()}" id="{target_io_id}">
          <mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=12;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;fillColor={center_color};" vertex="1" parent="1">
            <mxGeometry x="{CENTER_X}" y="{CENTER_Y}" width="{ENTITY_WIDTH}" height="{ENTITY_HEIGHT}" as="geometry" />
          </mxCell>
        </object>
        <object placeholders="1" placeholder="OBJECT_ID" label="{center_entity['numeric_id']}" id="{target_io_id}-id">
          <mxCell style="rounded=0;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="{target_io_id}">
            <mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry">
              <mxPoint x="-29" y="-19" as="offset" />
            </mxGeometry>
          </mxCell>
        </object>
"""

    # Place Related Entities in a Circle
    related_ids = list(related_entity_ids)
    count = len(related_ids)
    
    for i, rel_id in enumerate(related_ids):
        if rel_id not in entities:
            continue
            
        entity = entities[rel_id]
        color = COLORS.get(entity.get("classification", "OTHER"), "#F5F5F5")
        
        angle = (2 * math.pi * i) / count
        x = CENTER_X + RADIUS * math.cos(angle)
        y = CENTER_Y + RADIUS * math.sin(angle)
        
        # Store position
        node_positions[rel_id] = (x, y)
        
        xml += f"""
        <object OBJECT_ID="{entity['numeric_id']}" OBJECT_NAME="{entity['name'].upper()}" placeholders="1" tooltip="ID: %OBJECT_ID%&#xa;NAME: %OBJECT_NAME%" placeholder="OBJECT_NAME" label="{entity['name'].upper()}" id="{rel_id}">
          <mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=12;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;fillColor={color};" vertex="1" parent="1">
            <mxGeometry x="{x}" y="{y}" width="{ENTITY_WIDTH}" height="{ENTITY_HEIGHT}" as="geometry" />
          </mxCell>
        </object>
        <object placeholders="1" placeholder="OBJECT_ID" label="{entity['numeric_id']}" id="{rel_id}-id">
          <mxCell style="rounded=0;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="{rel_id}">
            <mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry">
              <mxPoint x="-29" y="-19" as="offset" />
            </mxGeometry>
          </mxCell>
        </object>
"""

    # Generate Relationships
    for i, rel in enumerate(relevant_rels):
        source = rel["source"]
        target = rel["target"]
        
        if source not in entities or target not in entities:
            continue
            
        # Determine arrow style based on cardinality
        # IRM notation: Arrow is at the TARGET end
        end_arrow = get_irm_arrow(rel["cardinality"])
        start_arrow = "none" # Usually none for IRM unless bidirectional
        
        # Calculate geometry for connection points
        src_pos = node_positions.get(source, (0,0))
        tgt_pos = node_positions.get(target, (0,0))
        
        dx = tgt_pos[0] - src_pos[0]
        dy = tgt_pos[1] - src_pos[1]
        
        # Default center-center (fallback)
        exit_x, exit_y = 0.5, 0.5
        entry_x, entry_y = 0.5, 0.5
        
        if abs(dx) > abs(dy):
            # Horizontal
            if dx > 0: # Target is Right
                exit_x, exit_y = 1, 0.5 # Source Right
                entry_x, entry_y = 0, 0.5 # Target Left
            else: # Target is Left
                exit_x, exit_y = 0, 0.5 # Source Left
                entry_x, entry_y = 1, 0.5 # Target Right
        else:
            # Vertical
            if dy > 0: # Target is Below
                exit_x, exit_y = 0.5, 1 # Source Bottom
                entry_x, entry_y = 0.5, 0 # Target Top
            else: # Target is Above
                exit_x, exit_y = 0.5, 0 # Source Top
                entry_x, entry_y = 0.5, 1 # Target Bottom
        
        xml += f"""
        <mxCell id="rel-{i}" value="{rel['label']}" style="edgeStyle=orthogonalEdgeStyle;rounded=0;orthogonalLoop=1;jettySize=auto;html=1;entryX={entry_x};entryY={entry_y};entryDx=0;entryDy=0;exitX={exit_x};exitY={exit_y};exitDx=0;exitDy=0;startArrow={start_arrow};endArrow={end_arrow};endSize=12;startSize=12;" edge="1" parent="1" source="{source}" target="{target}">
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
    if len(sys.argv) < 2:
        print("Usage: python3 generate-io-irm.py <IO-ID>")
        sys.exit(1)
        
    target_io = sys.argv[1]
    entities, relationships = parse_conceptual_files()
    
    xml_content = generate_context_drawio(target_io, entities, relationships)
    
    if xml_content:
        # Find the directory for the IO
        io_dir = None
        for root, dirs, files in os.walk(BASE_DIR):
            if os.path.basename(root).startswith(target_io):
                io_dir = root
                break
        
        if io_dir:
            output_path = os.path.join(io_dir, f"{target_io}-IRM-Context.drawio")
            with open(output_path, "w") as f:
                f.write(xml_content)
            print(f"✅ Generated IRM Context Model for {target_io}")
            print(f"💾 Saved to: {output_path}")
        else:
            print(f"❌ Could not find directory for {target_io}")

if __name__ == "__main__":
    main()
