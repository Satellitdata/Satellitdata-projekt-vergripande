# Architecture Development Workflow

**Version**: 2.0.0  
**Date**: 2026-02-26  
**Status**: 🟢 Active  
**Purpose**: Define end-to-end architecture development process from business need to implementation

---

## Overview

This document defines the **master workflow** for developing architecture artifacts in RECON. It shows how work flows through EA disciplines, what artifacts are created at each stage, and what gates must be passed before progressing.

**Key Principle**: Architecture development is **iterative and collaborative** - stages may overlap, and feedback loops are expected.

### Related Architecture Foundation Documents

This workflow document is part of a **4-cornerstone architecture governance framework**:

1. **[EA-TEAMS.md](EA-TEAMS.md)** - WHO: Team disciplines, collaboration patterns, boundaries
2. **[ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md)** - WHY: Principle hierarchy (AP-01 to AP-50) guiding all decisions
3. **[ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md)** - HOW WE DECIDE: Governance bodies, ADR process, decision authority
4. **[ARCHITECTURE-WORKFLOW.md](ARCHITECTURE-WORKFLOW.md)** (this document) - HOW WE WORK: Lifecycle stages, gates, activities

**Before using this workflow**:
- Review [EA-TEAMS.md](EA-TEAMS.md) to understand discipline responsibilities
- Familiarize yourself with [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) - all decisions must reference principles
- Understand [ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md) for decision-making and ADR process

---

## Architecture Development Lifecycle

### Stage 0: Business Need Identification

**Trigger**: Stakeholder need, Fast2 EOL requirement, or strategic opportunity

**Primary Discipline**: Business Strategy & Governance

**Activities**:

1. **Capture business problem**: What pain point are we solving?
2. **Validate against Phase 1 scope**: Is this in scope? (Fast2 replacement, BIM integration)
3. **Define success criteria**: How do we know we've solved it?
4. **Create initiative brief**: Document problem, objectives, constraints

**Outputs**:

- Business case or problem statement
- Initial scope definition
- Stakeholder map

**Entry Gate**: None (this is the starting point)

**Exit Gate**: Business Strategy approves investigating this need

**Next Stage**: Stage 1 (Conceptual Architecture)

---

### Stage 1: Conceptual Architecture

**Goal**: Define business concepts and information requirements

**Primary Discipline**: Information Modeling & Architecture

**Supporting Disciplines**: Business Strategy (validation), Operations (GDPR implications)

#### Activities

**1.1 Object Group Definition (if needed)**

- Determine if new contextual boundary required (OG-XX)
- Define scope and business rationale
- Map to RealEstateCore/IFC domains
- Document in `architecture-work/[session]/OG-XX-DomainName.md`

**1.2 Information Object Definition**

- Identify business entities (tenants, leases, buildings, etc.)
- Define attributes (business properties, not technical fields)
- Specify relationships (contains, references, specializes, composes)
- **Classify** (WHO/WHERE/HOW/WHAT/OTHER) - **MANDATORY**
- Map to standards (RealEstateCore 3.3, IFC 4.3, GLEIF/LEI)
- Document in `architecture-work/[session]/IO-XX-EntityName.md`

**1.3 Domain Model Validation**

- Review with Business Strategy: Does this match business understanding?
- Review with Operations: WHO classification = GDPR review required
- Review with Technology: Is this implementable?

**1.4 Semantic Integration Design**

- Document IFC → RealEstateCore → RECON IO transformation rules
- Define semantic mappings for cross-standard interoperability
- Coordinate with Solution Architects on integration implications

#### Outputs

- OG-XX Object Group definitions
- IO-XX Information Object definitions
- Classification matrix (WHO/WHERE/HOW/WHAT)
- Standards mapping documentation
- Domain model diagrams (DrawIO/PlantUML)

#### Entry Gate

- Business need approved by Business Strategy
- Information Modeling Framework reviewed

#### Exit Gate - CONCEPTUAL ARCHITECTURE REVIEW

**Checklist**:

