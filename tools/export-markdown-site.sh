#!/bin/bash

###############################################################################
# export-markdown-site.sh
# 
# Purpose: Generate a static Hugo website from architecture documentation
# Usage: ./export-markdown-site.sh <source-folder> [output-zip-name]
# 
# Example:
#   ./export-markdown-site.sh .. architecture-docs.zip
#   ./export-markdown-site.sh ../architecture-repo architecture-docs.zip
# 
# Environment Variables:
#   EXCLUDE_PATTERNS - Comma-separated list of additional patterns to exclude
#                      Example: EXCLUDE_PATTERNS="drafts,private" ./export-markdown-site.sh ...
# 
# Dependencies: hugo (brew install hugo)
###############################################################################

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ASSETS_DIR="$SCRIPT_DIR/assets"

###############################################################################
# Functions
###############################################################################

print_header() {
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${BLUE}  $1${NC}"
    echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

print_step() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

check_dependencies() {
    print_header "Checking Dependencies"
    
    if ! command -v hugo &> /dev/null; then
        print_error "Hugo is not installed"
        echo "Install with: brew install hugo"
        exit 1
    fi
    
    local hugo_version=$(hugo version | grep -oE 'v[0-9]+\.[0-9]+\.[0-9]+' | head -1)
    print_step "Hugo $hugo_version installed"
}

create_hugo_theme() {
    print_header "Creating Hugo Theme"
    
    # Create theme structure
    mkdir -p "$THEME_DIR"/{layouts/{_default,partials,shortcodes},static/{css,images,js},archetypes}
    
    # Copy branding assets
    if [ -d "$ASSETS_DIR" ]; then
        print_step "Copying logo assets"
        cp "$ASSETS_DIR/"*.png "$THEME_DIR/static/images/" 2>/dev/null || true
        cp "$ASSETS_DIR/"*.svg "$THEME_DIR/static/images/" 2>/dev/null || true
    fi
    
    # Create theme.toml
    cat > "$THEME_DIR/theme.toml" << 'EOF'
name = "Architecture Documentation Theme"
license = "MIT"
description = "Custom Hugo theme for architecture documentation"
homepage = ""
tags = ["documentation", "technical"]
features = ["responsive", "search"]
min_version = "0.100.0"
EOF

    # Create base layout
    cat > "$THEME_DIR/layouts/_default/baseof.html" << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ .Title }} | {{ .Site.Title }}</title>
    <link rel="stylesheet" href="{{ "css/techseed-theme.css" | relURL }}">
    {{ block "head" . }}{{ end }}
</head>
<body>
    {{ partial "header.html" . }}
    
    <div class="container">
        <aside class="sidebar">
            {{ partial "sidebar.html" . }}
        </aside>
        
        <main class="content">
            {{ if not .IsHome }}
            {{ partial "breadcrumbs.html" . }}
            {{ end }}
            {{ block "main" . }}{{ end }}
        </main>
    </div>
    
    {{ partial "footer.html" . }}
    
    <script src="{{ "js/navigation.js" | relURL }}"></script>
</body>
</html>
EOF

    # Create single page layout
    cat > "$THEME_DIR/layouts/_default/single.html" << 'EOF'
{{ define "main" }}
<article class="documentation">
    <header class="doc-header">
        <h1>{{ .Title }}</h1>
        {{ if .Params.subtitle }}
        <p class="subtitle">{{ .Params.subtitle }}</p>
        {{ end }}
        {{ if .Date }}
        <div class="doc-meta">
            <span class="date">Last Updated: {{ .Date.Format "January 2, 2006" }}</span>
        </div>
        {{ end }}
    </header>
    
    <div class="doc-content">
        {{ .Content }}
    </div>
    
    {{ if or .NextInSection .PrevInSection }}
    <nav class="doc-navigation">
        {{ if .NextInSection }}
        <a href="{{ .NextInSection.RelPermalink }}" class="nav-prev">
            ← {{ .NextInSection.Title }}
        </a>
        {{ end }}
        {{ if .PrevInSection }}
        <a href="{{ .PrevInSection.RelPermalink }}" class="nav-next">
            {{ .PrevInSection.Title }} →
        </a>
        {{ end }}
    </nav>
    {{ end }}
