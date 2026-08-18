# Enterprise Architecture Team Organization

**Version**: 1.0.0  
**Date**: 2026-02-26  
**Status**: 🟢 Active  
**Purpose**: Define EA team disciplines, responsibilities, and scope boundaries

---

## Overview

The RECON Enterprise Architecture program operates with **specialized disciplines** aligned to Zachman Framework layers and architecture domains. Each discipline has distinct responsibilities, artifacts, and governance rules to ensure quality and consistency.

This document defines:

- **Team disciplines** and their primary responsibilities
- **Scope boundaries** - what each team owns vs. consults on
- **Collaboration patterns** - when teams must work together
- **AI agent instructions** - specialized guidance per discipline

---

## Team Disciplines

### 1. Business Strategy & Governance

**Primary Scope**:

- `0-EXECUTIVE-DASHBOARD/` - Program visibility, stakeholder reports, progress tracking
- `1-FOUNDATIONS/GOVERNANCE/` - Policies, principles, decision frameworks
- `1-FOUNDATIONS/ARCHITECTURE-PRINCIPLES/` - Strategic principles and rationale
- `1-FOUNDATIONS/PROGRAM-MANAGEMENT/PROGRAM-CHARTER.md` - Vision, objectives, phasing

**Key Responsibilities**:

- Define RECON vision {{DOMAIN_CONTEXT}}
- Establish architecture principles {{PRINCIPLE_EXAMPLES}}
- Track program progress and communicate to stakeholders
- Ensure alignment with {{STANDARDS_BODIES}}
- Make go/no-go decisions on architecture initiatives

**Artifacts Owned**:

- Program charters and business cases
- Architecture principles (ADR-XXX for principle decisions)
- Stakeholder reports and executive summaries
- Risk registers and mitigation plans

**Collaboration Points**:

- Reviews domain models with Information Architects for business alignment
- Validates technology choices with Technology Architects against principles
- Consults with Project Managers on schedule and resource constraints

**Agent Instructions**: `.github/agents/business-strategy.md`

---

### 2. Information Modeling & Architecture

**Primary Scope**:

- `1-FOUNDATIONS/INFORMATION-MODELLING-FRAMEWORK.md` - Information modeling methodology
- `2-CONCEPTUAL-ARCHITECTURE/DOMAIN-MODELS/` - Object Groups and Information Objects
- `architecture-work/[session]/IO-XXX-*.md` - Information Object definitions (working drafts)
- `architecture-work/[session]/OG-XXX-*.md` - Object Group definitions (working drafts)

**Key Responsibilities**:

- Design conceptual information models (OG-XX Object Groups, IO-XX Information Objects) {{DOMAIN_ENTITIES}}
- Apply IRM methodology and Zachman framework to information classification
- Map RECON concepts to standards {{STANDARDS_MAPPING}}
- Maintain semantic integrity across {{DOMAIN_AREAS}}
- Document information relationships and constraints {{DOMAIN_CONSTRAINTS}}

**Artifacts Owned**:

- OG-XX Object Group definitions
- IO-XX Information Object definitions
- Information classification models (WHO, WHERE, HOW, WHAT, OTHER)
- Semantic mapping documentation {{SEMANTIC_MAPPING_EXAMPLES}}

**Collaboration Points**:

- Works with Business Strategy on business capability alignment
- Provides information requirements to Technology Architects for data model design
- Reviews with Solution Architects on API data contracts
- Consults with Operations on data governance and GDPR compliance

**Critical Rules**:

- **NEVER skip INFORMATION-MODELLING-FRAMEWORK.md** - All IO/OG work must follow this methodology
- **Classification is mandatory** - Every IO must have WHO/WHERE/HOW/WHAT/OTHER classification
- **Standards mapping required** - Document how IOs map to {{PRIMARY_STANDARDS}}
- **Relationships must be explicit** - Use contains/references/specializes/composes notation

**Agent Instructions**: `.github/agents/information-modeling.md`

---

### 3. Technology Architecture

**Primary Scope**:

