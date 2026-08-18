#!/usr/bin/env python3
"""
Pull current GitHub Project state to YAML format.

This script queries the GitHub Project and exports all issues to YAML format
compatible with epics-features.yaml structure. It captures:
- Issues (epics and features)
- Parent-child relationships
- Custom fields (Priority, Work Stream, Effort)
- Current status and metadata

Usage:
    python3 pull-project-state.py --output current-state.yaml
"""

import subprocess
import json
import sys
import yaml
from typing import Dict, List, Optional, Any
from datetime import datetime

# Configuration - will be read from YAML metadata or CLI args at runtime
ORG = None
REPO = None
PROJECT_NUMBER = None


def run_gh_command(cmd: List[str]) -> str:
    """Run gh CLI command and return output."""
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"❌ Command failed: {' '.join(cmd)}", file=sys.stderr)
        print(f"Error: {result.stderr}", file=sys.stderr)
        sys.exit(1)
    return result.stdout.strip()


def run_graphql(query: str, variables: Dict = None) -> Dict:
    """Execute GraphQL query using gh CLI."""
    cmd = ["gh", "api", "graphql", "-f", f"query={query}"]
    
    if variables:
        for key, value in variables.items():
            if isinstance(value, int):
                cmd.extend(["-F", f"{key}={value}"])
            else:
                cmd.extend(["-f", f"{key}={value}"])
    
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"❌ GraphQL Error: {result.stderr}", file=sys.stderr)
        sys.exit(1)
    
    return json.loads(result.stdout)


def get_project_id() -> str:
    """Get GitHub Projects v2 project ID."""
    query = """
    query($org: String!, $number: Int!) {
      organization(login: $org) {
        projectV2(number: $number) {
          id
          title
        }
      }
    }
    """
    result = run_graphql(query, {"org": ORG, "number": PROJECT_NUMBER})
    return result["data"]["organization"]["projectV2"]["id"]


def get_all_issues() -> List[Dict]:
    """Get all issues from repository with their metadata."""
    query = """
    query($owner: String!, $repo: String!, $cursor: String) {
      repository(owner: $owner, name: $repo) {
        issues(first: 100, after: $cursor, orderBy: {field: CREATED_AT, direction: ASC}) {
          pageInfo {
            hasNextPage
            endCursor
          }
          nodes {
            id
            number
            title
            body
            state
            createdAt
            updatedAt
            milestone {
              title
            }
            labels(first: 10) {
              nodes { name }
            }
            projectItems(first: 10) {
              nodes {
                id
                project { number }
                fieldValues(first: 20) {
                  nodes {
                    ... on ProjectV2ItemFieldSingleSelectValue {
                      name
                      field { ... on ProjectV2SingleSelectField { name } }
                    }
                    ... on ProjectV2ItemFieldNumberValue {
                      number
                      field { ... on ProjectV2Field { name } }
                    }
                    ... on ProjectV2ItemFieldTextValue {
                      text
                      field { ... on ProjectV2Field { name } }
                    }
                    ... on ProjectV2ItemFieldDateValue {
                      date
                      field { ... on ProjectV2Field { name } }
                    }
                  }
                }
              }
            }
            parent {
              number
              title
            }
            trackedIssues(first: 50) {
              nodes {
                number
                title
              }
            }
            assignees(first: 10) {
              nodes {
                login
              }
            }
          }
        }
      }
    }
    """
    
    owner, repo = REPO.split("/")
    all_issues = []
    cursor = None
    
    while True:
        variables = {"owner": owner, "repo": repo}
        if cursor:
            variables["cursor"] = cursor
        result = run_graphql(query, variables)
        issues_data = result["data"]["repository"]["issues"]
        all_issues.extend(issues_data["nodes"])
        
        if not issues_data["pageInfo"]["hasNextPage"]:
            break
        cursor = issues_data["pageInfo"]["endCursor"]
    
    return all_issues


def parse_custom_fields(project_items: List[Dict]) -> Dict[str, Any]:
    """Extract custom field values from project items."""
    fields = {}
    
    for item in project_items:
        if item["project"]["number"] != PROJECT_NUMBER:
            continue
            
        for field_value in item["fieldValues"]["nodes"]:
            field_name = field_value.get("field", {}).get("name")
            
            if field_name == "Priority":
                fields["priority"] = field_value.get("name", "")
            elif field_name == "Work Stream":
                # Work Stream migrated from SINGLE_SELECT (name) to TEXT (text)
                # Prefer text (new schema), fall back to name for legacy items
                work_stream_value = field_value.get("text")
                if not work_stream_value:
                    work_stream_value = field_value.get("name", "")
                fields["work_stream"] = work_stream_value
            elif field_name == "Effort Days":
                fields["effort_days"] = field_value.get("number", 0)
            elif field_name == "Status":
                fields["status"] = field_value.get("name", "")
            elif field_name == "WBS ID":
                fields["wbs_id"] = field_value.get("text", "")
            elif field_name == "WBS Type":
                fields["wbs_type"] = field_value.get("name", "")
            elif field_name == "Type":
                # GitHub's built-in Type field (Bug, Feature, Task)
                fields["github_type"] = field_value.get("name", "")
            elif field_name == "Start Date":
                fields["start_date"] = field_value.get("date", "")
            elif field_name == "End Date":
                fields["end_date"] = field_value.get("date", "")
            elif field_name == "Responsible Architect":
                fields["responsible_architect"] = field_value.get("text", "")
            elif field_name == "WBS Parent":
                fields["wbs_parent"] = field_value.get("text", "")
    
    return fields


