# AI Instructions: IRM Notation Modeling in Draw.io

## Purpose

This document provides instructions for AI agents to create Information Relationship Models (IRM) using the Draw.io IRM Notation plugin.

## Prerequisites

- User has the IRM plugin installed in Draw.io
- User has access to the IRM Notation library shapes
- User can open `.drawio` files

## IRM Notation Principles

### Entity Representation

- **Entities** are real-world objects or concepts (e.g., CUSTOMER, PRODUCT, ORDER)
- Represented as **rectangles** with the entity name in uppercase
- Each entity has a unique **identifier number** in the top-right corner
- Entity names should be singular nouns

### Relationship Representation

- **Relationships** connect entities and describe associations
- Represented as **diamonds** for regular relationships
- **Rounded diamonds** for self-referencing relationships (entity relates to itself)
- Relationship names describe the association (e.g., "has", "belongs to", "contains")

### Cardinality (Arrowheads)

IRM uses custom arrowheads to express relationship cardinality:

| Arrowhead | Meaning | Notation |
|-----------|---------|----------|
| None (blank line end) | Optional zero or one | 0..1 |
| IRM Required (bar) | Exactly one | 1 |
| IRM Many (crow's foot) | Zero or many | 0..* |
| IRM Many Required (crow's foot + bar) | One or many | 1..* |

**Reading Direction**: Read FROM the entity TO the arrowhead to determine cardinality.

## Draw.io XML Structure

### Entity Object

```xml
<object OBJECT_ID="1" OBJECT_NAME="CUSTOMER" placeholders="1" 
        tooltip="ID: %OBJECT_ID%&#xa;NAME: %OBJECT_NAME%" 
        placeholder="OBJECT_NAME" label="CUSTOMER" id="customer">
    <mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" 
            vertex="1" parent="1">
        <mxGeometry x="100" y="100" width="118.11" height="78.74" as="geometry"/>
    </mxCell>
</object>
<object placeholders="1" placeholder="OBJECT_ID" label="1" id="customer-id">
    <mxCell style="rounded=0;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" 
            vertex="1" parent="customer">
        <mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry">
            <mxPoint x="-29" y="-19" as="offset"/>
        </mxGeometry>
    </mxCell>
</object>
```

**Key Attributes**:

- `OBJECT_ID`: Unique numeric identifier (increment for each entity)
- `OBJECT_NAME`: Entity name in uppercase
- `placeholders="1"`: Enables dynamic field substitution
- `placeholder="OBJECT_NAME"`: Links label to data field
- `label`: Display text (matches OBJECT_NAME)
- `id`: Unique XML element ID (lowercase, no spaces)

**Identifier Box** (child element):

- Always a child of the entity object
- `parent="<entity-id>"`: Links to parent entity
- `part=1`: Marks as non-separable component
- Fixed size: `width="29" height="19"`
- Positioned at top-right: `x="1" y="1"` with offset `x="-29" y="-19"`

### Connector (Relationship Line)

```xml
<mxCell id="rel1" value="has" 
        style="startArrow=none;endArrow=irmMany;html=1;rounded=1;endSize=12;startSize=12;edgeStyle=elbowEdgeStyle;elbow=vertical;exitX=1;exitY=0.5;exitDx=0;exitDy=0;entryX=0;entryY=0.5;entryDx=0;entryDy=0;" 
        edge="1" parent="1" source="customer" target="order">
    <mxGeometry relative="1" as="geometry"/>
</mxCell>
```

**Key Attributes**:

- `value`: Relationship label (optional)
- `startArrow`: Arrowhead at source end (`none`, `irmRequired`, `irmMany`, `irmManyRequired`)
- `endArrow`: Arrowhead at target end
- `source`: ID of source entity
- `target`: ID of target entity
- `exitX/exitY`: Exit point on source (0=left/top, 0.5=center, 1=right/bottom)
- `entryX/entryY`: Entry point on target

## Creating Models: Step-by-Step

### Step 1: Identify Entities

From the business domain description, extract:

- Nouns that represent distinct concepts
- Things that have attributes
- Things that can be counted or identified

Example: "Customers place orders for products"

- Entities: CUSTOMER, ORDER, PRODUCT

### Step 2: Assign Entity IDs

Number entities sequentially starting from 1:

- CUSTOMER = 1
- ORDER = 2  
- PRODUCT = 3

### Step 3: Identify Relationships

Determine how entities relate:

- What connects to what?
- What is the nature of the connection?
- Is it bidirectional?

Example relationships:

- CUSTOMER → ORDER: "places"
- ORDER → PRODUCT: "contains" (through relationship entity ORDERLINE)

### Step 4: Determine Cardinality

For each relationship end, ask:

- Is participation mandatory or optional?
- Can there be multiple instances?

Example: CUSTOMER → ORDER

- One customer CAN HAVE many orders → `irmMany` on ORDER side
- One order MUST BELONG TO exactly one customer → `irmRequired` on CUSTOMER side

### Step 5: Create XML Structure

Build the complete diagram:

1. **Root structure**:

```xml
<mxfile host="65bd71144e">
    <diagram name="Model Name" id="model-id">
        <mxGraphModel dx="643" dy="404" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="850" pageHeight="1100" math="0" shadow="0">
            <root>
                <mxCell id="0"/>
                <mxCell id="1" parent="0"/>
                <!-- Entities and connectors here -->
            </root>
        </mxGraphModel>
    </diagram>
</mxfile>
```

1. **Add entities** with increasing OBJECT_ID values

2. **Add connectors** with appropriate arrowheads

### Step 6: Positioning

Layout entities logically:

- Primary/parent entities at top or left
- Related/child entities below or to right
- Use grid spacing (multiples of 10)
- Leave space between entities: 200-400 pixels horizontal, 200 pixels vertical
- Standard entity size: `width="118.11" height="78.74"`

## Common Patterns

### One-to-Many (1:N)

```xml
<!-- CUSTOMER (1) to ORDER (N) -->
<mxCell id="rel1" style="startArrow=none;endArrow=irmMany;..." 
        source="customer" target="order"/>
```

Interpretation: "Each customer can have many orders; each order belongs to zero or one customer"

### Many-to-One with Required (N:1 mandatory)

```xml
<!-- ORDER (N) to CUSTOMER (1 required) -->
<mxCell id="rel2" style="startArrow=irmMany;endArrow=irmRequired;..." 
        source="order" target="customer"/>
```

Interpretation: "Each order must belong to exactly one customer; each customer can have many orders"

### Many-to-Many (N:M)

Requires a relationship entity (associative entity):

```xml
<!-- ELEV (N) to ELEVNÄRVARO (relationship) -->
<mxCell id="rel3" style="startArrow=irmMany;endArrow=irmMany;..." 
        source="elev" target="elevnarvaro"/>
<!-- ELEVNÄRVARO to LEKTION (M) -->
<mxCell id="rel4" style="startArrow=irmMany;endArrow=irmMany;..." 
        source="elevnarvaro" target="lektion"/>
```

### Self-Referencing

Use a rounded diamond and connect entity to itself:

```xml
<!-- EMPLOYEE manages EMPLOYEE -->
<mxCell id="self-rel" style="startArrow=none;endArrow=irmMany;..." 
        source="employee" target="employee"/>
```

## Best Practices

1. **Use uppercase** for all entity and relationship names
2. **Sequential IDs**: Number entities 1, 2, 3... in order of importance
3. **Consistent spacing**: Use multiples of 10 for coordinates
4. **Descriptive relationships**: Use verb phrases ("has", "belongs to", "contains")
5. **Read from source**: Always interpret cardinality from the source entity's perspective
6. **IDs are unique**: Each XML element needs a unique `id` attribute
7. **Validate structure**: Ensure all `source` and `target` IDs reference existing entities

## Example: Complete Model

```xml
<mxfile host="65bd71144e">
    <diagram name="School Model" id="school-model">
        <mxGraphModel dx="643" dy="404" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="850" pageHeight="1100" math="0" shadow="0">
            <root>
                <mxCell id="0"/>
                <mxCell id="1" parent="0"/>
                
                <!-- KLASS Entity -->
                <object OBJECT_ID="1" OBJECT_NAME="KLASS" placeholders="1" 
                        tooltip="ID: %OBJECT_ID%&#xa;NAME: %OBJECT_NAME%" 
                        placeholder="OBJECT_NAME" label="KLASS" id="klass">
                    <mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" 
                            vertex="1" parent="1">
                        <mxGeometry x="180" y="80" width="118.11" height="78.74" as="geometry"/>
                    </mxCell>
                </object>
                <object placeholders="1" placeholder="OBJECT_ID" label="1" id="klass-id">
                    <mxCell style="rounded=0;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" 
                            vertex="1" parent="klass">
                        <mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry">
                            <mxPoint x="-29" y="-19" as="offset"/>
                        </mxGeometry>
                    </mxCell>
                </object>
                
                <!-- ELEV Entity -->
                <object OBJECT_ID="2" OBJECT_NAME="ELEV" placeholders="1" 
                        tooltip="ID: %OBJECT_ID%&#xa;NAME: %OBJECT_NAME%" 
                        placeholder="OBJECT_NAME" label="ELEV" id="elev">
                    <mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" 
                            vertex="1" parent="1">
                        <mxGeometry x="180" y="280" width="118.11" height="78.74" as="geometry"/>
                    </mxCell>
                </object>
                <object placeholders="1" placeholder="OBJECT_ID" label="2" id="elev-id">
                    <mxCell style="rounded=0;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" 
                            vertex="1" parent="elev">
                        <mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry">
                            <mxPoint x="-29" y="-19" as="offset"/>
                        </mxGeometry>
                    </mxCell>
                </object>
                
                <!-- Relationship: KLASS has many ELEV -->
                <mxCell id="tillhor" value="tillhör" 
                        style="endArrow=irmMany;html=1;rounded=1;endSize=12;startSize=12;edgeStyle=elbowEdgeStyle;elbow=vertical;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX=0.5;entryY=0;entryDx=0;entryDy=0;" 
                        edge="1" parent="1" source="klass" target="elev">
                    <mxGeometry relative="1" as="geometry"/>
                </mxCell>
            </root>
        </mxGraphModel>
    </diagram>
</mxfile>
```

## Error Prevention

❌ **Don't**:

- Use lowercase entity names
- Skip the identifier box child element
- Forget `placeholders="1"` attribute
- Use non-numeric OBJECT_ID values
- Create connectors without proper source/target IDs
- Use custom style shorthand (e.g., `irmEntityStyle`)

✅ **Do**:

- Always use uppercase for entity names
- Include all required attributes on `<object>` elements
- Use complete Draw.io style strings
- Ensure every connector has valid source and target IDs
- Use IRM arrowheads: `irmRequired`, `irmMany`, `irmManyRequired`
- Number entities sequentially starting from 1

## Testing Your Model

After creating a model, verify:

1. All entities display in uppercase
2. Identifier numbers appear in top-right corners
3. IRM arrowheads render correctly (not as standard arrows)
4. Hovering shows tooltips with ID and NAME
5. Double-clicking entity names allows editing
6. File opens without errors in Draw.io

## Reference Files

- `irm.js`: Plugin implementation
- `school-model.drawio`: Example model with proper structure
- `README.md`: Human-facing documentation
