# Dimensional Modeling (Star Schema)

## Overview

This document outlines the principles and patterns for dimensional modeling, specifically focusing on the star schema approach. Dimensional modeling is a technique used to structure data in a way that is optimized for analytical queries and business intelligence (BI) applications. It emphasizes denormalization to improve query performance and ease of understanding for business users. This document covers core concepts like fact tables, dimension tables, and different schema variations, providing actionable guidance for designing and implementing dimensional models.

## Core Concepts

* **Dimensional Modeling:** A technique for structuring data in a data warehouse to optimize it for analytical queries and reporting.
* **Fact Table:** The central table in a star schema, containing measures (numeric facts) and foreign keys that reference dimension tables. Fact tables typically represent business events or transactions.
* **Dimension Table:** A table that provides context and descriptive attributes for the measures in a fact table. Dimension tables contain a primary key and attributes that describe the "who, what, where, when, why, and how" of the business event.
* **Star Schema:** A dimensional model with a central fact table surrounded by dimension tables, resembling a star.
* **Snowflake Schema:** A variation of the star schema where dimension tables are further normalized into multiple related tables.
* **Grain (Granularity):** The level of detail represented in a fact table. All measures in a fact table should be at the same level of granularity.
* **Minidimension:** A dimension used to handle dimensions containing many occurrences.
* **Junk Dimension:** A dimension that combines multiple attributes for filtering.

## Patterns and Rules

1. **Remove Unnecessary Concepts:** Exclude attributes from the business model that are unlikely to be used in decision support systems (e.g., remarks, comments, intermediate storage information).
2. **Handle Historical Data:** Implement mechanisms to track historical changes in data that are not captured in the operational systems.
3. **Control "Weak" Keys:** Ensure uniqueness of data in the data warehouse by using surrogate keys or a combination of properties as an alternate key.
4. **Manage Status Flags:** Track changes in status over time to understand the history of an entity.
5. **Complete Invoice Object with Customer Information:** Include relevant customer attributes (e.g., region, sales) in the INVOICE object to maintain historical data and enable analysis over time, even if customer attributes change.
6. **Use Surrogate Keys:** Identify all objects in the data warehouse with a surrogate key.
7. **Start with Customer and Product Dimensions:** When building a dimensional model, begin by defining the CUSTOMER and PRODUCT dimensions, as they are fundamental and commonly used.
8. **Information Modeling is Key:** Always perform information modeling of the data warehouse to identify dimensions and fact tables.

## Examples

**Example 1: Data Model Transformation**

```mermaid
graph LR
    A[BusinessModel] --> B[DW-Model]
    A((Invoice Id, InvoiceDate, Customer Id, Message, Description, Note))
    B((Invoice Id, InvoiceDate, Customer Id))
```

This diagram illustrates removing unnecessary attributes (Message, Description, Note) when transforming a business model to a data warehouse model.

**Example 2: CUSTOMER and INVOICE Relationship**

```mermaid
erDiagram
    CUSTOMER ||--o{ INVOICE : "relates_to"
```

This diagram shows the relationship between CUSTOMER and INVOICE.

**Example 3: CUSTOMER, CUSTOMER_CHANGE, INVOICE Relationships**

```mermaid
erDiagram
    CUSTOMER ||--o{ CUSTOMER_CHANGE : "belongs_to"
    CUSTOMER_CHANGE ||--o{ INVOICE : "relates_to"
    CUSTOMER {
        string CustomerId PK
        string CustomerName
    }
    CUSTOMER_CHANGE {
        string CustomerChangeId PK
        string CustomerId FK
        string Region
        string Revenue
    }
    INVOICE {
        string InvoiceId PK
        string InvoiceDate
        string Amount
        string CustomerChangeId FK
    }
```

This diagram illustrates tracking customer changes (CUSTOMER_CHANGE) and linking them to INVOICE.

**Example 4: REFERRAL Entity in Different Layers**

```mermaid
erDiagram
    REFERRAL {
        string ReferralNumber
    }
    REFERRAL {
        int Referral_Id
        int Doctor_Id
        string ReferralNumber
    }
```

This diagram shows how the REFERRAL entity evolves from a business system to a data layer, with the addition of a surrogate key (Referral\_Id) and uniqueness control.

**Example 5: Star Schema**

```mermaid
erDiagram
    TEST_RESULT {
        Subject_Id FK
        Student_Id FK
        Teacher_Id FK
        Class_Id FK
        Date_Id FK
        MaxPointsOnTest
        Points
        Grade
    }
    SUBJECT {
        Subject_Id PK
        Code
        Description
    }
    TEACHER {
        Teacher_Id PK
        Name
        Address
        TeacherTeam
        TeacherTeamName
    }
    CLASS {
        Class_Id PK
        Description
        ClassType
        SchoolCode
        SchoolName
    }
    STUDENT {
        Student_Id PK
        Name
        Address
        Gender
    }
    DATE {
        Date_Id PK
        Date
        WeekNumber
        Month
        Quarter
        Year
        DayOfWeek
    }
    TEST_RESULT ||--o{ SUBJECT : "relates_to"
    TEST_RESULT ||--o{ STUDENT : "relates_to"
    TEST_RESULT ||--o{ TEACHER : "relates_to"
    TEST_RESULT ||--o{ CLASS : "relates_to"
    TEST_RESULT ||--o{ DATE : "relates_to"
```

