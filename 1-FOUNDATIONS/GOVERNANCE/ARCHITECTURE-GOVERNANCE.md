# Architecture Governance

**Version**: 1.0.0  
**Date**: 2026-02-26  
**Status**: 🟢 Active  
**Purpose**: Define governance structures, decision processes, and ADR framework for RECON architecture

---

## Overview

Architecture Governance defines **who decides what** and **how decisions are made** in RECON. This document establishes:

1. **Governance Bodies**: Councils/boards aligned to architecture layers
2. **Decision Authority**: Which bodies approve which decisions
3. **ADR Process**: How Architecture Decision Records are created and approved
4. **Escalation Paths**: How to resolve conflicts between governance bodies

**Foundation**: All decisions must be **principle-driven**. See [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) for the principle hierarchy that guides decision-making.

---

## Governance Structure

### Governance Bodies Aligned to Architecture Layers

Each architecture layer has a dedicated governance body responsible for principles, decisions, and artifact approval at that layer.

| Architecture Layer | Governance Body | Scope | Meeting Cadence | Membership |
|--------------------|-----------------|-------|------------------|------------|
| **Enterprise** | Executive Architecture Board | Strategic principles (AP-01 to AP-10), Enterprise ADRs (ADR-000-099) | Monthly | Business Strategy Lead, EA Leadership, Executive Sponsor |
| **Conceptual** | Information Architecture Council | Conceptual principles (AP-11 to AP-20), Conceptual ADRs (ADR-100-199), IO/OG approvals | Bi-weekly | Information Architect (chair), Business Strategy, Domain Experts |
| **Logical** | Integration Architecture Review | Logical principles (AP-21 to AP-30), Logical ADRs (ADR-200-299), PAT-XXX approvals | Bi-weekly | Solution Architect (chair), Technology Architect, Business Strategy |
| **Physical** | Technology Architecture Review | Physical principles (AP-31 to AP-40), Physical ADRs (ADR-300-399), DM/PROTO/SVC approvals | Weekly | Technology Architect (chair), Operations Architect, Solution Architect |
| **Operational** | Operations Review Board | Operational principles (AP-41 to AP-50), Operational ADRs (ADR-400-499), Security/GDPR sign-offs | Weekly | Operations Architect (chair), Security Lead, Compliance Officer |

### Governance Body Responsibilities

#### Executive Architecture Board (Enterprise Layer)

**Chair**: Business Strategy Lead  
**Purpose**: Strategic direction, enterprise-wide decisions

**Responsibilities**:
- Approve/update Enterprise principles (AP-01 to AP-10)
- Approve Enterprise ADRs (standards selection, cloud platform, program scope)
- Resolve conflicts between lower-level governance bodies
- Final arbiter on principle conflicts
- Annual review of all architecture principles

**Decision Examples**:
- ADR-003: Select RealEstateCore 3.3 as semantic foundation
- ADR-008: Choose Azure as cloud platform
- ADR-015: Update AP-01 to allow managed open source services

---

#### Information Architecture Council (Conceptual Layer)

**Chair**: Information Modeling Lead  
**Purpose**: Domain modeling, conceptual integrity, classification

**Responsibilities**:
- Approve/update Conceptual principles (AP-11 to AP-20)
- Approve IO-XX and OG-XX definitions
- Approve Conceptual ADRs (classification changes, domain expansions)
- Review WHO classification for GDPR implications (with Operations)
- Ensure standards mapping (RealEstateCore, IFC, GLEIF)

**Decision Examples**:
- Approve IO-01-Tenant with WHO classification
- ADR-105: Extend classification to include SENSITIVITY dimension
- ADR-112: Add OG-05-EnergyManagement domain to Phase 1 scope

---

#### Integration Architecture Review (Logical Layer)

**Chair**: Solution Architect  
**Purpose**: Integration patterns, API design, service boundaries

