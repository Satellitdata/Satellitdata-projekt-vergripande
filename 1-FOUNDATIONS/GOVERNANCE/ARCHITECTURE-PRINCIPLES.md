# Architecture Principles

**Version**: 1.0.0  
**Date**: 2026-02-26  
**Status**: 🟢 Active  
**Purpose**: Define architectural principles that guide all design and decision-making in SPADE

---

## Overview

Architecture Principles are **foundational rules** that guide all architectural decisions in SPADE. Principles are **hierarchical** - overarching enterprise principles cascade to layer-specific principles, creating a coherent decision framework from strategy to operations.

**Key Concept**: Every Architecture Decision Record (ADR) must reference at least one principle. If no principle exists to govern a decision, this indicates a **principle gap** requiring principle creation first.

---

## Principle Hierarchy Structure

Principles are organized in **5 layers** aligned with the Zachman Framework adaptation used in SPADE:

```
Enterprise Principles (AP-01 to AP-10)
  ├── Conceptual Principles (AP-11 to AP-20)
  │     └── Information Modeling rules derived from enterprise strategy
  ├── Logical Principles (AP-21 to AP-30)
  │     └── Integration patterns aligned with enterprise direction
  ├── Physical Principles (AP-31 to AP-40)
  │     └── Technology choices implementing enterprise standards
  └── Operational Principles (AP-41 to AP-50)
        └── Operations practices supporting enterprise goals
```

**Derivation Model**: Lower-layer principles must **derive from** and **align with** higher-layer principles. For example:

- AP-31 "Open Source Preference" derives from AP-01 "Open Standards First"
- AP-43 "GDPR Classification-Driven" derives from AP-04 "GDPR by Design"

---

## Principle Layers

### Enterprise Principles (AP-01 to AP-10)

**Scope**: Strategic, cross-program, 5+ year horizon  
**Location**: `1-FOUNDATIONS/ARCHITECTURE-PRINCIPLES/ENTERPRISE/`  
**Owner**: Business Strategy & Governance  
**Review Cadence**: Annually or when business strategy changes  
**Governance**: Executive Architecture Board

**Purpose**: Define strategic direction that all architecture must follow. These are the "North Star" principles that rarely change.

#### AP-01: Open Standards First

**Statement**: Avoid vendor lock-in through open specifications  
**Rationale**: Fast2 EOL demonstrates risk of proprietary systems. Open standards enable system replacement without data migration nightmares.  
**Implications**:

- Prefer W3C, ISO, buildingSMART specifications over vendor formats
- Data export must be possible without vendor tools
- APIs follow open specifications (REST, OpenAPI, W3C VC)

**Examples**:

- ✅ Use IFC 4.3 (open BIM standard) not Revit proprietary format
- ✅ Use W3C Verifiable Credentials not vendor-specific identity tokens
- ❌ Store data in vendor-specific format without open export

---

#### AP-02: BIM-to-Operations Flow

**Statement**: Unbroken information lifecycle from design to operations  
**Rationale**: BIM data from architects becomes useless PDFs in property operations. SPADE solves the ConTech/PropTech gap.  
**Implications**:

- IFC import capability is mandatory
- RealEstateCore bridges BIM semantics to operational data
- Building assets maintain links to source BIM models

**Examples**:

- ✅ IFC import creates Building/Space entities with BIM metadata
- ✅ Work orders reference BIM spaces (IfcSpace GUID)
- ❌ Manual re-entry of building data from architectural drawings

---

#### AP-03: AI-Enabled by Design

**Statement**: Architecture supports agent automation and delegation  
**Rationale**: Property management processes should be automatable by AI agents with proper authority.  
**Implications**:

- W3C Verifiable Credentials for delegation chains
- Event-driven patterns for long-running processes
- APIs expose business operations, not just CRUD

**Examples**:

- ✅ AI agent can initiate work orders with delegated VC from property manager
- ✅ Lease renewal process emits events for AI orchestration
- ❌ Hard-coded workflows requiring human approval at every step

---

#### AP-04: GDPR by Design

