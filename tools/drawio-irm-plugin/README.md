# IRM Notation Plugin for Draw.io

A complete Draw.io plugin implementing Information Relationship Modeling (IRM) notation with custom shapes, connectors, and arrowheads.

## Installation

1. Copy `irm.js` to your Draw.io plugins directory:
   - **macOS**: `~/Library/Application Support/draw.io/plugins/`
   - **Windows**: `%APPDATA%\draw.io\plugins\`
   - **Linux**: `~/.config/draw.io/plugins/`

2. Restart Draw.io

3. The **IRM Notation** library will appear in the left sidebar

## Features

### Custom Shapes

- **IRM Object**: Rectangle with ID field in top-right corner
- **IRM Relation**: Diamond for relationships
- **IRM Self-Relation**: Rounded diamond for self-referencing relationships

### Custom Arrowheads

Three custom arrowheads available in the native Line start/Line end dropdowns:

- **IRM Required**: Single vertical bar (mandatory participation)
- **IRM Many**: Crow's foot (one-to-many relationship)
- **IRM Many Required**: Crow's foot + bar (mandatory one-to-many)

### Connectors

Pre-configured connectors with IRM arrowheads:

- **Object to Object**: Basic connection between entities
- **Object to Relation**: Connect entity to relationship
- **Relation to Object**: Connect relationship to entity
- **Self-Relation**: Entity referencing itself

## Usage

### Creating Entities

1. Drag **IRM Object** from the palette
2. Double-click to edit the entity name (e.g., "CUSTOMER", "ORDER")
3. The name will automatically display in uppercase
4. Edit the ID number in the top-right corner

### Creating Relationships

1. Drag **IRM Relation** from the palette for regular relationships
2. Or use **IRM Self-Relation** for entities referencing themselves
3. Double-click to edit relationship name
4. Names display in uppercase automatically

### Connecting Entities

**Option 1: Use Pre-configured Connectors**

- Drag a connector from the palette
- Connect to source and target shapes

**Option 2: Use Custom Arrowheads**

1. Create a connection between shapes
2. Select the connector
3. In the Format panel, find **Line start** or **Line end** dropdown
4. Scroll to find the IRM arrowheads:
   - IRM Required
   - IRM Many
   - IRM Many Required

### Data Fields

Each shape includes metadata fields:

- `OBJECT_ID`: Unique identifier (editable)
- `OBJECT_NAME`: Entity/relationship name (editable, auto-uppercase)
- Tooltips show both values when hovering

## IRM Notation Rules

### Cardinality

- **No arrow**: Optional zero or one (0..1)
- **IRM Required** (bar): Exactly one (1)
- **IRM Many** (crow's foot): Zero or many (0..*)
- **IRM Many Required** (crow's foot + bar): One or many (1..*)

### Reading Relationships

Read from the entity outward to interpret cardinality:

- CUSTOMER → ORDER with "IRM Many Required" on ORDER side means: "Each customer has one or many orders"
- ORDER → CUSTOMER with "IRM Required" on CUSTOMER side means: "Each order belongs to exactly one customer"

## Example Model

See `school-model.drawio` for a complete example:

- Three entities: KLASS, ELEV, LEKTION
- One-to-many: KLASS to ELEV (class has many students)
- Many-to-many: ELEV to LEKTION via ELEVNÄRVARO relationship

## Editing the Plugin

The plugin is defined in a single file: `irm.js`

Key sections:

- Lines 38-68: SVG icon definitions for dropdown menus
- Lines 70-124: IRM marker drawing functions
- Lines 126-243: Palette with shapes and connectors
- Lines 245-289: Native dropdown integration
- Lines 291+: Uppercase label enforcement

## Troubleshooting

**Arrowheads not showing in dropdowns?**

- Ensure Draw.io has been restarted after installing the plugin
- Check that `irm.js` is in the correct plugins directory

**Names not converting to uppercase?**

- Set `placeholders="1"` on the object
- Use the `placeholder="OBJECT_NAME"` attribute

**Custom arrowheads not rendering?**

- The arrowheads only work with the IRM plugin loaded
- Check browser console for errors

## Support

For issues, questions, or contributions, see the methodology documentation in the parent directory.