This diagram illustrates a star schema with TEST_RESULT as the fact table and SUBJECT, TEACHER, CLASS, STUDENT, and DATE as dimension tables.

**Example 6: Snowflake Schema**

```mermaid
erDiagram
    TEST_RESULT {
        Subject_Id
        Student_Id
        Teacher_Id
        Class_Id
        Date_Id
        MaxPointsOnTest
        Points
        Grade
    }
    SUBJECT {
        Subject_Id
        Code
        Description
    }
    STUDENT {
        Student_Id
        Name
        Address
        Gender
    }
    TEACHER {
        Teacher_Id
        TeacherTeam_Id
        Name
        Address
    }
    CLASS {
        Class_Id
        School_Id
        Description
        ClassType
    }
    DATE {
        Date_Id
        Date
        WeekNumber
        Month
        Quarter
        Year
        DayOfWeek
    }
    TEACHER_TEAM {
        TeacherTeam_Id
        TeacherTeam
        TeacherTeamName
    }
    SCHOOL {
        School_Id
        SchoolCode
        SchoolName
    }

    TEST_RESULT ||--|| SUBJECT : relates_to
    TEST_RESULT ||--|| STUDENT : relates_to
    TEST_RESULT ||--|| TEACHER : relates_to
    TEST_RESULT ||--|| CLASS : relates_to
    CLASS ||--|| SCHOOL : belongs_to
    TEACHER ||--|| TEACHER_TEAM : belongs_to
    TEST_RESULT ||--|| DATE : relates_to
    CLASS ||--|| SCHOOL : relates_to
```

This diagram illustrates a snowflake schema, where dimension tables (CLASS, TEACHER) are further normalized into related tables (SCHOOL, TEACHER_TEAM).

**Example 7: Business Entity Relationship Diagram**

```mermaid
erDiagram
    CUSTOMER ||--o{ CUSTOMER_AGREEMENT : "relates_to"
    CUSTOMER ||--o{ ORDER : "places"
    CUSTOMER ||--o{ PRODUCT : "relates_to"
    ORDER ||--o{ ORDER_LINE : "contains"
    CUSTOMER_AGREEMENT ||--o{ CUSTOMER_AGREEMENT_LINE : "contains"
    PRODUCT ||--o{ SUPPLIER : "supplied_by"
    PRODUCT ||--o{ CUSTOMER_AGREEMENT_LINE : "consists_of"
    ORDER_LINE ||--o{ PRODUCT : "supplied_by"
    CUSTOMER {
        int CustomerCode PK
        string Name
        string Address
    }
    ORDER {
        int OrderNumber PK
        date OrderDate
        int Customer_Id FK
    }
    PRODUCT {
        int ProductCode PK
        string Name
        string ProductType
        int Price
    }
    SUPPLIER {
        int SupplierId PK
        string Name
    }
    ORDER_LINE {
        int OrderLine_Id PK
        int OrderNumber FK
        int ProductCode FK
        int Quantity
        int Price
        int Supplier_Id FK
    }
    CUSTOMER_AGREEMENT {
        int AgreementNumber PK
        int CustomerCode FK
    }
    CUSTOMER_AGREEMENT_LINE {
        int AgreementLine_Id PK
        int AgreementNumber FK
        int ProductCode FK
    }
```

This diagram shows the relationships between CUSTOMER, ORDER, PRODUCT, and SUPPLIER.

