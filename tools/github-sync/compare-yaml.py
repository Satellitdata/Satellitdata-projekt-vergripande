#!/usr/bin/env python3
"""
Compare two YAML files and generate diff report.

Compares source work-items.yaml with exported current-state.yaml
to identify:
- New issues created in GitHub
- Modified titles/descriptions
- Changed custom fields (priority, effort, work stream, WBS ID)
- New parent-child relationships

Usage:
    python3 compare-yaml.py source.yaml current.yaml --output COMPARISON.md
"""

import yaml
import sys
import argparse
from typing import Dict, List, Set, Tuple
from datetime import datetime


def load_yaml(filepath: str) -> Dict:
    """Load YAML file."""
    with open(filepath, 'r') as f:
        return yaml.safe_load(f)


def extract_issue_map(data: Dict) -> Dict[int, Dict]:
    """Extract flat map of issue_number -> issue_data for comparison."""
    issue_map = {}
    
    # Handle flat work_items structure
    for item in data.get("work_items", []):
        item_number = item.get("issue_number")
        if not item_number:
            continue
        
        issue_map[item_number] = {
            "type": item.get("wbs_type", "Unknown").lower(),
            "title": item.get("title", ""),
            "priority": item.get("priority", ""),
            "effort_days": item.get("effort_days", 0),
            "work_stream": item.get("work_stream", ""),
            "status": item.get("status", ""),
            "parent": item.get("parent"),
            "description": item.get("description", ""),
            "wbs_id": item.get("wbs_id", "")
        }
    
    return issue_map


def compare_issues(source: Dict, current: Dict) -> Dict:
    """Compare two issue maps and identify differences."""
    source_issues = extract_issue_map(source)
    current_issues = extract_issue_map(current)
    
    source_numbers = set(source_issues.keys())
    current_numbers = set(current_issues.keys())
    
    # Identify changes
    new_issues = current_numbers - source_numbers
    deleted_issues = source_numbers - current_numbers
    common_issues = source_numbers & current_numbers
    
    modified_issues = {}
    for issue_num in common_issues:
        src = source_issues[issue_num]
        cur = current_issues[issue_num]
        
        changes = {}
        
        if src["title"] != cur["title"]:
            changes["title"] = {"old": src["title"], "new": cur["title"]}
        
        if src.get("priority") != cur.get("priority"):
            changes["priority"] = {"old": src.get("priority"), "new": cur.get("priority")}
        
        if src.get("effort_days") != cur.get("effort_days"):
            changes["effort_days"] = {"old": src.get("effort_days"), "new": cur.get("effort_days")}
        
        if src.get("status") != cur.get("status"):
            changes["status"] = {"old": src.get("status"), "new": cur.get("status")}
        
        if src.get("work_stream") != cur.get("work_stream"):
            changes["work_stream"] = {"old": src.get("work_stream"), "new": cur.get("work_stream")}
        
        if src.get("wbs_id") != cur.get("wbs_id"):
            changes["wbs_id"] = {"old": src.get("wbs_id"), "new": cur.get("wbs_id")}
        
        # Check for parent changes
        src_parent = src.get("parent")
        cur_parent = cur.get("parent")
        if src_parent != cur_parent:
            changes["parent"] = {"old": src_parent, "new": cur_parent}
        
        # Check for description changes
        src_desc = src.get("description", "")
        cur_desc = cur.get("description", "")
        if src_desc != cur_desc:
            changes["description"] = {
                "old": src_desc[:100] + "..." if len(src_desc) > 100 else src_desc,
                "new": cur_desc[:100] + "..." if len(cur_desc) > 100 else cur_desc
            }
        
        if changes:
            modified_issues[issue_num] = {
                "type": src["type"],
                "title": cur["title"],
                "changes": changes
            }
    
    return {
        "new_issues": {num: current_issues[num] for num in new_issues},
        "deleted_issues": {num: source_issues[num] for num in deleted_issues},
        "modified_issues": modified_issues,
        "source_count": len(source_numbers),
        "current_count": len(current_numbers)
    }


