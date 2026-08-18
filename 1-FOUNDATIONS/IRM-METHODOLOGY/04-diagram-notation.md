# Diagram Notation Standards

## Overview

This document outlines the diagram notation standards used within the IRM (Information Relationship Modeling) methodology. It focuses on Crow's foot notation, symbols, and visual conventions for representing entities, relationships, and other modeling elements. Consistent notation is crucial for clear communication, model understanding, and enabling AI tools to effectively interpret and generate IRM diagrams.

### CRITICAL: Diagrams Show Relationships, Not Attributes

**IRM diagrams visualize ONLY entity relationships** - they do NOT show attributes, data types, or detailed properties.

- ✅ **Diagrams show**: Entity names, identifiers, relationships, cardinality
- ❌ **Diagrams do NOT show**: Attributes, data types, constraints, business rules

**All attribute details are documented in table format** (see [07-table-examples.md](07-table-examples.md)).

**Why this separation?**

- **Visual clarity**: Diagrams remain uncluttered and focus on relationships
- **Maintainability**: Attribute changes don't require diagram updates
- **Scalability**: Complex entities with 20+ attributes don't create unwieldy diagrams
- **Flexibility**: Same entity can be shown in multiple views without attribute duplication

## Core Concepts

- **Model Area:** A section of the model, often represented by a frame, used to divide the model into logical areas.
- **Complex Object:** An object that represents a complex concept, such as a budget or discount, often represented by a dashed line.
- **Object:** A thing or entity in the domain being modeled.
- **Relationship:** A connection or association between objects.
- **Property:** An attribute or characteristic of an object.
- **Event Object:** An object representing an event or transaction.
- **Cardinality:** The numerical relationship between entities in a relationship (e.g., one-to-many).
- **Disposition:** The arrangement and placement of objects within a model.

## Patterns and Rules

1. **Model Area Representation:** Use frames (sometimes colored) to define model areas, dividing the model into logical sections.
2. **Complex Object Representation:** Use dashed lines to represent complex objects.
3. **Emphasis:** Use color to highlight important elements within the diagram.
4. **Object List Contents:** Object lists should include the object's key, definition, and examples.
5. **Relationship Naming:** Name relationships clearly, focusing on the relationship between two objects (or an object and a M:M relation). Avoid naming conventions that are process-specific rather than information-centric.
6. **1:1 Relationship Scrutiny:** Carefully examine 1:1 relationships between event objects to ensure they represent distinct entities and not just status changes.
7. **Zachman's Interrogatives:** Use Zachman's interrogatives (What, How, Where, Who, When, Why) as a checklist to identify potential relationships.
8. **Object Placement:** Establish rules for placing objects within a model to ensure logical disposition.

## Color Coding Standards

To improve visual recognition of object types, use the following color coding scheme based on the IRM classification (WHO, WHERE, HOW, WHAT, OTHER).

| Classification | Concept Type | Color (Fill) | Color (Stroke) | Description |
|----------------|--------------|--------------|----------------|-------------|
| **WHAT** | Resources / Assets | **Green** (`#d5e8d4`) | **Black** (`#000000`) | Tangible things, master data, products, assets. |
| **HOW** | Events / Transactions | **Yellow** (`#fff2cc`) | **Black** (`#000000`) | Events, transactions, time-bound activities. |
| **WHO** | Actors / Roles | **Purple** (`#e1d5e7`) | **Black** (`#000000`) | People, organizations, roles, agents. |
| **WHERE** | Locations / Spatial | **Pink/Red** (`#f8cecc`) | **Black** (`#000000`) | Places, addresses, boundaries, networks. |
| **OTHER** | Rules / Motivation | **Gray** (`#f5f5f5`) | **Black** (`#000000`) | Policies, categories, types, configuration. |

**Important:** All entity borders should use **black** (`#000000`) for consistency and clarity in diagrams. The fill colors distinguish entity types, while uniform black borders provide visual cohesion.

## Diagram Header & Legend

Every official IRM diagram should include a standard header and legend block to ensure context and readability.

### Header Block