**Statement**: Privacy and compliance from conceptual modeling forward  
**Rationale**: Retrofitting GDPR compliance is expensive and risky. Build it into information models from the start.  
**Implications**:

- WHO classification mandatory for all information objects
- Consent tracking for tenant data collection
- Data subject rights (erasure, export) built into services

**Examples**:

- ✅ IO-01-Tenant classified as WHO → triggers consent tracking
- ✅ Tenant service implements data export API
- ❌ Storing tenant emails without consent mechanism

---

#### AP-05: Cloud-Native Foundation

**Statement**: Leverage cloud platforms for scalability and resilience  
**Rationale**: On-premise infrastructure limits scale and increases operational burden. Cloud enables focus on business value.  
**Implications**:

- Container-based deployment (Docker/Kubernetes)
- Managed services for databases, identity, monitoring
- Multi-region capability for disaster recovery

**Examples**:

- ✅ Services packaged as containers, deployed to Azure Kubernetes Service
- ✅ Use Azure PostgreSQL (managed) not self-hosted database
- ❌ Hard-coded localhost database connections

---

### Conceptual Principles (AP-11 to AP-20)

**Scope**: Information modeling, domain boundaries  
**Location**: `2-CONCEPTUAL-ARCHITECTURE/PRINCIPLES/`  
**Owner**: Information Modeling & Architecture  
**Review Cadence**: Quarterly or when domain models evolve  
**Governance**: Information Architecture Council  
**Derived From**: Enterprise principles (especially AP-01, AP-02, AP-04)

**Purpose**: Guide how business concepts are modeled, classified, and related to each other.

#### AP-11: Standards-Based Information Models

**Statement**: All IOs must map to RealEstateCore 3.3, IFC 4.3, or GLEIF/LEI  
**Derives From**: AP-01 (Open Standards First)  
**Rationale**: Custom ontologies create interoperability barriers. Established standards enable integration.  
**Implications**:

- Every IO-XX must reference standard entity or extension point
- Semantic mappings documented for cross-standard translation
- Extensions follow standard patterns (REC capability extensions)

**Examples**:

- ✅ IO-03-BuildingAsset maps to rec:Building
- ✅ IO-01-Tenant extends rec:Agent with tenancy role
- ❌ Creating "CustomBuilding" class without REC mapping

---

#### AP-12: Semantic Integration Hub

**Statement**: RealEstateCore is the canonical semantic model bridging all standards  
**Derives From**: AP-02 (BIM-to-Operations Flow)  
**Rationale**: Need single semantic layer to integrate IFC (BIM), GLEIF (legal entities), and operational data.  
**Implications**:

- IFC imports transform to RealEstateCore entities
- GLEIF LEIs link to REC agents
- Queries use REC ontology, not IFC or database structures

**Examples**:

- ✅ IFC IfcBuilding → rec:Building with linked spaces
- ✅ IfcSpace → rec:Room with geometry and classification
- ❌ Querying IFC structures directly without REC transformation

---

#### AP-13: Classification Mandatory

**Statement**: Every IO must have WHO/WHERE/HOW/WHAT/OTHER classification for GDPR implications  
**Derives From**: AP-04 (GDPR by Design)  
**Rationale**: Classification drives compliance. WHO = personal data, HOW = retention, WHERE = data residency.  
**Implications**:

- Information Modeling Framework (IRM) must be applied to all IOs
- No IO-XX approved without complete classification
- Technology Architecture uses classification to design DM-XXX

**Examples**:

- ✅ IO-01-Tenant classified as WHO → triggers GDPR controls
- ✅ IO-07-MaintenanceEvent classified as HOW → time-series storage
- ❌ Creating IO without classification section

---

#### AP-14: Conceptual Before Physical

**Statement**: No DM-XXX without corresponding IO-XX - conceptual clarity before implementation  
**Rationale**: Physical models without conceptual foundation lead to technical debt and misalignment with business.  
**Implications**:

- Stage 1 (Conceptual) must complete before Stage 2 (Physical)
- Every DM-XXX must trace to source IO-XX
- Technology Architecture cannot design database without approved IO

**Examples**:

- ✅ IO-01-Tenant approved → DM-101-TenantDataModel designed
- ✅ DM-101 explicitly references IO-01 in documentation
- ❌ Creating database tables before conceptual model exists

---

### Logical Principles (AP-21 to AP-30)

**Scope**: Service boundaries, integration patterns, API design  
**Location**: `5-INTEGRATION-ARCHITECTURE/PRINCIPLES/`  
**Owner**: Solution Architecture  
**Review Cadence**: Quarterly or when integration patterns change  
**Governance**: Integration Architecture Review  
**Derived From**: Enterprise principles (especially AP-01, AP-03)

**Purpose**: Guide how services communicate, integrate, and expose capabilities.

#### AP-21: API-First Design

**Statement**: Define OpenAPI contracts before implementation - APIs are open interfaces  
**Derives From**: AP-01 (Open Standards First)  
**Rationale**: API-first ensures integration capability and prevents implementation-driven API design.  
**Implications**:

- OpenAPI 3.x specification created in Stage 2 (Logical Architecture)
- APIs reviewed before service implementation
- Breaking changes require ADR with migration plan

**Examples**:

- ✅ Tenant API designed as OpenAPI spec, reviewed by Solution Architecture
- ✅ API exposes business concepts (Tenant, Lease) not database tables
- ❌ Implementing service first, generating API docs from code

---

#### AP-22: Semantic Interoperability

**Statement**: APIs expose IO-XX business concepts aligned with RealEstateCore  
**Derives From**: AP-12 (Semantic Integration Hub)  
**Rationale**: APIs using semantic models enable AI agents to understand and compose operations.  
**Implications**:

- API resources map to IO-XX entities
- Response schemas use RealEstateCore vocabulary where possible
- Linked data principles (URIs for entities) preferred

**Examples**:

- ✅ GET /buildings/{id} returns rec:Building with standard properties
- ✅ Entity URIs enable graph traversal (building → spaces → equipment)
- ❌ APIs returning arbitrary JSON without semantic meaning

---

#### AP-23: Event-Driven for Async

**Statement**: Long-running processes use events, enabling AI agent orchestration  
**Derives From**: AP-03 (AI-Enabled by Design)  
**Rationale**: Synchronous APIs block AI agents. Events allow asynchronous orchestration.  
**Implications**:

- Work order workflows emit events (created, assigned, completed)
- Event schema includes correlation IDs for agent tracking
- Event bus (Azure Service Bus, Kafka) for decoupling

**Examples**:

- ✅ WorkOrderCreated event enables AI agent to monitor progress
- ✅ LeaseExpiryWarning event triggers AI-driven renewal process
- ❌ Polling APIs every minute to check work order status

---

#### AP-24: Business Concept APIs

**Statement**: APIs expose IO-XX business concepts, not DM-XXX database structures  
**Rationale**: Prevents coupling API consumers to implementation details. Business concepts are stable.  
**Implications**:

- API design references IO-XX conceptual model
- Implementation maps between IO concepts and DM data models
- Database refactoring doesn't break API contracts

**Examples**:

- ✅ Tenant API designed from IO-01-Tenant attributes
- ✅ Backend maps IO-01 to DM-101 + DM-102 (normalized tables)
- ❌ Exposing database table structure as REST resources

---

### Physical Principles (AP-31 to AP-40)

**Scope**: Technology stack, data storage, protocols  
**Location**: `3-PHYSICAL-ARCHITECTURE/PRINCIPLES/`  
**Owner**: Technology Architecture  
**Review Cadence**: Bi-weekly or when technology decisions made  
**Governance**: Technology Architecture Review  
**Derived From**: Enterprise principles (especially AP-01, AP-05)

**Purpose**: Guide technology selection, protocol implementation, data storage design.

#### AP-31: Open Source Preference

**Statement**: Prefer PostgreSQL over SQL Server, Node.js over proprietary runtimes  
**Derives From**: AP-01 (Open Standards First)  
**Rationale**: Open source reduces licensing costs and lock-in. Large communities provide support.  
**Implications**:

