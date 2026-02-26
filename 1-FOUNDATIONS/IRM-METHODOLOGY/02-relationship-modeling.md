# Relationship Modeling Patterns

## Overview

This document outlines patterns for modeling relationships, cardinality, and dependencies within the IRM (Information Relationship Modeling) methodology. It provides actionable rules and examples to guide the creation of robust and accurate information models. Understanding these patterns is crucial for designing databases and systems that effectively represent real-world relationships between data entities.

## Core Concepts

* **Entity**: A distinct, independent concept or thing about which information is stored (e.g., STUDENT, COURSE, PRODUCT).
* **Relationship**: A connection or association between two or more entities (e.g., a STUDENT *attends* a COURSE).
* **Cardinality**: Specifies the numerical relationship between instances of entities (e.g., one-to-many, many-to-many).
* **Primary Key**: A unique identifier for each instance of an entity (e.g., Student ID).
* **Foreign Key**: An attribute in one entity that references the primary key of another entity, establishing a relationship between them.
* **Table Example**: A table with rows and columns representing objects and their attributes, used to validate the information model.
* **Intersection Entity**: An entity used to resolve many-to-many relationships by creating two one-to-many relationships.
* **Supertype/Subtype Entity**: A modeling technique where common attributes are grouped into a supertype entity, and specialized attributes are placed in subtype entities (e.g., PERSON (Supertype), STUDENT/TEACHER (Subtypes)).
* **Mandatory Relationship**: A relationship where the existence of one entity depends on the existence of another.
* **Optional Relationship**: A relationship where an entity can exist independently of another entity.
* **Third-Order Relation**: A relation that connects three objects.
* **Parallel Relationships**: Multiple simultaneous relationships between two objects.

## Patterns and Rules

* **Representing Relationships**: Relationships are represented visually using lines connecting entities in an ER diagram. Cardinality is indicated using "forks" at the ends of the lines.
* **Resolving Many-to-Many Relationships**: Many-to-many relationships are resolved by introducing an intersection entity. This entity contains foreign keys referencing both original entities, creating two one-to-many relationships.
* **Naming Relationships**: Name relationships based on how they are read from the "many" side to the "one" side.
* **Validating with Table Examples**: Create table examples to validate the information model. Ensure that the table structure and data accurately reflect the entities and relationships defined in the model.
* **Identifying Primary and Foreign Keys**: Each entity should have a primary key that uniquely identifies each instance. Foreign keys are used to establish relationships between entities.
* **Modeling Time**: Time can be modeled as a property of an entity, as a fixed period, or as a variable period, depending on the specific requirements.
* **Handling Time-Dependent Data**: Use an intersection entity to track changes over time.
* **Attribute Placement**: Attributes should be placed in the entity where they are most logically associated.
* **Third-Order Relations**: Third-order relations can represent rules or indicate missing event objects. Consider replacing complex relations with new objects to simplify the model.
* **Parallel Relationships**: Parallel relationships can be modeled using multiple relationships between two entities.

## Examples

* **School Example**: A classic example involves modeling classes, students, and lessons. The many-to-many relationship between students and lessons is resolved using the STUDENT_ATTENDANCE entity.

    ```mermaid
    erDiagram
        CLASS ||--o{ STUDENT : "belongs_to"
        STUDENT }o--o{ LESSON : "STUDENT_ATTENDANCE"
    ```

* **Order and Product**: The relationship between ORDER and PRODUCT can be one-to-many or many-to-many. In a many-to-many scenario, an ORDER_CONTENT entity is introduced to resolve the relationship.

    ```mermaid
    erDiagram
        ORDER }o--o{ PRODUCT : "contains"
        ORDER {
            int order_id PK
        }
        PRODUCT {
            int product_id PK
        }
    ```

* **Customer Roles**: A customer can have different roles in relation to an order (e.g., payer, orderer, recipient). This can be modeled using CUSTOMER, ORDER, CUSTOMER_ROLE, and CURRENT_CUSTOMER_ROLE entities.

    ```mermaid
    erDiagram
        ORDER ||--o{ CURRENT_CUSTOMER_ROLE : "is_related_to"
        CUSTOMER ||--o{ CURRENT_CUSTOMER_ROLE : "is_related_to"
        CUSTOMER_ROLE ||--o{ CURRENT_CUSTOMER_ROLE : "is_related_to"
        ORDER {
            int order_id PK
        }
        CUSTOMER {
            int customer_id PK
        }
        CUSTOMER_ROLE {
            int customer_role_id PK
        }
        CURRENT_CUSTOMER_ROLE {
            int order_number FK
            int customer_number FK
            int customer_role_id FK
        }
    ```

