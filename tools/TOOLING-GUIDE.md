# Architecture Documentation Tooling Guide

**Document Type**: Technical Reference  
**Status**: 🟢 Active  
**Owner**: Architecture Team  
**Last Updated**: December 7, 2025  
**Purpose**: Comprehensive guide for all documentation tools, diagram creation, and automation in the architecture repository

---

## Overview

This repository uses a suite of tools for creating, managing, and exporting architecture documentation:

- **DrawIO** - Primary tool for visual architecture diagrams
- **PlantUML** - Text-based alternative for version-controlled diagrams
- **Pandoc** - Export markdown to PDF/Word/HTML
- **Automation Scripts** - Batch processing for diagrams and documentation

---

## Quick Start

### Essential Tools Installation

```bash
# macOS Installation
brew install plantuml pandoc librsvg

# DrawIO Desktop App
# Download from: https://github.com/jgraph/drawio-desktop/releases

# Optional: Mermaid CLI for inline diagrams
npm install -g @mermaid-js/mermaid-cli
```

### Basic Workflow

```bash
# 1. Create/edit diagrams (DrawIO or PlantUML)
open -a draw.io my-diagram.drawio
# or edit file.puml in text editor

# 2. Export all diagrams
./tools/export-drawio.sh     # DrawIO → SVG
./tools/generate-plantuml.sh # PlantUML → SVG

# 3. Export documentation to PDF
./tools/export-pdf.sh Layer-3-Domain/LOGICAL-ARCHITECTURE.md

# 4. Commit everything
git add *.drawio images/*.svg diagrams/**/*.svg *.md
git commit -m "docs: update architecture diagrams"
```

---

## 📐 DrawIO (Primary Diagram Tool)

### Why DrawIO?

- ✅ **Professional visual quality** for stakeholder presentations
- ✅ **Multi-page documents** for organizing related views
- ✅ **UML support** with proper notation
- ✅ **Version control** via XML-based source files
- ✅ **Automated export** to SVG for markdown

### Installing DrawIO

**Option 1: Desktop App** (Recommended)
```bash
# Download from: https://github.com/jgraph/drawio-desktop/releases
# Or via Homebrew Cask:
brew install --cask drawio
```