Located at the top-left or top-right of the diagram area.
- **Model Name**: The title of the artifact (e.g., "OG-001 Property").
- **Version**: Current version number (e.g., "v1.0").
- **Date**: Last modification date.
- **Scope**: Brief description of what is included/excluded.

### Legend Block

A visual key explaining the color coding, typically placed at the bottom or side.
- **VEM (WHO)**: Purple box
- **VAR (WHERE)**: Pink/Red box
- **HUR (HOW)**: Yellow box
- **VAD (WHAT)**: Green box
- **ÖVRIGT (OTHER)**: Gray box

## Examples

**Example 1: Visual Notation**

```mermaid
graph LR
    subgraph "Name"
        A[Rectangle] -- linked to --> B[Rectangle]
    end
    subgraph "Name"
        C[Rectangle]
    end
    D[Rectangle] -- linked to --> E((Dashed Rectangle))
    F[Yellow Rectangle] -- linked to --> G[Gray Rectangle with NAMN]
```

This diagram illustrates the use of frames for model areas, dashed lines for complex objects, and color for emphasis.

**Example 2: Categorizing Business Concepts**

| Begrepp          | Typ | English Translation |
| ---------------- | --- | ------------------- |
| Customer         | O   | Customer            |
| Order            | O   | Order               |
| OrderDate        | E   | Order Date          |
| Eks Paint Store  | EX  | Eks Paint Store     |
| ProductName      | E   | Product Name        |
| Budget Follow-up | P   | Budget Follow-up    |

This table demonstrates how to categorize business concepts as Objects (O), Properties (E), Examples (EX), or Processes (P).

**Example 3: Object Lists**

| Object            | Key        | English Translation                                              |
| ----------------- | ---------- | ---------------------------------------------------------------- |
| ORGANIZATION_UNIT | Org Id     | ORGANIZATIONAL UNIT                                              |
| Definition:       |            | A part of the organization. Sometimes the same as a cost center. |
| Example:          |            | Dept 1, Dept 2, Division A, Division B                           |
| PRODUCT           | Product Id | PRODUCT                                                          |
| Definition:       |            | Something marketed and sold by ABC Company.                      |
| Example:          |            | Flashlight, lantern ...                                          |

This table shows how to define objects with their keys, definitions, and examples.

**Example 4: Purchasing Process ER Diagram**

```mermaid
erDiagram
    PURCHASE_NEED ||--o{ INQUIRY : "based_on"
    INQUIRY ||--o{ OFFER : "submitted_to"
    OFFER ||--o{ SUPPLIER : "submitted_by"
    OFFER ||--o{ PURCHASE_ORDER : "relates_to"
    PURCHASE_ORDER ||--o{ OFFER : "references"
    SUPPLIER ||--o{ SUPPLIER_INVOICE : "sent_from"
    ARTICLE_SERVICE ||--o{ SCOPE : "scope"
    PURCHASE_ORDER ||--o{ OFFER_REFERENCE : "offer_reference"
    PURCHASE_ORDER ||--o{ ORDER_SCOPE : "order_scope"
    SUPPLIER_INVOICE ||--o{ INVOICE_CONTROL : "invoice_control"
```

This diagram illustrates an information model for a purchasing process, showing the relationships between entities like PURCHASE_NEED, INQUIRY, OFFER, PURCHASE_ORDER, and SUPPLIER_INVOICE.

## AI Instructions

### Instruction 1: Model Area Framing

```text
WHEN: Creating a diagram that represents a specific area of the overall model.
THEN: Enclose the relevant entities and relationships within a rectangular frame labeled with the area's name.
EXAMPLES: See "Name" frames in the diagram on Page 55.
```

### Instruction 2: Complex Object Notation

```text
WHEN: Representing an entity that encapsulates a complex concept or aggregation of data (e.g., Budget, Discount).
THEN: Use a dashed rectangle to visually distinguish it from standard entities.
EXAMPLES:
```

### Instruction 3: Emphasis with Color

```text
WHEN: Needing to highlight a particular entity or relationship for emphasis.
THEN: Use color to draw attention to the element.
EXAMPLES:
```