**Example 8: Dimensional Model based on ORDER_LINE**

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER_LINE : "relates_to"
    SUPPLIER ||--o{ ORDER_LINE : "relates_to"
    PRODUCT ||--o{ ORDER_LINE : "relates_to"
    DATE ||--o{ ORDER_LINE : "relates_to"

    CUSTOMER {
        int Customer_Id PK
        string CustomerCode
        string Name
        string Address
    }

    SUPPLIER {
        int Supplier_Id PK
        string Name
        string Address
    }

    ORDER_LINE {
        int OrderLine_Id PK
        int Product_Id FK
        int Customer_Id FK
        int Supplier_Id FK
        int Date_Id FK
        int Quantity
        int Price
    }

    PRODUCT {
        int Product_Id PK
        string Code
        string Description
    }

    DATE {
        int Date_Id PK
        date Date
        int WeekNumber
        string Month
        string Quarter
        int Year
        string DayOfWeek
    }
```

This diagram illustrates a dimensional model with ORDER_LINE as the fact table and CUSTOMER, SUPPLIER, PRODUCT, and DATE as dimension tables.

**Example 9: Dimension Tables**

*DATE Table:*

| Date Id | Date        | WeekNumber | Date | Quarter | Year  | DayOfWeek |
|----------|--------------|---------|-------|---------|-----|-----------|
| 1        | 2009-11-01   |         |       |         |     |             |
| 2        | 2009-11-02   |         |       |         |     |             |
| 3        | 2009-11-03   |         |       |         |     |             |
| 4        | 2009-11-04   |         |       |         |     |             |

*SUPPLIER Table:*

| SupplierId | Name       | Address |
|---------------|------------|--------|
| 601           | Saab       |        |
| 602           | Svanstrom  |        |
| 603           | Dell       |        |

These tables illustrate the structure of dimension tables, with a primary key and descriptive attributes.

**Example 10: CUSTOMER and CUSTOMER_REVENUE Dimensions**

```mermaid
erDiagram
    CUSTOMER ||--|| CUSTOMER_REVENUE : "revenue"
    CUSTOMER {
        int Customer_Id PK
        string CustomerNumber
        string CustomerName
        string Revenue
    }
    CUSTOMER_REVENUE {
        int CustomerRevenue_Id PK
        string RevenueRange
    }
```

This diagram illustrates how the CUSTOMER dimension can be extended with a CUSTOMER_REVENUE dimension to group customers based on their revenue.

## AI Instructions

### Instruction 1: Create Fact Table

```
WHEN: The data model requires storing measurable business facts or events (e.g., sales transactions, exam results).
THEN: Create a fact table with the following characteristics:
    1.  Include a surrogate primary key (e.g., OrderLine_Id, TestResult_Id).
    2.  Include foreign keys referencing relevant dimension tables (e.g., Customer_Id, Product_Id, Date_Id).
    3.  Include measures representing the business facts (e.g., Quantity, Price, Points).
    4.  Ensure all measures are at the same level of granularity.
EXAMPLES: TEST_RESULT, ORDER_LINE
```

### Instruction 2: Create Dimension Table

```
WHEN: The data model requires providing context and descriptive attributes for the measures in a fact table (e.g., customer information, product details, dates).
THEN: Create a dimension table with the following characteristics:
    1.  Include a surrogate primary key (e.g., Customer_Id, Product_Id, Date_Id).
    2.  Include attributes that describe the dimension (e.g., CustomerName, ProductType, WeekNumber).
    3.  Ensure the dimension table is reusable across multiple dimensional models.
EXAMPLES: CUSTOMER, PRODUCT, DATE

```

### Instruction 3: Implement Star Schema

```
WHEN: The data model requires a simple and understandable structure for analytical queries.
THEN: Implement a star schema with the following characteristics:
    1.  A central fact table containing measures and foreign keys.
    2.  Dimension tables surrounding the fact table, providing context for the measures.
    3.  Direct relationships between the fact table and dimension tables.
EXAMPLES: Star Schema, Dimensional Model based on ORDER_LINE
```

### Instruction 4: Implement Snowflake Schema

```
WHEN: The data model requires further normalization of dimension tables to reduce data redundancy.
THEN: Implement a snowflake schema with the following characteristics:
    1.  A central fact table containing measures and foreign keys.
    2.  Dimension tables surrounding the fact table.
    3.  Dimension tables further normalized into multiple related tables.
EXAMPLES: Snowflake Schema
```

### Instruction 5: Handle Historical Data

```
WHEN: The data model requires tracking historical changes in data that are not captured in the operational systems.
THEN: Implement a mechanism to track historical changes, such as:
    1.  Including relevant customer attributes in the INVOICE object.
    2.  Creating a separate entity to store customer changes (CUSTOMER_CHANGE).
    3.  Using a slowly changing dimension approach.
EXAMPLES: CUSTOMER, CUSTOMER_CHANGE, INVOICE Relationships
```

### Instruction 6: Use Minidimensions

```
WHEN: A dimension contains many occurrences and analysis is primarily focused on a subset of attributes.
THEN: Create a minidimension containing only the relevant attributes for analysis.
EXAMPLES: CUSTOMER and CUSTOMER_REVENUE Dimensions
```

### Instruction 7: Use Junk Dimensions

```
WHEN: A data model requires filtering based on a combination of multiple attributes.
THEN: Create a junk dimension that combines these attributes into a single dimension.
EXAMPLES:
```

## Common Pitfalls

* **Including Unnecessary Attributes:** Including attributes in the data warehouse that are not used for analysis can increase storage costs and reduce query performance.
* **Ignoring Historical Data:** Failing to track historical changes in data can limit the ability to perform trend analysis and understand changes over time.
* **Not Ensuring Uniqueness:** Failing to ensure uniqueness of data in the data warehouse can lead to inaccurate results and data integrity issues.
* **Inconsistent Granularity:** Having measures at different levels of granularity in a fact table can lead to incorrect calculations and analysis.
* **Over-Normalization:** Over-normalizing dimension tables can increase query complexity and reduce performance.

## Related Patterns

* Entity Identification (01-entity-identification.md)
* Relationship Modeling (02-relationship-modeling.md)
* Normalization (03-normalization.md)
* Diagram Notation (04-diagram-notation.md)
