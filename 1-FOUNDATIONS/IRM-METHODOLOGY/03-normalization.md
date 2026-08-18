# IRM Normalization Guide

## Overview

Normalization is a fundamental technique in database design aimed at organizing data efficiently to minimize redundancy and ensure data integrity. It involves structuring data into tables in a way that reduces duplication and eliminates undesirable characteristics like insertion, update, and deletion anomalies. This guide provides a comprehensive overview of normalization theory, the step-by-step normalization process, denormalization guidelines, and its impact on relationships and design.

## Part 1: Normalization Theory

### Mathematical Foundation

Normalization is based on mathematical theories, including set theory, providing a formal basis for information modeling. This mathematical foundation ensures a rigorous and consistent approach to data organization.

### Purpose and Goals

The primary goals of normalization are to:

* **Data Integrity**: Prevent incorrect data from being stored in the database.
* **Performance Optimization**: Improve the efficiency of data retrieval and manipulation.
* **Reduce Redundancy**: Minimize the duplication of data, saving storage space and ensuring consistency.

### Normal Forms

Normal forms are a series of guidelines for designing a database to achieve the goals of normalization. The most common normal forms are:

#### First Normal Form (1NF)

* **Definition**: Eliminate repeating groups of data and ensure that each column contains only atomic (indivisible) values.
* **Example**: A table should not have multiple columns for storing multiple phone numbers for a single person.

#### Second Normal Form (2NF)

* **Definition**: Applies to tables with composite keys (keys made up of two or more columns).  Ensure that all non-key attributes are fully dependent on the entire composite key, not just part of it.
* **Example**: If a table has a composite key of `(OrderID, ProductID)`, an attribute like `ProductName` should depend on `ProductID`, not `OrderID`.

#### Third Normal Form (3NF)

* **Definition**: Eliminate transitive dependencies, where non-key attributes depend on other non-key attributes.
* **Example**: If `ZipCode` determines `City`, and `Address` determines `ZipCode`, then `City` transitively depends on `Address`.  `City` should be moved to a separate table with `ZipCode` as the key.

#### Higher Normal Forms (4NF-6NF)

* **Definition**: Address more complex dependencies and constraints. These are less commonly used in conventional information models.
* **Note**: For most conventional information models, achieving 3NF is sufficient.

### Key Terminology

* **Normalization**: The process of organizing data to reduce redundancy and improve data integrity.
* **Normal Forms**: The different levels of normalization (1NF, 2NF, 3NF, etc.).
* **Repeating group**: A set of related attributes that appear multiple times within a single entity.
* **Transitive dependency**: A dependency where an attribute depends on the key via another attribute.
* **Composite key**: A primary key made up of two or more columns.

## Part 2: Normalization Process

### Step 1: Create Initial Table Examples

Start with real-world data representation to identify the problems with the initial structure.  This involves creating table examples that reflect how data is currently stored, even if it's inefficient or redundant.

### Step 2: Eliminate Repeating Groups (1NF)

**Rule**: Eliminate repeating groups and ensure atomic values.

**Process**:

1. Identify repeating groups (e.g., multiple courses per person).
2. Break the repeating group into a separate table.
3. Create a composite key in the new table consisting of the original key and a key from the repeating group.
4. Ensure each cell contains a single, atomic value.

**Example Structure**:

```text
BEFORE:
PERSON | Courses (repeating)

AFTER (1NF):
PERSON | (Person Id)
COURSE_ENROLLMENT | (Person Id, Course Number) - composite key
```

### Step 3: Remove Partial Dependencies (2NF)

**Rule**: For tables with composite keys, remove attributes that depend on only part of the key.

**Process**:

1. Examine tables with two or more key columns.
2. Check if any attributes depend only on one part of the key.
3. Move partially dependent attributes to a separate table.

### Step 4: Remove Transitive Dependencies (3NF)

**Rule**: Remove transitive dependencies (attributes depending on non-key attributes).

**Process**:

1. Check if attributes depend on the key "via another attribute".
2. Example: If Company Name depends on Company Code (not directly on Person Id).
3. Move transitively dependent attributes to a separate table.

**Example from Pages 51-52**:

```text
PERSON contains Company Code → Move Company name to COMPANY table
Result: PERSON → belongs to → COMPANY relationship
```

### Verification Checklist

* [ ] No repeating groups
* [ ] All attributes depend on the entire key
* [ ] No transitive dependencies
* [ ] Each entity has a clear primary key

## Part 3: Denormalization Guidelines

### When to Break Normalization Rules

Denormalization is the process of intentionally adding redundancy to a database to improve performance. It's typically considered in specific contexts, such as dimensional modeling for business intelligence.

### Star Schema Pattern

The star schema is a common dimensional modeling pattern consisting of a central fact table surrounded by dimension tables.

* **Fact Tables**: Can include normally-foreign attributes for calculation efficiency.
* **Example**: Store "Max Points" in a Test Results fact table even though it belongs in the Test dimension.
* **Reason**: Enables simple percentage calculations without joins.

### Two-Layer Architecture

* **Core Layer**: Must be normalized (3NF) to ensure data integrity and consistency.
* **Analysis Layer**: May be denormalized to optimize performance for specific analytical queries.

## Part 4: Advanced Topics

### Hierarchies and Normalization

Normalization reveals hierarchical structures within data. Use relationships to express hierarchies, not nested attributes.

* **Example**: Organization → Department → Team (separate entities, not nested columns).

### Parallel Relations

Multiple relationship types can exist between the same entities. If unstable, use generalization to maintain a normalized structure.

* **Example**: Person → "manages" + "mentors" → Person (generalize to "has role with").

### Starting Points

When building dimension models, start with the CUSTOMER and PRODUCT dimensions. These are fundamental dimensions that are often reused across multiple models.

## AI Instructions

Actionable rules for AI agents implementing normalization:

### Instruction 1: Detect Unnormalized Data

```text
WHEN: Analyzing a table structure
THEN: Check for:
- [ ] Repeating groups or array-like columns
- [ ] Attributes depending on partial keys
- [ ] Transitive dependencies
ACTION: Flag violations and suggest a normalized structure
```

### Instruction 2: Apply 1NF

```text
WHEN: Table has repeating groups
THEN:
1. Create a separate table for the repeating data
2. Use a composite key (original key + repeating group key)
3. Verify each cell contains an atomic value
```

### Instruction 3: Apply 2NF

```text
WHEN: Table has a composite key
THEN:
1. Check each non-key attribute
2. Verify it depends on the ENTIRE key, not just a part of it
3. If a partial dependency exists, extract it to a separate table
```

### Instruction 4: Apply 3NF

```text
WHEN: Checking for transitive dependencies
THEN:
1. Identify non-key attributes
2. Check if any depend on other non-key attributes
3. Extract transitively dependent attributes to a lookup table
```

### Instruction 5: Denormalization Decision

```text
WHEN: Designing an analysis/BI layer
THEN:
1. Confirm the core layer is normalized (3NF)
2. For the analysis layer, MAY denormalize if:
   - It simplifies specific calculations
   - It's a read-only workload
   - The performance benefit is significant
3. Use the star schema pattern (fact + dimensions)
```