### Instruction 4: Object List Generation

```text
WHEN: Generating documentation for an entity.
THEN: Include the entity's key attribute(s), a concise definition, and relevant examples of data instances.
EXAMPLES:
```

### Instruction 5: Relationship Naming Convention

```text
WHEN: Defining a relationship between two entities.
THEN: Use a verb phrase that clearly describes the nature of the relationship from one entity to the other. The phrase should be neutral with respect to process flow.
EXAMPLES: "INQUIRY is based on PURCHASE_NEED".
```

### Instruction 6: Cardinality Modeling

```text
WHEN: Defining relationships between entities in an ER diagram.
THEN: Use Crow's foot notation to accurately represent the cardinality (one-to-one, one-to-many, many-to-many) of the relationship.
EXAMPLES:
```

## Common Pitfalls

- **Process-Driven Naming:** Avoid naming relationships in a way that is overly specific to a particular process, as this can limit the model's flexibility.
- **Misusing 1:1 Relationships:** Be cautious when using 1:1 relationships between event objects, as this may indicate a status change rather than distinct entities.
- **Ignoring Zachman's Interrogatives:** Failing to consider "What?", "How?", "Where?", "Who?", "When?", and "Why?" can lead to incomplete relationship modeling.
- **Illogical Object Placement:** A poorly organized model with objects scattered randomly can be difficult to understand and maintain.

## Tools

### Draw.io IRM Notation Plugin

A complete Draw.io plugin that implements the IRM notation standards described in this document. The plugin provides:

- **Custom Shapes:** IRM Object (entity name + identifier only), IRM Relation, IRM Self-Relation with proper styling
- **Custom Arrowheads:** IRM Required (`irmRequired` - bar), IRM Many (`irmMany` - crow's foot), IRM Many Required (crow's foot + bar)
- **Pre-configured Connectors:** Ready-to-use relationship lines with appropriate cardinality markers
- **Automatic Uppercase:** Entity names automatically display in uppercase per IRM conventions
- **Data Fields:** Entities include OBJECT_ID and OBJECT_NAME with placeholder support for maintainability

**IMPORTANT**: The IRM plugin creates entity boxes with **name and identifier only** - NO attributes. Attributes are documented separately in table format (see [07-table-examples.md](07-table-examples.md)).

**Arrowhead Usage:**

- **`irmRequired`**: Use for "required" or "exactly one" (1) cardinality - displays as a bar (|)
- **`irmMany`**: Use for "many" or "zero or more" (N) cardinality - displays as a crow's foot (⋖)
- For "one or more" relationships, use both markers on the same line

**Important Note on SVG Export:**

- Custom IRM arrowheads (`irmRequired`, `irmMany`) display correctly in Draw.io Desktop
- When exporting via Draw.io Desktop UI (File → Export as → SVG), custom arrowheads render properly
- When exporting via CLI (`drawio --export`), custom arrowheads may not render
- For CLI export workflows, standard Draw.io arrowheads can be substituted: `block` (bar) for required, `open` (crow's foot) for many
- This is a known limitation of the Draw.io CLI export process and does not affect the model's correctness

**Location:** [tools/drawio-irm-plugin/](tools/drawio-irm-plugin/)

**Documentation:**
- [README.md](tools/drawio-irm-plugin/README.md) - Human-facing installation and usage guide
- [AI_INSTRUCTIONS.md](tools/drawio-irm-plugin/AI_INSTRUCTIONS.md) - Comprehensive instructions for AI agents to create IRM models
- `irm.js` - The plugin implementation file (copy to Draw.io plugins directory)
- [example-school-model.drawio](tools/drawio-irm-plugin/example-school-model.drawio) - Reference example demonstrating proper IRM structure (entity relationships without attributes)

**Installation:**

1. Copy `irm.js` to your Draw.io plugins directory
2. Restart Draw.io
3. The "IRM Notation" library will appear in the left sidebar

See the tool documentation for complete setup instructions, usage examples, and XML structure templates for programmatic model generation.

## Related Patterns

- 01-entity-identification.md
- 02-relationship-modeling.md
- 03-normalization.md