</article>
{{ end }}
EOF

    # Create list layout
    cat > "$THEME_DIR/layouts/_default/list.html" << 'EOF'
{{ define "main" }}
<div class="section-list">
    <header class="section-header">
        <h1>{{ .Title }}</h1>
        {{ if .Content }}
        <div class="section-intro">
            {{ .Content }}
        </div>
        {{ end }}
    </header>
    
    {{ if .Sections }}
    <section class="subsections-overview">
        <h2>Subsections</h2>
        <div class="sections-grid">
            {{ range .Sections.ByTitle }}
            <a href="{{ .RelPermalink }}" class="section-card">
                <h3>{{ .Title }}</h3>
                <p>{{ .Params.description | default (printf "%d documents" (len .Pages)) }}</p>
            </a>
            {{ end }}
        </div>
    </section>
    {{ end }}
    
    {{ if .Pages }}
    <section class="pages-overview">
        <h2>{{ if .Sections }}Documents{{ else }}All Documents{{ end }}</h2>
        <div class="pages-list">
            {{ $featuredPages := slice }}
            {{ $regularPages := slice }}
            {{ range .Pages.ByTitle }}
            {{ if not .IsSection }}
            {{ $basename := lower .File.BaseFileName }}
            {{ if or (eq $basename "readme") (eq $basename "index") }}
            {{ $featuredPages = $featuredPages | append . }}
            {{ else }}
            {{ $regularPages = $regularPages | append . }}
            {{ end }}
            {{ end }}
            {{ end }}
            {{ $allPages := union $featuredPages $regularPages }}
            {{ range $allPages }}
            {{ $basename := lower .File.BaseFileName }}
            {{ if or (eq $basename "readme") (eq $basename "index") }}
            <article class="page-card featured">
                <h2><a href="{{ .RelPermalink }}">{{ .Title }}</a></h2>
                {{ if .Params.subtitle }}
                <p class="subtitle">{{ .Params.subtitle }}</p>
                {{ end }}
                {{ if .Summary }}
                <div class="summary">{{ .Summary }}</div>
                {{ end }}
            </article>
            {{ else }}
            <article class="page-card">
                <h2><a href="{{ .RelPermalink }}">{{ .Title }}</a></h2>
                {{ if .Params.subtitle }}
                <p class="subtitle">{{ .Params.subtitle }}</p>
                {{ end }}
                {{ if .Summary }}
                <div class="summary">{{ .Summary }}</div>
                {{ end }}
            </article>
            {{ end }}
            {{ end }}
        </div>
    </section>
    {{ end }}
</div>
{{ end }}
EOF

    # Create index layout
    cat > "$THEME_DIR/layouts/index.html" << 'EOF'
{{ define "main" }}
<div class="home">
    <header class="hero">
        {{ if (fileExists "static/images/hero-logo.svg") }}
        <img src="{{ "images/hero-logo.svg" | relURL }}" alt="{{ .Site.Title }}" class="hero-logo">
        {{ end }}
        <h2 class="hero-tagline">{{ .Site.Title }}</h2>
        {{ if .Site.Params.subtitle }}
        <p class="hero-subtitle">{{ .Site.Params.subtitle }}</p>
        {{ end }}
    </header>
    
    <div class="home-content">
        {{ .Content }}
    </div>
    
    {{ with .Site.GetPage "/documents" }}
    {{ if .Pages }}
    <section class="key-documents">
        <h2>📖 Key Documents</h2>
        <div class="pages-list">
            {{ $featuredPages := slice }}
            {{ $regularPages := slice }}
            {{ range .Pages.ByTitle }}
            {{ $basename := lower .File.BaseFileName }}
            {{ if or (eq $basename "readme") (eq $basename "index") }}
            {{ $featuredPages = $featuredPages | append . }}
            {{ else }}
            {{ $regularPages = $regularPages | append . }}
            {{ end }}
            {{ end }}
            {{ $allPages := union $featuredPages $regularPages }}
            {{ range $allPages }}
            {{ $basename := lower .File.BaseFileName }}
            {{ if or (eq $basename "readme") (eq $basename "index") }}
            <article class="page-card featured">
                <h2><a href="{{ .RelPermalink }}">{{ .Title }}</a></h2>
                {{ if .Params.subtitle }}
                <p class="subtitle">{{ .Params.subtitle }}</p>
                {{ end }}
                {{ if .Summary }}
                <div class="summary">{{ .Summary }}</div>
                {{ end }}
            </article>
            {{ else }}
            <article class="page-card">
                <h2><a href="{{ .RelPermalink }}">{{ .Title }}</a></h2>
                {{ if .Params.subtitle }}
                <p class="subtitle">{{ .Params.subtitle }}</p>
                {{ end }}
                {{ if .Summary }}
                <div class="summary">{{ .Summary }}</div>
                {{ end }}
            </article>
            {{ end }}
            {{ end }}
        </div>
    </section>
    {{ end }}
    {{ end }}
    
    <section class="sections-overview">
        <h2>Documentation Sections</h2>
        <div class="sections-grid">
            {{ range where .Site.Sections "Title" "!=" "Documents" }}
            <a href="{{ .RelPermalink }}" class="section-card">
                <h3>{{ .Title }}</h3>
                <p>{{ .Params.description | default (printf "%d documents" (len .Pages)) }}</p>
            </a>
            {{ end }}
        </div>
    </section>
