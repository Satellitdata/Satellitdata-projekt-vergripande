# Architecture Working Folder

**Purpose**: Temporary workspace for exploratory architecture work, spikes, and session-based investigation.

---

## Overview

This folder contains **working sessions** where architecture approaches are explored, validated, and refined before integrating into the production structure.

**Key Principle**: "Explore, then commit"

---

## Usage Pattern

### When to Use architecture-work/

✅ **Use for**:
- Bootstrap sessions for new repositories
- Architecture spikes and experiments
- Exploring complex technical decisions
- Validating approaches before committing
- Collaborative working sessions
- "What-if" analysis and prototyping

❌ **Don't use for**:
- Production architecture artifacts
- Final documentation
- Code or implementations
- Operational documents

### Workflow

```
1. Create Session Folder
   └─ architecture-work/session-name-YYYY-MM-DD/

2. Explore & Document
   └─ Work freely, iterate, validate

3. Assess Readiness
   └─ Confidence scores, integration plan

4. Integrate to Production
   └─ Move validated work to main structure

5. Archive Session
   └─ Add ARCHIVED.md with lessons learned
```

---

## Folder Naming Convention

```
architecture-work/
├── bootstrap-YYYY-MM-DD/          # Bootstrap sessions
├── spike-topic-name-YYYY-MM-DD/   # Technical spikes
├── decision-topic-YYYY-MM-DD/     # Decision exploration
└── experiment-name-YYYY-MM-DD/    # Experiments & POCs
```

---

## What Gets Archived

After integration, each session should contain:

- `ARCHIVED.md`: Date, status, integration summary
- Original working documents (for history)
- Lessons learned
- Links to integrated artifacts

**Never delete working sessions** - they're valuable historical records of decision-making.

---

## Example Sessions

### Bootstrap Session
```
bootstrap-2024-12-14/
├── WORK-STATUS.txt
├── 1-RESOURCE-INVENTORY.md
├── 2-CONCEPTUAL-MAPPING.md
├── 3-ADAPTATIONS.md
├── WORK-ASSESSMENT.md
└── ARCHIVED.md (after integration)
# Note: Program charter and backlog are generated directly in
# 1-FOUNDATIONS/PROGRAM-MANAGEMENT/ during bootstrap
```

### Technical Spike
```
spike-protocol-selection-2024-12-20/
├── SPIKE-GOALS.md
├── option-1-analysis.md
├── option-2-analysis.md
├── comparison-matrix.md
├── recommendation.md
└── ARCHIVED.md (after decision)
```

---

## Benefits

1. **Risk Reduction**: Test approaches before committing
2. **Clean History**: Production structure not cluttered with experiments
3. **Decision Trail**: Clear record of why choices were made
4. **Flexibility**: Work freely without production constraints
5. **Collaboration**: Shared workspace for team exploration

---

For more information, see [BOOTSTRAP-GUIDE.md](../BOOTSTRAP-GUIDE.md)
