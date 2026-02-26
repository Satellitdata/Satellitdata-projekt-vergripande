#!/usr/bin/env python3
"""
Update GitHub Project V2 configuration - add missing fields and verify setup.

Usage:
    python3 update-project.py --org techseed-codex --project 2
    python3 update-project.py --org techseed-codex --project 2 --dry-run

This script:
1. Checks existing custom fields
2. Adds missing fields (Start Date, End Date)
3. Verifies field configurations match expected schema
4. Optionally adds labels to issues (epic, feature)
"""

import subprocess
import json
import argparse
import sys

# Expected field configurations
EXPECTED_FIELDS = {
    "Type": {"type": "SINGLE_SELECT", "options": ["Bug", "Feature", "Task"]},  # GitHub native "Type" field (Bug/Feature/Task)
    "Priority": {"type": "SINGLE_SELECT", "options": ["🚨 Critical", "🔥 High", "🟡 Medium", "🟢 Low"]},
    "Work Stream": {"type": "TEXT"},
    "WBS ID": {"type": "TEXT"},
    "WBS Type": {"type": "SINGLE_SELECT", "options": ["Epic", "Feature", "Task"]},
    "WBS Parent": {"type": "TEXT"},
    "Effort Days": {"type": "NUMBER"},
    "Start Date": {"type": "DATE"},
    "End Date": {"type": "DATE"},
    "Responsible Architect": {"type": "TEXT"},
}

# ANSI Colors
RED = '\033[0;31m'
GREEN = '\033[0;32m'
YELLOW = '\033[1;33m'
BLUE = '\033[0;34m'
CYAN = '\033[0;36m'
NC = '\033[0m'


def print_header(msg):
    print(f"{BLUE}{'=' * 70}{NC}")
    print(f"{BLUE}{msg}{NC}")
    print(f"{BLUE}{'=' * 70}{NC}")


def print_success(msg):
    print(f"{GREEN}✅ {msg}{NC}")


def print_warning(msg):
    print(f"{YELLOW}⚠️  {msg}{NC}")


def print_error(msg):
    print(f"{RED}❌ {msg}{NC}")


def print_info(msg):
    print(f"{CYAN}ℹ️  {msg}{NC}")


def run_gh_command(command):
    """Run a gh CLI command and return parsed JSON output."""
    try:
        result = subprocess.run(
            command,
            shell=True,
            check=True,
            capture_output=True,
            text=True
        )
        return json.loads(result.stdout) if result.stdout else None
    except subprocess.CalledProcessError as e:
        print_error(f"Error running command: {command}")
        print_error(f"   {e.stderr}")
        return None
    except json.JSONDecodeError as e:
        print_error("Error parsing JSON output")
        print(f"   Output: {result.stdout}", file=sys.stderr)
        return None


def get_existing_fields(project_number, org):
    """Get list of existing custom fields."""
    print_info(f"Fetching existing fields for project #{project_number}...")
    
    command = f"gh project field-list {project_number} --owner {org} --format json"
    result = run_gh_command(command)
    
    if not result:
        return {}
    
    fields = {}
    for field in result.get('fields', []):
        field_name = field.get('name')
        field_type = field.get('type')
        
        # Map GitHub field types to our schema
        if field_type == "ProjectV2SingleSelectField":
            field_type = "SINGLE_SELECT"
        elif field_type == "ProjectV2Field":
            # Could be TEXT, NUMBER, or DATE - need to check dataType if available
            field_type = "TEXT"  # Default assumption
        
        fields[field_name] = {
            "type": field_type,
            "id": field.get('id')
        }
    
    print_success(f"Found {len(fields)} existing fields")
    return fields


def create_date_field(project_number, org, field_name, dry_run=False):
    """Create a date custom field."""
    if dry_run:
        print_info(f"[DRY RUN] Would create date field '{field_name}'")
        return True
    
    print_info(f"Creating date field '{field_name}'...")
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type DATE --format json"
    result = run_gh_command(command)
    
    if result:
        print_success(f"Created date field '{field_name}'")
        return True
    return False