**Responsibilities**:
- Approve/update Logical principles (AP-21 to AP-30)
- Approve PAT-XXX integration patterns
- Review API specifications (OpenAPI contracts)
- Approve Logical ADRs (API versioning, event schemas)
- Ensure semantic interoperability (APIs expose IO-XX concepts)

**Decision Examples**:
- Approve PAT-003: BIM Import to Operational Twin
- ADR-208: Adopt CloudEvents specification for event formatting
- Review Tenant API OpenAPI spec for IO-01 alignment

---

#### Technology Architecture Review (Physical Layer)

**Chair**: Technology Architect  
**Purpose**: Technology stack, data models, protocols, services

**Responsibilities**:
- Approve/update Physical principles (AP-31 to AP-40)
- Approve DM-XXX, PROTO-XXX, SVC-XXX specifications
- Approve Physical ADRs (database selection, protocol implementations)
- Ensure IO-XX → DM-XXX traceability
- Review technology stack for open source compliance

**Decision Examples**:
- Approve DM-101-TenantDataModel with IO-01 traceability
- ADR-325: Select PostgreSQL for tenant data (with JSONB for flexible attributes)
- Approve PROTO-005-IFC-Import using ifcopenshell library

---

#### Operations Review Board (Operational Layer)

**Chair**: Operations Architect  
**Purpose**: Security, monitoring, GDPR, operational readiness

**Responsibilities**:
- Approve/update Operational principles (AP-41 to AP-50)
- Approve Operational ADRs (security policies, GDPR processes)
- Review security controls and threat models
- Validate GDPR compliance (consent, retention, data subject rights)
- Approve monitoring and operational readiness plans

**Decision Examples**:
- ADR-403: Implement WHO data encryption at rest
- ADR-428: Adopt OpenTelemetry for distributed tracing
- Approve operational runbooks for tenant service

---

## Decision Authority Matrix

This matrix defines **who approves what** decisions, whether an ADR is required, and which principles govern the decision.

| Decision Type | Layer | Authority | ADR Required? | Principle Referenced |
|---------------|-------|-----------|---------------|----------------------|
| **Architecture Principle** (new/update) | Enterprise | Executive Architecture Board | Yes (ADR documenting principle change) | N/A (this creates the principle) |
| **Standards Selection** (W3C, IFC, RealEstateCore) | Enterprise | Business Strategy + Technology Architecture | Yes (ADR-000-099) | AP-01 (Open Standards First) |
| **Phase 1 Scope Changes** | Enterprise | Business Strategy + Executive Leadership | Yes (ADR-000-099) | Program Charter principles |
| **Cloud Platform** (Azure, AWS, GCP) | Enterprise | Technology Architecture + Operations | Yes (ADR-000-099) | AP-05 (Cloud-Native Foundation) |
| **Information Model** (IO-XX, OG-XX) | Conceptual | Information Modeling + Business Strategy | No (unless controversial or new domain) | AP-11, AP-13, AP-14 |
| **Classification System Change** | Conceptual | Information Architecture Council | Yes (ADR-100-199) | AP-13 (Classification Mandatory) |
| **Domain Boundary Change** (new OG-XX) | Conceptual | Information Architecture Council | Yes (ADR-100-199) | AP-12 (Semantic Integration Hub) |
| **Integration Pattern** (PAT-XXX new type) | Logical | Solution Architecture + Technology Architecture | Yes (ADR-200-299) | AP-21, AP-22, AP-23 |
| **API Versioning Strategy** | Logical | Integration Architecture Review | Yes (ADR-200-299) | AP-21 (API-First Design) |
| **Event Schema Standard** | Logical | Integration Architecture Review | Yes (ADR-200-299) | AP-23 (Event-Driven for Async) |
| **Technology Stack** (database, runtime) | Physical | Technology Architecture + Operations | Yes (ADR-300-399) | AP-31, AP-32, AP-33 |
| **Data Model** (DM-XXX affects multiple domains) | Physical | Technology Architecture Review | Yes (ADR-300-399) | AP-34 (Traceability Mandatory) |
| **Protocol Implementation** (PROTO-XXX) | Physical | Technology Architecture | No (unless deviates from standard) | AP-32 (Standards-Compliant Libraries) |
| **Service Decomposition** (SVC-XXX boundaries) | Physical | Technology Architecture Review | Yes (if controversial) | AP-21 (service boundaries align with IO domains) |
| **GDPR Retention Policy** | Operational | Operations Review Board | Yes (ADR-400-499) | AP-43 (GDPR Classification-Driven) |
| **Security Controls** | Operational | Operations Architecture + Technology Architecture | Yes (ADR-400-499) | AP-41, AP-44 |
| **Monitoring Strategy** | Operational | Operations Review Board | Yes (ADR-400-499) | AP-42 (Observability from Start) |
| **Disaster Recovery Plan** | Operational | Operations Review Board | Yes (ADR-400-499) | AP-05 (Cloud-Native Foundation) |
| **Artifact Promotion** (to permanent folders) | Process | Artifact owner + Documentation Team | No | Documentation standards |