</div>
{{ end }}
EOF

    # Create header partial
    cat > "$THEME_DIR/layouts/partials/header.html" << 'EOF'
<header class="site-header">
    <div class="header-content">
        <a href="{{ .Site.BaseURL }}" class="logo">
            {{ if (fileExists "static/images/hero-logo.svg") }}
            <img src="{{ "images/hero-logo.svg" | relURL }}" alt="{{ .Site.Title }}">
            {{ else }}
            <span class="logo-text">{{ .Site.Title }}</span>
            {{ end }}
        </a>
        <h1 class="site-title">{{ .Site.Title }}</h1>
        <nav class="main-nav">
            <button class="nav-toggle" aria-label="Toggle navigation">
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    </div>
</header>
EOF

    # Create sidebar partial
    cat > "$THEME_DIR/layouts/partials/sidebar.html" << 'EOF'
<nav class="sidebar-nav">
    <div class="nav-section">
        <a href="{{ .Site.BaseURL }}" class="nav-home">🏠 Home</a>
    </div>
    
    {{ range .Site.Sections.ByTitle }}
    <div class="nav-section">
        <a href="{{ .RelPermalink }}" class="nav-section-link">
            <h3>{{ .Title | humanize | title }}</h3>
        </a>
        <ul>
            {{ $featuredPages := slice }}
            {{ $regularPages := slice }}
            {{ range .Pages.ByTitle }}
            {{ $basename := lower .File.BaseFileName }}
            {{ if or (eq $basename "readme") (eq $basename "index") }}
            {{ $featuredPages = $featuredPages | append . }}
            {{ else }}
            {{ $regularPages = $regularPages | append . }}
            {{ end }}
            {{ end }}
            {{ $allPages := union $featuredPages $regularPages }}
            {{ range first 20 $allPages }}
            {{ $basename := lower .File.BaseFileName }}
            <li>
                <a href="{{ .RelPermalink }}" {{ if eq $.RelPermalink .RelPermalink }}class="active"{{ end }}>
                    {{ if or (eq $basename "readme") (eq $basename "index") }}⭐ {{ end }}{{ .Title }}
                </a>
            </li>
            {{ end }}
            {{ if gt (len .Pages) 20 }}
            <li class="nav-more">
                <a href="{{ .RelPermalink }}">+ {{ sub (len .Pages) 20 }} more...</a>
            </li>
            {{ end }}
        </ul>
    </div>
    {{ end }}
</nav>
EOF

    # Create breadcrumbs partial
    cat > "$THEME_DIR/layouts/partials/breadcrumbs.html" << 'EOF'
<nav class="breadcrumbs" aria-label="breadcrumb">
    <ol class="breadcrumb-list">
        <li class="breadcrumb-item">
            <a href="{{ .Site.BaseURL }}">🏠 Home</a>
        </li>
        {{ range .Ancestors.Reverse }}
        <li class="breadcrumb-item">
            <span class="breadcrumb-separator">/</span>
            <a href="{{ .RelPermalink }}">{{ .Title }}</a>
        </li>
        {{ end }}
        <li class="breadcrumb-item active">
            <span class="breadcrumb-separator">/</span>
            <span>{{ .Title }}</span>
        </li>
    </ol>
</nav>
EOF

    # Create footer partial
    cat > "$THEME_DIR/layouts/partials/footer.html" << 'EOF'
<footer class="site-footer">
    <div class="footer-content">
        <p>&copy; {{ now.Format "2006" }} {{ .Site.Params.author | default "Architecture Team" }}. All rights reserved.</p>
        <p class="generated">Generated {{ now.Format "2006-01-02 15:04:05" }} | Documentation Export</p>
        {{ if .Site.Params.gitRepo }}
        <p class="git-info">{{ .Site.Params.gitRepo }}</p>
        {{ end }}
    </div>
</footer>
EOF

    # Create CSS
    cat > "$THEME_DIR/static/css/theme.css" << 'EOF'
/* Architecture Documentation Theme */

:root {
    /* Visual Profile Colors */
    --color-empathy: #496046;        /* Primary green - sustainability */
    --color-empathy-dark: #3a4d38;
    --color-fearless: #CF6843;       /* Accent orange - innovation */
    --color-fearless-dark: #b5563a;
    --color-tech: #314561;           /* Navy blue - technology */
    --color-tech-dark: #253649;
    --color-inclusive: #FEFBF0;      /* Warm cream background */
    --color-professional: #313131;   /* Charcoal text */
    --color-responsible: #DAD9D9;    /* Light gray borders */
    
    /* Semantic color mappings */
    --color-primary: var(--color-empathy);
    --color-primary-dark: var(--color-empathy-dark);
    --color-accent: var(--color-fearless);
    --color-accent-dark: var(--color-fearless-dark);
    --color-text: var(--color-professional);
    --color-text-light: #5a5a5a;
    --color-bg: #ffffff;
    --color-bg-alt: #f7f7f7;
    --color-bg-warm: var(--color-inclusive);
    --color-border: var(--color-responsible);
    --sidebar-width: 280px;
    --header-height: 70px;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    line-height: 1.65;
    color: var(--color-text);
    background: var(--color-bg-warm);
    font-weight: 400;
}

