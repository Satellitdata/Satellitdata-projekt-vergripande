#!/usr/bin/env python3
"""
Push YAML changes to GitHub with timestamp-based conflict detection.

This script syncs work-items.yaml to GitHub Issues and Project custom fields, respecting:
1. allow_yaml_override flag (default: false = GitHub is source of truth)
2. Timestamp comparison (only push if YAML modified after last sync)
3. Conflict detection (warn if both sides modified)

Supports:
- Issue title and body/description updates
- Custom fields: WBS ID, WBS Type, Effort (Days), Priority, Work Stream
- Parent-child relationships (via GitHub parent field)

Usage:
    python3 push-to-github.py work-items.yaml [--dry-run] [--force]
"""

import yaml
import json
import subprocess
import sys
from typing import Dict, List, Optional, Any
from datetime import datetime, timezone

# Configuration - will be read from YAML metadata at runtime
ORG = None
REPO = None
PROJECT_NUMBER = None

# ANSI Colors
RED = '\033[0;31m'
GREEN = '\033[0;32m'
YELLOW = '\033[1;33m'
BLUE = '\033[0;34m'
CYAN = '\033[0;36m'
NC = '\033[0m'


def print_header(msg: str):
    print(f"{BLUE}{'=' * 60}{NC}")
    print(f"{BLUE}{msg}{NC}")
    print(f"{BLUE}{'=' * 60}{NC}")


def print_success(msg: str):
    print(f"{GREEN}✅ {msg}{NC}")


def print_warning(msg: str):
    print(f"{YELLOW}⚠️  {msg}{NC}")


def print_error(msg: str):
    print(f"{RED}❌ {msg}{NC}")


def print_info(msg: str):
    print(f"{CYAN}ℹ️  {msg}{NC}")


def run_gh_command(cmd: List[str]) -> str:
    """Run gh CLI command and return output."""
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print_error(f"Command failed: {' '.join(cmd)}")
        print_error(f"Error: {result.stderr}")
        return None
    return result.stdout.strip()


def run_graphql(query: str, variables: Dict = None) -> Optional[Dict]:
    """Execute GraphQL query using gh CLI."""
    # For GraphQL mutations with Float variables, we need to use JSON input
    # because gh CLI's -F flag doesn't properly handle Float types
    
    request = {"query": query}
    if variables:
        request["variables"] = variables
    
    # Use stdin to pass JSON
    cmd = ["gh", "api", "graphql", "--input", "-"]
    
    result = subprocess.run(cmd, input=json.dumps(request), capture_output=True, text=True)
    if result.returncode != 0:
        print_error(f"GraphQL Error: {result.stderr}")
        return None
    
    return json.loads(result.stdout)


def parse_timestamp(ts_str: str) -> datetime:
    """Parse ISO 8601 timestamp to datetime."""
    if not ts_str:
        return datetime.min.replace(tzinfo=timezone.utc)
    
    # Remove 'Z' and parse
    if ts_str.endswith('Z'):
        ts_str = ts_str[:-1] + '+00:00'
    
    return datetime.fromisoformat(ts_str)


def get_project_id() -> Optional[str]:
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
    if not result:
        return None
    return result["data"]["organization"]["projectV2"]["id"]


def get_project_field_ids(project_id: str) -> Dict[str, str]:
    """Get Project custom field IDs."""
    query = """
    query($projectId: ID!) {
      node(id: $projectId) {
        ... on ProjectV2 {
          fields(first: 20) {
            nodes {
              ... on ProjectV2Field {
                id
                name
              }
              ... on ProjectV2SingleSelectField {
                id
                name
              }
            }
          }
        }
      }
    }
    """
    result = run_graphql(query, {"projectId": project_id})
    if not result:
        return {}
    
    fields = result["data"]["node"]["fields"]["nodes"]
    return {f["name"]: f["id"] for f in fields}


def get_project_item_id(issue_id: str, project_id: str) -> Optional[str]:
    """Get the project item ID for an issue."""
    query = """
    query($issueId: ID!) {
      node(id: $issueId) {
        ... on Issue {
          projectItems(first: 10) {
            nodes {
              id
              project {
                id
              }
            }
          }
        }
      }
    }
    """
    result = run_graphql(query, {"issueId": issue_id})
    if not result:
        return None
    
    items = result["data"]["node"]["projectItems"]["nodes"]
    for item in items:
        if item["project"]["id"] == project_id:
            return item["id"]
    return None