- [ ] IO-XX has WHO/WHERE/HOW/WHAT/OTHER classification
- [ ] Standards mapping complete (RealEstateCore/IFC/LEI)
- [ ] Relationships clearly defined (correct notation)
- [ ] Business Strategy validated business concepts
- [ ] Operations reviewed WHO classification for GDPR
- [ ] No physical implementation details leaked into conceptual model

**Approvers**: Information Architect (owner), Business Strategy (business alignment)

**Next Stage**: Stage 2 (Logical to Physical Transition)

---

### Stage 2: Logical to Physical Transition

**Goal**: Bridge conceptual models to implementable technology

**Primary Disciplines**: Technology Architecture + Solution Architecture

**Supporting Disciplines**: Information Modeling (clarification), Operations (security/GDPR)

#### Activities

**2.1 Data Model Design (Technology Architecture)**

- Create DM-XXX for each IO-XX (or logical groupings)
- **MANDATORY**: Link DM-XXX to source IO-XX (traceability)
- Apply classification implications:
  - WHO → GDPR fields (consent, data subject rights, retention)
  - HOW → Time-series partitioning, archival strategy
  - WHERE → Geospatial indexing, GIS integration
  - WHAT → Versioning, lifecycle management
- Choose storage technology (PostgreSQL, MongoDB, etc.)
- Design schema (tables, indexes, relationships)
- Document in `architecture-work/[session]/DM-XXX-DataModelName.md`

**2.2 Protocol Specification (Technology Architecture)**

- Define communication protocols (PROTO-XXX)
- Specify IFC import process (PROTO-005-IFC-Import)
- Specify W3C VC issuance/validation (PROTO-002-VC-Issuance)
- Define RealEstateCore transformation (PROTO-003-REC-Transform)
- Document in `architecture-work/[session]/PROTO-XXX-ProtocolName.md`

**2.3 Service Definition (Technology Architecture)**

- Define microservices (SVC-XXX)
- Specify service boundaries and responsibilities
- Document dependencies (upstream/downstream services)
- Define technology stack (runtime, frameworks)
- Link to DM-XXX (what data models does this service use?)
- Document in `architecture-work/[session]/SVC-XXX-ServiceName.md`

**2.4 Integration Pattern Design (Solution Architecture)**

- Design end-to-end patterns (PAT-XXX)
- Document participants (SVC-XXX, DM-XXX, PROTO-XXX, IO-XX)
- Create sequence diagrams for data flows
- Define error handling and failure scenarios
- Specify security controls
- Document in `architecture-work/[session]/PAT-XXX-PatternName.md`

**2.5 API Contract Definition (Solution Architecture)**

- Design API resources based on IO-XX (business concepts)
- Create OpenAPI 3.x specifications
- Define authentication (W3C VC preferred)
- Specify GDPR compliance (right to erasure, data export)
- Document in `5-INTEGRATION-ARCHITECTURE/API-SPECIFICATIONS/`

**2.6 Technology Decision Documentation**

- For major technology choices (databases, frameworks, platforms)
- Create ADR-XXX Architecture Decision Record
- Document context, options, decision, consequences
- Review against architecture principles
- Get Business Strategy approval

#### Outputs

- DM-XXX Data Models
- PROTO-XXX Protocol Specifications
- SVC-XXX Service Definitions
- PAT-XXX Integration Patterns
- API specifications (OpenAPI)
- ADR-XXX decision records (if applicable)
- Physical architecture diagrams

#### Entry Gate - FROM STAGE 1

- IO-XX approved in Conceptual Architecture Review
- Classification complete and validated

#### Exit Gate - PHYSICAL ARCHITECTURE REVIEW

**Checklist**:

- [ ] Every DM-XXX traces to IO-XX (no orphaned data models)
- [ ] Classification implications addressed (GDPR for WHO, partitioning for HOW)
- [ ] Standards compliance documented (W3C, IFC, RealEstateCore)
- [ ] Service dependencies mapped
- [ ] Integration patterns include error handling and security
- [ ] APIs expose business concepts (IO-XX), not database structures
- [ ] Major technology decisions have ADR-XXX
- [ ] Operations reviewed security and GDPR compliance