/* Header */
.site-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: var(--header-height);
    background: var(--color-primary);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 1000;
}

.header-content {
    max-width: 100%;
    height: 100%;
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
}

.site-header .logo {
    display: flex;
    align-items: center;
}

.site-header .logo img {
    height: 55px;
    width: auto;
}

.site-title {
    margin: 0;
    font-size: 1.75rem;
    font-weight: 600;
    color: white;
    letter-spacing: -0.5px;
    flex: 1;
}

/* Breadcrumbs */
.breadcrumbs {
    background: var(--color-bg-alt);
    border-bottom: 1px solid var(--color-border);
    padding: 0.75rem 2rem;
    margin: -2rem -2rem 2rem -2rem;
    font-size: 0.9rem;
}

.breadcrumb-list {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin: 0;
    padding: 0;
    gap: 0.25rem;
}

.breadcrumb-item {
    display: flex;
    align-items: center;
}

.breadcrumb-separator {
    color: var(--color-text-light);
    margin: 0 0.5rem;
    font-weight: 300;
}

.breadcrumb-item a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color 0.2s;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
}

.breadcrumb-item a:hover {
    color: var(--color-accent);
    background: rgba(244, 121, 32, 0.1);
}

.breadcrumb-item.active span {
    color: var(--color-text);
    font-weight: 600;
}

/* Container Layout */
.container {
    display: flex;
    margin-top: var(--header-height);
    min-height: calc(100vh - var(--header-height));
}

/* Sidebar */
.sidebar {
    width: var(--sidebar-width);
    background: var(--color-bg-alt);
    border-right: 1px solid var(--color-border);
    position: fixed;
    top: var(--header-height);
    left: 0;
    bottom: 0;
    overflow-y: auto;
    padding: 2rem 1rem;
}

.sidebar-nav .nav-home {
    display: block;
    padding: 0.75rem 1rem;
    margin-bottom: 1rem;
    background: var(--color-primary);
    color: white;
    text-decoration: none;
    border-radius: 6px;
    font-weight: 500;
}

.nav-section {
    margin-bottom: 2rem;
}

.nav-section h3 {
    font-size: 0.85rem;
    text-transform: uppercase;
    color: var(--color-primary);
    margin-bottom: 0.5rem;
    padding: 0 0.5rem;
    font-weight: 600;
    letter-spacing: 0.5px;
}

.nav-section-link {
    display: block;
    text-decoration: none;
    color: inherit;
    transition: opacity 0.2s ease;
}

.nav-section-link:hover {
    opacity: 0.85;
}

.nav-section-link:hover h3 {
    color: var(--color-accent);
}

.nav-section ul {
    list-style: none;
    padding-left: 0.75rem;
}

.nav-section ul li {
    margin: 0;
}

.nav-section ul li a {
    display: block;
    padding: 0.35rem 1rem;
    color: var(--color-text);
    text-decoration: none;
    border-radius: 4px;
    transition: background 0.2s, color 0.2s;
    font-size: 0.9rem;
    line-height: 1.4;
}

.nav-section ul li a:hover {
    background: rgba(45, 95, 109, 0.1);
    color: var(--color-primary);
}

.nav-section ul li a.active {
    background: var(--color-primary);
    color: white;
    font-weight: 500;
}

.nav-section ul li.nav-more {
    margin-top: 0.5rem;
    font-style: italic;
}

.nav-section ul li.nav-more a {
    color: var(--color-accent);
    font-size: 0.9rem;
}

/* Main Content */
.content {
    flex: 1;
    margin-left: var(--sidebar-width);
    padding: 3rem;
    max-width: calc(100% - var(--sidebar-width));
}

/* Documentation Article */
.documentation {
    max-width: 900px;
}

.doc-header {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 2px solid var(--color-border);
}

.doc-header h1 {
    font-size: 2.5rem;
    color: var(--color-primary);
    margin-bottom: 0.5rem;
    line-height: 1.2;
}

.doc-header .subtitle {
    font-size: 1.2rem;
    color: var(--color-text-light);
    margin-bottom: 1rem;
}

.doc-meta {
    display: flex;
    gap: 1.5rem;
    font-size: 0.9rem;
    color: var(--color-text-light);
}

