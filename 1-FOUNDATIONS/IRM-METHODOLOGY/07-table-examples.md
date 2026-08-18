# Table Format Standards

## Overview

This document outlines the standards for formatting tables within the IRM (Information Relationship Modeling) methodology. Consistent table formatting is crucial for data clarity, model understanding, and effective communication. This document provides guidelines and examples for creating clear and normalized tables, which are essential for training AI models and ensuring data integrity.

## Core Concepts

* **Entity**: A real-world object or concept about which information is stored (e.g., STUDENT, COURSE, ORDER).
* **Attribute**: A characteristic or property of an entity (e.g., Student Name, Course Title, Order Date).
* **Relationship**: A connection or association between two or more entities (e.g., a STUDENT enrolls in a COURSE, an ORDER is placed by a CUSTOMER).
* **Primary Key**: A unique identifier for each instance of an entity (e.g., Student ID, Course Code, Order Number).
* **Foreign Key**: An attribute in one entity that references the primary key of another entity, establishing a relationship between them.
* **Normalization**: The process of organizing data to minimize redundancy and improve data integrity.
* **Repeating Group**: A set of related attributes that appear multiple times within a single entity.
* **1NF (First Normal Form)**: A database normalization level where each column contains only atomic values, and there are no repeating groups.
* **Event Object**: An object representing an event or occurrence (e.g., a football match).
* **Third-order relation**: A relation that connects three objects.

## Patterns and Rules

1. **Entity Representation**: Entities are represented as tables, with each row representing an instance of the entity and each column representing an attribute.
2. **Primary Key Definition**: Each entity must have a primary key that uniquely identifies each instance.
3. **Relationship Implementation**: Relationships between entities are implemented using foreign keys.
4. **Normalization**: Data should be normalized to reduce redundancy and improve data integrity.
5. **Repeating Group Elimination**: Repeating groups should be eliminated to achieve 1NF.
6. **Relationship Cardinality**: Use forks to represent cardinality in relationships (1:1, 1:M, M:M).
7. **Relationship Naming**: Name relationships based on how they are read from the "many" side to the "one" side.
8. **Event Object Identification**: Identify event objects as entities to accurately model relationships.
9. **Third-Order Relations**: Consider replacing complex third-order relations with new objects to simplify the model.
10. **Time Modeling**: Time can be modeled as a property of an entity, a fixed period with start and end dates, or a variable period relevant to a specific event.

## Examples

### Example 1: School Database

This example demonstrates the relationships between classes, students, lessons, and student attendance.

**Entities:**

* CLASS
* STUDENT
* LESSON
* STUDENT_ATTENDANCE

**ER Diagram:**

```mermaid
erDiagram
    CLASS ||--|| TEACHER : "homeroom_teacher"
    CLASS ||--o{ STUDENT : "belongs_to"
    LESSON }o--|| TEACHER : "taught_by"
    LESSON ||--o{ STUDENT_ATTENDANCE : "relates_to"
    STUDENT_ATTENDANCE }o--|| STUDENT : "relates_to"
    STUDENT_ATTENDANCE }o--|| STATUS : "has_status"
    TEACHER ||--o{ TEST : "responsible_for"
    TEST ||--o{ TEST_RESULT : "relates_to"
    CLASS ||--o{ SUBJECT : "given_to"
```

**Tables:**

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

### Example 2: Customer, Order, and Customer Role

This example demonstrates how a customer can have different roles (e.g., payer, orderer, recipient) in relation to an order.

**Entities:**

* CUSTOMER
* ORDER
* CUSTOMER_ROLE
* CURRENT_CUSTOMER_ROLE

**ER Diagram:**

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

**Tables:**

**CUSTOMER**

| Customer Id | Name            | Address |
| ----------- | --------------- | ------- |
| 100         | Volvo IT        |         |
| 101         | Volvo Olfostrom |         |
| 102         | Volvo Finans    |         |
| 108         | Ford            |         |

**ORDER**

| OrderNumber | OrderDate    |
|-------------|--------------|
| 1           | 2009-10-02   |
| 2           | 2009-04-03   |
| 3           | 2009-10-04   |
| 4           | 2009-08-05   |

**CUSTOMER_ROLE**

| CustomerRoleID | Description |
|----------------|-------------|
| 1              | Payer       |
| 2              | Orderer     |
| 3              | Recipient   |

**CURRENT_CUSTOMER_ROLE**

| OrderNumber | CustomerNumber | CustomerRoleID |
|-------------|------------|-------------|
| 1           | 100        | 2           |
| 1           | 101        | 3           |
| 1           | 102        | 1           |
| 3           | 108        | 2           |

### Example 3: Normalization - Course Enrollment

