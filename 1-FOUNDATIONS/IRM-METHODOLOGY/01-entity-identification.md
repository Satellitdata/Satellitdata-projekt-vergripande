# Entity Identification Rules

## Overview

This document outlines the rules and patterns for identifying and defining entities within the Information Relationship Modeling (IRM) methodology. Proper entity identification is crucial for creating accurate and maintainable information models that reflect the real-world business domain. This document provides guidelines for recognizing entities, defining their attributes, and establishing relationships between them.

## Core Concepts

* **Object/Entity**: The fundamental building block in IRM, representing a stable, significant thing, concept, or event about which information is stored. Examples include CUSTOMER, PRODUCT, ORDER, STUDENT, COURSE, LESSON, etc.
* **Object Instance**: A concrete occurrence of an object. For example, "John Smith" is an instance of the CUSTOMER object.
* **Resource Object**: An object that exists independently and can be identified with a unique key. Examples include CUSTOMER, PRODUCT, SUPPLIER.
* **Event Object**: An object that depends on resource objects and represents events or transactions. Examples include ORDER, INVOICE, STUDENT ATTENDANCE.
* **Relationship**: A connection between objects that represents a specific association.
* **Attribute**: A characteristic or property of an object.
* **Primary Key**: A unique identifier for each object instance.
* **Foreign Key**: A key that references another object, establishing a relationship.
* **Supertype Entity**: A general entity that groups similar entities.
* **Subtype Entity**: A specialized entity that inherits properties from a supertype entity.
* **Mandatory Relationship**: A relationship where an object cannot exist without the related object.
* **Optional Relationship**: A relationship where an object can exist independently of the related object.
* **Local Uniqueness**: Uniqueness within a specific context (e.g., within a single order).
* **Global Uniqueness**: Uniqueness across all contexts (e.g., across all orders).
* **Structured Key/Composite Key**: A primary key composed of multiple attributes.

## Patterns and Rules

1. **Identify Objects**: Look for nouns in business descriptions or requirements. These often represent potential objects. Consider:
    * Things (e.g., PRODUCT, EQUIPMENT)
    * People/Organizations (e.g., CUSTOMER, EMPLOYEE, SUPPLIER)
    * Places (e.g., OFFICE, DEPARTMENT, REGION)
    * Events (e.g., ORDER, INVOICE, SHIPMENT)
    * States/Statuses (e.g., ORDER STATUS, PRODUCT STATUS)

2. **Distinguish Resource and Event Objects**: Determine whether an object exists independently (resource object) or depends on other objects (event object).

3. **Classify by Business Role**: Beyond the technical resource/event distinction, categorize entities by their business role using the five-category framework (see Entity Classification Framework below).

4. **Define Attributes**: For each object, identify its relevant characteristics.

5. **Establish Relationships**: Determine how objects are related to each other. Consider the type of relationship (1:1, 1:M, M:M).

6. **Resolve Many-to-Many Relationships**: Many-to-many relationships are resolved by introducing an intersection entity (also called an association entity).

7. **Determine Cardinality**: Define the minimum and maximum number of instances of one object that can be related to another object.

8. **Enforce Uniqueness**: Ensure that each object instance can be uniquely identified using a primary key. If a single attribute is insufficient, use a composite primary key.

9. **Model Status as an Object**: Consider modeling status as a separate object to clearly define the possible states.

10. **Use Supertype/Subtype Entities**: When objects share common attributes, use supertype/subtype entities to avoid redundancy.

11. **Consult Stakeholders**: Engage with business stakeholders to validate the model and ensure it accurately reflects the business domain.

## Entity Classification Framework

While the technical distinction between **Resource Objects** (independent) and **Event Objects** (dependent) is fundamental to IRM, a more granular business-oriented classification helps understand entity roles, data characteristics, and usage patterns. This five-category framework provides additional context for modeling and implementation decisions.

### The Five Categories

**1. WHO - Organization/Party** (Resource Objects)

* **Definition**: Entities representing people, organizations, or roles that participate in business activities
* **Characteristics**:
  * Independent existence
  * Relatively stable (low growth rate)
  * Master data
  * Often shared across multiple business processes