def is_epic(issue: Dict) -> bool:
    """Check if issue is an epic based on labels."""
    labels = [label["name"] for label in issue["labels"]["nodes"]]
    return "epic" in labels


def is_feature(issue: Dict) -> bool:
    """Check if issue is a feature based on labels."""
    labels = [label["name"] for label in issue["labels"]["nodes"]]
    return "feature" in labels


def build_yaml_structure(issues: List[Dict]) -> Dict:
    """Convert issues to flat work_items list with parent-child relationships."""
    
    yaml_data = {
        "work_items": [],
        "_metadata": {
            "exported_at": datetime.utcnow().isoformat() + "Z",
            "source": "GitHub Projects v2",
            "org": ORG,
            "repo": REPO,
            "project_number": PROJECT_NUMBER
        }
    }
    
    # Process all issues (epics and features) into flat list
    for issue in issues:
        # Only include issues with epic or feature labels
        if not (is_epic(issue) or is_feature(issue)):
            continue
            
        custom_fields = parse_custom_fields(issue["projectItems"]["nodes"])
        assignees = [a["login"] for a in issue.get("assignees", {}).get("nodes", [])]
        
        # Get parent number if exists
        issue_parent = None
        if issue.get("parent") and issue["parent"].get("number"):
            issue_parent = issue["parent"]["number"]
        
        work_item = {
            "issue_number": issue["number"],
            "wbs_id": custom_fields.get("wbs_id", ""),
            "wbs_type": custom_fields.get("wbs_type", ""),
            "wbs_parent": custom_fields.get("wbs_parent"),
            "issue_parent": issue_parent,
            "milestone": issue.get("milestone", {}).get("title") if issue.get("milestone") else None,
            "title": issue["title"],
            "priority": custom_fields.get("priority", ""),
            "effort_days": custom_fields.get("effort_days", 0),
            "work_stream": custom_fields.get("work_stream", ""),
            "status": custom_fields.get("status", ""),
            "assignees": assignees,
            "start_date": custom_fields.get("start_date", ""),
            "end_date": custom_fields.get("end_date", ""),
            "responsible_architect": custom_fields.get("responsible_architect", ""),
            "github_type": custom_fields.get("github_type", ""),  # GitHub's Type field value
            "github_created_at": issue.get("createdAt", ""),
            "github_updated_at": issue.get("updatedAt", ""),
            "last_synced_at": datetime.utcnow().isoformat() + "Z",
            "allow_yaml_override": False,
            "description": issue["body"] or ""
        }
        
        yaml_data["work_items"].append(work_item)
    
    return yaml_data


def main():
    """Main entry point."""
    import argparse
    
    parser = argparse.ArgumentParser(description="Export GitHub Project state to YAML")
    parser.add_argument("--output", default="current-state.yaml", help="Output YAML file")
    parser.add_argument("--org", help="GitHub organization (or read from existing YAML)")
    parser.add_argument("--repo", help="GitHub repository (or read from existing YAML)")
    parser.add_argument("--project", type=int, help="Project number (or read from existing YAML)")
    args = parser.parse_args()
    
    # Set global config from CLI args or try to read from existing YAML
    global ORG, REPO, PROJECT_NUMBER
    
    if args.org and args.repo and args.project:
        ORG = args.org
        REPO = args.repo
        PROJECT_NUMBER = args.project
    else:
        # Try to read from existing YAML file
        try:
            with open(args.output, 'r') as f:
                existing_data = yaml.safe_load(f)
                metadata = existing_data.get("_metadata", {})
                ORG = metadata.get("org")
                REPO = metadata.get("repo")
                PROJECT_NUMBER = metadata.get("project_number")
        except FileNotFoundError:
            print(f"❌ Error: {args.output} not found and no --org/--repo/--project provided", file=sys.stderr)
            print("   Usage: provide --org, --repo, and --project arguments", file=sys.stderr)
            sys.exit(1)
    
    if not all([ORG, REPO, PROJECT_NUMBER]):
        print("❌ Error: Missing required configuration (org, repo, project_number)", file=sys.stderr)
        sys.exit(1)
    
    print("📥 Fetching issues from GitHub...")
    issues = get_all_issues()
    print(f"   Found {len(issues)} total issues")
    
    print("🔨 Building YAML structure...")
    yaml_data = build_yaml_structure(issues)
    
    print(f"📝 Writing to {args.output}...")
    with open(args.output, 'w') as f:
        yaml.dump(yaml_data, f, default_flow_style=False, sort_keys=False, allow_unicode=True)
    
    # Count work items by type
    work_items = yaml_data['work_items']
    epics = [w for w in work_items if w.get('wbs_type') == 'Epic']
    features = [w for w in work_items if w.get('wbs_type') == 'Feature']
    orphaned = [w for w in work_items if not (w.get('wbs_parent') or w.get('issue_parent'))]
    
    print(f"✅ Exported {len(work_items)} work items to {args.output}")
    print(f"   - {len(epics)} Epics")
    print(f"   - {len(features)} Features")
    print(f"   - {len(orphaned)} items without parent")


if __name__ == "__main__":
    main()