def generate_markdown_report(diff: Dict, source_file: str, current_file: str, output_file: str):
    """Generate markdown comparison report."""
    
    lines = [
        "# GitHub Project Comparison Report",
        "",
        f"**Generated**: {datetime.now().isoformat()}",
        f"**Source**: `{source_file}` ({diff['source_count']} issues)",
        f"**Current**: `{current_file}` ({diff['current_count']} issues)",
        "",
        "---",
        ""
    ]
    
    # Summary
    lines.extend([
        "## Summary",
        "",
        f"- **New Issues**: {len(diff['new_issues'])} (created in GitHub, not in source YAML)",
        f"- **Modified Issues**: {len(diff['modified_issues'])} (changed fields)",
        f"- **Deleted Issues**: {len(diff['deleted_issues'])} (in source YAML but not in GitHub)",
        "",
        "---",
        ""
    ])
    
    # New Issues
    if diff["new_issues"]:
        lines.extend([
            "## 🆕 New Issues (Created in GitHub)",
            "",
            "These issues exist in GitHub but not in the source YAML. **Action**: Review and decide if they should be added to work-items.yaml.",
            ""
        ])
        
        for issue_num, issue_data in sorted(diff["new_issues"].items()):
            lines.append(f"### #{issue_num}: {issue_data['title']}")
            lines.append(f"- **Type**: {issue_data['type'].title()}")
            if issue_data.get("wbs_id"):
                lines.append(f"- **WBS ID**: {issue_data['wbs_id']}")
            if issue_data.get("priority"):
                lines.append(f"- **Priority**: {issue_data['priority']}")
            if issue_data.get("effort_days"):
                lines.append(f"- **Effort**: {issue_data['effort_days']} days")
            if issue_data.get("parent"):
                lines.append(f"- **Parent**: #{issue_data['parent']}")
            if issue_data.get("work_stream"):
                lines.append(f"- **Work Stream**: {issue_data['work_stream']}")
            lines.append("")
    
    # Modified Issues
    if diff["modified_issues"]:
        lines.extend([
            "## ✏️  Modified Issues (Changed in GitHub)",
            "",
            "These issues have different values in GitHub vs source YAML. **Action**: Review changes and update work-items.yaml if needed.",
            ""
        ])
        
        for issue_num, issue_data in sorted(diff["modified_issues"].items()):
            lines.append(f"### #{issue_num}: {issue_data['title']} ({issue_data['type'].title()})")
            
            for field, change in issue_data["changes"].items():
                old_val = change.get("old", "_(empty)_")
                new_val = change.get("new", "_(empty)_")
                lines.append(f"- **{field.replace('_', ' ').title()}**: `{old_val}` → `{new_val}`")
            
            lines.append("")
    
    # Deleted Issues
    if diff["deleted_issues"]:
        lines.extend([
            "## 🗑️  Deleted Issues (Removed from GitHub)",
            "",
            "These issues exist in source YAML but not in GitHub. **Action**: Verify if deletion was intentional or if they need to be recreated.",
            ""
        ])
        
        for issue_num, issue_data in sorted(diff["deleted_issues"].items()):
            lines.append(f"- #{issue_num}: {issue_data['title']} ({issue_data['type'].title()})")
        
        lines.append("")
    
    # No Changes
    if not diff["new_issues"] and not diff["modified_issues"] and not diff["deleted_issues"]:
        lines.extend([
            "## ✅ No Differences",
            "",
            "Source YAML and GitHub Project are in sync. No action needed.",
            ""
        ])
    
    # Recommendations
    lines.extend([
        "---",
        "",
        "## Recommended Actions",
        "",
        "1. **Review new issues**: Determine if they should be added to work-items.yaml",
        "2. **Validate modifications**: Check if GitHub changes should be backported to YAML",
        "3. **Investigate deletions**: Confirm if missing issues need recreation",
        "4. **Run pull script**: Use pull-project-state.py to sync latest GitHub state",
        "5. **Review and commit**: Validate changes and commit to repository",
        ""
    ])
    
    # Write report
    with open(output_file, 'w') as f:
        f.write('\n'.join(lines))
    
    print(f"📊 Comparison report written to {output_file}")


def main():
    """Main entry point."""
    import argparse
    
    parser = argparse.ArgumentParser(description="Compare source YAML with current GitHub state")
    parser.add_argument("source", help="Source YAML file (e.g., work-items.yaml backup)")
    parser.add_argument("current", help="Current state YAML file (e.g., work-items.yaml)")
    parser.add_argument("--output", default="COMPARISON.md", help="Output markdown file")
    args = parser.parse_args()
    
    print(f"📖 Loading source: {args.source}")
    source = load_yaml(args.source)
    
    print(f"📖 Loading current: {args.current}")
    current = load_yaml(args.current)
    
    print("🔍 Comparing...")
    diff = compare_issues(source, current)
    
    print(f"📝 Generating report...")
    generate_markdown_report(diff, args.source, args.current, args.output)
    
    # Summary output
    print("\n" + "=" * 60)
    print(f"✅ Comparison complete!")
    print(f"   New: {len(diff['new_issues'])}, Modified: {len(diff['modified_issues'])}, Deleted: {len(diff['deleted_issues'])}")
    print("=" * 60)


if __name__ == "__main__":
    main()