- Default to open source unless compelling reason (document in ADR)
- Commercial support available for open source tools (e.g., Azure PostgreSQL)
- Proprietary technology requires exception with 12-month revisit

**Examples**:

- ✅ Use PostgreSQL (open source) for relational data
- ✅ Use Node.js/Python (open source) for services
- ❌ Defaulting to SQL Server without justification

---

#### AP-32: Standards-Compliant Libraries

**Statement**: Use ifcopenshell for IFC, W3C VC libraries - not vendor SDKs abstracting standards  
**Derives From**: AP-01 (Open Standards First)  
**Rationale**: Vendor SDKs hide standard details and create dependency. Direct standard implementation maintains portability.  
**Implications**:

- IFC import uses ifcopenshell (direct IFC 4.3 parsing)
- W3C VC uses standard libraries (did-jwt-vc) not vendor wrappers
- Standard-compliant code is portable across platforms

**Examples**:

- ✅ ifcopenshell parses IFC files to IfcBuilding entities
- ✅ did-jwt-vc creates standard W3C Verifiable Credentials
- ❌ Using Autodesk Forge API (abstracts IFC behind proprietary API)

---

#### AP-33: Container-Based Deployment

**Statement**: Services packaged as containers for portability and cloud-native deployment  
**Derives From**: AP-05 (Cloud-Native Foundation)  
**Rationale**: Containers ensure consistency across dev/test/prod. Kubernetes provides orchestration.  
**Implications**:

- Every service has Dockerfile
- Kubernetes deployment manifests in service repository
- CI/CD pipeline builds and publishes container images

**Examples**:

- ✅ Tenant service packaged as Docker image, deployed to AKS
- ✅ Environment config via env vars (12-factor app)
- ❌ Services installed directly on VMs without containerization

---

#### AP-34: Traceability Mandatory

**Statement**: Every DM-XXX must reference source IO-XX for conceptual-to-physical lineage  
**Derives From**: AP-14 (Conceptual Before Physical)  
**Rationale**: Traceability enables impact analysis. When IO changes, know which DMs are affected.  
**Implications**:

- DM-XXX documentation includes "## Source Information Objects" section
- Tools can validate DM → IO traceability
- Orphaned DMs (no IO reference) rejected at Physical Architecture Review

**Examples**:

- ✅ DM-101-TenantDataModel explicitly references IO-01-Tenant
- ✅ When IO-01 adds attribute, Technology Architects know to update DM-101
- ❌ Database schema created without documented conceptual source

---

### Operational Principles (AP-41 to AP-50)

**Scope**: Security, monitoring, GDPR, operational practices  
**Location**: `6-OPERATIONS-ARCHITECTURE/PRINCIPLES/`  
**Owner**: Operations Architecture  
**Review Cadence**: Weekly or when operational requirements change  
**Governance**: Operations Review Board  
**Derived From**: Enterprise principles (especially AP-04, AP-05)

**Purpose**: Guide operational practices, security controls, compliance mechanisms.

#### AP-41: Security by Design

**Statement**: Security controls defined during architecture, not retrofitted  
**Derives From**: AP-04 (GDPR by Design)  
**Rationale**: Security as an afterthought creates vulnerabilities. Design with threat model from start.  
**Implications**:

- Threat modeling in Stage 2 (Physical Architecture)
- Security controls documented in service specifications
- Penetration testing before production promotion

**Examples**:

- ✅ API authentication designed with W3C VC from start
- ✅ Tenant data encrypted at rest (design decision, not retrofit)
- ❌ Discovering security gaps in production, scrambling to fix

---

#### AP-42: Observability from Start

**Statement**: Monitoring instrumentation required before production promotion  
**Derives From**: AP-05 (Cloud-Native Foundation)  
**Rationale**: Can't operate what you can't observe. Instrumentation is not optional.  
**Implications**:

- Services emit structured logs (JSON)
- Metrics for SLIs (latency, error rate, throughput)
- Distributed tracing for multi-service operations
- Monitoring reviewed at Reference Implementation Review gate

**Examples**:

- ✅ Tenant service logs tenant operations with correlation IDs
- ✅ Prometheus metrics exported for Grafana dashboards
- ❌ "We'll add monitoring later" mentality

---

#### AP-43: GDPR Classification-Driven

**Statement**: WHO classification triggers consent tracking, HOW triggers retention policies  
**Derives From**: AP-04 (GDPR by Design), AP-13 (Classification Mandatory)  
**Rationale**: GDPR compliance follows from information classification. Automate compliance from classification.  
**Implications**:

- Services storing WHO data implement consent tracking
- HOW classification drives data retention (e.g., 7 years for financial, 2 years for logs)
- Data subject rights (export, erasure) based on classification

**Examples**:

- ✅ Tenant service stores consent records (WHO classification)
- ✅ Maintenance logs auto-delete after 2 years (HOW classification)
- ❌ Storing tenant data without consent mechanism

---

#### AP-44: Zero-Trust Architecture

**Statement**: All service communication authenticated via W3C VC, no implicit trust  
**Derives From**: AP-03 (AI-Enabled by Design)  
**Rationale**: AI agents must prove authority. Service-to-service calls require verifiable credentials.  
**Implications**:

- No "internal network" trust - every request authenticated
- Services validate W3C VCs on inbound requests
- Short-lived credentials (15-minute expiry)

**Examples**:

- ✅ Work order service validates AI agent's delegated VC before creating order
- ✅ Service-to-service calls include JWT with VC proof
- ❌ "Internal" API without authentication ("it's behind firewall")

---

## Principle Governance Process

### Creating New Principles

**Trigger**: Discipline encounters recurring decision pattern without governing principle

**Process**:

1. **Identify Gap**: Team member notices repeated debates (e.g., "Should we use X or Y technology?")
2. **Search Existing**: Check if principle already covers this decision domain
3. **Draft Principle**:
   - **ID**: Assign next sequential ID in appropriate layer (AP-XX)
   - **Statement**: Clear, actionable principle (1-2 sentences)
   - **Derives From**: Which higher-layer principle does this support? (if not Enterprise)
   - **Rationale**: Why is this principle needed?
   - **Implications**: How does this affect architecture?
   - **Examples**: What does this principle allow/forbid?
4. **Review with Discipline**: Share with discipline team (e.g., Technology Architecture)
5. **Submit to Governance**: Present to appropriate governance body based on layer
6. **Approval & Documentation**:
   - If approved: Assign ID, document in PRINCIPLES/ folder
   - If rejected: Document rationale, propose alternative
7. **Communicate**: Announce new principle to all disciplines
8. **Update References**: Add to decision authority matrix in ARCHITECTURE-GOVERNANCE.md

**Example Scenario**: Technology team debates database choices repeatedly

- **Gap Identified**: No principle governing data storage technology selection
- **Principle Created**: AP-31 "Open Source Preference"
- **Governance**: Technology Architecture Review approves
- **Impact**: Future database decisions reference AP-31, reducing debates

---

### Updating Existing Principles

**Trigger**: Principle is outdated, conflicts with new requirements, or creates problems

**Process**:

1. **Identify Issue**: Document why principle needs change (e.g., "AP-31 prevents using managed services")
2. **Impact Analysis**: Identify ADRs referencing this principle - what's affected?
3. **Draft Revision**:
   - Proposed new statement
   - Rationale for change
   - Backward compatibility or migration plan
4. **Review Affected ADRs**: Do existing decisions need revision?
5. **Submit to Governance**: Present to Executive Architecture Board (if Enterprise principle) or relevant council
6. **Create ADR**: Document principle change itself as ADR (e.g., ADR-012: Update AP-31 to Allow Managed Services)
7. **Update Documentation**:
   - Update principle document with new version
   - Add version history (old statement → new statement)
   - Update ADRs that referenced old principle
8. **Communicate**: Announce principle change to all disciplines

**Example Scenario**: AP-31 "Open Source Preference" is too strict - prevents Azure PostgreSQL (managed service)

- **Issue**: Managed services improve operations but violate open source principle
- **Revision**: "Prefer open source software; managed hosting of open source is acceptable"
- **ADR**: ADR-012 documents why principle changed
- **Impact**: Existing ADRs referencing AP-31 reviewed - most unaffected