* **Employment History**: To track the employment history of a person in an organization, use an EMPLOYMENT_HISTORY entity to connect PERSON and ORG_UNIT.

    ```mermaid
    erDiagram
        PERSON ||--o{ EMPLOYMENT_HISTORY : "has"
        ORG_UNIT ||--o{ EMPLOYMENT_HISTORY : "has"
        PERSON }o--|| ORG_UNIT : "employed_at"
        PERSON {
            int person_id PK
        }
        ORG_UNIT {
            int org_unit_id PK
        }
        EMPLOYMENT_HISTORY {
            int anstallnings_historik_id PK
            date start_date
            date end_date
        }
    ```

* **Product Responsibility**: An employee's responsibility for products in different countries can be modeled using a third-order relationship between EMPLOYEE, COUNTRY, and PRODUCT.

    ```mermaid
    erDiagram
        EMPLOYEE ||--o{ PRODUCT_RESPONSIBILITY : "PRODUCT_RESPONSIBILITY"
        COUNTRY ||--o{ PRODUCT_RESPONSIBILITY : "PRODUCT_RESPONSIBILITY"
        COUNTRY ||--o{ PRODUCT : "PRODUCT_DISTRIBUTION"
        EMPLOYEE {
            int anstalld_id PK "41"
        }
        COUNTRY {
            int country_id PK "17"
        }
        PRODUCT {
            int product_id PK "18"
        }
        PRODUCT_RESPONSIBILITY {
            int employee_id FK
            int country_id FK
            int product_id FK "42"
        }
    ```

## AI Instructions

### Instruction 1: Resolve Many-to-Many Relationships

```
WHEN: A many-to-many relationship is identified between two entities.
THEN: Create an intersection entity. This entity should have foreign keys referencing the primary keys of both original entities. Create one-to-many relationships from each original entity to the intersection entity.
EXAMPLES:
    *   STUDENT and COURSE (resolved by STUDENT_COURSE)
    *   ORDER and PRODUCT (resolved by ORDER_PRODUCT)
```

### Instruction 2: Identify Primary and Foreign Keys

```
WHEN: Creating a new entity.
THEN:
    1.  Identify a primary key for the entity. This key should uniquely identify each instance of the entity. If a natural key does not exist, create a surrogate key (e.g., an auto-incrementing integer).
    2.  If the entity participates in a relationship with another entity, include a foreign key referencing the primary key of the related entity.
EXAMPLES:
    *   STUDENT (StudentID - Primary Key, ClassID - Foreign Key referencing CLASS)
    *   ORDER (OrderID - Primary Key, CustomerID - Foreign Key referencing CUSTOMER)
```

### Instruction 3: Model Time-Dependent Data

```
WHEN: Data needs to be tracked over time.
THEN: Create an intersection entity to represent the history. This entity should include foreign keys referencing the related entities and attributes to track the start and end dates of the relationship.
EXAMPLES:
    *   Employee and Organization Unit (resolved by Employment History with start and end dates)
```

### Instruction 4: Name Relationships Consistently

```
WHEN: Defining a relationship between two entities.
THEN: Name the relationship based on how it is read from the "many" side to the "one" side.
EXAMPLES:
    *   ORDER *placed by* CUSTOMER (read from ORDER to CUSTOMER)
    *   STUDENT *belongs to* CLASS (read from STUDENT to CLASS)
```

### Instruction 5: Model Customer Roles

```
WHEN: Modeling scenarios where a customer can have different roles (e.g., payer, orderer, recipient).
THEN:
    1.  Create a CUSTOMER entity.
    2.  Create a CUSTOMER_ROLE entity to define the different roles.
    3.  Create a CURRENT_CUSTOMER_ROLE entity to link orders, customers, and customer roles. This entity should have foreign keys referencing ORDER, CUSTOMER, and CUSTOMER_ROLE.
```

### Instruction 6: Model Third-Order Relationships

```
WHEN: Modeling a relationship that involves three entities.
THEN:
    1.  Analyze the relationship to determine if it represents a rule or a missing event object.
    2.  If it represents a rule, document the rule clearly.
    3.  If it indicates a missing event object, create a new entity to represent the event and adjust the relationships accordingly.
```

## Common Pitfalls

* **Incorrect Cardinality**: Failing to accurately determine the cardinality of a relationship can lead to data integrity issues.
* **Overlooking Time-Dependency**: Ignoring the time dimension can result in inaccurate historical data.
* **Improper Attribute Placement**: Placing attributes in the wrong entity can lead to redundancy and difficulty in querying data.
* **Complex Relationships**: Overly complex relationships can make the model difficult to understand and maintain. Consider simplifying the model by introducing new entities or adjusting relationships.
* **Not Validating with Table Examples**: Failing to validate the information model with table examples can result in errors and inconsistencies.

## Related Patterns

* 01-entity-identification.md: Identifying entities and their attributes.
* 03-normalization.md: Normalizing the data model to reduce redundancy and improve data integrity.
* 04-diagram-notation.md: Using proper ER diagram notation to represent entities and relationships.
