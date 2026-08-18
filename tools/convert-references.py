#!/usr/bin/env python3
"""
Architecture Reference Document Converter
Converts binary and textual documents to AI-readable format.

Supported formats:
- Microsoft Office: .doc, .docx, .pptx, .xlsx
- PDFs: Extracts text and images
- Images: Converts to AI-friendly formats
- Text files: Preserves with metadata

Output structure:
  references/              # Drop source documents here
  ai-readable/
    ├── extracted/         # Text content in markdown
    ├── images/            # Extracted images
    └── metadata.json      # Document metadata
"""

import subprocess
import sys
from pathlib import Path
import shutil
import tempfile
import pandas as pd
from typing import List, Optional, Set, Dict
import logging
import zipfile
import json
from datetime import datetime
import argparse

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


class ReferenceDocumentConverter:
    """Convert reference documents to AI-readable format for architecture work."""
    
    SUPPORTED_FORMATS = {
        'office': ['.doc', '.docx', '.pptx', '.xlsx', '.xls'],
        'pdf': ['.pdf'],
        'images': ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.drawio'],
        'text': ['.md', '.txt', '.csv', '.json', '.xml', '.yaml', '.yml']
    }
    
    def __init__(self, source_dir: Path, output_dir: Path, resume: bool = True):
        """
        Initialize converter.
        
        Args:
            source_dir: Source directory containing reference documents
            output_dir: Output directory for AI-readable content
            resume: If True, continue from last checkpoint
        """
        self.source_dir = Path(source_dir)
        self.output_dir = Path(output_dir)
        self.extracted_dir = self.output_dir / "extracted"
        self.images_dir = self.output_dir / "images"
        self.temp_dir = Path(tempfile.mkdtemp(prefix="ref_convert_"))
        
        self.progress_file = self.output_dir / ".conversion_progress.json"
        self.metadata_file = self.output_dir / "metadata.json"
        self.resume = resume
        
        # Track processed files
        self.processed_files: Set[str] = set()
        self.failed_files: Set[str] = set()
        self.metadata: Dict = {}
        
        if self.resume:
            self._load_progress()
            self._load_metadata()
        
        # Create output directories
        self.extracted_dir.mkdir(parents=True, exist_ok=True)
        self.images_dir.mkdir(parents=True, exist_ok=True)
        
        logger.info(f"Source: {self.source_dir}")
        logger.info(f"Output: {self.output_dir}")
        logger.info(f"Extracted: {self.extracted_dir}")
        logger.info(f"Images: {self.images_dir}")
        
        if self.resume and self.processed_files:
            logger.info(f"Resuming: {len(self.processed_files)} files already processed")
    
    def __del__(self):
        """Clean up temporary files."""
        if hasattr(self, 'temp_dir') and self.temp_dir.exists():
            shutil.rmtree(self.temp_dir, ignore_errors=True)
    
    def _load_progress(self):
        """Load progress from checkpoint file."""
        if self.progress_file.exists():
            try:
                with open(self.progress_file, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    self.processed_files = set(data.get('processed', []))
                    self.failed_files = set(data.get('failed', []))
                logger.info(f"Loaded progress: {len(self.processed_files)} processed, {len(self.failed_files)} failed")
            except Exception as e:
                logger.warning(f"Could not load progress file: {e}")
    
    def _save_progress(self):
        """Save progress to checkpoint file."""
        try:
            data = {
                'processed': list(self.processed_files),
                'failed': list(self.failed_files),
                'last_updated': datetime.now().isoformat(),
                'total_processed': len(self.processed_files),
                'total_failed': len(self.failed_files)
            }
            with open(self.progress_file, 'w', encoding='utf-8') as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
        except Exception as e:
            logger.warning(f"Could not save progress: {e}")
    
    def _load_metadata(self):
        """Load document metadata."""
        if self.metadata_file.exists():
            try:
                with open(self.metadata_file, 'r', encoding='utf-8') as f:
                    self.metadata = json.load(f)
            except Exception as e:
                logger.warning(f"Could not load metadata: {e}")
                self.metadata = {}
    
    def _save_metadata(self):
        """Save document metadata."""
        try:
            with open(self.metadata_file, 'w', encoding='utf-8') as f:
                json.dump(self.metadata, f, indent=2, ensure_ascii=False)
        except Exception as e:
            logger.warning(f"Could not save metadata: {e}")
    
    def _add_metadata(self, file_path: Path, converted_path: Path, file_type: str):
        """Add metadata for converted document."""
        rel_path = str(file_path.relative_to(self.source_dir))
        self.metadata[rel_path] = {
            'source': str(file_path),
            'converted': str(converted_path.relative_to(self.output_dir)),
            'type': file_type,
            'size_bytes': file_path.stat().st_size,
            'modified': datetime.fromtimestamp(file_path.stat().st_mtime).isoformat(),
            'converted_at': datetime.now().isoformat()
        }
    
    def convert_office_document(self, file_path: Path) -> Optional[Path]:
        """
        Convert Office document (doc, docx, pptx, xlsx) to markdown using LibreOffice + Pandoc.
        
        Args:
            file_path: Path to Office document
            
        Returns:
            Path to converted markdown file, or None if failed
        """
        logger.info(f"Converting Office document: {file_path.name}")
        
        # First convert to HTML using LibreOffice
        temp_html = self.temp_dir / f"{file_path.stem}.html"
        
        try:
            # Use LibreOffice for conversion
            subprocess.run([
                'soffice',
                '--headless',
                '--convert-to', 'html',
                '--outdir', str(self.temp_dir),
                str(file_path)
            ], check=True, capture_output=True, timeout=60)
            
            # Convert HTML to Markdown using Pandoc
            output_md = self.extracted_dir / f"{file_path.stem}.md"
            
            subprocess.run([
                'pandoc',
                str(temp_html),
                '-f', 'html',
                '-t', 'markdown',
                '--extract-media', str(self.images_dir),
                '-o', str(output_md)
            ], check=True, capture_output=True)
            
            logger.info(f"✅ Converted: {file_path.name} → {output_md.name}")
            return output_md
            
        except subprocess.TimeoutExpired:
            logger.error(f"❌ Timeout converting: {file_path.name}")
            return None
        except subprocess.CalledProcessError as e:
            logger.error(f"❌ Failed to convert: {file_path.name} - {e}")
            return None
        except Exception as e:
            logger.error(f"❌ Unexpected error converting: {file_path.name} - {e}")
            return None
    
    def convert_pdf(self, file_path: Path) -> Optional[Path]:
        """
        Convert PDF to markdown using Pandoc.
        
        Args:
            file_path: Path to PDF file
            
        Returns:
            Path to converted markdown file, or None if failed
        """
        logger.info(f"Converting PDF: {file_path.name}")
        
        output_md = self.extracted_dir / f"{file_path.stem}.md"
        
        try:
            subprocess.run([
                'pandoc',
                str(file_path),
                '-f', 'pdf',
                '-t', 'markdown',
                '--extract-media', str(self.images_dir),
                '-o', str(output_md)
            ], check=True, capture_output=True)
            
            logger.info(f"✅ Converted: {file_path.name} → {output_md.name}")
            return output_md
            
        except subprocess.CalledProcessError as e:
            logger.error(f"❌ Failed to convert PDF: {file_path.name} - {e}")
            return None
        except Exception as e:
            logger.error(f"❌ Unexpected error converting PDF: {file_path.name} - {e}")
            return None
    
    def copy_image(self, file_path: Path) -> Optional[Path]:
        """
        Copy image file to images directory.
        
        Args:
            file_path: Path to image file
            
        Returns:
            Path to copied image, or None if failed
        """
        logger.info(f"Copying image: {file_path.name}")
        
        output_path = self.images_dir / file_path.name
        
        try:
            shutil.copy2(file_path, output_path)
            logger.info(f"✅ Copied: {file_path.name}")
            return output_path
        except Exception as e:
            logger.error(f"❌ Failed to copy image: {file_path.name} - {e}")
            return None
    
    def copy_text_file(self, file_path: Path) -> Optional[Path]:
        """
        Copy text file to extracted directory with metadata header.
        
        Args:
            file_path: Path to text file
            
        Returns:
            Path to copied file, or None if failed
        """
        logger.info(f"Copying text file: {file_path.name}")
        
        output_path = self.extracted_dir / file_path.name
        
        try:
            # Add metadata header for markdown files
            if file_path.suffix.lower() == '.md':
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                header = f"""---
source: {file_path.name}
converted: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
type: markdown
---

"""
                with open(output_path, 'w', encoding='utf-8') as f:
                    f.write(header + content)
            else:
                shutil.copy2(file_path, output_path)
            
            logger.info(f"✅ Copied: {file_path.name}")
            return output_path
        except Exception as e:
            logger.error(f"❌ Failed to copy text file: {file_path.name} - {e}")
            return None
    
    def _get_file_type(self, file_path: Path) -> Optional[str]:
        """Determine file type category."""
        suffix = file_path.suffix.lower()
        
        for file_type, extensions in self.SUPPORTED_FORMATS.items():
            if suffix in extensions:
                return file_type
        return None
    
    def convert_file(self, file_path: Path) -> bool:
        """
        Convert a single file to AI-readable format.
        
        Args:
            file_path: Path to source file
            
        Returns:
            True if conversion succeeded
        """
        rel_path = str(file_path.relative_to(self.source_dir))
        
        # Skip if already processed
        if rel_path in self.processed_files:
            logger.debug(f"Skipping (already processed): {file_path.name}")
            return True
        
        file_type = self._get_file_type(file_path)
        
        if file_type is None:
            logger.warning(f"⚠️  Unsupported format: {file_path.name}")
            return False
        
        converted_path = None
        
        try:
            if file_type == 'office':
                converted_path = self.convert_office_document(file_path)
            elif file_type == 'pdf':
                converted_path = self.convert_pdf(file_path)
            elif file_type == 'images':
                converted_path = self.copy_image(file_path)
            elif file_type == 'text':
                converted_path = self.copy_text_file(file_path)
            
            if converted_path:
                self._add_metadata(file_path, converted_path, file_type)
                self.processed_files.add(rel_path)
                self._save_progress()
                self._save_metadata()
                return True
            else:
                self.failed_files.add(rel_path)
                self._save_progress()
                return False
                
        except Exception as e:
            logger.error(f"❌ Error processing {file_path.name}: {e}")
            self.failed_files.add(rel_path)
            self._save_progress()
            return False
    
    def convert_all(self):
        """Convert all documents in source directory."""
        # Find all supported files
        all_files = []
        for file_type, extensions in self.SUPPORTED_FORMATS.items():
            for ext in extensions:
                all_files.extend(self.source_dir.rglob(f"*{ext}"))
        
        total = len(all_files)
        logger.info(f"Found {total} supported files")
        
        # Convert each file
        success_count = 0
        for i, file_path in enumerate(all_files, 1):
            logger.info(f"\n[{i}/{total}] Processing: {file_path.relative_to(self.source_dir)}")
            if self.convert_file(file_path):
                success_count += 1
        
        # Summary
        logger.info(f"\n{'='*60}")
        logger.info(f"Conversion Complete!")
        logger.info(f"Total files: {total}")
        logger.info(f"Successfully converted: {success_count}")
        logger.info(f"Failed: {len(self.failed_files)}")
        logger.info(f"Output directory: {self.output_dir}")
        logger.info(f"{'='*60}")


def main():
    parser = argparse.ArgumentParser(
        description='Convert reference documents to AI-readable format',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  # Convert all documents in references/ folder
  %(prog)s references/ ai-readable/
  
  # Start fresh (ignore previous progress)
  %(prog)s references/ ai-readable/ --no-resume
  
  # Show help
  %(prog)s --help

Output structure:
  ai-readable/
    ├── extracted/         # Text content in markdown
    ├── images/            # Extracted images
    └── metadata.json      # Document metadata
        """
    )
    
    parser.add_argument('source_dir', type=Path,
                        help='Source directory containing reference documents')
    parser.add_argument('output_dir', type=Path,
                        help='Output directory for AI-readable content')
    parser.add_argument('--no-resume', action='store_true',
                        help='Start fresh, ignore previous progress')
    
    args = parser.parse_args()
    
    # Validate source directory
    if not args.source_dir.exists():
        logger.error(f"Source directory does not exist: {args.source_dir}")
        sys.exit(1)
    
    # Create converter and run
    converter = ReferenceDocumentConverter(
        source_dir=args.source_dir,
        output_dir=args.output_dir,
        resume=not args.no-resume
    )
    
    converter.convert_all()


if __name__ == '__main__':
    main()