**Approvers**: Technology Architect (DM/PROTO/SVC), Solution Architect (PAT/APIs), Operations Architect (security/GDPR), Business Strategy (ADR approval)

**Next Stage**: Stage 3 (Implementation Planning)

---

### Stage 3: Implementation Planning

**Goal**: Plan work breakdown, dependencies, and reference implementation

**Primary Disciplines**: Project Management + Technology Architecture

**Supporting Disciplines**: All (for estimation and sequencing)

#### Activities

**3.1 Work Breakdown (Project Management)**

- Create epics and features in `3-REALIZATION/backlog/work-items.yaml`
- Assign to work streams (WS1-WS7)
- Estimate effort (days)
- Identify dependencies (Feature B needs Feature A complete)
- Set priorities (🚨 Critical, 🔥 High, 🟡 Medium, 🟢 Low)
- Update PROGRESS-TRACKER.md with milestones

**3.2 Reference Implementation Planning (Technology Architecture)**

- Select subset of architecture to prove (e.g., tenant CRUD, IFC import)
- Define technology stack for reference implementation
- Plan implementation in `4-TECHNOLOGY-ARCHITECTURE/REFERENCE-IMPLEMENTATIONS/`
- Document purpose: "Prove PAT-XXX works with RealEstateCore 3.3"

**3.3 Operational Readiness Planning (Operations Architecture)**

- Define monitoring requirements (metrics, logs, traces)
- Specify security controls (encryption, access control, audit)
- Design GDPR compliance mechanisms (consent tracking, data subject requests)
- Plan disaster recovery and backup strategies
- Create operational runbooks (troubleshooting, incident response)

**3.4 Dependency Sequencing**

- Ensure IO-XX → DM-XXX → API → Implementation sequence
- Identify blocking paths (critical chain)
- Plan for parallel work where dependencies allow
- Communicate sequence to all disciplines

#### Outputs

- Work breakdown structure (work-items.yaml)
- Dependency graph
- Reference implementation plan
- Operational readiness plan
- Updated progress tracker

#### Entry Gate - FROM STAGE 2

- Physical Architecture Review passed
- All DM-XXX, PROTO-XXX, SVC-XXX, PAT-XXX approved

#### Exit Gate - IMPLEMENTATION READINESS GATE

**Checklist**:

- [ ] Work items defined with effort estimates
- [ ] Dependencies documented and sequenced
- [ ] Reference implementation scope defined
- [ ] Operational requirements specified
- [ ] Team capacity validated (can we deliver this in Phase 1?)
- [ ] Risks identified with mitigation plans

**Approvers**: Project Manager (WBS), Technology Architect (ref impl), Operations Architect (operational readiness)

**Next Stage**: Stage 4 (Reference Implementation)

---

### Stage 4: Reference Implementation

**Goal**: Prove architecture works with working code

**Primary Discipline**: Technology Architecture

**Supporting Disciplines**: Solution Architecture (integration testing), Operations (security validation)

#### Activities

**4.1 Reference Implementation Development**

- Implement subset of architecture (e.g., Tenant service + IFC importer)
- Use defined technology stack from ADR-XXX
- Follow patterns (PAT-XXX) and protocols (PROTO-XXX)
- Implement monitoring instrumentation
- Place in `4-TECHNOLOGY-ARCHITECTURE/REFERENCE-IMPLEMENTATIONS/[name]/`

**4.2 Standards Compliance Validation**

- Test IFC 4.3 import (use sample architectural models)
- Validate W3C VC issuance and verification
- Verify RealEstateCore 3.3 ontology compliance (SPARQL queries)
- Confirm GLEIF LEI integration works

**4.3 Integration Testing**

- Test end-to-end scenarios (e.g., BIM upload → RealEstateCore → API query)
- Validate error handling (malformed IFC, invalid credentials)
- Load testing (performance under scale)
- Security testing (penetration test, vulnerability scan)

**4.4 Operational Validation**

- Verify monitoring works (metrics, logs, traces)
- Test GDPR compliance (data export, erasure)
- Validate backup/restore
- Run disaster recovery drill

**4.5 Documentation**