/* Content Styling */
.doc-content {
    font-size: 1.05rem;
    line-height: 1.8;
}

.doc-content h2 {
    font-size: 1.8rem;
    color: var(--color-primary);
    margin-top: 2.5rem;
    margin-bottom: 1rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--color-border);
}

.doc-content h3 {
    font-size: 1.4rem;
    color: var(--color-primary-dark);
    margin-top: 2rem;
    margin-bottom: 0.75rem;
}

.doc-content h4 {
    font-size: 1.2rem;
    color: var(--color-text);
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
}

.doc-content p {
    margin-bottom: 1rem;
}

.doc-content ul, .doc-content ol {
    margin: 1rem 0 1rem 2rem;
}

.doc-content li {
    margin-bottom: 0.5rem;
}

.doc-content code {
    background: var(--color-bg-alt);
    padding: 0.2rem 0.4rem;
    border-radius: 3px;
    font-family: "SF Mono", Monaco, "Cascadia Code", "Courier New", monospace;
    font-size: 0.9em;
    color: var(--color-accent-dark);
}

.doc-content pre {
    background: #1e1e1e;
    color: #d4d4d4;
    padding: 1.5rem;
    border-radius: 6px;
    overflow-x: auto;
    margin: 1.5rem 0;
}

.doc-content pre code {
    background: none;
    padding: 0;
    color: inherit;
    font-size: 0.9rem;
}

.doc-content blockquote {
    border-left: 4px solid var(--color-accent);
    padding: 1rem 1.5rem;
    margin: 1.5rem 0;
    background: var(--color-bg-alt);
    font-style: italic;
}

.doc-content table {
    width: 100%;
    border-collapse: collapse;
    margin: 1.5rem 0;
}

.doc-content th {
    background: var(--color-primary);
    color: white;
    padding: 0.75rem;
    text-align: left;
    font-weight: 600;
}

.doc-content td {
    padding: 0.75rem;
    border-bottom: 1px solid var(--color-border);
}

.doc-content tr:hover {
    background: var(--color-bg-alt);
}

.doc-content img {
    max-width: 100%;
    height: auto;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    margin: 1.5rem 0;
}

/* Navigation between pages */
.doc-navigation {
    display: flex;
    justify-content: space-between;
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 2px solid var(--color-border);
    position: relative;
    z-index: 10;
}

.doc-navigation a {
    padding: 0.75rem 1.5rem;
    background: var(--color-accent);
    color: white;
    text-decoration: none;
    border-radius: 6px;
    transition: all 0.2s ease;
    font-weight: 500;
    position: relative;
    z-index: 11;
}

.doc-navigation a:hover {
    background: var(--color-accent-dark);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(207, 104, 67, 0.3);
}

/* Home Page */
.home {
    max-width: 1200px;
    margin: 0 auto;
}

.hero {
    text-align: center;
    padding: 2rem 0;
    margin-bottom: 3rem;
}

.hero-logo {
    max-width: 280px;
    margin-bottom: 1rem;
}

.hero-tagline {
    font-size: 1.6rem;
    color: var(--color-primary);
    font-weight: 400;
    margin-bottom: 0.5rem;
    letter-spacing: -0.3px;
}

.hero-subtitle {
    font-size: 1.2rem;
    color: var(--color-text-light);
    font-weight: 300;
    line-height: 1.5;
}

.sections-overview {
    margin: 4rem 0;
}

.sections-overview h2,
.key-documents h2 {
    font-size: 1.85rem;
    color: var(--color-text);
    margin-bottom: 2rem;
    text-align: center;
    font-weight: 500;
    letter-spacing: -0.5px;
}

.sections-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.section-card {
    background: white;
    border: 2px solid var(--color-border);
    padding: 2rem;
    border-radius: 8px;
    text-decoration: none;
    transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.section-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(74, 124, 89, 0.15);
    border-color: var(--color-accent);
}

.section-card h3 {
    color: var(--color-primary);
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
}

.section-card p {
    color: var(--color-text-light);
}

/* Section List */
.section-list {
    max-width: 1200px;
}

.section-header {
    margin-bottom: 3rem;
}

.section-header h1 {
    font-size: 2.5rem;
    color: var(--color-primary);
    margin-bottom: 1rem;
}

.subsections-overview {
    margin-bottom: 3rem;
}

.subsections-overview h2,
.pages-overview h2 {
    font-size: 1.65rem;
    color: var(--color-text);
    margin-bottom: 1.5rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--color-border);
    font-weight: 500;
    letter-spacing: -0.3px;
}

.pages-list {
    display: grid;
    gap: 2rem;
}

.page-card {
    background: white;
    border: 2px solid var(--color-border);
    padding: 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
}

.page-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(74, 124, 89, 0.12);
    border-color: var(--color-accent);
    background: linear-gradient(to bottom, rgba(247, 250, 252, 0.5), white);
}