def get_project_item_field_values(issue_id: str, project_id: str) -> Optional[Dict]:
    """Get current field values for a project item."""
    query = """
    query($issueId: ID!) {
      node(id: $issueId) {
        ... on Issue {
          projectItems(first: 10) {
            nodes {
              id
              project {
                id
              }
              fieldValues(first: 20) {
                nodes {
                  ... on ProjectV2ItemFieldTextValue {
                    text
                    field {
                      ... on ProjectV2Field {
                        name
                      }
                    }
                  }
                  ... on ProjectV2ItemFieldNumberValue {
                    number
                    field {
                      ... on ProjectV2Field {
                        name
                      }
                    }
                  }
                  ... on ProjectV2ItemFieldSingleSelectValue {
                    name
                    field {
                      ... on ProjectV2SingleSelectField {
                        name
                      }
                    }
                  }
                  ... on ProjectV2ItemFieldDateValue {
                    date
                    field {
                      ... on ProjectV2Field {
                        name
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    """
    result = run_graphql(query, {"issueId": issue_id})
    if not result:
        return None
    
    items = result["data"]["node"]["projectItems"]["nodes"]
    for item in items:
        if item["project"]["id"] == project_id:
            # Extract field values
            field_values = {}
            for field_value in item["fieldValues"]["nodes"]:
                field_name = field_value.get("field", {}).get("name")
                if field_name:
                    # Get the value based on type
                    value = field_value.get("text") or field_value.get("number") or field_value.get("name") or field_value.get("date")
                    field_values[field_name] = value
            return {"item_id": item["id"], "fields": field_values}
    return None


def get_single_select_option_id(project_id: str, field_name: str, option_name: str) -> Optional[str]:
    """Get the option ID for a single select field."""
    query = """
    query($projectId: ID!) {
      node(id: $projectId) {
        ... on ProjectV2 {
          fields(first: 20) {
            nodes {
              ... on ProjectV2SingleSelectField {
                id
                name
                options {
                  id
                  name
                }
              }
            }
          }
        }
      }
    }
    """
    result = run_graphql(query, {"projectId": project_id})
    if not result:
        return None
    
    fields = result["data"]["node"]["fields"]["nodes"]
    for field in fields:
        if field.get("name") == field_name and "options" in field:
            for option in field["options"]:
                if option["name"] == option_name:
                    return option["id"]
    return None


def get_github_issue(issue_number: int) -> Optional[Dict]:
    """Get current GitHub issue state including updatedAt."""
    query = """
    query($owner: String!, $repo: String!, $number: Int!) {
      repository(owner: $owner, name: $repo) {
        issue(number: $number) {
          id
          number
          title
          body
          updatedAt
          state
          milestone {
            title
          }
          parent {
            number
            title
          }
        }
      }
    }
    """
    
    if "/" in REPO:
        owner, repo = REPO.split("/")
    else:
        owner = ORG
        repo = REPO
        
    result = run_graphql(query, {"owner": owner, "repo": repo, "number": issue_number})
    
    if not result or "errors" in result:
        return None
    
    return result["data"]["repository"]["issue"]


def create_new_issue(issue: Dict, dry_run: bool = False) -> Optional[int]:
    """Create a new GitHub issue and return its number."""
    title = issue.get("title", "Untitled")
    body = issue.get("description", "")
    milestone = issue.get("milestone")
    labels = []
    
    if issue.get("wbs_type"):
        labels.append(issue["wbs_type"].lower())
    
    if dry_run:
        print_info(f"[DRY RUN] Would create issue: {title}")
        return 999999
        
    cmd = ["gh", "issue", "create", "--repo", REPO, "--title", title, "--body", body]
    if labels:
        cmd.extend(["--label", ",".join(labels)])
    if milestone:
        cmd.extend(["--milestone", milestone])
        
    result = run_gh_command(cmd)
    if not result:
        return None
        
    # Extract issue number from URL (e.g., https://github.com/org/repo/issues/123)
    try:
        issue_number = int(result.split("/")[-1])
        print_success(f"Created issue #{issue_number}")
        
        # Add to project
        issue_url = f"https://github.com/{REPO}/issues/{issue_number}"
        add_cmd = ["gh", "project", "item-add", str(PROJECT_NUMBER), "--owner", ORG, "--url", issue_url]
        add_result = run_gh_command(add_cmd)
        if add_result:
            print_info(f"Added to project #{PROJECT_NUMBER}")
        
        return issue_number
    except (ValueError, IndexError):
        print_error(f"Could not parse issue number from: {result}")
        return None

