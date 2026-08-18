# GitHub Project Management Tools

Complete toolset for creating and maintaining GitHub Projects with bidirectional synchronization between `work-items.yaml` and GitHub.

📖 **Schema Reference**: See [`work-items.yaml.example`](work-items.yaml.example) for complete YAML schema documentation with field descriptions and examples.

💡 **Quick Start Sample**: See [`work-items-sample.yaml`](work-items-sample.yaml) in this folder for a minimal working example.

## Scripts

### 0. `setup-project.sh` + `create-project.py` - Initial Project Creation

**NEW**: Create GitHub Project with custom fields and repository linking.

**Usage**:
```bash
# Run interactive setup
./setup-project.sh

# Or with custom values
GH_ORG=your-org GH_REPO=your-repo PROJECT_TITLE="Your Project" ./setup-project.sh
```

**What it does**:
- Creates GitHub Project V2 in organization
- Sets up custom fields: Priority, Work Stream, WBS ID, WBS Type, WBS Parent, Effort Days
- Links project to repository
- Outputs project number for work-items.yaml metadata

**Run this FIRST** before using the sync tools below.

---

### 1. `pull-project-state.py` - GitHub → YAML Export

Export complete GitHub Project state to YAML format.

**Usage**:

```bash
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
```

**What it does**:

- Queries GitHub Project for all issues (epics + features)
- Extracts custom fields (Priority, Work Stream, Effort Days, Status)
- Captures GitHub metadata (issue number, assignees, timestamps)
- Infers parent-child relationships from title patterns (Feature X.Y → Epic X.0)
- Outputs YAML matching `work-items.yaml` structure

**Key Fields Added**:

- `number`: GitHub issue number
- `assignees`: List of GitHub usernames
- `last_synced_at`: Timestamp of last successful sync
- `github_updated_at`: GitHub's last modification timestamp
- `allow_yaml_override`: Boolean flag (default: false)

### 2. `push-to-github.py` - YAML → GitHub Sync

Push YAML changes back to GitHub Project (with safeguards).

**Usage**:

```bash
# Dry-run (preview changes without applying)
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run

# Apply changes
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# Force override conflict detection
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --force
```

**Behavior**:

- **Default**: Skips issues where `allow_yaml_override: false` (GitHub is source of truth)
- **Override**: Updates issues where `allow_yaml_override: true`
- **Conflict Detection**: Compares `github_updated_at` vs `last_synced_at` to detect simultaneous changes
- **Dry-Run**: Preview changes without modifying GitHub

**What it updates**:

- Issue title
- Issue body (description)
- (Future: Custom fields like Priority, Work Stream, Effort)

**Safety Mechanisms**:

- Timestamp comparison prevents accidental overwrites
- `allow_yaml_override` flag provides per-issue control
- Dry-run mode for validation before applying
- Force mode to override conflicts when necessary

### 3. `sync-milestones.py` - Milestone Sync

Sync milestones from `PROGRESS-TRACKER.md` to GitHub Milestones.

**Usage**:

```bash
python3 sync-milestones.py
```

**What it does**:

- Parses markdown tables in `0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md`
- Creates or updates GitHub Milestones (title, due date, state)
- Ensures GitHub Milestones match the program plan

### 4. `compare-yaml.py` - Diff Generator

Generate markdown comparison report between two YAML versions.

**Usage**:

```bash
python3 compare-yaml.py old-version.yaml new-version.yaml > comparison-report.md
```

**What it shows**:

- New issues added
- Modified issues (field-by-field comparison)
- Deleted issues
- Summary statistics

## Workflows

### Workflow 0: Milestone Sync (Required Before Push)

**Scenario**: You've defined milestones in PROGRESS-TRACKER.md and need to create them in GitHub.

```bash
cd tools/github-sync

# 1. Edit milestone definitions in PROGRESS-TRACKER
nano ../../0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md

# 2. Sync milestones to GitHub
python3 sync-milestones.py

# 3. Now you can assign milestones to work items in work-items.yaml
```

**Result**: GitHub Milestones match PROGRESS-TRACKER.md definitions.

**Important**: Run this BEFORE pushing work items with milestone assignments. The push script will validate that referenced milestones exist.

---

### Workflow 1: Create New GitHub Project (First Time Setup)

**Scenario**: Starting fresh, need to create GitHub Project with proper structure.

