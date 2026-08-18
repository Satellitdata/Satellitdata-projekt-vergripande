#!/usr/bin/env python3
import os
import shutil
import datetime
import re
import sys
import yaml

# Configuration
WORK_DIR = "architecture-work"
ARCHIVE_DIR = os.path.join(WORK_DIR, "archive")
STATUS_FILE_NAME = "WORK-STATUS.md"

def get_status(folder_path):
    """
    Reads WORK-STATUS.md and determines if the work is completed.
    Supports YAML frontmatter or simple Markdown parsing.
    """
    status_path = os.path.join(folder_path, STATUS_FILE_NAME)
    if not os.path.exists(status_path):
        return None

    try:
        with open(status_path, 'r') as f:
            content = f.read()

        # Check YAML frontmatter
        if content.startswith("---"):
            try:
                # Extract frontmatter
                parts = content.split("---", 2)
                if len(parts) >= 3:
                    frontmatter = yaml.safe_load(parts[1])
                    if frontmatter and 'status' in frontmatter:
                        return frontmatter['status']
            except Exception as e:
                print(f"Warning: Failed to parse YAML in {status_path}: {e}")

        # Fallback: Regex search for "Status: ... "
        match = re.search(r'\*\*Status\*\*:\s*(.+)', content, re.IGNORECASE)
        if match:
            return match.group(1).strip()
        
        # Fallback 2: "status: ..." (case insensitive)
        match = re.search(r'^status:\s*(.+)', content, re.IGNORECASE | re.MULTILINE)
        if match:
            return match.group(1).strip()

    except Exception as e:
        print(f"Error reading {status_path}: {e}")
    
    return None

def is_completed(status_string):
    if not status_string:
        return False
    normalized = status_string.lower().strip()
    return normalized in ['completed', 'done', 'closed', 'archived', '🟢 done', '✅ completed']

def archive_folder(folder_name):
    source_path = os.path.join(WORK_DIR, folder_name)
    
    # Determine year for archive subfolder (default to current year)
    year = str(datetime.datetime.now().year)
    
    # Try to extract date from folder name (YYYY-MM-DD-...)
    match = re.match(r'^(\d{4})-\d{2}-\d{2}', folder_name)
    if match:
        year = match.group(1)
    
    target_year_dir = os.path.join(ARCHIVE_DIR, year)
    target_path = os.path.join(target_year_dir, folder_name)

    if not os.path.exists(target_year_dir):
        os.makedirs(target_year_dir)
        print(f"Created archive year directory: {target_year_dir}")

    if os.path.exists(target_path):
        print(f"❌ Error: Target path already exists: {target_path}")
        return False

    print(f"📦 Archiving '{folder_name}' to '{target_year_dir}/'...")
    try:
        shutil.move(source_path, target_path)
        print(f"✅ Successfully archived {folder_name}")
        return True
    except Exception as e:
        print(f"❌ Failed to move folder: {e}")
        return False

def main():
    if not os.path.exists(WORK_DIR):
        print(f"Error: Directory '{WORK_DIR}' not found.")
        sys.exit(1)

    print(f"🔍 Scanning '{WORK_DIR}' for completed work sessions...")
    
    candidates = []
    
    for item in os.listdir(WORK_DIR):
        item_path = os.path.join(WORK_DIR, item)
        
        # Skip files, archive dir, and hidden folders
        if not os.path.isdir(item_path):
            continue
        if item == "archive" or item.startswith("."):
            continue
            
        status = get_status(item_path)
        if status and is_completed(status):
            candidates.append((item, status))
        elif status:
            pass
        else:
            pass

    if not candidates:
        print("No completed work sessions found.")
        return

    print(f"\nFound {len(candidates)} completed sessions:")
    for folder, status in candidates:
        print(f"  - {folder} (Status: {status})")

    confirm = input("\nArchive these folders? [y/N] ").strip().lower()
    if confirm in ['y', 'yes']:
        for folder, _ in candidates:
            archive_folder(folder)
    else:
        print("Operation cancelled.")

if __name__ == "__main__":
    main()
