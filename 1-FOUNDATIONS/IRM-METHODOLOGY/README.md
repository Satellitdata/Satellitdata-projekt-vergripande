# IRM Methodology - Information Relationship Modeling

**Version**: 1.0.0  
**Date**: 2025-12-29  
**Status**: 🟢 Active  
**Purpose**: Comprehensive methodology for conceptual information modeling

---

## Overview

This folder contains the complete **Information Relationship Modeling (IRM)** methodology—a business-driven approach for understanding, documenting, and communicating how organizations view and structure their information.

**IRM Philosophy**: Start with business concepts, not technical structures. Model WHAT information means before HOW it's stored.

---

## Methodology Documents

Seven comprehensive pattern documents covering the complete IRM methodology:

### Core Modeling Patterns

| Document                                                    | Focus Area              | Key Topics                                                         | For                           |
| ----------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------ | ----------------------------- |
| **[06-methodology-reasoning](06-methodology-reasoning.md)** | Philosophy & approach   | Why IRM? When to use? Workflow overview                            | Everyone (start here)         |
| **[01-entity-identification](01-entity-identification.md)** | Business concepts       | Resource vs Event objects, WHO/WHERE/WHAT/HOW/OTHER classification | Business Analysts, Architects |
| **[02-relationship-modeling](02-relationship-modeling.md)** | Information connections | Cardinality, optionality, relationship types                       | Architects, Data Modelers     |
| **[04-diagram-notation](04-diagram-notation.md)**           | Visual communication    | Crow's foot notation, standardized diagrams                        | All roles                     |

### Quality & Analysis Patterns

| Document                                                  | Focus Area          | Key Topics                                             | For                       |
| --------------------------------------------------------- | ------------------- | ------------------------------------------------------ | ------------------------- |
| **[03-normalization](03-normalization.md)**               | Information quality | Normal forms (1NF, 2NF, 3NF), eliminating redundancy   | Data Modelers, Architects |
| **[05-dimensional-modeling](05-dimensional-modeling.md)** | Analysis structures | Star schemas, facts, dimensions, business intelligence | BI Developers, Analysts   |
| **[07-table-examples](07-table-examples.md)**             | Concrete examples   | Real-world patterns, before/after transformations      | All roles                 |

---

## Quick Start

### For Business Analysts & Enterprise Architects

1. **Start with Philosophy**: [06-methodology-reasoning](06-methodology-reasoning.md) - understand why IRM exists
2. **Identify Business Concepts**: [01-entity-identification](01-entity-identification.md) - classify entities (WHO/WHERE/WHAT/HOW/OTHER)
3. **Model Relationships**: [02-relationship-modeling](02-relationship-modeling.md) - connect business concepts
4. **Communicate Visually**: [04-diagram-notation](04-diagram-notation.md) - create unambiguous diagrams

### For Data Modelers & Database Designers

1. **Understand Conceptual Foundation**: [06-methodology-reasoning](06-methodology-reasoning.md)
2. **Learn Classification System**: [01-entity-identification](01-entity-identification.md) - drives physical design
3. **Model Relationships Precisely**: [02-relationship-modeling](02-relationship-modeling.md)
4. **Create Diagrams**: [04-diagram-notation](04-diagram-notation.md) - relationships ONLY (no attributes in diagrams)
5. **Ensure Quality**: [03-normalization](03-normalization.md) - eliminate redundancy
6. **Document Attributes in Tables**: [07-table-examples](07-table-examples.md) - comprehensive specifications
7. **Design for Analytics**: [05-dimensional-modeling](05-dimensional-modeling.md) - BI patterns

### For AI Assistants (GitHub Copilot, Claude, ChatGPT)

All documents contain **WHEN/THEN instructions** for automated guidance:

```markdown
WHEN identifying a business concept that exists independently
THEN classify as Resource Object (e.g., CUSTOMER, PRODUCT, EMPLOYEE)

WHEN identifying a business concept that depends on other concepts
THEN classify as Event Object (e.g., ORDER, INVOICE, APPOINTMENT)
```

**Integration**: Reference this folder in AI instructions, project knowledge bases, or RAG systems.

---

## Classification System (Quick Reference)

The IRM classification system drives architectural decisions:

| Classification | Zachman Column      | Business Role                  | Data Behavior             | Architectural Implications                     |
| -------------- | ------------------- | ------------------------------ | ------------------------- | ---------------------------------------------- |
| **WHO**        | People/Organization | Actors, agents, roles          | Master data, stable       | Identity mgmt, GDPR PII, caching, W3C DID/VC   |
| **WHERE**      | Network/Location    | Geographic locations, spatial  | Reference, very stable    | Geospatial indexing, GIS, CityGML              |
| **HOW**        | Process/Events      | Transactions, activities       | Transactional, grows      | Time-series partitioning, retention, analytics |
| **WHAT**       | Data/Resources      | Products, assets, resources    | Master/Reference, evolves | Versioning, hierarchical, caching              |
| **OTHER**      | Motivation/Means    | Rules, configuration, metadata | Configuration, admin      | Policy engines, governance                     |