---

## Architecture Decision Records (ADR) Framework

### ADR Purpose

Architecture Decision Records document **significant decisions** that affect the architecture. ADRs provide:

- **Context**: What situation led to this decision?
- **Options**: What alternatives were considered?
- **Decision**: What was chosen and why?
- **Consequences**: What are the positive/negative impacts?
- **Traceability**: Which principles governed this decision?

**Principle**: Every ADR must reference at least one architecture principle. If no principle exists to govern the decision, this is a **principle gap** requiring principle creation first.

---

### ADR Layering by Architecture Level

ADRs are organized by **architecture layer**, matching governance bodies and principle layers:

| ADR Range | Layer | Governance Body | Examples | Principle References |
|-----------|-------|-----------------|----------|---------------------|
| **ADR-000-099** | Enterprise | Executive Architecture Board | Standards selection, cloud platform, program scope | AP-01 to AP-10 |
| **ADR-100-199** | Conceptual | Information Architecture Council | Classification changes, domain model expansions | AP-11 to AP-20 |
| **ADR-200-299** | Logical | Integration Architecture Review | API versioning, integration patterns, event schemas | AP-21 to AP-30 |
| **ADR-300-399** | Physical | Technology Architecture Review | Protocol selection, data model formats, technology stack | AP-31 to AP-40 |
| **ADR-400-499** | Operational | Operations Review Board | Security policies, GDPR processes, monitoring strategy | AP-41 to AP-50 |

**Storage**:
- **Draft phase**: `architecture-work/[YYYY-MM-DD-session]/decisions/ADR-XXX-title.md`
- **Approved**: `5-PATTERNS-AND-DECISIONS/decisions/ADR-XXX-title.md`

---

### Principle-Driven ADR Process

#### Step 1: Identify Decision Point

A discipline encounters a significant architectural choice requiring formal decision.

**Examples**:
- Technology team needs to choose database (PostgreSQL vs MongoDB vs Azure Cosmos)
- Information team needs to decide classification dimensions
- Operations team needs to select monitoring platform

---

#### Step 2: Search Existing Principles

**Before drafting ADR**, check if principles govern this decision:

1. Review [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) for relevant principles
2. Search by keyword (e.g., "standards", "open source", "GDPR")
3. Check principle layer matching decision scope (Enterprise? Physical?)

**If YES - Principle exists**:
- Proceed to Step 3 (Draft ADR)
- Reference principle(s) in ADR

**If NO - No governing principle**:
- **FLAG PRINCIPLE GAP** → Follow Principle Gap Process (see below)
- Create principle first, then resume ADR

---

#### Step 3: Draft ADR-XXX

Create ADR using template (see ADR Template section below).