```bash
cd tools/github-sync

# 1. Run project creation script
./setup-project.sh
# (Follow prompts, script creates project and custom fields)

# 2. Note the project number from output
# Example output: "Project Number: 5"

# 3. Update work-items.yaml metadata
nano ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
# Set:
#   _metadata:
#     org: "your-org"
#     repo: "your-org/your-repo"
#     project: 5  # <-- Use project number from step 2

# 4. Create initial issues from YAML
cd ../..
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
```

**Result**: GitHub Project created with all custom fields and initial issues.

---

### Workflow 2: Initialize Backlog from GitHub Project

**Scenario**: You have a configured GitHub Project and want to create/update local YAML.

```bash
cd tools/github-sync
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
```

**Result**: `work-items.yaml` now matches GitHub Project state.

### Workflow 3: Sync GitHub → YAML (Regular Updates)

**Scenario**: Developers updated issues in GitHub, you want to refresh local YAML.

```bash
cd tools/github-sync

# 1. Pull latest state
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 2. Review changes in git
cd ../..
git diff 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
```

**Result**: Local YAML reflects latest GitHub state, with updated timestamps and assignees.

### Workflow 4: Push YAML → GitHub (Structural Changes)

**Scenario**: Architect modifies epic/feature structure in YAML, needs to push to GitHub.

```bash
cd tools/github-sync

# 1. Edit YAML and set allow_yaml_override: true for issues you want to update
# Example: Change title of Epic #9
# epics:
#   - id: epic-9
#     number: 9
#     title: "Epic 1.0: Identity Foundation (Phase 1) - UPDATED"
#     allow_yaml_override: true  # Enable push

# 2. Preview changes (dry-run)
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run

# 3. Apply changes
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 4. Pull back to update timestamps
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 5. Reset allow_yaml_override to false (GitHub is source of truth again)
# Edit YAML: allow_yaml_override: false
```

**Result**: GitHub issues updated with YAML changes, timestamps refreshed.

### Workflow 5: Compare Two Versions

**Scenario**: You want to see what changed between two YAML versions.

```bash
cd tools/github-sync

# Compare current YAML with a backup
python3 compare-yaml.py \
  ../../0-EXECUTIVE-DASHBOARD/backlog/epics-features-backup.yaml \
  ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml \
  > comparison-report.md

# View the report
cat comparison-report.md
```

**Result**: Markdown report showing all differences.

## YAML Structure

The bidirectional sync uses a **flat work_items structure** with explicit parent-child relationships:

### Flat Structure with Parent References

```yaml
work_items:
  # Epic (parent: null)
  - issue_number: 9
    wbs_id: WS-11001
    wbs_type: Epic
    parent: null                                # Epics have no parent
    title: "Epic 1.0: Identity Foundation"
    description: "..."
    priority: 🚨 Critical
    work_stream: "WS1: Repository & Governance"
    effort_days: 11.0
    status: Todo
    assignees: []                               # GitHub usernames (e.g., ["stenlund"])
    start_date: "2025-12-09"                    # Optional for epics
    end_date: "2025-12-20"                      # Optional for epics
    github_created_at: "2025-12-09T21:48:38Z"
    github_updated_at: "2025-12-11T06:44:12Z"
    last_synced_at: "2025-12-11T06:44:57Z"     # Last successful sync timestamp
    allow_yaml_override: false                  # Enable YAML → GitHub push (default: false)

  # Feature (parent: 9 = epic issue_number)
  - issue_number: 1
    wbs_id: WS-11002
    wbs_type: Feature
    parent: 9                                   # References epic issue_number above
    title: "Feature 1.1: CDF Framework Inventory"
    description: "..."
    priority: 🚨 Critical
    work_stream: "WS1: Repository & Governance"
    effort_days: 2.0
    status: Todo
    assignees: []
    github_created_at: "2025-12-09T21:38:03Z"
    github_updated_at: "2025-12-11T06:36:20Z"
    last_synced_at: "2025-12-11T06:44:57Z"
    allow_yaml_override: false
```

### Key Field Meanings

| Field                 | Purpose                 | Source      | Editable                 |
|-----------------------|-------------------------|-------------|--------------------------|
| `issue_number`        | GitHub issue number     | GitHub      | No (auto-assigned)       |
| `wbs_id`              | Work breakdown ID       | Manual      | Yes (before creation)    |
| `wbs_type`            | Epic or Feature         | Manual      | Yes (before creation)    |
| `parent`              | Parent issue_number     | Manual      | Yes (feature → epic)     |
| `milestone`           | GitHub Milestone title  | Manual      | Yes                      |
| `assignees`           | GitHub usernames        | GitHub      | Yes (via GitHub UI)      |
| `github_created_at`   | GitHub creation date    | GitHub API  | No (GitHub-managed)      |
| `github_updated_at`   | GitHub's last mod       | GitHub API  | No (GitHub-managed)      |
| `last_synced_at`      | Last pull timestamp     | Pull script | No (auto-updated)        |
| `allow_yaml_override` | Enable YAML→GitHub push | Manual      | Yes (architect decision) |