---

### Principle Exceptions

**Principle**: Principles are not absolute. Exceptions allowed with justification.

**When to Request Exception**:

- Compelling business need (e.g., regulatory requirement)
- Technical constraint (e.g., performance requirement)
- Temporary situation (e.g., vendor transition period)

**Exception Process**:

1. **Draft ADR with Exception Request**:
   - **Context**: What decision requires exception?
   - **Principle Conflict**: Which principle does this violate?
   - **Justification**: Why is exception necessary?
   - **Alternatives Considered**: What compliant options were explored?
   - **Mitigation**: How will impact be minimized?
   - **Revisit Plan**: When will we revisit to comply?
2. **Review by Principle Owner**: Discipline owning principle reviews justification
3. **Submit to Governance**: Escalate to governance body for principle layer
4. **Approval Decision**:
   - If approved: ADR documents exception with 6-12 month revisit requirement
   - If rejected: Must find alternative complying with principle
5. **Track Exception**: Add to "Principle Exceptions" tracking list
6. **Revisit**: At scheduled interval, review if exception still needed

**Example Scenario**: Operations argues Azure SQL (proprietary) needed for performance

- **Principle**: AP-31 "Open Source Preference"
- **Justification**: Benchmark shows Azure PostgreSQL 40% slower for workload
- **ADR-325**: Technology + Operations draft exception request
- **Governance**: Physical Architecture Review considers
- **Decision**: Approved with 12-month revisit requirement
- **Outcome**: ADR-325 documents exception, team commits to re-benchmark in 12 months

---

### Principle Conflicts

**Scenario**: Two principles conflict (e.g., open source vs performance, security vs usability)

**Resolution Process**:

1. **Document Conflict**: Which principles conflict and in what context?
2. **Analyze Precedence**: Is one principle higher in hierarchy?
   - Enterprise > Conceptual > Logical > Physical > Operational
   - Higher principle generally wins
3. **Check for Balance**: Can both principles be partially satisfied?
4. **Escalate if Needed**: If unclear, escalate to Executive Architecture Board
5. **Document Decision**: ADR explains how conflict was resolved
6. **Consider Principle Refinement**: Does this conflict indicate principle needs clarification?

**Example Scenario**: AP-01 "Open Standards" conflicts with AP-42 "Observability" - open source monitoring tool lacking features

- **Conflict**: Open source Prometheus limited compared to proprietary Datadog
- **Analysis**: AP-42 (Operational) vs AP-01 (Enterprise) - Enterprise wins
- **Resolution**: Find open source observability stack (Prometheus + Grafana + Loki)
- **ADR-428**: Documents decision to invest in open source stack configuration

---

## Principle Template

When creating new principles, use this template:

```markdown
### AP-XX: Principle Name

**Statement**: Clear, actionable principle statement (1-2 sentences)

**Derives From**: AP-YY (Parent principle) - only if not Enterprise layer

**Rationale**: Why is this principle important? What problem does it solve?

**Implications**:
- How does this affect architecture decisions?
- What practices does this enable or forbid?
- What trade-offs does this create?

**Examples**:
- ✅ Example of complying with principle
- ✅ Another compliant example
- ❌ Example of violating principle

**Related Principles**: AP-AA, AP-BB (principles that complement or constrain this one)

**Exceptions**: Known exceptions documented in ADR-XXX, ADR-YYY
```

---

## Key Resources

- **Governance Process**: [ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md) - How principles are used in ADRs
- **Decision Records**: [../../5-PATTERNS-AND-DECISIONS/decisions/](../../5-PATTERNS-AND-DECISIONS/decisions/) - ADRs referencing principles
- **Workflow Integration**: [ARCHITECTURE-WORKFLOW.md](ARCHITECTURE-WORKFLOW.md) - How principles apply at each stage
- **Team Responsibilities**: [EA-TEAMS.md](EA-TEAMS.md) - Which disciplines own which principle layers

---

**Document Control**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-26 | EA Leadership | Initial architecture principles definition |