- `3-PHYSICAL-ARCHITECTURE/PROTOCOLS/` - PROTO-XXX protocol specifications
- `3-PHYSICAL-ARCHITECTURE/SERVICES/` - SVC-XXX service definitions
- `3-PHYSICAL-ARCHITECTURE/DATA-MODELS/` - DM-XXX physical data models
- `4-TECHNOLOGY-ARCHITECTURE/DEPLOYMENT/` - Infrastructure and deployment architecture
- `4-TECHNOLOGY-ARCHITECTURE/REFERENCE-IMPLEMENTATIONS/` - Technology stack demonstrations

**Key Responsibilities**:

- Design physical data models (databases, schemas, APIs)
- Define service architectures and deployment topologies
- Specify technology protocols {{PROTOCOL_EXAMPLES}}
- Evaluate and select technology products and platforms
- Create reference implementations demonstrating technology patterns

**Artifacts Owned**:

- PROTO-XXX protocol specifications
- SVC-XXX service definitions
- DM-XXX data models
- Technology stack decisions (ADR-XXX for technology choices)
- Deployment architecture diagrams

**Collaboration Points**:

- Receives information requirements from Information Architects
- Provides technology constraints to Solution Architects
- Coordinates with Operations on deployment and monitoring requirements
- Validates technology choices against Business Strategy principles

**Critical Rules**:

- **Standards-first** - Use open standards {{OPEN_STANDARDS}} not proprietary formats
- **Traceability required** - Link DM-XXX data models to IO-XX information objects
- **Reference implementations mandatory** - Prove patterns work before promoting to production
- **Technology ADRs** - Document all major technology decisions with rationale

**Agent Instructions**: `.github/agents/technology-architecture.md`

---

### 4. Solution Architecture

**Primary Scope**:

- `5-INTEGRATION-ARCHITECTURE/API-SPECIFICATIONS/` - API contracts and interface definitions
- `5-INTEGRATION-ARCHITECTURE/INTEGRATION-PATTERNS/` - PAT-XXX integration patterns
- `architecture-work/[session]/` - Cross-domain integration scenarios

**Key Responsibilities**:

- Design end-to-end solutions spanning multiple services
- Define API contracts and integration patterns
- Coordinate cross-domain data flows {{DATA_FLOW_EXAMPLES}}
- Document integration scenarios and use cases
- Validate solutions against non-functional requirements

**Artifacts Owned**:

- API specifications (OpenAPI, AsyncAPI)
- PAT-XXX integration patterns
- Solution architecture diagrams (sequence, data flow)
- Integration test scenarios

**Collaboration Points**:

- Uses information models from Information Architects for API design
- Coordinates with Technology Architects on service capabilities
- Works with Operations on SLA and performance requirements
- Validates with Business Strategy on business value delivery

**Critical Rules**:

- **API-first design** - Define contracts before implementation
- **Pattern reuse** - Use established PAT-XXX patterns, create new only when necessary
- **End-to-end thinking** - Consider full data lifecycle, not just happy path
- **Non-functional requirements** - Document performance, security, resilience explicitly

**Agent Instructions**: `.github/agents/solution-architecture.md`

---

### 5. Operations Architecture

**Primary Scope**:

- `6-OPERATIONS-ARCHITECTURE/MONITORING/` - Observability and monitoring strategies
- `6-OPERATIONS-ARCHITECTURE/SECURITY/` - Security architecture and controls
- `1-FOUNDATIONS/REFERENCE-MATERIALS/` - GDPR, compliance, operational constraints

**Key Responsibilities**:

- Define security architecture and controls (IAM, encryption, audit)
- Design monitoring and observability strategies
- Document operational runbooks and procedures
- Ensure GDPR compliance and data governance
- Define SLAs and operational metrics

**Artifacts Owned**:

- Security architecture documentation
- Monitoring and alerting specifications
- GDPR compliance procedures
- Operational runbooks
- SLA definitions and operational metrics

**Collaboration Points**:

- Reviews information models with Information Architects for GDPR classification
- Provides security requirements to Technology Architects
- Validates solutions with Solution Architects against operational constraints
- Reports operational risks to Business Strategy

**Critical Rules**:

- **Security by design** - Review all architecture artifacts for security implications
- **GDPR first** - Classify information objects (especially WHO classification) for privacy impact
- **Observability from start** - Define monitoring requirements upfront, not retroactively
- **Operational feasibility** - Challenge architectures that are operationally complex

**Agent Instructions**: `.github/agents/operations-architecture.md`