* **Examples**: CUSTOMER, SUPPLIER, EMPLOYEE, PARTNER, DEPARTMENT
* **Data Growth**: Slow - new parties added occasionally
* **Data Source**: CRM systems, HR systems, partner registrations

**2. WHERE - Surrounding World/Location** (Resource Objects)

* **Definition**: Entities representing geographic locations, addresses, or spatial contexts
* **Characteristics**:
  * Independent existence
  * Very stable (minimal growth)
  * Reference data
  * Often hierarchical (country → region → city → address)
* **Examples**: LOCATION, ADDRESS, REGION, OFFICE, WAREHOUSE, COUNTRY
* **Data Growth**: Very slow - geographic structure changes infrequently
* **Data Source**: Geographic databases, facility management systems, postal registries

**3. WHAT - Products and Services** (Resource Objects)

* **Definition**: Entities representing what the organization offers or manages
* **Characteristics**:
  * Independent existence
  * Moderate stability (periodic updates)
  * Master data / Reference data
  * Often has complex hierarchies or catalogs
* **Examples**: PRODUCT, SERVICE, CONTRACT, AGREEMENT, PRODUCT CATEGORY
* **Data Growth**: Moderate - new products/services added regularly
* **Data Source**: Product catalogs, service registries, contract management systems

**4. HOW - Business Events/Transactions** (Event Objects)

* **Definition**: Entities representing business activities, transactions, or occurrences
* **Characteristics**:
  * Dependent existence (requires other entities)
  * High growth rate
  * Transaction data
  * Often timestamped
  * Represents the "doing" of business
* **Examples**: ORDER, INVOICE, PAYMENT, SHIPMENT, APPOINTMENT, STUDENT_ATTENDANCE
* **Data Growth**: Rapid - continuous transaction creation
* **Data Source**: Transactional systems, operational applications

**5. OTHER - Infrastructure/Assets** (Resource Objects)

* **Definition**: Entities representing physical or logical infrastructure supporting business operations
* **Characteristics**:
  * Independent existence
  * Stable (low growth rate)
  * Reference data / Master data
  * Often technical or operational nature
* **Examples**: REAL_PROPERTY, TRANSPORTER, EQUIPMENT, VEHICLE, IT_SYSTEM, FACILITY
* **Data Growth**: Slow - infrastructure changes infrequently
* **Data Source**: Asset management systems, facility registries, fleet management

### Practical Implications

**Model Organization**
In visual diagrams, grouping entities by these categories helps:

* Quickly identify the nature of the model (event-heavy vs master-data-heavy)
* Spot missing entity types (e.g., transactions without supporting master data)
* Understand information flow (events typically reference multiple resource categories)

**Data Volume Planning**
Understanding category influences architecture decisions:

* **HOW (Events)**: Plan for high volume, retention policies, archiving strategies
* **WHO/WHERE/WHAT/OTHER (Resources)**: Plan for lookups, caching, synchronization across systems

**Integration Patterns**
Different categories often source from different systems:

* **WHO**: CRM, HR systems
* **WHERE**: Geographic services, facility systems
* **WHAT**: Product/catalog systems
* **HOW**: Operational/transactional systems
* **OTHER**: Asset management, infrastructure systems

**Data Quality Focus**

* **Resource Objects** (WHO/WHERE/WHAT/OTHER): Emphasize accuracy, completeness, standardization
* **Event Objects** (HOW): Emphasize timeliness, auditability, non-repudiation

### Mapping to Resource/Event Distinction

| Category | Technical Classification | Business Focus |
|----------|-------------------------|----------------|
| WHO | Resource Object | Parties involved |
| WHERE | Resource Object | Locations/context |
| WHAT | Resource Object | Offerings/agreements |
| HOW | Event Object | Activities/transactions |
| OTHER | Resource Object | Supporting infrastructure |

This classification complements rather than replaces the resource/event distinction - it adds business context to the technical foundation.

## Examples

### School Example

This example models the information related to classes, students, and lessons in a school.

**Entities:**

* CLASS - WHO: Organizational unit
* STUDENT - WHO: Person/party
* LESSON - HOW: Business event
* STUDENT_ATTENDANCE - HOW: Business event/transaction

