# RECON Program Management

**Architecture**: Satellite Planning Area Digger Edition (RECON)  
**Status**: 🟡 Draft  
**Last Updated**: 2026-02-26

---

## Purpose

This directory co-locates the **Program Charter** and **Backlog** — the two sides of program execution:

- **Charter** defines *what* we deliver, *why*, and in *what order*
- **Backlog** breaks the charter scope into trackable work items

Keeping them together ensures the backlog never drifts from the charter's scope and phasing.

---

## Contents

| Document | Purpose |
|----------|---------|
| [PROGRAM-CHARTER.md](PROGRAM-CHARTER.md) | Vision, objectives, phasing, success criteria |
| [backlog/](backlog/) | Work items, WBS, and GitHub sync |

### Backlog Files

| File | Description |
|------|-------------|
| `backlog/work-items.yaml` | Machine-readable WBS for GitHub sync |
| `backlog/work-items.yaml.example` | Full schema documentation and examples |
| `backlog/BACKLOG.md` | Human-readable master backlog (when created) |

---

## Workflow

1. **Define scope** in PROGRAM-CHARTER.md (phases, objectives, success criteria)
2. **Break down** into epics and features in `backlog/work-items.yaml`
3. **Sync to GitHub** using `tools/sync-github-project.sh push`
4. **Track progress** in `0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md`
5. **Pull status** back using `tools/sync-github-project.sh pull`

---

## References

- [Executive Dashboard](../../0-EXECUTIVE-DASHBOARD/README.md)
- [Artifact ID Scheme](../ARTIFACT-ID-SCHEME.md)
- [GitHub Sync Tools](../../tools/github-sync/README.md)