---

### 6. Project Management

**Primary Scope**:

- `0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md` - Milestone tracking
- `3-REALIZATION/backlog/` - Work breakdown structure (WBS)
- `architecture-work/[session]/WORK-STATUS.md` - Session progress tracking

**Key Responsibilities**:

- Define work breakdown structure (epics, features, tasks)
- Track progress against milestones and deliverables
- Identify dependencies and critical path
- Manage resource allocation and capacity planning
- Report status to stakeholders

**Artifacts Owned**:

- Work breakdown structure (work-items.yaml)
- Progress dashboards and burn-down charts
- Dependency maps
- Resource allocation plans
- Status reports

**Collaboration Points**:

- Coordinates with all disciplines on work estimation and scheduling
- Escalates blockers to Business Strategy
- Facilitates cross-team coordination
- Manages stakeholder expectations

**Agent Instructions**: `.github/agents/project-management.md`

---

### 7. Documentation & Tooling

**Primary Scope**:

- `tools/` - Automation scripts (diagram export, static site generation, validation)
- `diagrams/` - Visual artifacts (DrawIO, PlantUML sources)
- `1-FOUNDATIONS/ARTIFACT-ID-SCHEME.md` - Artifact governance

**Key Responsibilities**:

- Maintain documentation toolchain (DrawIO, PlantUML, Pandoc, Hugo)
- Automate diagram exports and static site generation
- Validate links, artifact IDs, and documentation quality
- Create templates and style guides
- Support all disciplines with documentation needs

**Artifacts Owned**:

- Tooling scripts (export-drawio.sh, generate-plantuml.sh, export-markdown-site.sh, etc.)
- Documentation templates
- Diagram style guides (color schemes, UML notation)
- GitHub project sync configurations

**Collaboration Points**:

- Supports all disciplines with diagram creation and exports
- Ensures artifact naming conventions are followed
- Maintains repository structure and navigation

**Agent Instructions**: `.github/agents/roles/documentation-tooling.md`

---

## Collaboration Patterns

### Pattern 1: Information Model → Physical Implementation

**Scenario**: Translating conceptual information objects to physical data models

**Flow**:

1. **Information Architect** defines IO-XX with attributes, relationships, classification
2. **Information Architect** documents semantic mappings {{SEMANTIC_MAPPING_EXAMPLE}}
3. **Technology Architect** reviews IO-XX for implementation feasibility
4. **Technology Architect** creates DM-XXX data model, linking back to IO-XX
5. **Solution Architect** defines APIs exposing the data model
6. **Operations Architect** reviews for GDPR and security implications

**Governance Gate**: Technology Architect cannot create DM-XXX without corresponding IO-XX

---

### Pattern 2: Integration Scenario Design

**Scenario**: {{INTEGRATION_SCENARIO_EXAMPLE}}

**Flow**:

1. **Business Strategy** defines business objective and success criteria
2. **Information Architect** maps {{ENTITY_MAPPING_EXAMPLE}}
3. **Solution Architect** designs integration pattern (PAT-XXX)
4. **Technology Architect** specifies protocol (PROTO-XXX) and services (SVC-XXX)
5. **Operations Architect** defines monitoring and security controls
6. **Project Manager** breaks down into work items with dependencies

**Governance Gate**: Solution requires sign-off from Information, Technology, and Operations before implementation

---

### Pattern 3: Architecture Decision Record (ADR)

**Scenario**: Making significant architecture decision

**Flow**:

1. **Any discipline** identifies decision point requiring ADR
2. **Relevant disciplines** collaborate on ADR-XXX draft (context, options, analysis)
3. **Business Strategy** reviews against architecture principles
4. **Lead Architect** approves and assigns ADR number
5. **Documentation Team** ensures ADR is linked to affected artifacts

**Governance Gate**: Major decisions (technology choices, pattern adoption, standard selection) require ADR before proceeding

---

## Scope Boundaries & Rules

### Clear Ownership

| Artifact Type | Owner | Consulted |
|---------------|-------|-----------|
| OG-XX, IO-XX | Information Modeling | All disciplines (for review) |
| DM-XXX | Technology Architecture | Information Modeling (for traceability) |
| PROTO-XXX | Technology Architecture | Solution Architecture, Operations |
| PAT-XXX | Solution Architecture | Technology, Information, Operations |
| ADR-XXX | Business Strategy (approver) | All disciplines (contributors) |

