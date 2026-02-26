# Architecture Repository Tools

This directory contains automation scripts for **documentation management**, **reference document conversion**, and **diagram generation**.

---

## 🚀 Quick Start

### Documentation Tools

```bash
# Export all DrawIO diagrams to SVG
./tools/export-drawio.sh

# Generate PlantUML diagrams
./tools/generate-plantuml.sh

# Export markdown to PDF
./tools/export-pdf.sh README.md
```

### Reference Document Conversion (For Working Folders)

```bash
# Convert binary documents to AI-readable format
cd architecture-work/your-session/
python3 ../../tools/convert-references.py references/ ai-readable/

# Supported: .doc, .docx, .pptx, .xlsx, .pdf, images, markdown
# Output: extracted text, images, metadata
```

📖 **See [TOOLING-GUIDE.md](./TOOLING-GUIDE.md)** for complete documentation workflow, DrawIO/PlantUML usage, and Pandoc export.

### GitHub Project Management

```bash
# Create new GitHub Project (first time setup)
cd tools/github-sync
./setup-project.sh

# Bidirectional sync (GitHub ↔ YAML)
cd tools/github-sync
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml  # Pull
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run    # Push (preview)

# Or use convenience wrapper (auto-detects YAML path)
./tools/sync-github-project.sh pull
./tools/sync-github-project.sh push --dry-run

# Use custom YAML file
WORK_ITEMS_YAML=/path/to/other.yaml ./tools/sync-github-project.sh pull

# Initial creation from YAML (after project setup)
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run

# Set custom fields (Priority, Work Stream, Effort)
python3 tools/set-custom-fields.py
```

**Project Setup**: Use `setup-project.sh` for initial GitHub Project creation with custom fields.

📖 **See [github-sync/README.md](./github-sync/README.md)** for complete GitHub Project workflows.

---

## 📁 Tool Categories

### 1. Documentation Tools (DrawIO, PlantUML, Pandoc, Hugo)

| Script                    | Purpose                      | Documentation                          |
|---------------------------|------------------------------|----------------------------------------|
| `export-drawio.sh`        | Export .drawio → SVG         | [TOOLING-GUIDE.md](./TOOLING-GUIDE.md) |
| `generate-plantuml.sh`    | Generate .puml → SVG         | [TOOLING-GUIDE.md](./TOOLING-GUIDE.md) |
| `export-pdf.sh`           | Convert markdown → PDF       | [TOOLING-GUIDE.md](./TOOLING-GUIDE.md) |
| `export-markdown-site.sh` | Generate static Hugo website | See below                              |
| `validate-links.sh`       | Check cross-references       | [TOOLING-GUIDE.md](./TOOLING-GUIDE.md) |

**Complete Guide**: [TOOLING-GUIDE.md](./TOOLING-GUIDE.md) covers:
- DrawIO best practices and automation
- PlantUML syntax and generation
- Pandoc PDF export with images
- Image linking for export compatibility
- Troubleshooting and quality standards

#### Hugo Static Website Export

**Script**: `export-markdown-site.sh`

**Purpose**: Generate a professional static website from your architecture documentation for easy browsing and sharing.

**Features**:
- ✅ Creates complete Hugo website with custom TechSeed theme
- ✅ Automatic navigation and sidebar generation
- ✅ Breadcrumb navigation for deep documentation
- ✅ Responsive design with TechSeed brand colors
- ✅ Exports to standalone ZIP file for deployment

**Usage**:
```bash
# Export entire documentation
./tools/export-markdown-site.sh . architecture-docs.zip

# Export specific section
./tools/export-markdown-site.sh 2-CONCEPTUAL conceptual-docs.zip

# Preview before exporting
hugo server -s hugo-site/
```

**Requirements**:
```bash
brew install hugo
```

**Output**:
- Static HTML website (hugo-site/public/)
- ZIP archive with complete site
- Professional branding and navigation
- Search-friendly structure

**Use Cases**:
- Share documentation with stakeholders without GitHub access
- Create offline documentation archives
- Deploy to web hosting (Netlify, GitHub Pages, AWS S3)
- Generate documentation snapshots for audits

### 2. Reference Document Conversion (For Working Folders)

| Script                  | Purpose                                   |
|-------------------------|-------------------------------------------|
| `convert-references.py` | Convert binary docs to AI-readable format |

**Purpose**: Make reference materials (PDFs, Word docs, PowerPoints, Excel) AI-readable for architecture work sessions.