This example demonstrates the normalization process, specifically addressing repeating groups and dependency on part of the key.

**Unnormalized Table:**

**PERSON**

| Person Id | Name    | Address        | CompanyCode | Company | Course

### Example 4: Airport, Route, Airline

This example demonstrates a third-order relationship where the relationship consists of an eigenrelation.

**Entities:**

* AIRPORT
* ROUTE
* AIRLINE

**ER Diagram:**

```mermaid
erDiagram
    AIRPORT ||--|| ROUTE : "44"
    ROUTE ||--|| AIRLINE : "43"
```

**Tables:**

**POSSIBLE_OPERATORS**

| FromAirportCode | ToAirportCode | AirlineCode | NonstopDeparturesPerWeekday |
| --------------- | ------------- | ----------- | --------------------------- |
| ARN             | CDG           | SK          | 5                           |
| ARN             | CDG           | AF          | 2                           |
| CPH             | ARN           | SK          | 22                          |
| CPH             | ARN           | MD          | 2                           |

## AI Instructions

### Instruction 1: Create Entity Table

```text
WHEN: An entity is identified in the information model.
THEN: Create a table representing the entity.
    - The table name should be the entity name.
    - Each column in the table should represent an attribute of the entity.
    - Designate a primary key for the table.
    - If applicable, include foreign keys to represent relationships with other entities.
EXAMPLES:
    - Entity: STUDENT, Table: STUDENT (StudentID, StudentName, ClassID)
```

### Instruction 2: Implement Relationships with Foreign Keys

```text
WHEN: A relationship is identified between two entities.
THEN: Implement the relationship using foreign keys.
    - In a one-to-many relationship, the table on the "many" side should include a foreign key referencing the primary key of the table on the "one" side.
    - In a many-to-many relationship, create a separate table to represent the relationship. This table should include foreign keys referencing the primary keys of both entities.
EXAMPLES:
    - Relationship: CLASS has many STUDENTS. Table STUDENT includes ClassID (foreign key referencing CLASS.ClassID).
    - Relationship: STUDENT enrolls in COURSE (many-to-many). Create table STUDENT_COURSE (StudentID, CourseID), with StudentID referencing STUDENT.StudentID and CourseID referencing COURSE.CourseID.
```

### Instruction 3: Normalize Data

```text
WHEN: Data is identified as unnormalized (e.g., repeating groups, dependency on part of the key).
THEN: Normalize the data by applying the following steps:
    - Eliminate repeating groups by creating separate tables.
    - Identify dependencies on part of the key and create new tables to represent these dependencies.
    - Maintain foreign keys to preserve relationships between tables.
EXAMPLES:
    - Unnormalized: PERSON (PersonID, Name, Address, Course1, Course2, Course3).
    - Normalized: PERSON (PersonID, Name, Address), COURSE (CourseID, CourseName), PERSON_COURSE (PersonID, CourseID).
```

### Instruction 4: Model Time

```text
WHEN: Time needs to be modeled in the information model.
THEN: Choose the appropriate method for modeling time:
    - As a property of an entity: Add a date/time attribute to the entity.
    - As a fixed period: Create a separate entity with start and end dates.
    - As a variable period: Create a separate entity with start and end dates, relevant to a specific event.
EXAMPLES:
    - ORDER (OrderID, OrderDate) - Time as a property of an entity.
    - SALARY_PERIOD (PeriodID, StartDate, EndDate) - Time as a fixed period.
    - LOADING_PERIOD (LoadingPeriodID, ArrivalDate, DepartureDate) - Time as a variable period.
```

### Instruction 5: Handle Third-Order Relations

```text
WHEN: A third-order relation is identified.
THEN: Analyze the relation to determine if it represents a rule or indicates a missing event object.
    - If it represents a rule, document the rule clearly.
    - If it indicates a missing event object, create a new entity to represent the event.
EXAMPLES:
    - EMPLOYEE is responsible for PRODUCT in COUNTRY. Create a new entity PRODUCT_RESPONSIBILITY (EmployeeID, ProductID, CountryID).
```

## Common Pitfalls

* **Failing to identify a primary key**: Each entity must have a unique identifier.
* **Incorrectly implementing relationships**: Ensure foreign keys are correctly defined and reference the appropriate primary keys.
* **Ignoring normalization**: Unnormalized data can lead to redundancy and data integrity issues.
* **Overlooking event objects**: Failing to identify event objects can result in inaccurate modeling of relationships.
* **Inconsistent naming conventions**: Use consistent naming conventions for entities, attributes, and relationships.

## Related Patterns

* 01-entity-identification.md
* 02-relationship-modeling.md
* 03-normalization.md
* 04-diagram-notation.md
