import os
import re
import glob

# Configuration
REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IO_ROOT = os.path.join(REPO_ROOT, "2-CONCEPTUAL-ARCHITECTURE", "information-objects")

def parse_conceptual_md(file_path):
    """Parses an IO conceptual.md file to extract metadata and relationships."""
    with open(file_path, 'r') as f:
        content = f.read()

    # Extract IO ID and Name from filename or content
    # Assuming folder name is IO-XXX-Name
    folder_name = os.path.basename(os.path.dirname(file_path))
    io_id_match = re.match(r"(IO-\d+)-(.*)", folder_name)
    if io_id_match:
        io_id = io_id_match.group(1)
        io_name = io_id_match.group(2).replace("-", " ")
    else:
        return None

    # Extract Object Group
    og_match = re.search(r"\*\*Object Group\*\*:\s*(OG-\d+)\s*(.*)", content)
    if og_match:
        og_id = og_match.group(1)
        og_name = og_match.group(2).strip().strip("()")
    else:
        og_id = "Unknown"
        og_name = "Unknown"

    # Extract Classification
    class_match = re.search(r"\*\*Classification\*\*:\s*([A-Z]+)", content)
    classification = class_match.group(1) if class_match else "OTHER"

    # Extract Relationships
    relationships = []
    # Look for the table
    table_match = re.search(r"\| Relationship \| Target IO \| Type \| Cardinality \| Description \|\n\|[-|\s]*\|\n((?:\|.*\|\n)+)", content)
    if table_match:
        rows = table_match.group(1).strip().split('\n')
        for row in rows:
            cols = [c.strip() for c in row.split('|')]
            if len(cols) >= 6:
                rel_name = cols[1].replace('*', '')
                target_raw = cols[2]
                rel_type = cols[3]
                cardinality = cols[4]
                
                # Parse target IO
                target_match = re.match(r"(IO-\d+)\s*(.*)", target_raw)
                if target_match:
                    target_id = target_match.group(1)
                    target_name = target_match.group(2)
                    relationships.append({
                        "name": rel_name,
                        "target_id": target_id,
                        "target_name": target_name,
                        "type": rel_type,
                        "cardinality": cardinality
                    })

    return {
        "id": io_id,
        "name": io_name,
        "og_id": og_id,
        "og_name": og_name,
        "classification": classification,
        "relationships": relationships
    }