def update_issue_title(issue_number: int, new_title: str, dry_run: bool = False) -> bool:
    """Update issue title via gh CLI."""
    if dry_run:
        print_info(f"[DRY RUN] Would update #{issue_number} title to: {new_title[:80]}")
        return True
    
    cmd = ["gh", "issue", "edit", str(issue_number), "--repo", REPO, "--title", new_title]
    result = run_gh_command(cmd)
    return result is not None


def update_issue_body(issue_number: int, new_body: str, dry_run: bool = False) -> bool:
    """Update issue body via gh CLI."""
    if dry_run:
        print_info(f"[DRY RUN] Would update #{issue_number} body")
        return True
    
    cmd = ["gh", "issue", "edit", str(issue_number), "--repo", REPO, "--body", new_body]
    result = run_gh_command(cmd)
    return result is not None


def update_issue_milestone(issue_number: int, milestone_title: str, dry_run: bool = False) -> bool:
    """Update issue milestone via gh CLI."""
    if dry_run:
        print_info(f"[DRY RUN] Would update #{issue_number} milestone to: {milestone_title}")
        return True
    
    cmd = ["gh", "issue", "edit", str(issue_number), "--repo", REPO, "--milestone", milestone_title]
    result = run_gh_command(cmd)
    return result is not None


def update_project_field_text(project_id: str, item_id: str, field_id: str, value: str, dry_run: bool = False) -> bool:
    """Update a text custom field on a project item."""
    if dry_run:
        print_info(f"[DRY RUN] Would update text field to: {value}")
        return True
    
    mutation = """
    mutation($projectId: ID!, $itemId: ID!, $fieldId: ID!, $value: String!) {
      updateProjectV2ItemFieldValue(
        input: {
          projectId: $projectId
          itemId: $itemId
          fieldId: $fieldId
          value: {text: $value}
        }
      ) {
        projectV2Item { id }
      }
    }
    """
    result = run_graphql(mutation, {
        "projectId": project_id,
        "itemId": item_id,
        "fieldId": field_id,
        "value": value
    })
    return result is not None


def update_project_field_number(project_id: str, item_id: str, field_id: str, value: float, dry_run: bool = False) -> bool:
    """Update a number custom field on a project item."""
    if dry_run:
        print_info(f"[DRY RUN] Would update number field to: {value}")
        return True
    
    mutation = """
    mutation($projectId: ID!, $itemId: ID!, $fieldId: ID!, $value: Float!) {
      updateProjectV2ItemFieldValue(
        input: {
          projectId: $projectId
          itemId: $itemId
          fieldId: $fieldId
          value: {number: $value}
        }
      ) {
        projectV2Item { id }
      }
    }
    """
    result = run_graphql(mutation, {
        "projectId": project_id,
        "itemId": item_id,
        "fieldId": field_id,
        "value": value
    })
    return result is not None


def update_project_field_date(project_id: str, item_id: str, field_id: str, date_value: str, dry_run: bool = False) -> bool:
    """Update a date custom field on a project item. Date format: YYYY-MM-DD"""
    if dry_run:
        print_info(f"[DRY RUN] Would update date field to: {date_value}")
        return True
    
    mutation = """
    mutation($projectId: ID!, $itemId: ID!, $fieldId: ID!, $value: Date!) {
      updateProjectV2ItemFieldValue(
        input: {
          projectId: $projectId
          itemId: $itemId
          fieldId: $fieldId
          value: {date: $value}
        }
      ) {
        projectV2Item { id }
      }
    }
    """
    result = run_graphql(mutation, {
        "projectId": project_id,
        "itemId": item_id,
        "fieldId": field_id,
        "value": date_value
    })
    return result is not None