**Relationships:**

* CLASS --[belongs_to]--> STUDENT (1:M)
* STUDENT --[STUDENT_ATTENDANCE]--> LESSON (M:M)

**Diagram:**

```mermaid
erDiagram
    CLASS ||--o{ STUDENT : "belongs_to"
    STUDENT }o--o{ LESSON : "STUDENT_ATTENDANCE"
```

### Table Examples

These tables illustrate how the entities from the school example are represented in a relational database.

**CLASS**

| ClassCode | ClassType      | ClassTeacher | StudentCount |
| --------- | -------------- | ------------ | ------------ |
| 7A        | MusicClass     | Sven F       | 28           |
| 7B        | MathClass      | Maria K      | 26           |
| 8A        | EconomicsClass | Lars E       | 30           |

**STUDENT**

| StudentID | ClassCode | Gender | Name      | Address       |
| --------- | --------- | ------ | --------- | ------------- |
| 100       | 7A        | Male   | Lennart L | Lilla gatan 2 |
| 101       | 7A        | Male   | Mathias L | Stora gatan 3 |
| 102       | 8A        | Female | Eva R     | Nya gatan 14  |

**LESSON**

| LessonID | Date       | Subject     | Teacher |
| -------- | ---------- | ----------- | ------- |
| 1        | 2009-10-10 | Music       | Sven F  |
| 2        | 2009-10-11 | Mathematics | Maria K |
| 3        | 2009-10-12 | Mathematics | Maria K |
| 4        | 2009-10-13 | Economics   | Lars E  |

**STUDENT_ATTENDANCE**

| LessonID | StudentID | Status  |
| -------- | --------- | ------- |
| 1        | 100       | Present |
| 1        | 101       | Present |
| 2        | 102       | Sick    |
| 3        | 100       | Absent  |
| 3        | 101       | Present |
| 4        | 102       | Sick    |

### Product Distribution Example

This example models the distribution of products across different countries, including price variations.

**Entities:**

* COUNTRY - WHERE: Location/geographic context
* PRODUCT - WHAT: Product/offering
* PRODUCT_DISTRIBUTION - HOW: Business event/association

**Relationships:**

* COUNTRY --[has]--> PRODUCT_DISTRIBUTION (1:M)
* PRODUCT --[is related to]--> PRODUCT_DISTRIBUTION (1:M)

**Diagram:**

```mermaid
erDiagram
    COUNTRY ||--o{ PRODUCT_DISTRIBUTION : "has"
    PRODUCT ||--o{ PRODUCT_DISTRIBUTION : "is_related_to"
    COUNTRY {
        int country_id PK
    }
    PRODUCT {
        int product_id PK
    }
    PRODUCT_DISTRIBUTION {
        int country_id FK
        int product_id FK
    }
```

**Table:**

**PRODUCT_DISTRIBUTION**

| CountryCode | ProductID | Price |
| ----------- | --------- | ----- |
| SE          | A10       | 10    |
| FI          | A10       | 15    |
| DK          | B97       | 15    |

### Order Example

This example models the relationship between orders and products.

**Entities:**

* ORDER - HOW: Business event/transaction
* PRODUCT - WHAT: Product/offering
* ORDER_LINE - HOW: Business event detail (part of order transaction)

**Relationships:**

* ORDER --[belongs_to]--> ORDER_LINE (1:M)
* ORDER_LINE --[consists_of]--> PRODUCT (1:M)

**Diagram:**

```mermaid
erDiagram
    ORDER ||--o{ ORDER_LINE : "belongs_to"
    ORDER_LINE ||--o{ PRODUCT : "consists_of"
    ORDER {
        int order_id PK
    }
    ORDER_LINE {
        int order_line_id PK
    }
    PRODUCT {
        int product_id PK
    }
```

## AI Instructions

### Instruction 1: Identify Potential Entities

```text
WHEN: Analyzing a business requirements document or user story.
THEN:
    1.  Extract all nouns and noun phrases.
    2.  For each noun/phrase, consider whether it represents a significant thing, concept, or event in the business domain.
    3.  If it does, create a candidate entity with the noun/phrase as its name.
EXAMPLES:
    "A customer places an order for a product." -> Candidate entities: CUSTOMER, ORDER, PRODUCT.
```