**Key elements**:
- **Context**: What decision needs to be made? What's the background?
- **Options**: What alternatives were considered? (minimum 2 options)
- **Analysis**: Pros/cons, trade-offs, risks for each option
- **Decision**: What was chosen and why?
- **Principle References**: Which AP-XX principles govern this decision? (MANDATORY)
- **Consequences**: Positive and negative impacts
- **Status**: Proposed, Accepted, Deprecated, Superseded

---

#### Step 4: Review with Affected Disciplines

Share draft ADR for feedback:

- **Cross-functional review**: If decision affects multiple disciplines, get input from all
- **Technical review**: Does the analysis make sense? Are options complete?
- **Principle alignment**: Does decision comply with referenced principles?

**Example**: ADR-325 (database selection) reviewed by:
- Technology Architecture (owner)
- Operations Architecture (operational implications)
- Information Modeling (does database support IO-XX requirements?)
- Solution Architecture (API implications)

---

#### Step 5: Governance Approval

Submit ADR to appropriate governance body based on ADR layer:

- **ADR-000-099** → Executive Architecture Board
- **ADR-100-199** → Information Architecture Council
- **ADR-200-299** → Integration Architecture Review
- **ADR-300-399** → Technology Architecture Review
- **ADR-400-499** → Operations Review Board

**Governance body reviews**:
- ✅ Are principles correctly referenced?
- ✅ Is analysis thorough and objective?
- ✅ Are consequences understood?
- ✅ Does decision align with architecture direction?

**Outcomes**:
- **Approved**: ADR status → "Accepted", move to permanent folder
- **Rejected**: Document reasons, revise or propose alternative
- **Deferred**: More analysis needed, return to Step 3

---

#### Step 6: Document in Repository

**Draft phase**: `architecture-work/[session]/decisions/ADR-XXX-title.md`

**After approval**:
1. Update ADR status to "Accepted"
2. Add approval date and governance body
3. Move to `5-PATTERNS-AND-DECISIONS/decisions/ADR-XXX-title.md`
4. Update decision catalog (if exists)
5. Communicate to all disciplines

---

### Principle Gap Process

**Scenario**: Drafting ADR and no governing principle exists.

**Process**:

1. **Pause ADR**: Mark ADR as "Blocked - Principle Gap"
2. **Draft Principle Proposal**: Create AP-XX proposal (see [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md#creating-new-principles)) with:
   - **Principle Statement**: Clear, actionable principle
   - **Rationale**: Why this principle is needed
   - **Implications**: How it affects current/future architecture
   - **Layer**: Enterprise/Conceptual/Logical/Physical/Operational
   - **Parent Principles**: Which higher-level principles does this derive from?
3. **Submit to Governance**: 
   - Enterprise principles → Executive Architecture Board
   - Other layers → relevant council (Information, Integration, Technology, Operations)
4. **Principle Review**: Governance body evaluates:
   - Is principle needed or does existing principle cover this?
   - Is principle well-formed (clear, actionable)?
   - Does principle align with higher-layer principles?
5. **Outcome**:
   - **Approved**: Assign AP-XX ID, document principle, resume ADR
   - **Rejected**: Use existing principle or revise proposal
6. **Resume ADR**: Once principle approved, reference it in ADR and continue

**Example**: Technology team drafting ADR-325 (database selection) discovers no principle governs data storage technology choice
- **Gap Identified**: No principle for database/technology stack selection
- **Principle Created**: AP-31 "Open Source Preference"
- **Governance**: Technology Architecture Review approves AP-31
- **ADR Resumed**: ADR-325 now references AP-31

---

### ADR Template

```markdown
# ADR-XXX: Decision Title

**Status**: Proposed | Accepted | Deprecated | Superseded by ADR-YYY  
**Date**: YYYY-MM-DD  
**Layer**: Enterprise | Conceptual | Logical | Physical | Operational  
**Governance Body**: [Which council/board approved this]  
**Authors**: [Discipline team(s) involved]

---

## Context

**What decision needs to be made?**

[Describe the situation, problem, or requirement that requires a decision]

**Why is this decision significant?**

[Explain why this requires an ADR - what's the impact/scope]

---

## Options Considered

### Option 1: [Name]

**Description**: [Explain this option]

**Pros**:
- [Positive aspect 1]
- [Positive aspect 2]

**Cons**:
- [Negative aspect 1]
- [Negative aspect 2]

**Principle Alignment**:
- ✅ AP-XX: [How this option aligns with principle]
- ❌ AP-YY: [How this option conflicts with principle]

---

### Option 2: [Name]

[Same structure as Option 1]

---

### Option 3: [Name]

[Same structure - include at least 2 options, preferably 3+]

---

## Analysis

**Comparison**:

| Criteria | Option 1 | Option 2 | Option 3 |
|----------|----------|----------|----------|
| Cost | Low | Medium | High |
| Complexity | Simple | Moderate | Complex |
| Performance | Fast | Moderate | Slow |
| Standards Compliance | Full | Partial | None |

**Trade-offs**:

[Discuss key trade-offs between options]

**Risks**:

[Identify risks with each option]

---

## Decision

**Chosen Option**: Option X - [Name]

**Rationale**:

[Explain why this option was chosen over alternatives. Be specific about which factors were decisive.]

---

## Principle References

**Governing Principles** (these principles guided this decision):

- **AP-XX: [Principle Name]** - [How this principle influenced the decision]
- **AP-YY: [Principle Name]** - [How this principle influenced the decision]

**Exceptions** (if applicable):

- **AP-ZZ: [Principle Name]** - [Why exception was needed, how it's justified, when revisit]

---

## Consequences

**Positive**:

- ✅ [Benefit 1]
- ✅ [Benefit 2]

**Negative**:

- ⚠️ [Drawback 1 - how we'll mitigate]
- ⚠️ [Drawback 2 - how we'll mitigate]

**Affected Artifacts**:

- [List IO-XX, DM-XXX, SVC-XXX, etc. that are impacted by this decision]

---

## Implementation

**Action Items**:

1. [Task 1]
2. [Task 2]

**Timeline**: [Expected implementation timeframe]

**Responsible**: [Which discipline/team implements]

---

## Approval

**Reviewed by**:
- [ ] [Discipline 1]
- [ ] [Discipline 2]

**Approved by**: [Governance Body Name]  
**Approval Date**: YYYY-MM-DD

---

## Revision History

| Date | Version | Changes | Author |
|------|---------|---------|--------|
| YYYY-MM-DD | 1.0 | Initial version | [Name] |
```

---

### Example ADR: Database Selection

```markdown
# ADR-325: Select PostgreSQL for Tenant Data Storage

**Status**: Accepted  
**Date**: 2025-01-20  
**Layer**: Physical  
**Governance Body**: Technology Architecture Review  
**Authors**: Technology Architecture, Operations Architecture

---

## Context

**What decision needs to be made?**

Need to select database technology for storing tenant data (IO-01-Tenant) including personal information, lease relationships, and flexible attributes.

**Why is this decision significant?**

Database choice affects performance, GDPR compliance, operational complexity, and vendor lock-in risk. This is the first major data store decision for RECON.

---

## Options Considered

### Option 1: PostgreSQL (Open Source)

**Description**: Use PostgreSQL with JSONB for flexible tenant attributes

**Pros**:
- Open source (no licensing costs)
- JSONB supports flexible attribute model
- Rich ecosystem (pgvector for future AI features)
- Azure PostgreSQL (managed service available)

**Cons**:
- Requires schema design expertise
- JSONB query performance needs tuning

**Principle Alignment**:
- ✅ AP-31: Open Source Preference - PostgreSQL is open source
- ✅ AP-05: Cloud-Native Foundation - Azure PostgreSQL available

---

### Option 2: MongoDB (Document Store)

**Description**: Use MongoDB for flexible schema

**Pros**:
- Native document model fits flexible attributes
- Horizontal scaling built-in

**Cons**:
- Licensing complexity (SSPL)
- Less mature GDPR tooling

**Principle Alignment**:
- ⚠️ AP-31: Open Source Preference - SSPL licensing concerns
- ✅ AP-05: Cloud-Native Foundation - Azure Cosmos DB for MongoDB available

---

### Option 3: Azure Cosmos DB (Proprietary)

**Description**: Use Azure Cosmos DB multi-model database

**Pros**:
- Fully managed
- Global distribution

**Cons**:
- Proprietary (vendor lock-in)
- High cost at scale

**Principle Alignment**:
- ❌ AP-01: Open Standards First - Proprietary API
- ✅ AP-05: Cloud-Native Foundation - Native Azure service

---

## Analysis

**Comparison**:

| Criteria | PostgreSQL | MongoDB | Cosmos DB |
|----------|------------|---------|-----------|
| Cost | Low | Medium | High |
| Standards Compliance | High | Medium | Low |
| GDPR Tooling | Mature | Limited | Moderate |
| Vendor Lock-in | None | Low | High |

**Trade-offs**:

PostgreSQL requires more SQL expertise but provides best long-term flexibility and cost. MongoDB offers easier document model but licensing uncertainty. Cosmos DB maximizes convenience but violates open standards principle.

---

## Decision

**Chosen Option**: Option 1 - PostgreSQL with JSONB

**Rationale**:

- Aligns with AP-31 (Open Source Preference) and AP-01 (Open Standards First)
- JSONB provides needed flexibility for tenant attributes
- Azure PostgreSQL provides managed service (cloud-native)
- Strong GDPR ecosystem (consent tracking, audit logs)
- pg_dump provides vendor-independent backup

---

## Principle References

**Governing Principles**:

- **AP-31: Open Source Preference** - PostgreSQL is fully open source with no licensing restrictions
- **AP-01: Open Standards First** - PostgreSQL uses standard SQL, data export without vendor tools
- **AP-05: Cloud-Native Foundation** - Azure PostgreSQL provides managed, scalable service
- **AP-43: GDPR Classification-Driven** - PostgreSQL ecosystem has mature GDPR compliance tools

**Exceptions**: None

---

## Consequences

**Positive**:

- ✅ No vendor lock-in - can migrate to any PostgreSQL provider
- ✅ Azure PostgreSQL managed service reduces operational burden
- ✅ JSONB enables flexible tenant attributes without schema migrations
- ✅ pg_dump provides backup/restore independent of vendor

**Negative**:

- ⚠️ Team needs PostgreSQL expertise (mitigation: training budget allocated)
- ⚠️ JSONB queries require indexing strategy (mitigation: performance testing in Stage 4)

**Affected Artifacts**:

- DM-101-TenantDataModel: Uses PostgreSQL JSONB for attributes
- SVC-201-TenantService: Uses PostgreSQL client libraries
- PROTO-015-Data-Export: Leverages pg_dump for GDPR export

---

## Implementation

**Action Items**:

1. Create Azure PostgreSQL instance (Development environment)
2. Design DM-101 schema with JSONB attribute column
3. Implement GDPR audit logging (PostgreSQL triggers)
4. Performance test JSONB queries with realistic data volume

**Timeline**: 2 weeks (Sprint 4)

**Responsible**: Technology Architecture

---

## Approval

**Reviewed by**:
- [x] Technology Architecture
- [x] Operations Architecture
- [x] Information Modeling

**Approved by**: Technology Architecture Review  
**Approval Date**: 2025-01-20

---

## Revision History

| Date | Version | Changes | Author |
|------|---------|---------|--------|
| 2025-01-20 | 1.0 | Initial version | Technology Team |
```

---

## Escalation Paths

### When Governance Bodies Disagree

Conflicts between governance bodies are resolved through structured escalation:

#### 1. Lateral Conflict (Same Architecture Layer)

**Scenario**: Two disciplines within same governance body disagree (e.g., Technology and Operations both on Physical layer disagree on database choice)

**Resolution**:

1. **Document Disagreement**: Both parties document positions with principle references
2. **Governance Body Decision**: Chair of governance body facilitates consensus
3. **If No Consensus**: Escalate to Executive Architecture Board
4. **Executive Board Decision**: Considers which position better aligns with Enterprise principles
5. **Document in ADR**: Capture disagreement and resolution rationale

**Example**: Technology wants PostgreSQL, Operations wants SQL Server for familiarity
- Both draft arguments with principle references
- Technology Architecture Review (chair) facilitates discussion
- Technology position stronger (AP-31 Open Source Preference)
- Decision: PostgreSQL, with training budget for Operations team

---

#### 2. Vertical Conflict (Cross-Layer)

**Scenario**: Decision at lower layer conflicts with higher layer principle (e.g., Physical layer decision violates Enterprise principle)

**Resolution Process**:

1. **Check Principle Hierarchy**: Higher layer principle **generally wins**
   - Enterprise > Conceptual > Logical > Physical > Operational
2. **Justify Exception**: Lower layer can request exception with compelling rationale
3. **Draft ADR with Exception**: Document why higher principle cannot be satisfied
4. **Submit to Higher Governance Body**: Exception requires approval from layer owning principle
5. **Decision**:
   - **Approved**: Exception documented with revisit requirement (6-12 months)
   - **Rejected**: Must comply with higher principle

**Example**: Technology Architecture (Physical) wants proprietary monitoring tool, violates AP-01 (Enterprise: Open Standards First)
- Technology drafts ADR-428 requesting exception: "No open source tool meets observability requirements"
- Escalates to Executive Architecture Board
- Executive Board: "Exception denied - invest in Prometheus + Grafana + Loki configuration"
- Technology complies with Enterprise principle

---

#### 3. Principle Conflict

**Scenario**: Two principles at same or different layers conflict (e.g., AP-01 Open Standards vs AP-42 Observability - open source tool lacking features)

**Resolution Process**:

1. **Document Conflict**: Which principles conflict and in what context?
2. **Analyze Precedence**:
   - Is one principle higher in hierarchy? (Enterprise > Conceptual > ...)
   - Higher principle generally takes precedence
3. **Check for Balance**: Can both principles be partially satisfied?
   - E.g., Open source with commercial support subscription
4. **Escalate to Executive Architecture Board**: If precedence unclear
5. **Executive Board Decision**:
   - Clarify which principle takes precedence in this context
   - Update principle documentation if needed
   - Consider if new principle needed to guide future conflicts
6. **Document in ADR**: Capture conflict resolution for future reference

**Example**: AP-01 (Open Standards) conflicts with AP-42 (Observability) - Datadog has features Prometheus lacks
- Conflict documented: Open Standards vs Complete Observability
- Analysis: AP-01 (Enterprise) higher than AP-42 (Operational)
- Balance explored: Can Prometheus + Grafana + Loki provide 90% of Datadog features?
- Decision: Invest in open source stack configuration, compromise on some advanced features
- ADR-428: Documents decision, principle precedence

---

#### 4. Stakeholder Escalation

**Scenario**: Technical decision has business implications requiring executive input (e.g., cost, timeline, risk)

**Resolution Process**:

1. **Identify Stakeholder Impact**: Does decision affect budget, timeline, or strategic goals?
2. **Prepare Executive Summary**: Non-technical explanation of decision, options, impact
3. **Business Strategy Involvement**: Business Strategy prepares stakeholder communication
4. **Executive Sponsor Review**: Present to executive sponsor for input/approval
5. **Document Decision**: ADR captures executive input and rationale

**Example**: ADR-325 (database) rejected proprietary Cosmos DB, but Operations argues it's needed for go-live deadline
- Stakeholder impact: 2-month delay if PostgreSQL chosen (team training required)
- Executive summary prepared: Options, cost, timeline, risk
- Executive sponsor decision: "Accept 2-month delay, principle compliance more important"
- ADR-325: Updated with executive decision and rationale

---

## ADR Lifecycle Management

### ADR States

| Status | Meaning | Next Steps |
|--------|---------|------------|
| **Proposed** | Draft ADR under review | Review with disciplines, gather feedback |
| **Accepted** | Approved by governance body | Implement decision, move to permanent folder |
| **Deprecated** | Decision no longer valid (context changed) | Create new ADR superseding this one |
| **Superseded** | Replaced by newer ADR | Link to superseding ADR (e.g., "Superseded by ADR-YYY") |

---

### When to Update or Supersede ADR

**Update Existing ADR** (minor changes):
- Clarify wording without changing decision
- Add consequences discovered during implementation
- Update status (Proposed → Accepted)
- Add revision history entry

**Create Superseding ADR** (major changes):
- Decision no longer valid (technology obsolete, requirements changed)
- Major reversal of decision (switching from PostgreSQL to MongoDB)
- Context fundamentally different
- Mark original ADR as "Superseded by ADR-YYY"

**Example**: ADR-325 chose PostgreSQL
- **Minor update**: Add note about JSONB indexing strategy discovered in Stage 4
- **Superseding ADR**: ADR-425 switches to MongoDB after 2 years (workload changed to require horizontal scaling)

---

### ADR Review Cadence

**Quarterly**: Executive Architecture Board reviews all Enterprise ADRs (ADR-000-099)
- Are decisions still valid?
- Should any be revisited?
- Are exceptions still justified?

**Annually**: Review all ADRs for obsolescence
- Mark deprecated ADRs
- Identify candidates for superseding

---

## Governance Best Practices

### 1. Principle-First Mindset

**Practice**: Before making decision, search principles  
**Benefit**: Consistent decisions aligned with architecture direction  
**Example**: "Should we use vendor SDK?" → Check AP-32 "Standards-Compliant Libraries" → Decision: No, use standard library

---

### 2. Document Disagreements

**Practice**: When team disagrees, document all positions with principle references  
**Benefit**: Transparent decision-making, learning for future  
**Example**: Database debate documented in ADR-325 with pros/cons for each option

---

### 3. Time-Box Exception Approvals

**Practice**: Exceptions require revisit date (6-12 months)  
**Benefit**: Prevents "temporary" workarounds becoming permanent  
**Example**: SQL Server exception approved for 12 months, must re-evaluate PostgreSQL option

---

### 4. Communicate Decisions Broadly

**Practice**: ADR approval triggers communication to all disciplines  
**Benefit**: Prevents duplicate discussions, ensures awareness  
**Example**: ADR-325 (database) communicated to all teams via EA sync meeting

---

### 5. Lightweight for Low-Impact Decisions

**Practice**: Not everything needs ADR - use judgment  
**Benefit**: Focus governance on significant decisions  
**Example**: IO-XX approval doesn't need ADR unless controversial (e.g., new domain, classification change)

---

## Key Resources

- **Principles**: [ARCHITECTURE-PRINCIPLES.md](ARCHITECTURE-PRINCIPLES.md) - Principle hierarchy guiding decisions
- **Workflow**: [ARCHITECTURE-WORKFLOW.md](ARCHITECTURE-WORKFLOW.md) - When decisions are made in lifecycle
- **Team Structure**: [EA-TEAMS.md](EA-TEAMS.md) - Discipline membership in governance bodies
- **Decision Records**: [../../5-PATTERNS-AND-DECISIONS/decisions/](../../5-PATTERNS-AND-DECISIONS/decisions/) - Approved ADRs

---

**Document Control**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-02-26 | EA Leadership | Initial architecture governance definition |