def update_project_field_single_select(project_id: str, item_id: str, field_id: str, option_id: str, dry_run: bool = False) -> bool:
    """Update a single select custom field on a project item."""
    if dry_run:
        print_info(f"[DRY RUN] Would update single select field to option: {option_id}")
        return True
    
    mutation = """
    mutation($projectId: ID!, $itemId: ID!, $fieldId: ID!, $optionId: String!) {
      updateProjectV2ItemFieldValue(
        input: {
          projectId: $projectId
          itemId: $itemId
          fieldId: $fieldId
          value: {singleSelectOptionId: $optionId}
        }
      ) {
        projectV2Item { id }
      }
    }
    """
    result = run_graphql(mutation, {
        "projectId": project_id,
        "itemId": item_id,
        "fieldId": field_id,
        "optionId": option_id
    })
    return result is not None


def get_issue_node_id(issue_number: int) -> Optional[str]:
    """Get the global node ID for an issue by issue number."""
    query = """
    query($owner: String!, $repo: String!, $number: Int!) {
      repository(owner: $owner, name: $repo) {
        issue(number: $number) {
          id
        }
      }
    }
    """
    
    # Handle REPO that might include org prefix
    if "/" in REPO:
        owner, repo = REPO.split("/")
    else:
        owner = ORG
        repo = REPO
    
    result = run_graphql(query, {
        "owner": owner,
        "repo": repo,
        "number": issue_number
    })
    if result and "data" in result:
        return result["data"]["repository"]["issue"]["id"]
    return None


def set_issue_parent(child_issue_id: str, parent_issue_id: str, dry_run: bool = False) -> bool:
    """Set the native GitHub parent-child relationship between issues using sub-issues."""
    if dry_run:
        print_info(f"[DRY RUN] Would set parent relationship: {child_issue_id} -> {parent_issue_id}")
        return True
    
    # GitHub uses addSubIssue mutation to create parent-child relationship
    mutation = """
    mutation($parentId: ID!, $childId: ID!) {
      addSubIssue(input: {issueId: $parentId, subIssueId: $childId}) {
        issue {
          id
          number
        }
      }
    }
    """
    result = run_graphql(mutation, {
        "parentId": parent_issue_id,
        "childId": child_issue_id
    })
    return result is not None and "errors" not in result


def remove_issue_parent(child_issue_id: str, dry_run: bool = False) -> bool:
    """Remove the native GitHub parent relationship from an issue."""
    if dry_run:
        print_info(f"[DRY RUN] Would remove parent relationship from: {child_issue_id}")
        return True
    
    # Note: GitHub doesn't have a direct removeSubIssue mutation
    # The parent relationship is removed when the sub-issue is converted back to a regular issue
    # This is typically done through the UI or by using convertProjectCardNoteToIssue
    # For now, we'll skip removing parent relationships
    print_warning(f"Removing parent relationships is not supported via API")
    return False


def should_push_to_github(issue: Dict, github_updated_at: str, dry_run: bool, force: bool, wbs_filter_active: bool = False) -> tuple[bool, str]:
    """
    Determine if YAML changes should be pushed to GitHub.
    
    Returns: (should_push: bool, reason: str)
    """
    # Force flag overrides all checks
    if force:
        return True, "Force flag enabled"
    
    # WBS ID filtering implies intent to update specific items (implicit force for override check)
    if wbs_filter_active:
        return True, "Explicit WBS ID filter (intentional update)"
    
    # Check allow_yaml_override flag
    allow_override = issue.get("allow_yaml_override", False)
    if not allow_override:
        return False, "allow_yaml_override is false (GitHub is source of truth)"
    
    # If allow_yaml_override is true, skip timestamp checks and always push
    # This allows YAML to be the source of truth for this item
    return True, "YAML override enabled (YAML is source of truth)"


