#!/usr/bin/env python3
"""
Sync milestones from PROGRESS-TRACKER.md to GitHub Milestones.

Reads markdown tables from 0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md and syncs them
to GitHub repository milestones.

Mapping:
- Milestone Name: "M1.1: Program Management Spine"
- Due Date: "2026-01-07"
- State: "Done" -> closed, others -> open
"""

import re
import sys
import json
import subprocess
from datetime import datetime
from typing import Dict, List, Optional

PROGRESS_TRACKER_PATH = "0-EXECUTIVE-DASHBOARD/PROGRESS-TRACKER.md"

# ANSI Colors
GREEN = '\033[0;32m'
YELLOW = '\033[1;33m'
RED = '\033[0;31m'
BLUE = '\033[0;34m'
NC = '\033[0m'

def print_info(msg): print(f"{BLUE}ℹ️  {msg}{NC}")
def print_success(msg): print(f"{GREEN}✅ {msg}{NC}")
def print_warning(msg): print(f"{YELLOW}⚠️  {msg}{NC}")
def print_error(msg): print(f"{RED}❌ {msg}{NC}")

def run_gh_command(cmd: List[str]) -> Optional[str]:
    """Run gh CLI command."""
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        return result.stdout.strip()
    except subprocess.CalledProcessError as e:
        print_error(f"Command failed: {' '.join(cmd)}\n{e.stderr}")
        return None

def parse_progress_tracker(file_path: str) -> List[Dict]:
    """Extract milestones from markdown tables."""
    milestones = []
    
    try:
        with open(file_path, 'r') as f:
            content = f.read()
    except FileNotFoundError:
        print_error(f"File not found: {file_path}")
        sys.exit(1)

    # Regex to find milestone tables
    # Looking for lines starting with | **M... |
    # Example: | **M1.1: Program Management Spine** | 2026-01-07 | 🟢 Done | Project Management |
    
    # Remove bold markers for easier parsing
    clean_content = content.replace("**", "")
    
    for line in clean_content.split('\n'):
        line = line.strip()
        if not line.startswith('| M'):
            continue
            
        parts = [p.strip() for p in line.split('|')]
        # parts[0] is empty string before first |
        # parts[1] is Milestone Name
        # parts[2] is Target Date
        # parts[3] is Status
        
        if len(parts) < 4:
            continue
            
        title = parts[1]
        
        # Skip header rows
        if title.lower() == "milestone" or "---" in title:
            continue
            
        date_str = parts[2]
        status_raw = parts[3]
        
        # Parse date
        try:
            due_on = datetime.strptime(date_str, "%Y-%m-%d").replace(tzinfo=timezone.utc).isoformat()
        except ValueError:
            print_warning(f"Invalid date format for {title}: {date_str}")
            due_on = None
            
        # Determine state
        state = "closed" if "Done" in status_raw else "open"
        
        milestones.append({
            "title": title,
            "due_on": due_on,
            "state": state,
            "description": f"Managed via {PROGRESS_TRACKER_PATH}"
        })
        
    return milestones

def get_github_milestones() -> Dict[str, Dict]:
    """Fetch existing milestones from GitHub."""
    milestones = []
    
    # Fetch open and closed separately to avoid API issues with state=all
    for state in ["open", "closed"]:
        # Use query parameters in URL for GET requests, not -f (which implies POST body)
        output = run_gh_command(["gh", "api", f"repos/:owner/:repo/milestones?state={state}&per_page=100", "--paginate"])
        if output:
            milestones.extend(json.loads(output))
            
    return {m["title"]: m for m in milestones}

def sync_milestones(local_milestones: List[Dict]):
    """Create or update milestones in GitHub."""
    remote_milestones = get_github_milestones()
    
    for local in local_milestones:
        title = local["title"]
        remote = remote_milestones.get(title)
        
        if remote:
            # Update if changed
            needs_update = False
            if remote["state"] != local["state"]:
                needs_update = True
            if local["due_on"] and remote["due_on"] != local["due_on"]:
                needs_update = True
                
            if needs_update:
                print_info(f"Updating milestone: {title}")
                cmd = ["gh", "api", f"repos/:owner/:repo/milestones/{remote['number']}", "-X", "PATCH"]
                cmd.extend(["-f", f"state={local['state']}"])
                if local["due_on"]:
                    cmd.extend(["-f", f"due_on={local['due_on']}"])
                run_gh_command(cmd)
            else:
                print_info(f"Up to date: {title}")
        else:
            # Create new
            print_success(f"Creating milestone: {title}")
            cmd = ["gh", "api", "repos/:owner/:repo/milestones", "-X", "POST"]
            cmd.extend(["-f", f"title={title}"])
            cmd.extend(["-f", f"state={local['state']}"])
            if local["due_on"]:
                cmd.extend(["-f", f"due_on={local['due_on']}"])
            cmd.extend(["-f", f"description={local['description']}"])
            run_gh_command(cmd)

if __name__ == "__main__":
    print_info("Syncing milestones from PROGRESS-TRACKER.md...")
    milestones = parse_progress_tracker(PROGRESS_TRACKER_PATH)
    print_info(f"Found {len(milestones)} milestones in markdown.")
    
    if not milestones:
        print_warning("No milestones found in PROGRESS-TRACKER.md. Nothing to sync.")
        sys.exit(0)

    try:
        sync_milestones(milestones)
        print_success("Sync complete!")
    except Exception as e:
        print_error(f"Failed to sync milestones: {e}")
        sys.exit(1)