**Usage in Working Folders**:
```bash
cd architecture-work/bootstrap-2024-12-14/
mkdir references/              # Drop your reference documents here
mkdir ai-readable/             # AI-readable output will go here

# Convert all documents
python3 ../../tools/convert-references.py references/ ai-readable/

# Structure created:
# ai-readable/
#   ├── extracted/         # Text content as markdown
#   ├── images/            # Extracted images
#   └── metadata.json      # Document metadata
```

**Supported Formats**:
- **Microsoft Office**: .doc, .docx, .pptx, .xlsx (converted to markdown)
- **PDF**: .pdf (text and images extracted)
- **Images**: .png, .jpg, .svg, .drawio (copied to images/)
- **Text**: .md, .txt, .json, .yaml (copied with metadata)

**Features**:
- ✅ Automatic text extraction from binary formats
- ✅ Image extraction and organization
- ✅ Metadata tracking (source, type, size, dates)
- ✅ Resume capability (checkpoint on failure)
- ✅ Progress tracking and error logging

**Requirements**:
```bash
# Install dependencies
brew install pandoc
brew install --cask libreoffice  # For Office document conversion
pip3 install pandas              # For Excel processing
```

**Example Workflow**:
```bash
# 1. Start architecture work session
cd architecture-work/spike-protocol-research-2024-12-14/

# 2. Collect reference materials
mkdir references/
# Drop PDFs, Word docs, presentations here

# 3. Convert to AI-readable format
python3 ../../tools/convert-references.py references/ ai-readable/

# 4. Now AI can read the extracted content
cat ai-readable/extracted/specification-document.md
ls ai-readable/images/

# 5. Reference in your work
# The ai-readable/ folder is now full of markdown files AI can process
```

### 2. GitHub Project Management Tools

| Tool                       | Purpose                              |
|----------------------------|--------------------------------------|
| `github-sync/setup-project.sh` | **NEW**: Create GitHub Project with custom fields |
| `github-sync/create-project.py` | Python backend for project creation |
| `github-sync/sync-milestones.py` | Sync milestones from markdown to GitHub |
| `github-sync/` (3 scripts) | Bidirectional YAML ↔ GitHub sync     |
| `bulk-create-issues.py`    | Create epics/features from YAML      |
| `set-custom-fields.py`     | Set Priority, Work Stream, Effort    |
| `sync-github-project.sh`   | Legacy helper (superseded by Python) |

#### `github-sync/setup-project.sh` - Initial Project Creation

**NEW**: Complete project setup automation for first-time GitHub Project creation.

**Usage**:
```bash
cd tools/github-sync
./setup-project.sh

# Or with environment variables
GH_ORG=your-org GH_REPO=your-repo PROJECT_TITLE="Your Project" ./setup-project.sh
```

**What it creates**:
- GitHub Project V2 in organization
- Custom fields: Priority (single-select), Work Stream (text), WBS ID/Type/Parent, Effort Days (number)
- Repository link
- Returns project number for work-items.yaml

**Run this FIRST** before bulk-create-issues.py or sync tools.

---

#### `github-sync/` - Bidirectional Sync
./tools/sync-github-project.sh pull                  # Pull from GitHub → YAML
./tools/sync-github-project.sh push [--dry-run]      # Push YAML → GitHub
./tools/sync-github-project.sh get-issue <number>    # Get issue details from YAML
./tools/sync-github-project.sh compare <old> <new>   # Compare YAML versions
./tools/sync-github-project.sh summary               # Show project summary
./tools/sync-github-project.sh help                  # Show all commands
```

**Benefits**:
- ✅ Simpler command interface (no need to remember Python paths)
- ✅ Color-coded output for better readability
- ✅ Built-in help and examples
- ✅ Automatic path resolution

**Under the hood**: Calls the Python scripts in `github-sync/` directory.

#### `github-sync/` - Bidirectional Sync

**NEW**: Comprehensive bidirectional synchronization between `work-items.yaml` and GitHub Project.

**Location**: `tools/github-sync/` (see `github-sync/README.md` for complete guide)

**Four Tools**:
- `setup-project.sh` + `create-project.py` - Create GitHub Project with custom fields (run first)
- `pull-project-state.py` - Export GitHub → YAML (with timestamps, assignees, custom fields)
- `push-to-github.py` - Push YAML → GitHub (with conflict detection, dry-run mode)
- `compare-yaml.py` - Generate diff reports between YAML versions

**Key Features**:
- Automated project creation with custom fields
- Timestamp-based conflict detection (prevents accidental overwrites)
- `allow_yaml_override` flag per issue (GitHub is source of truth by default)
- Dry-run mode for safe change preview
- Complete metadata capture (assignees, custom fields, timestamps)

**Quick Example**:
```bash
cd tools/github-sync