- Code documentation (README, API docs)
- Deployment guide (how to run reference implementation)
- Test results (standards compliance, performance)
- Lessons learned (what worked, what didn't)

#### Outputs

- Working reference implementation (code)
- Test results and validation reports
- Deployment documentation
- Lessons learned document

#### Entry Gate - FROM STAGE 3

- Implementation Readiness Gate passed
- Reference implementation plan approved

#### Exit Gate - REFERENCE IMPLEMENTATION REVIEW

**Checklist**:

- [ ] Code implements patterns (PAT-XXX) correctly
- [ ] Standards compliance validated (IFC, W3C VC, RealEstateCore)
- [ ] Integration tests pass (end-to-end scenarios work)
- [ ] Security testing passed (no critical vulnerabilities)
- [ ] GDPR compliance validated (consent, erasure, export)
- [ ] Monitoring works (metrics/logs/traces functional)
- [ ] Documentation complete (deployment guide, lessons learned)
- [ ] Performance meets requirements (response times, throughput)

**Approvers**: Technology Architect (code quality), Solution Architect (integration), Operations Architect (security/operations), Business Strategy (alignment with objectives)

**Next Stage**: Stage 5 (Production Promotion - or iterate back to earlier stages based on lessons learned)

---

### Stage 5: Artifact Promotion & Documentation

**Goal**: Promote validated artifacts from working folders to permanent locations

**Primary Discipline**: Documentation & Tooling

**Supporting Disciplines**: All (artifact owners)

#### Activities

**5.1 Artifact Validation**

- Run link validation: `./tools/validate-links.sh`
- Verify artifact IDs are sequential (no gaps or duplicates)
- Check folder placement (IO-XX in 2-CONCEPTUAL-ARCHITECTURE/, etc.)
- Validate template structure followed

**5.2 Promotion from architecture-work/ to Numbered Folders**

- Move IO-XX to `2-CONCEPTUAL-ARCHITECTURE/DOMAIN-MODELS/`
- Move DM-XXX to `3-PHYSICAL-ARCHITECTURE/DATA-MODELS/`
- Move PROTO-XXX to `3-PHYSICAL-ARCHITECTURE/PROTOCOLS/`
- Move SVC-XXX to `3-PHYSICAL-ARCHITECTURE/SERVICES/`
- Move PAT-XXX to `5-INTEGRATION-ARCHITECTURE/INTEGRATION-PATTERNS/`
- Update all cross-references (links may change with folder move)

**5.3 Diagram Export**

- Export all DrawIO diagrams: `./tools/export-drawio.sh`
- Export all PlantUML diagrams: `./tools/generate-plantuml.sh`
- Verify SVG rendering quality

**5.4 Progress Tracking Update**

- Mark milestones complete in PROGRESS-TRACKER.md
- Update work-items.yaml (change status to "Done")
- Archive working session in `architecture-work/archive/[session]/`

**5.5 Confluence Synchronization (if applicable)**

- Update confluence-export.yaml if needed
- Run Confluence export: `./tools/export-to-confluence.py`
- Verify page hierarchy in Confluence

**5.6 Stakeholder Communication**

- Update executive dashboard (0-EXECUTIVE-DASHBOARD/README.md)
- Create stakeholder report if milestone complete
- Communicate completion to team

#### Outputs

- Promoted artifacts in numbered folders
- Exported diagrams (SVG)
- Updated progress tracking
- Stakeholder communication

#### Entry Gate - FROM STAGE 4

- Reference Implementation Review passed
- Lessons learned incorporated into artifacts

#### Exit Gate - ARTIFACT PUBLICATION GATE

**Checklist**:

- [ ] All links validated (no broken references)
- [ ] Artifact IDs are correct and sequential
- [ ] Artifacts in correct folder structure
- [ ] Diagrams exported to SVG
- [ ] Progress tracker updated
- [ ] Cross-references updated after folder moves
- [ ] Stakeholders notified

**Approvers**: Documentation & Tooling (validation), Business Strategy (stakeholder communication)

**Outcome**: Architecture artifacts are now **official** and ready for production use

---

## Iteration and Feedback Loops

Architecture development is **not strictly linear**. Common feedback loops:

### Loop 1: Physical Design → Conceptual Refinement

**Scenario**: Technology Architects find IO-XX is too abstract/ambiguous to implement

**Loop**: Stage 2 → Stage 1

- Technology Architects request clarification from Information Architects
- Information Architects refine IO-XX attributes or relationships
- Re-validate with Business Strategy
- Resume DM-XXX design

---

### Loop 2: Reference Implementation → Physical Architecture

**Scenario**: Reference implementation reveals protocol (PROTO-XXX) is impractical

**Loop**: Stage 4 → Stage 2

- Technology Architects revise PROTO-XXX based on implementation lessons
- Update affected PAT-XXX (Solution Architecture)
- Re-review Physical Architecture Review gate
- Rebuild reference implementation

---

### Loop 3: Operations Review → Conceptual Architecture

**Scenario**: Operations Architects identify GDPR show-stopper in IO-XX design

**Loop**: Stage 2 → Stage 1

- Operations Architects document GDPR issue
- Information Architects redesign IO-XX (e.g., separate PII into different IO)
- Re-validate conceptual model
- Technology Architects update DM-XXX to match

---

## Cross-Cutting Activities (All Stages)

### Architecture Decision Records (ADR)

For **significant decisions** affecting multiple disciplines or architecture layers, create an Architecture Decision Record (ADR).

**See**: [ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md) for complete ADR process including:
- ADR layering by architecture level (ADR-000-099 Enterprise, ADR-100-199 Conceptual, etc.)
- Principle-driven decision process (every ADR must reference principles)
- Principle gap process (what to do when no governing principle exists)
- ADR template and examples
- Governance approval process

**Quick Reference**:
- **Trigger**: Any significant decision affecting multiple disciplines or violating conventions
- **Principle-First**: Search [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) before drafting ADR
- **Gate**: Major decisions require ADR approval before proceeding
- **Storage**: Draft in `architecture-work/[session]/decisions/`, approved in `5-PATTERNS-AND-DECISIONS/decisions/`

---

### Diagram Creation

- **Responsibility**: All disciplines create diagrams for their artifacts
- **Tools**: DrawIO (stakeholder diagrams), PlantUML (technical diagrams)
- **Support**: Documentation & Tooling assists with complex diagrams
- **Process**:
  1. Create source file (.drawio or .puml)
  2. Place in `diagrams/src/[layer]/`
  3. Run export script (automated SVG generation)
  4. Reference in markdown: `![Diagram](images/diagram.drawio.svg)`

---

### Progress Tracking

- **Responsibility**: Project Management maintains, all disciplines update
- **Daily**: Team members update work-items.yaml status
- **Weekly**: Project Manager updates PROGRESS-TRACKER.md
- **Monthly**: Business Strategy creates stakeholder report

---

### Collaboration

- **Scheduled**: Weekly EA team sync (all disciplines)
- **Ad-hoc**: Collaboration triggers per discipline (see agent instructions)
- **Decision-making**: ADR process for significant choices

---

## Phase 1 Workflow Specifics

**Phase 1 Focus**: Fast2 replacement (tenants, contracts, work orders, building info, BIM integration)

### Priority Sequencing

**Sprint 1-2 (Weeks 1-4)**: Foundation

- Stage 1: Tenant domain (IO-01 through IO-10)
- Stage 1: Contract domain (IO-11 through IO-20)
- Gate: Conceptual Architecture Review

**Sprint 3-4 (Weeks 5-8)**: Physical Architecture

- Stage 2: Tenant data models (DM-XXX)
- Stage 2: Contract data models (DM-XXX)
- Stage 2: IFC import protocol (PROTO-005)
- Gate: Physical Architecture Review

**Sprint 5-8 (Weeks 9-16)**: Integration & Services

- Stage 2: Service definitions (SVC-XXX)
- Stage 2: Integration patterns (PAT-XXX)
- Stage 3: Work breakdown and planning
- Gate: Implementation Readiness Gate

**Sprint 9-16 (Weeks 17-32)**: Reference Implementation

- Stage 4: Tenant service reference implementation
- Stage 4: IFC importer reference implementation
- Stage 4: Standards compliance validation
- Gate: Reference Implementation Review

**Sprint 17-18 (Weeks 33-36)**: Promotion & Handoff

- Stage 5: Artifact promotion
- Stage 5: Documentation finalization
- Gate: Artifact Publication Gate

---

## Governance and Decision Making

For **governance structures**, **decision authority**, and **escalation paths**, see:

**[ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md)** - Complete governance framework including:
- Governance bodies aligned to architecture layers (Executive Board, Information Council, etc.)
- Decision authority matrix (who approves what decisions)
- Escalation paths for conflicts (lateral, vertical, principle conflicts)
- Meeting cadences and responsibilities

**Quick Reference**: 
- **Enterprise decisions** (standards, platform) → Executive Architecture Board (monthly)
- **Conceptual decisions** (IO-XX, classification) → Information Architecture Council (bi-weekly)
- **Logical decisions** (APIs, patterns) → Integration Architecture Review (bi-weekly)
- **Physical decisions** (databases, services) → Technology Architecture Review (weekly)
- **Operational decisions** (security, GDPR) → Operations Review Board (weekly)

---

## Success Metrics

**Process Health**:

- ✅ <10% of artifacts rejected at exit gates (indicates good collaboration)
- ✅ <2 week avg time from Stage 1 → Stage 2 (fast conceptual-to-physical flow)
- ✅ 100% of DM-XXX trace to IO-XX (traceability maintained)
- ✅ Zero critical security findings in reference implementations

**Outcome Quality**:

- ✅ 100% standards compliance (IFC, W3C VC, RealEstateCore validated)
- ✅ Zero GDPR violations in deployed architecture
- ✅ <5% rework rate (artifacts don't bounce back through stages repeatedly)

---

## Getting Started with This Workflow

### For New Architecture Initiatives

1. **Start at Stage 0**: Document business need with Business Strategy
2. **Identify disciplines**: Who needs to be involved? (Reference EA-TEAMS.md)
3. **Create working session**: `architecture-work/[YYYY-MM-DD-initiative-name]/`
4. **Follow stages**: Progress through lifecycle, passing gates
5. **Track progress**: Update work-items.yaml and PROGRESS-TRACKER.md
6. **Iterate**: Use feedback loops when needed
7. **Promote**: Move to permanent folders when validated

### For AI Agents

When assigned architecture work:

1. **Identify current stage**: Is this conceptual design (Stage 1) or implementation (Stage 4)?
2. **Load discipline instructions**: Read appropriate `.github/agents/[discipline].md`
3. **Check entry gate**: Are prerequisites met?
4. **Execute activities**: Follow stage-specific activities
5. **Validate exit criteria**: Can we pass the gate?
6. **Escalate blockers**: Use collaboration triggers to involve other disciplines

---

## Key Resources

- **Team Organization**: [EA-TEAMS.md](EA-TEAMS.md) - Discipline definitions, boundaries, collaboration patterns
- **Architecture Principles**: [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) - Principle hierarchy (AP-01 to AP-50)
- **Governance & ADRs**: [ARCHITECTURE-GOVERNANCE.md](ARCHITECTURE-GOVERNANCE.md) - Governance bodies, decision authority, ADR framework
- **Information Methodology**: [../INFORMATION-MODELLING-FRAMEWORK.md](../INFORMATION-MODELLING-FRAMEWORK.md) - IRM and classification
- **Artifact Governance**: [../ARTIFACT-ID-SCHEME.md](../ARTIFACT-ID-SCHEME.md) - Naming conventions
- **Tooling**: [../../tools/TOOLING-GUIDE.md](../../tools/TOOLING-GUIDE.md) - Diagram creation, exports
- **Agent Instructions**: [../../.github/agents/](../../.github/agents/) - Discipline-specific guidance

---

**Document Control**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-26 | EA Leadership | Initial architecture workflow definition |
| 2.0.0 | 2026-02-26 | EA Leadership | Refactored into 4-cornerstone model: extracted principles and governance to separate documents |

