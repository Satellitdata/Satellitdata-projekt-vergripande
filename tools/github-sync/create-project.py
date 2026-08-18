#!/usr/bin/env python3
"""
Create a GitHub Project V2 with custom fields and link to repository.

Usage:
    python3 create-project.py --org techseed-cloud --title "SHS Heat Pilot Program" --repo shs-architecture

This script:
1. Creates a new GitHub Project in the organization
2. Sets up custom fields (Priority, Work Stream, WBS ID, WBS Type, WBS Parent, Effort Days)
3. Links the project to the specified repository
4. Outputs the project number for use in work-items.yaml
"""

import subprocess
import json
import argparse
import sys

# Custom field configurations
PRIORITY_OPTIONS = ["🚨 Critical", "🔥 High", "🟡 Medium", "🟢 Low"]
WBS_TYPE_OPTIONS = ["Epic", "Feature", "Task"]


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
        print(f"❌ Error running command: {command}", file=sys.stderr)
        print(f"   {e.stderr}", file=sys.stderr)
        sys.exit(1)
    except json.JSONDecodeError as e:
        print(f"❌ Error parsing JSON output", file=sys.stderr)
        print(f"   Output: {result.stdout}", file=sys.stderr)
        sys.exit(1)


def create_project(org, title):
    """Create a new GitHub Project V2."""
    print(f"📋 Creating project '{title}' in organization '{org}'...")
    
    command = f"gh project create --owner {org} --title \"{title}\" --format json"
    result = run_gh_command(command)
    
    project_number = result.get('number')
    project_url = result.get('url')
    
    print(f"✅ Project created: {project_url}")
    print(f"   Project Number: {project_number}")
    
    return project_number, project_url


def create_single_select_field(project_number, org, field_name, options):
    """Create a single-select custom field."""
    print(f"   Creating field '{field_name}'...")
    
    # Prepare options as comma-separated values
    options_str = ",".join([f'"{opt}"' for opt in options])
    
    # Create the field with options
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type SINGLE_SELECT --single-select-options {options_str} --format json"
    result = run_gh_command(command)
    
    field_id = result.get('id')
    
    print(f"      Field '{field_name}' created with {len(options)} options")
    return field_id


def create_text_field(project_number, org, field_name):
    """Create a text custom field."""
    print(f"   Creating field '{field_name}'...")
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type TEXT --format json"
    result = run_gh_command(command)
    
    print(f"      Field '{field_name}' created")
    return result.get('id')


def create_number_field(project_number, org, field_name):
    """Create a number custom field."""
    print(f"   Creating field '{field_name}'...")
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type NUMBER --format json"
    result = run_gh_command(command)
    
    print(f"      Field '{field_name}' created")
    return result.get('id')


def create_date_field(project_number, org, field_name):
    """Create a date custom field."""
    print(f"   Creating field '{field_name}'...")
    
    command = f"gh project field-create {project_number} --owner {org} --name \"{field_name}\" --data-type DATE --format json"
    result = run_gh_command(command)
    
    print(f"      Field '{field_name}' created")
    return result.get('id')
    """Link project to repository."""
    print(f"🔗 Linking project to repository '{org}/{repo}'...")
    
    command = f"gh project link {project_number} --owner {org} --repo {repo}"
    subprocess.run(command, shell=True, check=True)
    
    print(f"✅ Project linked to repository")


def create_labels(org, repo):
    """Create standard labels for work item types."""
    full_repo = f"{org}/{repo}"
    print(f"🏷️  Creating labels in {full_repo}...")
    
    labels = [
        {"name": "epic", "color": "8B5CF6", "description": "Epic work item"},
        {"name": "feature", "color": "3B82F6", "description": "Feature work item"},
        {"name": "task", "color": "10B981", "description": "Task work item"},
        {"name": "story", "color": "F59E0B", "description": "User story work item"},
    ]
    
    for label in labels:
        command = f"gh label create {label['name']} --repo {full_repo} --color {label['color']} --description \"{label['description']}\" --force"
        try:
            subprocess.run(command, shell=True, check=True, capture_output=True)
            print(f"   ✅ Created label: {label['name']}")
        except subprocess.CalledProcessError:
            print(f"   ⚠️  Label '{label['name']}' may already exist")


def setup_custom_fields(project_number, org):
    """Set up all custom fields for the project."""
    print(f"⚙️  Setting up custom fields...")
    
    # Create Priority field
    create_single_select_field(project_number, org, "Priority", PRIORITY_OPTIONS)
    
    # Create Work Stream field (freetext to accommodate changes)
    create_text_field(project_number, org, "Work Stream")
    
    # Create WBS fields
    create_text_field(project_number, org, "WBS ID")
    create_single_select_field(project_number, org, "WBS Type", WBS_TYPE_OPTIONS)
    create_text_field(project_number, org, "WBS Parent")
    
    # Create Effort Days field
    create_number_field(project_number, org, "Effort Days")
    
    # Create date fields
    create_date_field(project_number, org, "Start Date")
    create_date_field(project_number, org, "End Date")
    
    # Create Responsible Architect field
    create_text_field(project_number, org, "Responsible Architect")
    
    print(f"✅ Custom fields created")
    print(f"   All fields configured with options")


def update_yaml_metadata(project_number, org, repo):
    """Print instructions for updating work-items.yaml."""
    print()
    print("=" * 70)
    print("📝 Next Steps:")
    print("=" * 70)
    print()
    print("1. Update work-items.yaml metadata:")
    print(f"   _metadata:")
    print(f"     org: \"{org}\"")
    print(f"     repo: \"{org}/{repo}\"")
    print(f"     project: {project_number}")
    print()
    print("2. Create issues from YAML:")
    print(f"   python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml --dry-run")
    print(f"   python3 tools/bulk-create-issues.py 0-EXECUTIVE-DASHBOARD/backlog/work-items.yaml")
    print()


def main():
    parser = argparse.ArgumentParser(
        description="Create a GitHub Project V2 with custom fields"
    )
    parser.add_argument(
        "--org",
        required=True,
        help="GitHub organization name (e.g., techseed-cloud)"
    )
    parser.add_argument(
        "--title",
        required=True,
        help="Project title (e.g., 'SHS Heat Pilot Program')"
    )
    parser.add_argument(
        "--repo",
        required=True,
        help="Repository name to link (e.g., shs-architecture)"
    )
    
    args = parser.parse_args()
    
    print()
    print("=" * 70)
    print("GitHub Project Creation Tool")
    print("=" * 70)
    print()
    
    # Step 1: Create project
    project_number, project_url = create_project(args.org, args.title)
    
    # Step 2: Set up custom fields
    setup_custom_fields(project_number, args.org)
    
    # Step 3: Create labels
    create_labels(args.org, args.repo)
    
    # Step 4: Link to repository
    link_to_repository(project_number, args.org, args.repo)
    
    # Step 4: Print next steps
    update_yaml_metadata(project_number, args.org, args.repo)
    
    print()
    print("✅ Project setup complete!")
    print(f"   Project URL: {project_url}")
    print()


if __name__ == "__main__":
    main()