# First time: Create project
./setup-project.sh

# Pull latest from GitHub
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# Push changes to GitHub (preview first)
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run
python3 push-to-github.py ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
```

**Documentation**: See `github-sync/README.md` for comprehensive workflows and safety guidelines.

#### `bulk-create-issues.py` - Bulk Issue Creation

Creates GitHub issues with proper hierarchy, labels, and relationships.

**Usage**:
```bash
# Preview what will be created
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run

# Create all epics and features
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# Create specific epic only
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --epic epic-1
python3 tools/bulk-create-issues.py 1-FOUNDATIONS/PROGRAM-MANAGEMENT/backlog/work-items.yaml --epic epic-1
```

**Features**:
- ✅ Parses YAML definition
- ✅ Creates issues with epic/feature labels
- ✅ Sets parent-child relationships
- ✅ Adds to GitHub Project
- ✅ Idempotent (skips existing)

#### `set-custom-fields.py` - Custom Field Management

Sets Priority, Work Stream, and Effort (Days) for project items.

**Usage**:
```bash
python3 tools/set-custom-fields.py
```

**To add metadata for new issues**: Edit `ISSUE_METADATA` dict in script:
```python
ISSUE_METADATA = {
    15: {
        "priority": "🚨 Critical",
        "work_stream": "WS1: Repository & Governance",
        "effort_days": "5"
    }
}
```

---

## 🔄 Common Workflows

### Creating New Architecture Documentation

```bash
# 1. Create diagram (DrawIO or PlantUML)
open -a draw.io Layer-3-Domain/entity-models.drawio

# 2. Write documentation (reference diagrams with relative paths)
nano Layer-3-Domain/IO-05-NewConcept.md

# 3. Export diagrams
./tools/export-drawio.sh

# 4. Test PDF export
./tools/export-pdf.sh Layer-3-Domain/IO-05-NewConcept.md

# 5. Validate links
./tools/validate-links.sh Layer-3-Domain

# 6. Commit source + exports
git add Layer-3-Domain/*.drawio Layer-3-Domain/images/*.svg Layer-3-Domain/*.md
git commit -m "docs(layer-3): add IO-05 NewConcept"
```

### Adding New GitHub Project Items

```bash
# 0. If no project exists, create one first
cd tools/github-sync
./setup-project.sh

# 1. Update YAML definition
nano 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 2. Run bulk creation
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 3. Update custom fields script (if needed)
nano tools/set-custom-fields.py  # Add to ISSUE_METADATA

# 4. Set custom fields
python3 tools/set-custom-fields.py
```

---

## 📊 GitHub Project Workflow Summary

**Complete setup workflow**:

```bash
# 1. Create project
cd tools/github-sync && ./setup-project.sh

# 2. Update work-items.yaml with project number
# Edit _metadata.project field

# 3. Create issues
python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml

# 4. Sync status back
cd tools/github-sync
python3 pull-project-state.py --output ../../0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml
```

---

## 🔧 Requirements & Setup

### Documentation Tools

```bash
# macOS Installation
brew install plantuml pandoc librsvg
brew install --cask drawio

# Optional: Mermaid CLI
npm install -g @mermaid-js/mermaid-cli
```

### GitHub Project Tools

```bash
# Python dependencies
pip install pyyaml

# GitHub CLI (authenticated)
brew install gh
gh auth status
gh auth refresh -h github.com -s project
```

---

## 📚 Documentation

- **[TOOLING-GUIDE.md](./TOOLING-GUIDE.md)** - Complete guide for DrawIO, PlantUML, Pandoc, best practices
- **[github-sync/README.md](./github-sync/README.md)** - GitHub Project creation and bidirectional sync workflows

---

## ⚡ Quick Reference

| Task                       | Command                                             |
|----------------------------|-----------------------------------------------------|
| **Create GitHub Project**  | `cd tools/github-sync && ./setup-project.sh`        |
| Export all DrawIO diagrams | `./tools/export-drawio.sh`                          |
| Generate PlantUML diagrams | `./tools/generate-plantuml.sh`                      |
| Export markdown to PDF     | `./tools/export-pdf.sh document.md`                 |
| Create GitHub issues (dry) | `python3 tools/bulk-create-issues.py ... --dry-run` |
| Set custom fields          | `python3 tools/set-custom-fields.py`                |
| Pull project state         | `cd tools/github-sync && python3 pull-project-state.py ...` |

---

**Maintained By**: Architecture Team  
**Last Updated**: December 15, 2025