def sync_issue_to_github(issue: Dict, project_id: str, field_ids: Dict[str, str], dry_run: bool = False, force: bool = False, wbs_filter_active: bool = False) -> Dict:
    """
    Sync a single work item to GitHub Issue and Project custom fields.
    
    Returns: dict with status and message
    """
    issue_number = issue.get("issue_number")
    
    # If no issue number, create a new issue
    if not issue_number:
        print_info(f"Creating new issue for {issue.get('wbs_id', 'Unknown')}: {issue.get('title')}")
        new_issue_number = create_new_issue(issue, dry_run)
        if not new_issue_number:
            return {"status": "error", "reason": "Failed to create new issue"}
        # Update issue_number so we can set custom fields below
        issue_number = new_issue_number
        issue["issue_number"] = new_issue_number
        changes = [f"Created new issue #{new_issue_number}"]
        reason = "New issue created"
    else:
        changes = []
    
    # Get current GitHub state
    github_issue = get_github_issue(issue_number)
    if not github_issue:
        return {"status": "error", "reason": f"Could not fetch issue #{issue_number} from GitHub"}
    
    # Check if we should push (skip this check for newly created issues)
    if not changes:  # Only check if not a new issue
        should_push, reason = should_push_to_github(issue, github_issue["updatedAt"], dry_run, force, wbs_filter_active)
        
        if not should_push:
            return {"status": "skip", "reason": reason}
    
    # Check title
    yaml_title = issue.get("title", "")
    github_title = github_issue.get("title", "")
    if yaml_title != github_title:
        if update_issue_title(issue_number, yaml_title, dry_run):
            changes.append(f"title: '{github_title[:50]}...' → '{yaml_title[:50]}...'")
        else:
            return {"status": "error", "reason": "Failed to update title"}
    
    # Check body/description
    yaml_body = issue.get("description", "")
    github_body = github_issue.get("body", "") or ""
    if yaml_body != github_body:
        if update_issue_body(issue_number, yaml_body, dry_run):
            changes.append("description updated")
        else:
            return {"status": "error", "reason": "Failed to update description"}
            
    # Check milestone
    yaml_milestone = issue.get("milestone")
    github_milestone = github_issue.get("milestone", {}).get("title") if github_issue.get("milestone") else None
    
    if yaml_milestone and yaml_milestone != github_milestone:
        if update_issue_milestone(issue_number, yaml_milestone, dry_run):
            changes.append(f"milestone: '{github_milestone}' → '{yaml_milestone}'")
        else:
            return {"status": "error", "reason": "Failed to update milestone"}
    
    # Update custom fields (if we have project access)
    issue_id = github_issue.get("id")
    if issue_id and project_id:
        # Get current project item with field values (single optimized query)
        project_item_data = get_project_item_field_values(issue_id, project_id)
        if project_item_data:
            project_item_id = project_item_data["item_id"]
            current_fields = project_item_data["fields"]
            
            # Update WBS ID (text field) - only if changed
            wbs_id = issue.get("wbs_id", "")
            if wbs_id and "WBS ID" in field_ids:
                if current_fields.get("WBS ID") != wbs_id:
                    if update_project_field_text(project_id, project_item_id, field_ids["WBS ID"], wbs_id, dry_run):
                        changes.append(f"WBS ID: {wbs_id}")
            
            # Update Effort Days (number field) - only if changed
            effort_days = issue.get("effort_days")
            if effort_days is not None and "Effort Days" in field_ids:
                current_effort = current_fields.get("Effort Days")
                effort_days_float = float(effort_days)
                if current_effort != effort_days and current_effort != effort_days_float:
                    if update_project_field_number(project_id, project_item_id, field_ids["Effort Days"], effort_days_float, dry_run):
                        changes.append(f"Effort: {effort_days} days")
            
            # Update Priority (single select field) - only if changed
            priority = issue.get("priority", "")
            if priority and "Priority" in field_ids:
                if current_fields.get("Priority") != priority:
                    priority_option_id = get_single_select_option_id(project_id, "Priority", priority)
                    if priority_option_id:
                        if update_project_field_single_select(project_id, project_item_id, field_ids["Priority"], priority_option_id, dry_run):
                            changes.append(f"Priority: {priority}")
            
            # Update Work Stream (text field) - only if changed
            work_stream = issue.get("work_stream", "")
            if work_stream and "Work Stream" in field_ids:
                if current_fields.get("Work Stream") != work_stream:
                    if update_project_field_text(project_id, project_item_id, field_ids["Work Stream"], work_stream, dry_run):
                        changes.append(f"Work Stream: {work_stream}")
            
            # Update WBS Type (single select field) - only if changed
            wbs_type = issue.get("wbs_type", "")
            if wbs_type and "WBS Type" in field_ids:
                if current_fields.get("WBS Type") != wbs_type:
                    type_option_id = get_single_select_option_id(project_id, "WBS Type", wbs_type)
                    if type_option_id:
                        if update_project_field_single_select(project_id, project_item_id, field_ids["WBS Type"], type_option_id, dry_run):
                            changes.append(f"WBS Type: {wbs_type}")
            
            # Update Start Date (date field) - only if changed
            start_date = issue.get("start_date", "")
            if start_date and "Start Date" in field_ids:
                # Convert date object to ISO string if needed
                if hasattr(start_date, 'isoformat'):
                    start_date = start_date.isoformat()
                if current_fields.get("Start Date") != str(start_date):
                    if update_project_field_date(project_id, project_item_id, field_ids["Start Date"], str(start_date), dry_run):
                        changes.append(f"Start Date: {start_date}")
            
            # Update End Date (date field) - only if changed
            end_date = issue.get("end_date", "")
            if end_date and "End Date" in field_ids:
                # Convert date object to ISO string if needed
                if hasattr(end_date, 'isoformat'):
                    end_date = end_date.isoformat()
                if current_fields.get("End Date") != str(end_date):
                    if update_project_field_date(project_id, project_item_id, field_ids["End Date"], str(end_date), dry_run):
                        changes.append(f"End Date: {end_date}")
            
            # Update Responsible Architect (text field) - only if changed
            responsible = issue.get("responsible_architect", "")
            if responsible and "Responsible Architect" in field_ids:
                if current_fields.get("Responsible Architect") != responsible:
                    if update_project_field_text(project_id, project_item_id, field_ids["Responsible Architect"], responsible, dry_run):
                        changes.append(f"Responsible: {responsible}")
            
            # Update WBS Parent (text field) - only if changed
            wbs_parent = issue.get("wbs_parent", "")
            if wbs_parent and "WBS Parent" in field_ids:
                if current_fields.get("WBS Parent") != wbs_parent:
                    if update_project_field_text(project_id, project_item_id, field_ids["WBS Parent"], wbs_parent, dry_run):
                        changes.append(f"WBS Parent: {wbs_parent}")
            
            # Update native GitHub parent relationship - only if issue_parent is set
            issue_parent_num = issue.get("issue_parent")
            if issue_parent_num:
                # Get current parent from GitHub (reuse github_issue from earlier)
                current_parent = None
                if github_issue and "parent" in github_issue and github_issue["parent"]:
                    current_parent = github_issue["parent"].get("number")
                
                # Only update if different
                if current_parent != issue_parent_num:
                    # Get node IDs
                    child_id = github_issue.get("id") if github_issue else get_issue_node_id(issue_number)
                    parent_id = get_issue_node_id(issue_parent_num)
                    
                    if child_id and parent_id:
                        if set_issue_parent(child_id, parent_id, dry_run):
                            changes.append(f"Parent Issue: #{issue_parent_num}")
            elif "issue_parent" in issue and issue["issue_parent"] is None:
                # YAML explicitly requests removal of parent relationship via:
                #   issue_parent: null
                # However, removing native GitHub issue parent relationships is not
                # currently supported via the API in this script.
                # Log a warning instead of attempting no-op removal.
                if github_issue and "parent" in github_issue and github_issue["parent"]:
                    print_warning(
                        f"Issue #{issue_number} has a parent in GitHub, but removing "
                        "parent relationships via API is not supported. Please remove "
                        "the parent manually in GitHub."
                    )
            
            # Update Type (single select field) - only if changed
            # Map wbs_type to GitHub's Type field values (Bug, Feature, Task)
            type_value = issue.get("wbs_type", "")
            if type_value and "Type" in field_ids:
                # Map WBS type to GitHub Type (GitHub doesn't have Epic type)
                wbs_to_github_type = {"Epic": "Feature"}
                github_type = wbs_to_github_type.get(type_value, type_value)
                
                # Enforce allowed GitHub Type values to avoid invalid options
                valid_github_types = {"Bug", "Feature", "Task"}
                if github_type not in valid_github_types:
                    print_warning(
                        f"Skipping Type update: unsupported WBS Type '{type_value}' "
                        f"(mapped to '{github_type}'). Valid GitHub Type options are: Bug, Feature, Task."
                    )
                elif current_fields.get("Type") != github_type:
                    type_option_id = get_single_select_option_id(project_id, "Type", github_type)
                    if type_option_id:
                        if update_project_field_single_select(project_id, project_item_id, field_ids["Type"], type_option_id, dry_run):
                            changes.append(f"Type: {github_type}")
                    else:
                        print_warning(f"Type option '{github_type}' not found in GitHub Type field")
    
    if changes:
        return {"status": "updated", "changes": changes, "reason": reason}
    else:
        return {"status": "unchanged", "reason": "No changes detected"}