## Timestamp-Based Conflict Detection

The sync system uses timestamps to prevent accidental overwrites:

### How It Works

1. **Pull from GitHub**: Captures `github_updated_at` and sets `last_synced_at`
2. **User edits YAML**: Changes title, description, etc.
3. **Push to GitHub**: Compares timestamps before updating
   - If `github_updated_at` > `last_synced_at`: Conflict detected (someone updated GitHub after your last pull)
   - If `allow_yaml_override: false`: Skips push (GitHub is source of truth)
   - If `allow_yaml_override: true` + no conflict: Pushes changes
   - If `--force` flag: Overrides conflict check (use with caution)

### Example: Conflict Detected

```
⚠️  Conflict detected for #9 (github_updated_at: 2025-12-10T10:00:00Z > last_synced_at: 2025-12-10T09:57:00Z)
    Someone updated this issue in GitHub after your last sync.
    Use --force to override, or pull latest state first.
```

### Example: Skipped (Default Behavior)

```
⚠️  Skipped #9 (Epic 1.0: Identity Foundation) - allow_yaml_override is false (GitHub is source of truth)
```

## allow_yaml_override Flag Usage

### Default: GitHub is Source of Truth

```yaml
work_items:
  - issue_number: 9
    wbs_id: WS-11001
    wbs_type: Epic
    parent: null
    title: "Epic 1.0: Identity Foundation"
    allow_yaml_override: false  # Default behavior
```

**Behavior**: Push script skips this issue. Updates must be made in GitHub UI.

**Use case**: Normal development workflow where developers manage issue state.

### Override: Enable YAML → GitHub Push

```yaml
epics:
  - id: epic-9
    number: 9
    title: "Epic 1.0: Identity Foundation - RESTRUCTURED"
    allow_yaml_override: true  # Enable push for this issue
```

**Behavior**: Push script updates GitHub issue title (if no conflict).

**Use case**: Architect restructures epics/features in YAML and needs to push changes.

### Best Practice: Temporary Override

```bash
# 1. Set allow_yaml_override: true for issues to update
# 2. Push changes
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 3. Pull back to refresh timestamps
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 4. Manually reset allow_yaml_override: false in YAML
# (GitHub is source of truth again)
```

**Rationale**: Minimizes risk of accidental overwrites during normal development.

## Safety Checklist

Before pushing to GitHub:

- [ ] Ran pull script to get latest state
- [ ] Reviewed changes with `git diff`
- [ ] Set `allow_yaml_override: true` only for issues you intend to update
- [ ] Tested with `--dry-run` flag first
- [ ] Confirmed no conflicts in dry-run output
- [ ] Applied changes with push script
- [ ] Pulled back to refresh timestamps
- [ ] Reset `allow_yaml_override: false` after push

## Error Handling

### Issue Not Found

```
❌ Error updating #9: Issue not found in project
```

**Solution**: Verify issue number exists in GitHub Project. Re-run pull script.

### GraphQL API Error

```
❌ Error updating #9: GraphQL error: Field 'xyz' doesn't exist
```

**Solution**: Check GitHub CLI version (`gh --version`). Update if outdated.

### YAML Syntax Error

```
yaml.scanner.ScannerError: while scanning a simple key
```

**Solution**: Validate YAML syntax with `python3 -c "import yaml; yaml.safe_load(open('file.yaml'))"`

## GitHub CLI Requirements

These scripts use `gh` (GitHub CLI) for GraphQL API access.

**Installation**:

```bash
brew install gh
```

**Authentication**:

```bash
gh auth login
```

**Verify**:

```bash
gh api graphql -f query='{ viewer { login } }'
```

## Project Configuration

Scripts are configured via `work-items.yaml` metadata section:

```yaml
_metadata:
  org: "your-org"
  repo: "your-org/your-repo"
  project: 2  # Project number from setup-project.sh output
```

To change project, update the `_metadata` section in your `work-items.yaml` file.

## Related Documentation

- **Main backlog**: `../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml`
- **Bulk creation**: `../bulk-create-issues.py` (initial issue creation)
- **Custom fields**: `../set-custom-fields.py` (Priority, Work Stream, Effort)

---

**Last Updated**: December 15, 2025  
**Version**: 2.0  
**Status**: Production-ready (includes automated project creation)
