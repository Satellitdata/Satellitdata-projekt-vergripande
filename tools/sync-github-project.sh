#!/bin/bash
# Sync Architecture Repository Program backlog with GitHub Projects
# Usage: ./sync-github-project.sh [command] [options]
#
# This is a wrapper script that calls the Python sync tools.
# For direct use, see tools/github-sync/pull-project-state.py and push-to-github.py

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
PYTHON_SYNC_DIR="$SCRIPT_DIR/github-sync"
YAML_FILE="${WORK_ITEMS_YAML:-$REPO_ROOT/1-FOUNDATIONS/PROGRAM-MANAGEMENT/backlog/work-items.yaml}"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_header() {
    echo -e "${BLUE}=== $1 ===${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Pull project state from GitHub to YAML
pull() {
    print_header "Pulling GitHub Project state to work-items.yaml"
    
    if [ ! -f "$PYTHON_SYNC_DIR/pull-project-state.py" ]; then
        print_error "Python sync script not found: $PYTHON_SYNC_DIR/pull-project-state.py"
        exit 1
    fi
    
    python3 "$PYTHON_SYNC_DIR/pull-project-state.py" --output "$YAML_FILE"
}

# Push YAML changes to GitHub
push() {
    local args=()
    local prev_arg=""
    
    # Parse all arguments for dry-run, force, and wbs-id flags
    for arg in "$@"; do
        if [ "$arg" = "--dry-run" ] || [ "$arg" = "--force" ]; then
            args+=("$arg")
        elif [[ "$arg" =~ ^--wbs-id=.+$ ]]; then
            # Support --wbs-id=WS-11110 (value after '=' must be non-empty)
            args+=("$arg")
        elif [ "$arg" = "--wbs-id" ]; then
            # Support --wbs-id WS-11110 (value provided as next argument)
            args+=("$arg")
        elif [[ "$prev_arg" = "--wbs-id" ]]; then
            args+=("$arg")
        fi
        prev_arg="$arg"
    done
    
    print_header "Pushing work-items.yaml changes to GitHub"
    
    if [ ! -f "$PYTHON_SYNC_DIR/push-to-github.py" ]; then
        print_error "Python sync script not found: $PYTHON_SYNC_DIR/push-to-github.py"
        exit 1
    fi
    
    python3 "$PYTHON_SYNC_DIR/push-to-github.py" "$YAML_FILE" "${args[@]}"
}

# Get specific issue details
get_issue() {
    local issue_number="$1"
    
    if [ -z "$issue_number" ]; then
        print_error "Issue number required"
        echo "Usage: $0 get-issue <issue-number>"
        exit 1
    fi
    
    print_header "Fetching Issue #$issue_number"
    
    # Check if issue exists in YAML
    if grep -q "issue_number: $issue_number" "$YAML_FILE"; then
        print_success "Found in work-items.yaml"
        echo ""
        
        # Extract and display the issue
        python3 -c "
import yaml
with open('$YAML_FILE', 'r') as f:
    data = yaml.safe_load(f)
    for item in data['work_items']:
        if item['issue_number'] == $issue_number:
            print(f\"Title: {item['title']}\")
            print(f\"WBS ID: {item.get('wbs_id', 'N/A')}\")
            print(f\"WBS Type: {item.get('wbs_type', 'N/A')}\")
            print(f\"Parent: #{item.get('parent')} if item.get('parent') else 'None'\")
            print(f\"Priority: {item.get('priority', 'N/A')}\")
            print(f\"Effort: {item.get('effort_days', 0)} days\")
            print(f\"Work Stream: {item.get('work_stream', 'N/A')}\")
            print(f\"Status: {item.get('status', 'N/A')}\")
            print(f\"\\nDescription:\\n{item.get('description', 'No description')}\")
            break
"
    else
        print_warning "Not found in local work-items.yaml"
        print_warning "Try: $0 pull"
    fi
}

# Compare two YAML versions
compare() {
    local old_file="${1:-}"
    local new_file="${2:-$YAML_FILE}"
    
    if [ -z "$old_file" ]; then
        print_error "Old YAML file required"
        echo "Usage: $0 compare <old-yaml> [<new-yaml>]"
        exit 1
    fi
    
    if [ ! -f "$old_file" ]; then
        print_error "Old YAML file not found: $old_file"
        exit 1
    fi
    
    if [ ! -f "$new_file" ]; then
        print_error "New YAML file not found: $new_file"
        exit 1
    fi
    
    print_header "Comparing YAML files"
    python3 "$PYTHON_SYNC_DIR/compare-yaml.py" "$old_file" "$new_file" --output comparison-report.md
    
    if [ -f "comparison-report.md" ]; then
        print_success "Report saved to comparison-report.md"
    fi
}

# Sync milestones
sync_milestones() {
    print_header "Syncing Milestones from PROGRESS-TRACKER.md to GitHub"
    
    if [ ! -f "$PYTHON_SYNC_DIR/sync-milestones.py" ]; then
        print_error "Python sync script not found: $PYTHON_SYNC_DIR/sync-milestones.py"
        exit 1
    fi
    
    python3 "$PYTHON_SYNC_DIR/sync-milestones.py"
}

# Show project summary
show_summary() {
    print_header "Project Summary from work-items.yaml"
    
    if [ ! -f "$YAML_FILE" ]; then
        print_error "work-items.yaml not found: $YAML_FILE"
        print_warning "Run: $0 pull"
        exit 1
    fi
    
    python3 -c "
import yaml
with open('$YAML_FILE', 'r') as f:
    data = yaml.safe_load(f)
    items = data['work_items']
    
    print(f'Total Items: {len(items)}')
    print()
    
    # Count by type
    types = {}
    for item in items:
        wbs_type = item.get('wbs_type', 'Unknown')
        types[wbs_type] = types.get(wbs_type, 0) + 1
    
    print('By Type:')
    for wbs_type, count in sorted(types.items()):
        print(f'  {wbs_type}: {count}')
    print()
    
    # Count by work stream
    streams = {}
    for item in items:
        stream = item.get('work_stream', 'Unknown')
        streams[stream] = streams.get(stream, 0) + 1
    
    print('By Work Stream:')
    for stream, count in sorted(streams.items()):
        print(f'  {stream}: {count}')
    print()
    
    # List epics
    print('Epics:')
    for item in items:
        if item.get('wbs_type') == 'Epic':
            print(f\"  #{item['issue_number']}: {item['title']}\")
"
}

# Create new GitHub Project with custom fields
create_project() {
    local org="${GH_ORG:-}"
    local repo="${GH_REPO:-}"
    local title="${PROJECT_TITLE:-}"
    
    # Parse arguments
    while [[ $# -gt 0 ]]; do
        case $1 in
            --org)
                org="$2"
                shift 2
                ;;
            --repo)
                repo="$2"
                shift 2
                ;;
            --title)
                title="$2"
                shift 2
                ;;
            *)
                print_error "Unknown option: $1"
                echo "Usage: $0 create --org <org> --repo <repo> --title <title>"
                exit 1
                ;;
        esac
    done
    
    # Validate required arguments
    if [ -z "$org" ]; then
        print_error "Organization required (use --org or set GH_ORG)"
        echo "Usage: $0 create --org <org> --repo <repo> --title <title>"
        exit 1
    fi
    
    if [ -z "$repo" ]; then
        print_error "Repository required (use --repo or set GH_REPO)"
        echo "Usage: $0 create --org <org> --repo <repo> --title <title>"
        exit 1
    fi
    
    if [ -z "$title" ]; then
        print_error "Project title required (use --title or set PROJECT_TITLE)"
        echo "Usage: $0 create --org <org> --repo <repo> --title <title>"
        exit 1
    fi
    
    print_header "GitHub Project Setup"
    
    echo ""
    echo "Organization: $org"
    echo "Repository:   $repo"
    echo "Project:      $title"
    echo ""
    
    # Check prerequisites
    print_header "Checking prerequisites"
    
    if ! command -v gh &> /dev/null; then
        print_error "GitHub CLI (gh) is not installed"
        echo "   Install from: https://cli.github.com/"
        exit 1
    fi
    
    if ! gh auth status &> /dev/null; then
        print_error "GitHub CLI is not authenticated"
        echo "   Run: gh auth login"
        exit 1
    fi
    
    print_success "All prerequisites met"
    echo ""
    
    # Confirm with user
    print_warning "This will create a new GitHub Project with:"
    echo "  • Custom fields: Priority, Work Stream, WBS ID, WBS Type, Effort Days"
    echo "  • Repository link to $org/$repo"
    echo "  • Project in organization: $org"
    echo ""
    read -p "Continue? (y/N) " -n 1 -r
    echo ""
    
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Aborted."
        exit 0
    fi
    
    # Check if create-project.py exists
    if [ ! -f "$PYTHON_SYNC_DIR/create-project.py" ]; then
        print_error "Python script not found: $PYTHON_SYNC_DIR/create-project.py"
        exit 1
    fi
    
    # Run Python script to create project
    echo ""
    python3 "$PYTHON_SYNC_DIR/create-project.py" \
        --org "$org" \
        --title "$title" \
        --repo "$repo"
    
    echo ""
    print_success "Setup complete!"
    echo ""
}

# Main command router
case "${1:-help}" in
    pull)
        pull
        ;;
    push)
        shift
        push "$@"
        ;;
    get-issue)
        shift
        get_issue "$@"
        ;;
    compare)
        shift
        compare "$@"
        ;;
    sync-milestones)
        sync_milestones
        ;;
    summary)
        show_summary
        ;;
    create|setup)
        shift
        create_project "$@"
        ;;
    help|*)
        cat << EOF
${BLUE}GitHub Project Sync Tool${NC}
Usage: $0 <command> [options]

${GREEN}Commands:${NC}
    ${YELLOW}create${NC}                   Create new GitHub Project with custom fields
    ${YELLOW}pull${NC}                     Pull current GitHub Project state to work-items.yaml
    ${YELLOW}push${NC} [--dry-run]         Push work-items.yaml changes to GitHub
    ${YELLOW}compare${NC} <old> [<new>]    Compare two YAML versions and generate report
    ${YELLOW}sync-milestones${NC}          Sync milestones from PROGRESS-TRACKER.md to GitHub
    ${YELLOW}get-issue${NC} <number>       Get details for specific issue from work-items.yaml
    ${YELLOW}summary${NC}                  Show project summary from work-items.yaml
    ${YELLOW}help${NC}                     Show this help

${GREEN}Examples:${NC}
    # Create new GitHub Project (first time setup)
    $0 create --org techseed-cloud --repo architecture --title "Architecture Program"
    # or with environment variables:
    GH_ORG=myorg GH_REPO=myrepo PROJECT_TITLE="My Project" $0 create
    
    # Pull latest state from GitHub
    $0 pull
    
    # Use custom YAML file
    WORK_ITEMS_YAML=/path/to/custom.yaml $0 pull
    
    # Get details for issue #15
    $0 get-issue 15
    
    # Show project summary
    $0 summary
    
    # Push changes (dry-run first)
    $0 push --dry-run
    $0 push
    
    # Compare YAML versions
    $0 compare backup.yaml work-items.yaml

${GREEN}Direct Python Scripts:${NC}
    Pull:     $PYTHON_SYNC_DIR/pull-project-state.py
    Push:     $PYTHON_SYNC_DIR/push-to-github.py
    Compare:  $PYTHON_SYNC_DIR/compare-yaml.py

${GREEN}Files:${NC}
    YAML: $YAML_FILE
    Override: Set WORK_ITEMS_YAML environment variable
    Docs: $PYTHON_SYNC_DIR/README.md

EOF
        ;;
esac