.page-card::after {
    content: '→ Open Document';
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    padding: 0.4rem 1rem;
    background: var(--color-accent);
    color: white;
    border-radius: 4px;
    font-size: 0.85rem;
    font-weight: 600;
    opacity: 0;
    transform: translateX(-10px);
    transition: all 0.3s ease;
    pointer-events: none;
    z-index: 2;
}

.page-card:hover::after {
    opacity: 1;
    transform: translateX(0);
}

.page-card h2 {
    margin: 0 0 0.5rem 0;
    font-size: 1.2rem;
    padding-right: 140px;
}

.page-card h2 a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color 0.2s;
}

.page-card h2 a:hover {
    color: var(--color-accent);
}

.page-card h2 a::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 0;
}

.page-card .subtitle {
    color: var(--color-text-light);
    margin-bottom: 0.75rem;
    font-size: 0.95rem;
}

.page-card .summary {
    color: var(--color-text);
    line-height: 1.6;
    font-size: 0.95rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.page-card.featured {
    background: linear-gradient(135deg, #fefcf8 0%, #f0f7f0 100%);
    border: 2px solid var(--color-accent-light);
    box-shadow: 0 2px 8px rgba(74, 124, 89, 0.08);
}

.page-card.featured h2::before {
    content: '⭐ ';
    color: var(--color-accent);
}

/* Footer */
.site-footer {
    background: linear-gradient(to bottom, var(--color-bg-warm) 0%, var(--color-bg-alt) 100%);
    border-top: 1px solid var(--color-border);
    padding: 2.5rem 2rem 2rem;
    text-align: center;
    color: var(--color-text-light);
}

.footer-signature {
    font-size: 1.1rem;
    color: var(--color-primary);
    margin-bottom: 0.5rem;
    letter-spacing: -0.2px;
}

.footer-meta {
    font-size: 0.85rem;
    color: var(--color-text-light);
    margin: 0;
}

.generated {
    font-size: 0.75rem;
    opacity: 0.7;
}

.git-info {
    font-size: 0.75rem;
    opacity: 0.7;
    font-family: "SF Mono", Monaco, monospace;
}

/* Responsive */
@media (max-width: 1024px) {
    .sidebar {
        width: 240px;
    }
    
    .content {
        margin-left: 240px;
    }
}

@media (max-width: 768px) {
    .sidebar {
        transform: translateX(-100%);
        transition: transform 0.3s;
    }
    
    .sidebar.open {
        transform: translateX(0);
    }
    
    .content {
        margin-left: 0;
        padding: 2rem 1rem;
    }
    
    .nav-toggle {
        display: block;
    }
}

/* Print styles */
@media print {
    .site-header,
    .sidebar,
    .doc-navigation,
    .site-footer {
        display: none;
    }
    
    .content {
        margin-left: 0;
        max-width: 100%;
    }
}
EOF

    # Create navigation JavaScript
    cat > "$THEME_DIR/static/js/navigation.js" << 'EOF'
// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (navToggle && sidebar) {
        navToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(event.target) && !navToggle.contains(event.target)) {
                    sidebar.classList.remove('open');
                }
            }
        });
    }
});
EOF

    print_step "Hugo theme created at: $THEME_DIR"
}