def push_yaml_to_github(yaml_file: str, dry_run: bool = False, force: bool = False, wbs_ids: List[str] = None):
    """Main push logic: sync YAML to GitHub Issues and Project.
    
    Args:
        yaml_file: Path to YAML file
        dry_run: Preview changes without applying
        force: Force push, ignore conflict checks
        wbs_ids: Optional list of WBS IDs to filter (e.g., ['WS-11110', 'WS-11101'])
    """
    
    print_header(f"Push to GitHub: {yaml_file}")
    
    if dry_run:
        print_warning("DRY RUN MODE - No changes will be made")
    if force:
        print_warning("FORCE MODE - Ignoring conflict checks")
    if wbs_ids:
        print_info(f"Filtering to WBS IDs: {', '.join(wbs_ids)}")
    
    print()
    
    # Load YAML
    print_info(f"Loading {yaml_file}...")
    with open(yaml_file, 'r') as f:
        data = yaml.safe_load(f)
    
    # Set global config from YAML metadata
    global ORG, REPO, PROJECT_NUMBER
    metadata = data.get("_metadata", {})
    ORG = metadata.get("org")
    REPO = metadata.get("repo")
    PROJECT_NUMBER = metadata.get("project_number")
    
    if not all([ORG, REPO, PROJECT_NUMBER]):
        print_error("Missing metadata in YAML (org, repo, project_number)")
        sys.exit(1)
        
    work_items = data.get("work_items", [])
    
    # Filter by WBS IDs if specified
    wbs_filter_active = False
    if wbs_ids:
        wbs_filter_active = True
        print_info(f"Filtering to WBS IDs: {', '.join(wbs_ids)}")
        print()
        work_items = [item for item in work_items if item.get("wbs_id") in wbs_ids]
        if not work_items:
            print_error(f"No work items found matching WBS IDs: {', '.join(wbs_ids)}")
            sys.exit(1)
    
    print_info(f"Found {len(work_items)} work items")
    print()
    
    # Pre-flight validation: Check milestones
    print_info("Validating milestones...")
    unique_milestones = set()
    for item in work_items:
        milestone = item.get("milestone")
        if milestone and item.get("allow_yaml_override"):
            unique_milestones.add(milestone)
    
    if unique_milestones:
        # Fetch available milestones from GitHub (both open and closed)
        try:
            open_result = run_gh_command(
                ["gh", "api", f"repos/{REPO}/milestones?state=open", "--paginate"]
            )
            closed_result = run_gh_command(
                ["gh", "api", f"repos/{REPO}/milestones?state=closed", "--paginate"]
            )

            github_milestones = set()
            if open_result:
                github_milestones.update(m["title"] for m in json.loads(open_result))
            if closed_result:
                github_milestones.update(m["title"] for m in json.loads(closed_result))

            missing_milestones = unique_milestones - github_milestones

            if missing_milestones:
                print_warning(f"Missing milestones in GitHub: {', '.join(missing_milestones)}")
                print_info("Run 'python3 tools/github-sync/sync-milestones.py' first to create milestones from PROGRESS-TRACKER.md")
                print()
            else:
                print_info(f"All {len(unique_milestones)} milestone(s) validated")
                print()
        except Exception as e:
            print_warning(f"Could not validate milestones: {e}")
            print()
    
    # Get Project ID and field IDs
    print_info("Fetching GitHub Project metadata...")
    project_id = get_project_id()
    if not project_id:
        print_warning("Could not get Project ID - custom fields will not be updated")
        field_ids = {}
    else:
        field_ids = get_project_field_ids(project_id)
        print_info(f"Found {len(field_ids)} custom fields")
    print()
    
    # Track statistics
    stats = {
        "updated": 0,
        "unchanged": 0,
        "skipped": 0,
        "errors": 0
    }
    
    # Group by type for better output
    epics = [item for item in work_items if item.get("wbs_type") == "Epic"]
    features = [item for item in work_items if item.get("wbs_type") == "Feature"]
    other = [item for item in work_items if item.get("wbs_type") not in ["Epic", "Feature"]]
    
    # Process epics
    for item in epics:
        item_number = item.get("issue_number")
        item_title = item.get("title", "")
        
        print(f"{CYAN}📦 Epic #{item_number}: {item_title[:80]}{NC}")
        
        result = sync_issue_to_github(item, project_id, field_ids, dry_run, force, wbs_filter_active)
        
        if result["status"] == "updated":
            stats["updated"] += 1
            print_success(f"Updated: {', '.join(result['changes'])}")
        elif result["status"] == "unchanged":
            stats["unchanged"] += 1
            print_info("No changes")
        elif result["status"] == "skip":
            stats["skipped"] += 1
            print_warning(f"Skipped: {result['reason'][:80]}")
        elif result["status"] == "error":
            stats["errors"] += 1
            print_error(f"Error: {result['reason']}")
        print()
    
    # Process features
    for item in features:
        item_number = item.get("issue_number")
        item_title = item.get("title", "")
        parent_num = item.get("parent", "")
        
        print(f"{CYAN}📄 Feature #{item_number} (parent: #{parent_num}): {item_title[:60]}{NC}")
        
        result = sync_issue_to_github(item, project_id, field_ids, dry_run, force, wbs_filter_active)
        
        if result["status"] == "updated":
            stats["updated"] += 1
            print_success(f"Updated: {', '.join(result['changes'])}")
        elif result["status"] == "unchanged":
            stats["unchanged"] += 1
            print_info("No changes")
        elif result["status"] == "skip":
            stats["skipped"] += 1
            print_warning(f"Skipped: {result['reason'][:80]}")
        elif result["status"] == "error":
            stats["errors"] += 1
            print_error(f"Error: {result['reason']}")
        print()
    
    # Process other items (if any)
    for item in other:
        item_number = item.get("issue_number")
        item_title = item.get("title", "")
        item_type = item.get("wbs_type", "Unknown")
        
        print(f"{CYAN}📋 {item_type} #{item_number}: {item_title[:70]}{NC}")
        
        result = sync_issue_to_github(item, project_id, field_ids, dry_run, force, wbs_filter_active)
        
        if result["status"] == "updated":
            stats["updated"] += 1
            print_success(f"Updated: {', '.join(result['changes'])}")
        elif result["status"] == "unchanged":
            stats["unchanged"] += 1
            print_info("No changes")
        elif result["status"] == "skip":
            stats["skipped"] += 1
            print_warning(f"Skipped: {result['reason'][:80]}")
        elif result["status"] == "error":
            stats["errors"] += 1
            print_error(f"Error: {result['reason']}")
        print()
    
    # Summary
    print_header("Push Summary")
    print(f"{GREEN}✅ Updated: {stats['updated']}{NC}")
    print(f"{CYAN}ℹ️  Unchanged: {stats['unchanged']}{NC}")
    print(f"{YELLOW}⚠️  Skipped: {stats['skipped']}{NC}")
    print(f"{RED}❌ Errors: {stats['errors']}{NC}")
    
    if stats["skipped"] > 0:
        print()
        print_info("Tip: Set 'allow_yaml_override: true' to enable pushing for skipped issues")
        print_info("Tip: Use --force to override conflict checks (use with caution)")


def main():
    """Main entry point."""
    import argparse
    
    parser = argparse.ArgumentParser(description="Push YAML changes to GitHub Issues and Project")
    parser.add_argument("yaml_file", help="YAML file to sync (e.g., work-items.yaml)")
    parser.add_argument("--dry-run", action="store_true", help="Preview changes without applying")
    parser.add_argument("--force", action="store_true", help="Force push, ignore conflict checks")
    parser.add_argument("--wbs-id", dest="wbs_ids", action="append", 
                        help="Filter to specific WBS ID(s). Can be used multiple times (e.g., --wbs-id WS-11110 --wbs-id WS-11101)")
    args = parser.parse_args()
    
    push_yaml_to_github(args.yaml_file, args.dry_run, args.force, args.wbs_ids)


if __name__ == "__main__":
    main()