**Option 2: VS Code Extension**
- Extension: [Draw.io Integration](https://marketplace.visualstudio.com/items?itemName=hediet.vscode-drawio)
- Install: Search "Draw.io" in VS Code Extensions
- Benefits: Edit diagrams without leaving VS Code

**Option 3: Web Version**
- URL: https://app.diagrams.net/
- Benefits: No installation required

### Creating DrawIO Diagrams

**File Organization**:

We follow a **co-located** strategy for diagrams. Keep diagrams close to the artifacts they describe.

**Pattern**:
```
2-CONCEPTUAL-ARCHITECTURE/
└── information-objects/
    └── IO-001-RealEstate/
        ├── conceptual.md          # Main artifact
        ├── logical/
        │   └── attributes.md      # References diagrams
        └── diagrams/              # Co-located diagrams folder
            ├── IO-001-logical-state.puml  # Source file (Naming: ID-layer-type.puml)
            └── IO-001-logical-state.svg   # Generated output
```

**Naming Convention**:
- Format: `[Artifact-ID]-[Layer]-[Type].puml`
- Example: `IO-030-logical-state.puml`
- Example: `IO-001-conceptual-context.puml`

**Design Guidelines**:

1. **Use consistent colors** across all architecture diagrams:

| Element         | Color  | Hex       | Usage                   |
|-----------------|--------|-----------|-------------------------|
| Platform        | Orange | `#FFE6CC` | Infrastructure          |
| Application     | Green  | `#D5E8D4` | Runtime environment     |
| Domain          | Yellow | `#FFF4CC` | Business domain         |
| Service         | Blue   | `#DAE8FC` | Microservices           |
| External Config | Purple | `#E1D5E7` | External systems        |
| Data Store      | Gray   | `#F5F5F5` | Databases, storage      |
| Message Queue   | Teal   | `#B2DFDB` | Service Bus, Event Grid |
| API Gateway     | Pink   | `#F8BBD0` | API Management, BFF     |

2. **Use UML notation** correctly:
   - **Solid arrow** →: Association / uses
   - **Dashed arrow** ⇢: Dependency / realizes
   - **Solid diamond** ◆─: Composition (strong ownership)
   - **Dashed diamond** ◇─: Aggregation (weak ownership)
   - **Triangle** ▷: Inheritance / specialization

3. **Keep text readable**: Minimum 10pt font, avoid tiny labels

4. **One concept per page**: Split complex diagrams into multiple pages

### Exporting DrawIO Diagrams

#### Automated Export (All Files)

```bash
# Export all .drawio files in repository to SVG
./tools/export-drawio.sh

# Dry run - check what will be exported
./tools/export-drawio.sh --check-only
```

**What it does**:
- Finds all `.drawio` files (excludes node_modules, .git)
- Creates `images/` subfolder next to each `.drawio` file
- Exports to `{filename}.drawio.svg`
- Skips files that are already up-to-date
- Supports: DrawIO desktop CLI, npm drawio-export, Docker

**Output Example**:
```
📐 DrawIO Diagram Export Tool
✅ Found draw.io desktop app
📁 Found 2 .drawio file(s)

🔨 Exporting: Layer-3-Domain/entity-models.drawio
   ✅ Exported successfully

📊 Export Summary
✅ Exported: 1
⏭️  Skipped:  1 (already up-to-date)
```

#### Manual Export (Specific Pages)

For **multi-page files**, export specific pages manually:

**Using DrawIO Desktop**:
1. Open `.drawio` file
2. Navigate to desired page (tabs at bottom)
3. **File → Export as → SVG...**
4. Save to `images/` folder with descriptive name
5. Export options:
   - ✅ Selection Only: No
   - ✅ Transparent Background: Yes
   - ❌ Include a copy of my diagram: No (smaller file size)
   - ✅ Embed Fonts: Yes

**Using CLI**:
```bash
# Export page 13 (0-based index) from multi-page file
/Applications/draw.io.app/Contents/MacOS/draw.io \
  --export \
  --page-index 13 \
  --format svg \
  --output images/caf-cdf-page-14.drawio.svg \
  AxessLogistics.drawio
```

### Embedding DrawIO Diagrams in Markdown

```markdown
<!-- Standard reference -->
![Architecture Overview](./images/my-diagram.drawio.svg)

<!-- With descriptive alt text (recommended) -->
![4-Layer Architecture - Shows Platform, Application, Domain, and Service layers with their relationships](./images/4-layer-architecture.drawio.svg)

<!-- Control size if needed -->
<img src="./images/my-diagram.drawio.svg" alt="Diagram" width="800">
```

### DrawIO Multi-Page Documents

**When to use**:
- ✅ Related diagrams (different views of same system)
- ✅ Progressive detail (overview → detailed views)
- ✅ Architectural layers (Platform → Application → Domain → Service)

**Example structure**:
```
AxessLogistics.drawio (18 pages)
├─ Page 1: Overview (high-level)
├─ Page 2: Current State
├─ Page 3: Target Architecture
├─ Page 4-10: Detailed Views
├─ Page 14: CAF and CDF (key meta-model diagram)
└─ Page 18: Appendix/Legend
```

---

## 🌳 PlantUML (Text-Based Diagrams)

### Why PlantUML?

- ✅ **Version control friendly** - text-based `.puml` files
- ✅ **Auto-generation** potential from code/schemas
- ✅ **Fast iteration** for simple diagrams
- ❌ Less visual control than DrawIO
- ❌ Learning curve for complex UML

### Installing PlantUML

```bash
# macOS
brew install plantuml

# Verify installation
plantuml -version
```

**Requirements**: Java Runtime Environment (automatically installed by Homebrew)

### Creating PlantUML Diagrams

**File Organization**:
```
diagrams/
├── src/                          # Source .puml files (commit these)
│   ├── overview/
│   │   ├── 4-layer-architecture.puml
│   │   └── cdf-framework.puml
│   ├── layer-1/
│   ├── layer-2/
│   ├── layer-3/
│   └── layer-4/
└── generated/                    # Generated SVGs (commit these)
    ├── overview/
    │   ├── 4-layer-architecture.svg
    │   └── cdf-framework.svg
    └── ...
```

**Example PlantUML File**:
```plantuml
@startuml vehicle-entity-model
!define LIGHTORANGE #FFE6CC
!define LIGHTGREEN #D5E8D4
!define LIGHTYELLOW #FFF4CC
!define LIGHTBLUE #DAE8FC

package "Platform" <<Rectangle>> LIGHTORANGE {
  [VNet]
  [Monitoring]
  [Key Vault]
}

package "Application" <<Rectangle>> LIGHTGREEN {
  [Container Apps Environment]
  [Functions App]
}

package "Domain: Vehicle" <<Rectangle>> LIGHTYELLOW {
  [cs-vehicle-physical]
  [cs-vehicle-location]
}

[cs-vehicle-physical] --> [PostgreSQL]
[cs-vehicle-location] --> [PostgreSQL]

@enduml
```

### Generating PlantUML Diagrams

```bash
# Generate all diagrams (automated)
./tools/generate-plantuml.sh

# Manual generation (single file)
plantuml -tsvg diagrams/src/overview/my-diagram.puml -o ../../generated/overview/

# Generate PNG instead of SVG
plantuml -tpng diagrams/src/layer-3/entity-model.puml
```

### PlantUML vs DrawIO

| Aspect              | PlantUML                | DrawIO                    |
|---------------------|-------------------------|---------------------------|
| **Visual Quality**  | Functional              | ⭐ Professional            |
| **Version Control** | ⭐ Perfect (text-based)  | Good (XML-based)          |
| **Learning Curve**  | Moderate                | ⭐ Easy (visual editor)    |
| **Auto-generation** | ⭐ Possible              | Difficult                 |
| **Layout Control**  | Limited                 | ⭐ Full control            |
| **Multi-page**      | No (separate files)     | ⭐ Yes (tabs)              |
| **Use Case**        | Quick iterations, CI/CD | Stakeholder presentations |

**Recommendation**: Use **DrawIO as primary**, PlantUML for text-based workflows.

---

## 📄 Pandoc (Documentation Export)

### Why Pandoc?

- ✅ Convert markdown to **PDF, Word, HTML**
- ✅ Preserve **images, diagrams, tables**
- ✅ Generate **table of contents** automatically
- ✅ Professional formatting for stakeholder sharing

### Installing Pandoc

```bash
# macOS
brew install pandoc

# For better Unicode/font support
brew install librsvg  # SVG rendering
```

### Exporting Single Documents

```bash
# Basic PDF export
pandoc README.md -o architecture-overview.pdf

# PDF with table of contents
pandoc README.md -o architecture-overview.pdf \
  --toc \
  --toc-depth=3 \
  --pdf-engine=xelatex

# Export to Word
pandoc README.md -o architecture-overview.docx

# Export to HTML
pandoc README.md -o architecture-overview.html \
  --css=styles.css \
  --standalone
```

### Exporting Multiple Documents

```bash
# Combine multiple markdown files into one PDF
pandoc intro.md architecture.md patterns.md -o complete-guide.pdf \
  --toc \
  --toc-depth=3 \
  --pdf-engine=xelatex

# Export entire directory
pandoc Layer-3-Domain/*.md -o domain-layer-complete.pdf \
  --toc \
  --metadata title="Layer 3: Domain Services"
```

### Using the Export Script

```bash
# Export single file
./tools/export-pdf.sh Layer-3-Domain/LOGICAL-ARCHITECTURE.md

# Export entire directory
./tools/export-pdf.sh Layer-3-Domain/ domain-layer.pdf

# Opens PDF automatically on macOS
```

### Image Compatibility

**Always use relative paths** for images (not absolute):

```markdown
<!-- ✅ GOOD: Relative path (works in PDF export) -->
![Architecture](./images/architecture.svg)
![Diagram](../diagrams/generated/entity-model.svg)

<!-- ❌ BAD: Absolute path (breaks in PDF) -->
![Architecture](/Users/stenlund/.../images/architecture.svg)
```

**Supported image formats**:
- ✅ SVG (best for diagrams - scales perfectly)
- ✅ PNG (good for screenshots)
- ⚠️ JPEG (okay, but compression artifacts on text)

---

## 🛠️ Automation Scripts

All automation scripts are in `/tools/` directory.

### 1. `export-drawio.sh` - DrawIO Batch Export

**Purpose**: Export all `.drawio` files to SVG automatically

**Usage**:
```bash
./tools/export-drawio.sh              # Export all
./tools/export-drawio.sh --check-only # Dry run
```

**Features**:
- Auto-detects DrawIO installation (desktop CLI, npm, Docker)
- Creates `images/` folders automatically
- Skips up-to-date files (optimization)
- Reports summary (exported, skipped, failed)

**Export methods** (priority order):
1. DrawIO Desktop CLI (fastest, best quality)
2. `@hediet/drawio-export` npm package
3. Docker `rlespinasse/drawio-export` image

### 2. `generate-plantuml.sh` - PlantUML Batch Generation

**Purpose**: Generate SVG from all `.puml` files

**Usage**:
```bash
./tools/generate-plantuml.sh
```

**Features**:
- Finds all `.puml` files in `diagrams/src/`
- Generates to `diagrams/generated/` (preserves structure)
- Reports count of generated diagrams

### 3. `export-pdf.sh` - Pandoc PDF Export

**Purpose**: Convert markdown to PDF with proper formatting

**Usage**:
```bash
# Single file
./tools/export-pdf.sh README.md

# Directory (combines all .md files)
./tools/export-pdf.sh Layer-3-Domain/ output.pdf

# Opens PDF automatically on macOS
```

**Features**:
- Auto-generates table of contents
- Preserves images and diagrams (via relative paths)
- Uses XeLaTeX for better Unicode support
- Handles SVG images (requires librsvg)

### 4. `validate-links.sh` - Link Validation

**Purpose**: Check for broken cross-references and image links

**Usage**:
```bash
./tools/validate-links.sh [directory]
```

**Checks**:
- ✅ Relative links between markdown files
- ✅ Image references (missing files)
- ⚠️ Absolute paths (bad for exports)
- ⚠️ Duplicate artifact IDs

**Example output**:
```
🔍 Validating cross-references...

🔗 Checking relative links...
  ❌ Broken link in Layer-3-Domain/IO-01-Vehicle.md
     Link: ../Patterns/PAT-999-Missing.md
     Target does not exist

🖼️  Checking image links...
  ⚠️  Absolute path in Layer-1/ARCHITECTURE.md
     Image: /Users/stenlund/images/diagram.svg
     Use relative path for export compatibility

📊 Validation Summary
❌ 1 error(s) found
⚠️  1 warning(s) found
```

---

## 🔄 Complete Workflow

### Creating New Architecture Documentation

**Step 1: Create diagrams**
```bash
# Option A: Create DrawIO diagram
open -a draw.io Layer-3-Domain/entity-models.drawio
# (create multi-page diagram with: Overview, Details, Relationships)

# Option B: Create PlantUML diagram
nano diagrams/src/layer-3/entity-model.puml
```

**Step 2: Write documentation**
```bash
# Create markdown file
nano Layer-3-Domain/IO-05-NewConcept.md

# Reference diagrams with relative paths
# ![Entity Model](./images/entity-models.drawio.svg)
# ![Relationship Diagram](../diagrams/generated/layer-3/entity-model.svg)
```

**Step 3: Export diagrams**
```bash
# Export DrawIO diagrams
./tools/export-drawio.sh

# Generate PlantUML diagrams
./tools/generate-plantuml.sh
```

**Step 4: Test PDF export**
```bash
# Test document export
./tools/export-pdf.sh Layer-3-Domain/IO-05-NewConcept.md

# Check images render correctly
open IO-05-NewConcept.pdf
```

**Step 5: Validate links**
```bash
# Check for broken references
./tools/validate-links.sh Layer-3-Domain
```

**Step 6: Commit everything**
```bash
# Commit source and generated files together
git add Layer-3-Domain/IO-05-NewConcept.md
git add Layer-3-Domain/entity-models.drawio
git add Layer-3-Domain/images/entity-models.drawio.svg
git add diagrams/src/layer-3/entity-model.puml
git add diagrams/generated/layer-3/entity-model.svg

git commit -m "docs(layer-3): add IO-05 NewConcept documentation with diagrams"
```

### Updating Existing Documentation

```bash
# 1. Edit diagram source
open -a draw.io AxessLogistics.drawio
# (make changes, save)

# 2. Re-export (only changed files)
./tools/export-drawio.sh
# Output: "✅ Exported: 1, ⏭️ Skipped: 3"

# 3. Update markdown if needed
nano platform-reference/cdf-infra-docs/cdf-meta-model/CDF-META-MODEL-OVERVIEW.md

# 4. Validate
./tools/validate-links.sh platform-reference

# 5. Commit both source and export
git add AxessLogistics.drawio images/AxessLogistics.drawio.svg
git commit -m "docs: update CAF and CDF meta-model diagram"
```

---

## 🎨 Best Practices

### File Naming Conventions

```
# DrawIO files
entity-models.drawio                  # Source file
images/entity-models.drawio.svg       # Auto-exported

# PlantUML files
diagrams/src/layer-3/entity-model.puml      # Source
diagrams/generated/layer-3/entity-model.svg # Generated

# Documentation
IO-01-Vehicle.md                      # Artifact ID in filename
LOGICAL-ARCHITECTURE.md               # UPPERCASE for primary docs
```

### Git Commit Guidelines

**Always commit both source and generated files**:

```bash
# ✅ GOOD: Both source and export
git add my-diagram.drawio images/my-diagram.drawio.svg

# ❌ BAD: Only generated file
git add images/my-diagram.drawio.svg

# ❌ BAD: Only source file
git add my-diagram.drawio
```

**Why commit generated files?**
- Viewable in GitHub without DrawIO/PlantUML
- Works in markdown preview
- Enables PDF export without regeneration
- Stakeholders can view without tools

### Diagram Quality Standards

**Before committing diagrams**:
- ✅ Text is readable (minimum 10pt font)
- ✅ Colors follow repository palette
- ✅ UML notation is correct
- ✅ Legend included for complex diagrams
- ✅ One concept per page (not overcrowded)
- ✅ Descriptive page names (not "Diagram 1")

### Documentation Export Standards

**Before sharing PDF with stakeholders**:
- ✅ All images use relative paths
- ✅ Table of contents generated (`--toc`)
- ✅ Images render correctly (test open PDF)
- ✅ No broken links (run `validate-links.sh`)
- ✅ Consistent formatting throughout

---

## 🐛 Troubleshooting

### DrawIO Export Issues

**Problem**: `drawio not found`  
**Solution**: Install DrawIO desktop app
```bash
brew install --cask drawio
# Or download: https://github.com/jgraph/drawio-desktop/releases
```

**Problem**: Export fails silently  
**Solution**: Close DrawIO application (conflicts with CLI)
```bash
# macOS
pkill -9 "draw.io"
./tools/export-drawio.sh
```

**Problem**: SVG not updating  
**Solution**: Delete old SVG, force re-export
```bash
rm images/my-diagram.drawio.svg
./tools/export-drawio.sh
```

### PlantUML Generation Issues

**Problem**: `plantuml: command not found`  
**Solution**: Install PlantUML via Homebrew
```bash
brew install plantuml
plantuml -version
```

**Problem**: Syntax errors in diagram  
**Solution**: Validate PlantUML syntax
```bash
plantuml -syntax file.puml
```

**Problem**: Output directory not created  
**Solution**: Script creates directories automatically, check permissions
```bash
ls -la diagrams/
chmod 755 diagrams/src diagrams/generated
```

### Pandoc Export Issues

**Problem**: Images not showing in PDF  
**Solution**: 
1. Check paths are relative (not absolute)
2. Install librsvg for SVG support: `brew install librsvg`
3. Verify images exist: `ls -la images/`

**Problem**: Font rendering issues  
**Solution**: Use XeLaTeX engine
```bash
pandoc doc.md -o doc.pdf --pdf-engine=xelatex
```

**Problem**: Large file size  
**Solution**: Optimize images before embedding
```bash
# Compress PNGs
pngquant images/*.png

# Optimize SVGs
svgo images/*.svg
```

### Link Validation Issues

**Problem**: False positives for valid links  
**Solution**: Check if link includes anchor (`#section`)
```markdown
<!-- Anchors are not validated -->
[See Details](#implementation-details)
```

**Problem**: Can't find relative path  
**Solution**: Ensure working directory is correct
```bash
cd /path/to/architecture
./tools/validate-links.sh Layer-3-Domain
```

---

## 🤖 Automation Scripts

### Work Management

**Sync with GitHub Project**
Synchronize `work-items.yaml` with the GitHub Project board.

```bash
# Pull latest state from GitHub (updates status, assignees)
./tools/sync-github-project.sh pull

# Push changes to GitHub (updates titles, descriptions)
./tools/sync-github-project.sh push

# Push specific items only (faster/safer)
./tools/sync-github-project.sh push --wbs-id WS-11100 --wbs-id WS-11101
```

**Archive Completed Work**
Clean up the `architecture-work/` folder by moving completed sessions to the archive.

```bash
# Scan for completed work sessions and archive them
./tools/archive-completed-work.py
```
*Requires `WORK-STATUS.md` with `status: Completed` (or Done/Closed) in the folder.*

### Validation & Maintenance

**Link Validator**
Ensures all markdown links point to valid files.

```bash
./tools/validate-links.sh
```

---

## 📚 Quick Reference

### Tool Installation

| Tool        | macOS Installation                       | Purpose                    |
|-------------|------------------------------------------|----------------------------|
| DrawIO      | `brew install --cask drawio`             | Visual diagrams            |
| PlantUML    | `brew install plantuml`                  | Text-based diagrams        |
| Pandoc      | `brew install pandoc`                    | PDF/Word export            |
| librsvg     | `brew install librsvg`                   | SVG support in PDF         |
| Mermaid CLI | `npm install -g @mermaid-js/mermaid-cli` | Inline diagrams (optional) |

### Common Commands

| Task                    | Command                          |
|-------------------------|----------------------------------|
| Export all DrawIO files | `./tools/export-drawio.sh`       |
| Generate PlantUML       | `./tools/generate-plantuml.sh`   |
| Export markdown to PDF  | `./tools/export-pdf.sh doc.md`   |
| Validate links          | `./tools/validate-links.sh`      |
| Open DrawIO file        | `open -a draw.io diagram.drawio` |
| Test PlantUML syntax    | `plantuml -syntax file.puml`     |

### File Structure

```
architecture/
├── TOOLING-GUIDE.md                    # This file
├── Layer-3-Domain/
│   ├── entity-models.drawio            # DrawIO source (commit)
│   ├── LOGICAL-ARCHITECTURE.md         # Documentation
│   └── images/
│       └── entity-models.drawio.svg    # Export (commit)
├── diagrams/
│   ├── src/
│   │   └── layer-3/
│   │       └── entity-model.puml       # PlantUML source (commit)
│   └── generated/
│       └── layer-3/
│           └── entity-model.svg        # Generated (commit)
└── tools/
    ├── export-drawio.sh                # DrawIO automation
    ├── generate-plantuml.sh            # PlantUML automation
    ├── export-pdf.sh                   # Pandoc automation
    └── validate-links.sh               # Link validation
```

---

## 🔗 Related Documentation

- [Copilot Instructions](/.github/copilot-instructions.md) - AI assistant guidelines
- [Architecture Overview](/README.md) - Repository structure
- [CDF Meta-Model Visual Models](/platform-reference/cdf-infra-docs/cdf-meta-model/VISUAL-MODELS.md) - Example usage

---

**Document Owner**: Architecture Team  
**Review Cycle**: Quarterly  
**Next Review**: March 2026  
**Change Process**: Pull request with architecture team approval