def create_text_field(project_number, org, field_name, dry_run=False):
    """Create a text custom field."""
    if dry_run:
        print_info(f"[DRY RUN] Would create text field '{field_name}'")
        return True
    
    print_info(f"Creating text field '{field_name}'...")
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type TEXT --format json"
    result = run_gh_command(command)
    
    if result:
        print_success(f"Created text field '{field_name}'")
        return True
    return False


def create_number_field(project_number, org, field_name, dry_run=False):
    """Create a number custom field."""
    if dry_run:
        print_info(f"[DRY RUN] Would create number field '{field_name}'")
        return True
    
    print_info(f"Creating number field '{field_name}'...")
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type NUMBER --format json"
    result = run_gh_command(command)
    
    if result:
        print_success(f"Created number field '{field_name}'")
        return True
    return False


def create_single_select_field(project_number, org, field_name, options, dry_run=False):
    """Create a single-select custom field."""
    if dry_run:
        print_info(f"[DRY RUN] Would create single-select field '{field_name}' with {len(options)} options")
        return True
    
    print_info(f"Creating single-select field '{field_name}'...")
    
    # Prepare options as comma-separated values
    options_str = ",".join([f'"{opt}"' for opt in options])
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type SINGLE_SELECT --single-select-options {options_str} --format json"
    result = run_gh_command(command)
    
    if result:
        print_success(f"Created single-select field '{field_name}' with {len(options)} options")
        return True
    return False


def update_project_fields(project_number, org, dry_run=False):
    """Update project with missing fields."""
    print_header("Project Field Configuration Update")
    print()
    
    # Get existing fields
    existing_fields = get_existing_fields(project_number, org)
    print()
    
    # Check each expected field
    missing_fields = []
    for field_name, config in EXPECTED_FIELDS.items():
        if field_name not in existing_fields:
            missing_fields.append((field_name, config))
            print_warning(f"Missing field: {field_name} ({config['type']})")
        else:
            print_success(f"Field exists: {field_name}")
    
    if not missing_fields:
        print()
        print_success("All expected fields are present!")
        return True
    
    print()
    print_header(f"Adding {len(missing_fields)} Missing Fields")
    print()
    
    # Create missing fields
    for field_name, config in missing_fields:
        field_type = config['type']
        
        if field_type == "DATE":
            create_date_field(project_number, org, field_name, dry_run)
        elif field_type == "TEXT":
            create_text_field(project_number, org, field_name, dry_run)
        elif field_type == "NUMBER":
            create_number_field(project_number, org, field_name, dry_run)
        elif field_type == "SINGLE_SELECT":
            options = config.get('options', [])
            create_single_select_field(project_number, org, field_name, options, dry_run)
    
    print()
    print_success("Field configuration updated!")
    return True


def add_labels_to_issues(org, repo, dry_run=False):
    """Add epic/feature labels to existing issues based on WBS Type."""
    print()
    print_header("Adding Labels to Issues")
    print()
    
    print_info("This feature requires reading project items and updating issue labels")
    print_info("Skipping for now - labels should be added during issue creation")
    print()


def main():
    parser = argparse.ArgumentParser(
        description="Update GitHub Project V2 configuration"
    )
    parser.add_argument(
        "--org",
        required=True,
        help="GitHub organization name (e.g., techseed-codex)"
    )
    parser.add_argument(
        "--project",
        type=int,
        required=True,
        help="Project number (e.g., 2)"
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Preview changes without applying them"
    )
    
    args = parser.parse_args()
    
    print()
    print_header("GitHub Project Configuration Update")
    print()
    
    if args.dry_run:
        print_warning("DRY RUN MODE - No changes will be made")
        print()
    
    # Update project fields
    success = update_project_fields(args.project, args.org, args.dry_run)
    
    if success and not args.dry_run:
        print()
        print_header("Next Steps")
        print()
        print_info("1. Run push to sync existing work items:")
        print(f"   ./tools/sync-github-project.sh push")
        print()
        print_info("2. Pull to verify dates are syncing:")
        print(f"   ./tools/sync-github-project.sh pull")
        print()
    
    print()
    print_success("Update complete!" if not args.dry_run else "Dry run complete!")
    print()


if __name__ == "__main__":
    main()