### Discipline Boundaries

**Information Architects MUST NOT**:

- Design physical data models (DM-XXX) - that's Technology Architecture
- Specify technology protocols (PROTO-XXX) - that's Technology Architecture
- Skip INFORMATION-MODELLING-FRAMEWORK.md methodology

**Technology Architects MUST NOT**:

- Create data models without corresponding IO-XX - traceability required
- Skip standards evaluation {{STANDARDS_EVALUATION}}
- Design APIs - that's Solution Architecture

**Solution Architects MUST NOT**:

- Define information models - that's Information Modeling
- Select technology stacks - that's Technology Architecture
- Ignore operational constraints from Operations Architecture

**Operations Architects MUST NOT**:

- Define business requirements - that's Business Strategy
- Design technology solutions - that's Technology/Solution Architecture

### Cross-Cutting Concerns

**All Disciplines MUST**:

- Follow ARTIFACT-ID-SCHEME.md for naming conventions
- Update PROGRESS-TRACKER.md when completing major artifacts
- Create diagrams using DrawIO/PlantUML per TOOLING-GUIDE.md
- Document decisions affecting other disciplines via ADR-XXX
- Review architecture-work/ for exploratory content before promoting to numbered folders

---

## AI Agent Specialization

Each discipline has specialized AI agent instructions in `.github/agents/[discipline].md`. These instructions provide:

- **Context-specific guidance** for the discipline's scope
- **Methodology enforcement** (e.g., IRM for Information Modeling)
- **Artifact templates** and examples
- **Common pitfalls** and how to avoid them
- **Collaboration triggers** - when to involve other disciplines

**Usage**: When starting work in a specific scope, reference the appropriate agent instruction file to ensure discipline-specific best practices.

---

## Getting Started

### For New EA Team Members

1. **Read this document** to understand team organization
2. **Familiarize with architecture foundation** (4 Cornerstones):
   - [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) - Principle hierarchy (AP-01 to AP-50)
   - [ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md) - Governance bodies, ADR process
   - [ARCHITECTURE-WORKFLOW.md](ARCHITECTURE-WORKFLOW.md) - Lifecycle stages, gates
3. **Identify your primary discipline** (you may contribute to multiple)
4. **Review your discipline's agent instructions** (`.github/agents/[discipline].md`)
5. **Read key methodology docs**:
   - All: [ARTIFACT-ID-SCHEME.md](../ARTIFACT-ID-SCHEME.md)
   - Information Modeling: [INFORMATION-MODELLING-FRAMEWORK.md](../INFORMATION-MODELLING-FRAMEWORK.md)
   - Documentation: [tools/TOOLING-GUIDE.md](../../tools/TOOLING-GUIDE.md)
6. **Check current priorities**: [0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md](../../0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md)

### For AI Agents

When you receive a task:

1. **Identify the discipline scope** from the folder path or artifact type
2. **Load the appropriate agent instructions** (`.github/agents/[discipline].md`)
3. **Reference architecture foundation** as needed:
   - Check [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) before making decisions
   - Follow [ARCHITECTURE-WORKFLOW.md](ARCHITECTURE-WORKFLOW.md) stages and gates
   - Use [ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md) for ADR process
4. **Follow methodology and governance rules** for that discipline
5. **Identify collaboration needs** - when to involve other disciplines
6. **Update progress tracking** when completing work

---

## Related Documents

- **[ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md)** - Hierarchical principles (Enterprise → Conceptual → Logical → Physical → Operational)
- **[ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md)** - Governance bodies, decision authority, ADR framework
- **[ARCHITECTURE-WORKFLOW.md](ARCHITECTURE-WORKFLOW.md)** - Stage-by-stage development lifecycle
- **[ARTIFACT-ID-SCHEME.md](../ARTIFACT-ID-SCHEME.md)** - Naming conventions for artifacts
- **[INFORMATION-MODELLING-FRAMEWORK.md](../INFORMATION-MODELLING-FRAMEWORK.md)** - IRM methodology for conceptual modeling

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-26 | EA Leadership | Initial team organization and discipline definitions |