### Instruction 2: Distinguish Resource and Event Objects

```text
WHEN: An entity has been identified.
THEN:
    1.  Determine whether the entity can exist independently or if it depends on other entities.
    2.  If the entity can exist independently, classify it as a Resource Object.
    3.  If the entity depends on other entities, classify it as an Event Object.
    4.  Apply the five-category framework (WHO/WHERE/WHAT/HOW/OTHER) for additional business context.
EXAMPLES:
    CUSTOMER (can exist independently) -> Resource Object -> WHO
    LOCATION (can exist independently) -> Resource Object -> WHERE
    PRODUCT (can exist independently) -> Resource Object -> WHAT
    VEHICLE (can exist independently) -> Resource Object -> OTHER
    ORDER (depends on CUSTOMER) -> Event Object -> HOW
    INVOICE (depends on CUSTOMER, ORDER) -> Event Object -> HOW
```

### Instruction 3: Identify Attributes

```text
WHEN: An entity has been identified.
THEN:
    1.  Extract adjectives and descriptive phrases associated with the entity.
    2.  For each adjective/phrase, consider whether it represents a relevant characteristic of the entity.
    3.  If it does, create an attribute for the entity with the adjective/phrase as its name.
EXAMPLES:
    CUSTOMER (name, address, phone number) -> Attributes: name, address, phone_number
```

### Instruction 4: Establish Relationships

```text
WHEN: Two entities have been identified.
THEN:
    1.  Determine if there is a meaningful association between the entities.
    2.  If there is, create a relationship between the entities.
    3.  Determine the type of relationship (1:1, 1:M, M:M).
    4.  Name the relationship based on the association between the entities.
EXAMPLES:
    CUSTOMER and ORDER -> Relationship: CUSTOMER places ORDER (1:M)
```

### Instruction 5: Resolve Many-to-Many Relationships

```text
WHEN: A many-to-many relationship is identified between two entities.
THEN:
    1.  Create a new entity to represent the relationship. This is often called an association entity or intersection entity.
    2.  Create one-to-many relationships from each of the original entities to the new entity.
EXAMPLES:
    STUDENT and COURSE (M:M) -> Create STUDENT_COURSE entity.
    STUDENT -- STUDENT_COURSE (1:M)
    COURSE -- STUDENT_COURSE (1:M)
```

### Instruction 6: Determine Cardinality

```text
WHEN: A relationship between two entities has been established.
THEN:
    1.  For each entity in the relationship, determine the minimum and maximum number of instances that can be related to the other entity.
    2.  Use the appropriate notation to represent the cardinality (e.g., 1:1, 1:M, M:M).
EXAMPLES:
    CUSTOMER places ORDER (1:M) -> One customer can place zero or more orders. One order must be placed by exactly one customer.
```

### Instruction 7: Enforce Uniqueness

```text
WHEN: An entity has been identified.
THEN:
    1.  Identify the attribute(s) that uniquely identify each instance of the entity.
    2.  Designate these attribute(s) as the primary key.
    3.  If a single attribute is insufficient, create a composite primary key.
EXAMPLES:
    CUSTOMER (customer_id) -> Primary Key: customer_id
    ORDER_LINE (order_id, line_number) -> Composite Primary Key: order_id, line_number
```

## Common Pitfalls

* **Incorrectly Identifying Entities**: Confusing attributes with entities. An entity is a thing, concept, or event, while an attribute is a characteristic of that entity.
* **Ignoring Many-to-Many Relationships**: Failing to recognize and properly resolve many-to-many relationships, leading to data redundancy and integrity issues.
* **Inconsistent Naming**: Using inconsistent naming conventions for entities and attributes, making the model difficult to understand and maintain.
* **Failing to Consult Stakeholders**: Developing a model without input from business stakeholders, resulting in a model that does not accurately reflect the business domain.
* **Overlooking Mandatory Relationships**: Failing to identify mandatory relationships, leading to data integrity issues.

## Related Patterns

* 02-relationship-modeling.md
* 03-normalization.md
* 04-diagram-notation.md