copy_markdown_structure() {
    local source_dir="$1"
    local temp_dir="$2"
    
    print_header "Copying Markdown Structure"
    
    # Default exclusion list (folders and files to skip)
    local exclude_patterns=(
        ".github"
        ".vscode"
        ".git"
        "node_modules"
        "tools"
        ".DS_Store"
        "tmp"
        "__pycache__"
        ".idea"
        "archive"
        "dist"
        "build"
        "target"
        ".next"
        ".nuxt"
    )
    
    # Add custom exclusions from environment variable
    if [ -n "$EXCLUDE_PATTERNS" ]; then
        IFS=',' read -ra custom_patterns <<< "$EXCLUDE_PATTERNS"
        for pattern in "${custom_patterns[@]}"; do
            exclude_patterns+=("$(echo "$pattern" | xargs)")  # trim whitespace
        done
        print_step "Added ${#custom_patterns[@]} custom exclusion patterns"
    fi
    
    # Build find exclude arguments
    local find_excludes=""
    for pattern in "${exclude_patterns[@]}"; do
        find_excludes="$find_excludes -not -path '*/$pattern/*' -not -name '$pattern'"
    done
    
    # Create Hugo content directory
    local content_dir="$temp_dir/content"
    mkdir -p "$content_dir"
    
    # Find and copy all markdown files, preserving structure
    local count=0
    local skipped=0
    while IFS= read -r -d '' file; do
        # Check if file should be excluded
        local should_skip=false
        for pattern in "${exclude_patterns[@]}"; do
            if [[ "$file" == *"/$pattern/"* ]] || [[ "$file" == *"/$pattern" ]]; then
                should_skip=true
                ((skipped++))
                break
            fi
        done
        
        if [ "$should_skip" = true ]; then
            continue
        fi
        
        # Get relative path
        local rel_path="${file#$source_dir/}"
        # Remove leading ./ if present
        rel_path="${rel_path#./}"
        
        # If file is at root level (no directory separator), put it in a "Documents" section
        if [[ "$rel_path" != */* ]]; then
            rel_path="Documents/$rel_path"
        fi
        
        local target_filename=""
        local filename=$(basename "$rel_path")
        local dirname=$(dirname "$rel_path")
        
        if [[ "$filename" == *"_sv-se.md" ]]; then
            # Swedish translation
            local base_name="${filename%_sv-se.md}"
            target_filename="${base_name}.sv.md"
        else
            # Default English
            local base_name="${filename%.md}"
            target_filename="${base_name}.en.md"
        fi
        
        local target="$content_dir/$dirname/$target_filename"
        
        # Create target directory
        mkdir -p "$(dirname "$target")"
        
        # Copy file and ensure it has front matter
        # Convert .md links to .html for Hugo (since uglyURLs=true)
        # Also handle _sv-se.md links converting to .html
        if head -n 1 "$file" | grep -q "^---$"; then
            # Already has front matter - convert .md links to .html
            sed -E 's/\[([^]]+)\]\(([^)]+)_sv-se\.md\)/[\1](\2.html)/g; s/\[([^]]+)\]\(([^)]+)\.md\)/[\1](\2.html)/g' "$file" > "$target"
        else
            # Add minimal front matter and convert .md links to .html
            local title=$(basename "$file" .md | sed 's/_sv-se//' | sed 's/-/ /g' | sed 's/_/ /g')
            {
                echo "---"
                echo "title: \"$title\""
                echo "---"
                echo ""
                sed -E 's/\[([^]]+)\]\(([^)]+)_sv-se\.md\)/[\1](\2.html)/g; s/\[([^]]+)\]\(([^)]+)\.md\)/[\1](\2.html)/g' "$file"
            } > "$target"
        fi
        ((count++))
    done < <(find "$source_dir" -name "*.md" -type f -print0)
    
    print_step "Copied $count markdown files"
    if [ $skipped -gt 0 ]; then
        print_step "Skipped $skipped excluded files"
    fi
    
    # Create _index.md for each directory to make it a section
    while IFS= read -r -d '' dir; do
        local rel_path="${dir#$content_dir/}"
        if [ ! -f "$dir/_index.md" ]; then
            local section_name=$(basename "$dir" | sed 's/-/ /g' | sed 's/_/ /g')
            cat > "$dir/_index.md" << EOF
---
title: "$section_name"
---
EOF
        fi
    done < <(find "$content_dir" -type d -print0)
    
    print_step "Created section index files"
    
    # Copy images and diagrams
    local images_count=0
    for ext in png jpg jpeg svg gif; do
        while IFS= read -r -d '' file; do
            local rel_path="${file#$source_dir/}"
            local target="$temp_dir/static/$rel_path"
            mkdir -p "$(dirname "$target")"
            cp "$file" "$target"
            ((images_count++))
        done < <(find "$source_dir" -name "*.$ext" -type f -print0)
    done
    
    if [ $images_count -gt 0 ]; then
        print_step "Copied $images_count image files"
    fi
    
    # Create index page if it doesn't exist
    if [ ! -f "$content_dir/_index.md" ]; then
        cat > "$content_dir/_index.md" << EOF
---
title: "Documentation Home"
---

Welcome to the documentation site.
EOF
        print_step "Created index page"
    fi
}

create_hugo_config() {
    local temp_dir="$1"
    local site_title="$2"
    local git_info="$3"
    
    print_header "Creating Hugo Configuration"
    
    cat > "$temp_dir/hugo.toml" << EOF
baseURL = '/'
defaultContentLanguage = 'en'
title = '$site_title'
theme = 'techseed-theme'

# Enable relative URLs for offline viewing (file:// protocol)
relativeURLs = true

# Use .html extensions for better offline compatibility
uglyURLs = true

[languages]
  [languages.en]
    languageName = 'English'
    weight = 1
    title = '$site_title'
  [languages.sv]
    languageName = 'Svenska'
    weight = 2
    title = '$site_title (SV)'

[params]
  subtitle = 'Technical Documentation'
  author = 'Architecture Team'
  gitRepo = '$git_info'

[markup]
  [markup.goldmark]
    [markup.goldmark.renderer]
      unsafe = true
  [markup.highlight]
    style = 'monokai'
    lineNos = false
    lineNumbersInTable = false

[outputs]
  home = ['HTML']
  section = ['HTML']
  page = ['HTML']
EOF

    print_step "Hugo configuration created"
}

build_hugo_site() {
    local temp_dir="$1"
    
    print_header "Building Hugo Site"
    
    # Copy theme to temp directory instead of linking
    # This allows the script to be run from any directory
    mkdir -p "$temp_dir/themes"
    cp -r "$THEME_DIR" "$temp_dir/themes/techseed-theme"
    print_step "Copied theme to build directory"
    
    # Build site
    cd "$temp_dir"
    hugo --minify --cleanDestinationDir
    
    if [ $? -eq 0 ]; then
        print_step "Hugo site built successfully"
        print_step "Output: $temp_dir/public/"
    else
        print_error "Hugo build failed"
        exit 1
    fi
}

create_zip() {
    local temp_dir="$1"
    local output_zip="$2"
    
    print_header "Creating Distribution Package"
    
    cd "$temp_dir/public"
    zip -r "$output_zip" . -x "*.DS_Store"
    
    local zip_size=$(du -h "$output_zip" | cut -f1)
    print_step "Created: $output_zip ($zip_size)"
}

###############################################################################
# Main Script
###############################################################################

print_header "Markdown to Hugo Static Site Generator"
echo "Architecture Documentation Export Tool"
echo ""

# Check arguments
if [ $# -lt 1 ]; then
    print_error "Usage: $0 <source-folder> [output-zip-name]"
    echo ""
    echo "Examples:"
    echo "  $0 ../Applications/Database"
    echo "  $0 ../Applications/Database biztalk-docs.zip"
    echo "  $0 .. complete-assessment.zip"
    exit 1
fi

SOURCE_DIR="$(cd "$1" && pwd)"
OUTPUT_ZIP="${2:-docs-export-$(date +%Y%m%d-%H%M%S).zip}"

# Ensure absolute path for output
if [[ "$OUTPUT_ZIP" != /* ]]; then
    OUTPUT_ZIP="$(pwd)/$OUTPUT_ZIP"
fi

echo "Source: $SOURCE_DIR"
echo "Output: $OUTPUT_ZIP"
echo ""

# Check dependencies
check_dependencies

# Create temporary directory
TEMP_DIR=$(mktemp -d)
print_step "Working directory: $TEMP_DIR"

# Create Hugo theme in temp directory
THEME_DIR="$TEMP_DIR/hugo-theme-techseed"
create_hugo_theme

# Copy markdown structure
copy_markdown_structure "$SOURCE_DIR" "$TEMP_DIR"

# Detect git repository information
GIT_INFO=""
if [ -d "$SOURCE_DIR/.git" ] || git -C "$SOURCE_DIR" rev-parse --git-dir > /dev/null 2>&1; then
    cd "$SOURCE_DIR"
    GIT_REPO=$(basename $(git config --get remote.origin.url 2>/dev/null || echo "local-repo") .git)
    GIT_BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "unknown")
    GIT_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")
        
        # Clean up newlines/whitespace
        GIT_REPO=$(echo "$GIT_REPO" | tr -d '\n')
        GIT_BRANCH=$(echo "$GIT_BRANCH" | tr -d '\n')
        GIT_COMMIT=$(echo "$GIT_COMMIT" | tr -d '\n')
        
        GIT_INFO="${GIT_REPO} | ${GIT_BRANCH}@${GIT_COMMIT}"
        print_step "Git repository detected: $GIT_INFO"
        cd - > /dev/null
    fi

DIR_NAME="$(basename "$SOURCE_DIR")"
SITE_TITLE="$(echo "$DIR_NAME" | sed 's/-/ /g; s/\b\(.\)/\u\1/g') Documentation"
create_hugo_config "$TEMP_DIR" "$SITE_TITLE" "$GIT_INFO"

# Build Hugo site
build_hugo_site "$TEMP_DIR"

# Remove existing ZIP if it exists
if [ -f "$OUTPUT_ZIP" ]; then
    print_step "Removing existing ZIP file"
    rm "$OUTPUT_ZIP"
fi

# Create zip file
create_zip "$TEMP_DIR" "$OUTPUT_ZIP"

# Cleanup
print_header "Cleanup"
rm -rf "$TEMP_DIR"
print_step "Removed temporary files"

# Summary
print_header "✓ Complete!"
echo ""
echo "Your static site is ready:"
echo "  📦 Package: $OUTPUT_ZIP"
echo ""
echo "To preview locally:"
echo "  1. Unzip the package: unzip $OUTPUT_ZIP -d preview"
echo "  2. Serve with Python: cd preview && python3 -m http.server 8000"
echo "  3. Open: http://localhost:8000"
echo ""
print_step "Done!"