def generate_puml(io_data, all_ios):
    """Generates a PlantUML component diagram for the IO context."""
    lines = []
    lines.append("@startuml")
    lines.append("skinparam shadowing false")
    lines.append("skinparam packageStyle rectangle")
    lines.append("skinparam legendBackgroundColor white")
    lines.append("skinparam legendBorderColor darkgray")
    lines.append("skinparam tableBorderColor #808080")
    lines.append("hide empty members")
    lines.append("skinparam componentStyle rectangle")
    
    # Define Colors based on Classification
    colors = {
        "WHO": "#DAE8FC",
        "WHERE": "#D5E8D4",
        "HOW": "#FFE6CC",
        "WHAT": "#FFF2CC",
        "OTHER": "#F5F5F5"
    }
    
    for cls, hex_code in colors.items():
        lines.append(f"!define COLOR_{cls} {hex_code}")
    
    # Group by OG
    ogs = {}
    
    # Add current IO
    current_og = io_data['og_id']
    if current_og not in ogs: ogs[current_og] = []
    ogs[current_og].append(io_data)
    
    # Add related IOs
    for rel in io_data['relationships']:
        target_id = rel['target_id']
        # Find target IO data to get its OG
        target_data = next((io for io in all_ios if io['id'] == target_id), None)
        
        if target_data:
            target_og = target_data['og_id']
            if target_og not in ogs: ogs[target_og] = []
            # Avoid duplicates
            if target_data not in ogs[target_og]:
                ogs[target_og].append(target_data)
        else:
            # Fallback if target IO file doesn't exist yet
            fallback_og = "External/Unknown"
            if fallback_og not in ogs: ogs[fallback_og] = []
            # Try to guess classification or default to OTHER
            ogs[fallback_og].append({"id": target_id, "name": rel['target_name'], "og_id": fallback_og, "og_name": "External", "classification": "OTHER"})

    # Render Packages (OGs)
    for og_id, ios in ogs.items():
        # Determine OG Name
        og_name = ios[0].get('og_name', 'Unknown')
        package_label = f"{og_id}\\n{og_name}"
        
        # Determine Package Color (based on primary IO or majority)
        # Strategy: If this package contains the main IO, use its classification.
        # Otherwise, use the classification of the first IO in the list.
        package_color = "#FFFFFF"
        
        # Check if main IO is in this package
        main_io_in_package = next((io for io in ios if io['id'] == io_data['id']), None)
        
        if main_io_in_package:
            cls = main_io_in_package.get('classification', 'OTHER')
            package_color = colors.get(cls, "#FFFFFF")
        elif ios:
            cls = ios[0].get('classification', 'OTHER')
            package_color = colors.get(cls, "#FFFFFF")
            
        lines.append(f'package "{package_label}" {package_color} {{')
        for io in ios:
            # Determine color
            cls = io.get('classification', 'OTHER')
            color = f"COLOR_{cls}"
            
            # Highlight the central IO
            if io['id'] == io_data['id']:
                lines.append(f'  component "{io["id"]}\\n{io["name"]}" as {io["id"].replace("-", "")} <<Main>> {color}')
            else:
                lines.append(f'  component "{io["id"]}\\n{io["name"]}" as {io["id"].replace("-", "")} {color}')
        lines.append('}')
    
    # Render Relationships
    for rel in io_data['relationships']:
        source = io_data['id'].replace("-", "")
        target = rel['target_id'].replace("-", "")
        label = rel['name']
        card = rel['cardinality']
        
        # Arrow style based on type
        arrow = "-->"
        if "contains" in rel['type'].lower():
            arrow = "*--"
        elif "composes" in rel['type'].lower():
            arrow = "*--"
        elif "specializes" in rel['type'].lower():
            arrow = "--|>"
            
        lines.append(f'{source} {arrow} {target} : "{label}\\n[{card}]"')

    # Add Legend
    lines.append("legend top right")
    lines.append("|  Color  |  Type  |  Description  |")
    lines.append(f"|<{colors['WHO']}>| WHO | Actors, Roles, Organizations |")
    lines.append(f"|<{colors['WHERE']}>| WHERE | Locations, Spatial |")
    lines.append(f"|<{colors['HOW']}>| HOW | Events, Transactions |")
    lines.append(f"|<{colors['WHAT']}>| WHAT | Assets, Resources |")
    lines.append(f"|<{colors['OTHER']}>| OTHER | Rules, Metadata |")
    lines.append("endlegend")

    lines.append("@enduml")
    return "\n".join(lines)

def main():
    print("🔍 Scanning for IOs...")
    io_files = glob.glob(os.path.join(IO_ROOT, "IO-*", "conceptual.md"))
    all_ios = []
    
    # First pass: Parse all IOs to build a lookup
    for f in io_files:
        data = parse_conceptual_md(f)
        if data:
            all_ios.append(data)
            
    print(f"✅ Found {len(all_ios)} Information Objects.")
    
    # Second pass: Generate diagrams
    for io in all_ios:
        puml_content = generate_puml(io, all_ios)
        
        # Output path
        io_dir = os.path.join(IO_ROOT, f"{io['id']}-{io['name'].replace(' ', '-')}")
        diagram_dir = os.path.join(io_dir, "diagrams")
        os.makedirs(diagram_dir, exist_ok=True)
        
        output_file = os.path.join(diagram_dir, f"{io['id']}-conceptual-context.puml")
        
        with open(output_file, 'w') as f:
            f.write(puml_content)
            
        print(f"  🔨 Generated {output_file}")

if __name__ == "__main__":
    main()