**See**: [01-entity-identification](01-entity-identification.md) for complete classification details

---

## Diagram Notation Standards

IRM uses **Crow's Foot notation** with specific conventions:

### Entity Representation

```
┌─────────────────┐
│ 001             │  ← Identifier box
│ ENTITY NAME     │  ← Uppercase, centered
│                 │
│ • attribute_1   │  ← Attributes listed
│ • attribute_2   │
└─────────────────┘
```

### Cardinality Notation

- **|** (bar) = Required/Exactly One
- **⋖** (crow's foot) = Many/Zero-or-More
- **O** (circle) = Optional

### Color Coding (Zachman Dimensions)

- 🟢 Green (#d5e8d4) = WHAT (Resources/Assets)
- 🟡 Yellow (#fff4cc) = HOW (Transactions/Events)
- 🟣 Purple (#e1d5e7) = WHO (Actors/Organizations)
- 🟠 Orange (#ffe6cc) = WHERE (Location/Spatial)
- ⚪ Gray (#f5f5f5) = OTHER (Configuration/Rules)

**See**: [04-diagram-notation](04-diagram-notation.md) for complete notation standards

---

## Relationship Types

IRM defines precise relationship semantics:

| Type            | Meaning                                | Notation                    | Example                                   |
| --------------- | -------------------------------------- | --------------------------- | ----------------------------------------- |
| **contains**    | Strong ownership, lifecycle dependency | Solid line with crow's foot | Building contains Spaces                  |
| **references**  | Weak coupling, informational link      | Solid line                  | Lease Agreement references Tenant         |
| **specializes** | Inheritance, subtype                   | Hollow triangle             | Residential Building specializes Building |
| **composes**    | Part-whole, required composition       | Dashed line                 | Real Property composes Building           |

**See**: [02-relationship-modeling](02-relationship-modeling.md) for relationship patterns

---

## Normalization (Information Quality)

IRM follows database normalization principles to ensure information quality:

| Normal Form | Business Meaning             | Example Rule                                    |
| ----------- | ---------------------------- | ----------------------------------------------- |
| **1NF**     | Each fact is atomic          | Split "Full Name" → First Name, Last Name       |
| **2NF**     | Facts depend on complete key | Product price depends on Product, not Order     |
| **3NF**     | Facts depend only on key     | Customer city depends on Customer, not Zip code |

**See**: [03-normalization](03-normalization.md) for complete normalization guide

---

## Integration with RPDS Architecture

### IRM in RPDS Conceptual Architecture

1. **Object Groups (OG)** use IRM to define contextual boundaries
2. **Information Objects (IO)** follow IRM classification (WHO/WHERE/HOW/WHAT/OTHER)
3. **Domain diagrams** use IRM notation conventions (relationships only, no attributes)
4. **IO specifications** document IRM relationships (contains, references, specializes, composes)

### IRM → RPDS Mapping

| IRM Concept                          | RPDS Artifact              | Notes                                                             |
| ------------------------------------ | -------------------------- | ----------------------------------------------------------------- |
| Entity (business concept)            | Information Object (IO-XX) | IRM entities become IOs with extended metadata                    |
| Contextual boundary                  | Object Group (OG-XX)       | Groups of related IOs                                             |
| Entity relationship                  | IO Relationship section    | Enhanced with "contains", "references", "specializes", "composes" |
| Attributes (table format)            | IO Attributes section      | Extended with RealEstateCore, IFC mappings                        |
| IRM Diagram (entity + relationships) | OG domain diagram          | Shows entity relationships WITHOUT attributes                     |
| WHO classification                   | Identity domain            | Property managers, tenants, contractors (W3C DID/VC)              |
| WHERE classification                 | Spatial domain             | Property boundaries, buildings, spaces (GIS/CityGML)              |
| HOW classification                   | Transactional domain       | Leases, work orders, payments (time-series, events)               |
| WHAT classification                  | Asset domain               | Real estate, buildings, equipment (master data)                   |

### RPDS-Specific Extensions

RPDS extends IRM with:

- **Standards mapping**: RealEstateCore 3.3, IFC 4.3 integration
- **Physical realizations**: Traceability to DM-XXX data models, SVC-XXX services
- **GDPR considerations**: Classification-driven privacy impact analysis
- **W3C VC integration**: Verifiable credentials for WHO-classified entities

**See**: [../INFORMATION-MODELLING-FRAMEWORK.md](../INFORMATION-MODELLING-FRAMEWORK.md) for RPDS-specific applications

---

## Document Features

Each methodology document includes:

- ✅ **Overview**: Context and scope
- ✅ **Core Concepts**: Business-oriented definitions
- ✅ **Patterns and Rules**: Actionable guidance with reasoning
- ✅ **Examples**: Real-world scenarios with diagrams
- ✅ **AI Instructions**: WHEN/THEN format for automation
- ✅ **Common Pitfalls**: What to avoid
- ✅ **Cross-References**: Related patterns

### Visual Elements

- **Mermaid Diagrams**: Key patterns visualized
- **Markdown Tables**: Structured information
- **Code Examples**: SQL, JSON, YAML samples
- **Before/After Comparisons**: Transformation examples

---

## Methodology Scope

### What IRM Covers ✅

- Conceptual modeling (business information requirements)
- Logical modeling (structure independent of technology)
- Communication patterns (business-IT alignment)
- Quality rules (normalization, integrity)
- Analysis patterns (dimensional modeling for BI)

### What IRM Doesn't Cover ❌

- Physical database implementation (indexes, partitioning)
- Specific DBMS features (Oracle, PostgreSQL, etc.)
- Performance tuning and optimization
- Application code or business logic
- Data migration or ETL processes

*IRM provides the conceptual foundation that precedes technical implementation.*

---

## Usage Recommendations

### For New Projects

1. Start with [06-methodology-reasoning](06-methodology-reasoning.md) to understand philosophy
2. Use [01-entity-identification](01-entity-identification.md) for discovery workshops
3. Apply [02-relationship-modeling](02-relationship-modeling.md) for relationship mapping
4. Create diagrams with [tools/drawio-irm-plugin/](tools/drawio-irm-plugin/) following [04-diagram-notation](04-diagram-notation.md) standards
5. Document attributes in table format per [07-table-examples](07-table-examples.md)
6. Validate quality with [03-normalization](03-normalization.md) principles

### For Existing Systems

1. Document current state using IRM classification ([01-entity-identification](01-entity-identification.md))
2. Identify relationship gaps with [02-relationship-modeling](02-relationship-modeling.md)
3. Find quality issues using [03-normalization](03-normalization.md)
4. Create "as-is" diagrams with [04-diagram-notation](04-diagram-notation.md)
5. Design "to-be" state with full methodology

### For AI-Assisted Modeling

1. Load all 7 documents into AI context/knowledge base
2. Reference specific WHEN/THEN instructions during modeling
3. Use examples from [07-table-examples](07-table-examples.md) as patterns
4. Validate AI suggestions against normalization rules
5. Generate diagrams following notation standards

---

## Success Criteria

IRM is working well when:

- ✅ **Stakeholder Validation**: Business experts recognize their concepts in models
- ✅ **Unambiguous Communication**: No misunderstandings between business and IT
- ✅ **Traceability**: Clear path from business concept → logical model → physical implementation
- ✅ **Quality**: Information is normalized, redundancy eliminated
- ✅ **Maintainability**: Changes reflect business reality, not technical constraints

---

## Related RPDS Documents

- **[INFORMATION-MODELLING-FRAMEWORK.md](../INFORMATION-MODELLING-FRAMEWORK.md)** - RPDS-specific application of IRM
- **[ARTIFACT-CATALOG.md](../../2-CONCEPTUAL-ARCHITECTURE/ARTIFACT-CATALOG.md)** - IO/OG catalog using IRM classification
- **[IO-TEMPLATE.md](../../2-CONCEPTUAL-ARCHITECTURE/information-objects/IO-TEMPLATE.md)** - IO specification template with IRM structure
- **[OG-01-Property diagrams](../../2-CONCEPTUAL-ARCHITECTURE/object-groups/OG-01-Property/diagrams/)** - IRM notation examples

---

## References

**Original Source**: Information Resource Management (IRM) methodology with Zachman Framework integration
**Adapted For**: RPDS property management architecture
**Standards Alignment**: RealEstateCore 3.3, IFC 4.3, W3C DID/VC, GLEIF/LEI

---

## Document Control

| Date       | Version | Changes                                       | Author  |
| ---------- | ------- | --------------------------------------------- | ------- |
| 2025-12-29 | 1.0.0   | Initial IRM methodology integration into RPDS | EA Team |

---

**Next Steps**: Begin with [06-methodology-reasoning](06-methodology-reasoning.md) to understand the philosophy, then progress through the modeling patterns.
