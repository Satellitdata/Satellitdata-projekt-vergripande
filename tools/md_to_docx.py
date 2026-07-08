#!/usr/bin/env python3
"""Convert the beställningsunderlag markdown to a Word .docx file."""

import re
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

MD = "/workspaces/sdl-spade/1-FOUNDATIONS/PROGRAM-MANAGEMENT/BESTALLNINGSUNDERLAG-UTVECKLINGSTEAM-SATELLITDATA.md"
OUT = "/workspaces/sdl-spade/1-FOUNDATIONS/PROGRAM-MANAGEMENT/BESTALLNINGSUNDERLAG-UTVECKLINGSTEAM-SATELLITDATA.docx"


def set_cell_bg(cell, hex_color):
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_color)
    tcPr.append(shd)


def add_run_with_bold(para, text):
    """Add text to paragraph, interpreting **bold** markers."""
    parts = re.split(r'(\*\*[^*]+\*\*)', text)
    for part in parts:
        if part.startswith('**') and part.endswith('**'):
            run = para.add_run(part[2:-2])
            run.bold = True
        else:
            para.add_run(part)


def parse_table(lines):
    """Parse markdown table lines into list of row lists."""
    rows = []
    for line in lines:
        if re.match(r'^\s*\|[-:| ]+\|\s*$', line):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        rows.append(cells)
    return rows


doc = Document()

# Margins
for section in doc.sections:
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1.2)
    section.right_margin = Inches(1.2)

# Default font
style = doc.styles['Normal']
style.font.name = 'Calibri'
style.font.size = Pt(11)

with open(MD, encoding='utf-8') as f:
    lines = f.readlines()

i = 0
while i < len(lines):
    line = lines[i].rstrip('\n')

    # H1
    if line.startswith('# ') and not line.startswith('## '):
        p = doc.add_heading(line[2:], level=1)
        p.runs[0].font.color.rgb = RGBColor(0x1a, 0x1a, 0x2e)
        i += 1

    # H2
    elif line.startswith('## '):
        p = doc.add_heading(line[3:], level=2)
        i += 1

    # H3
    elif line.startswith('### '):
        p = doc.add_heading(line[4:], level=3)
        i += 1

    # HR
    elif re.match(r'^---+\s*$', line):
        p = doc.add_paragraph()
        pPr = p._p.get_or_add_pPr()
        pb = OxmlElement('w:pBdr')
        bottom = OxmlElement('w:bottom')
        bottom.set(qn('w:val'), 'single')
        bottom.set(qn('w:sz'), '6')
        bottom.set(qn('w:space'), '1')
        bottom.set(qn('w:color'), 'CCCCCC')
        pb.append(bottom)
        pPr.append(pb)
        i += 1

    # Blockquote (> ...)
    elif line.startswith('> '):
        p = doc.add_paragraph(style='Quote')
        add_run_with_bold(p, re.sub(r'\*\*([^*]+)\*\*', r'\1', line[2:]))
        i += 1

    # Table
    elif line.startswith('|'):
        table_lines = []
        while i < len(lines) and lines[i].startswith('|'):
            table_lines.append(lines[i].rstrip('\n'))
            i += 1
        rows = parse_table(table_lines)
        if not rows:
            continue
        ncols = len(rows[0])
        t = doc.add_table(rows=0, cols=ncols)
        t.style = 'Table Grid'
        for ri, row_data in enumerate(rows):
            row = t.add_row()
            for ci, cell_text in enumerate(row_data):
                cell = row.cells[ci]
                cell.text = ''
                p = cell.paragraphs[0]
                p.style = doc.styles['Normal']
                # Strip bold markers for header row detection
                clean = re.sub(r'\*\*([^*]+)\*\*', r'\1', cell_text)
                add_run_with_bold(p, cell_text)
                if ri == 0:
                    set_cell_bg(cell, 'E8EAF6')
                    for run in p.runs:
                        run.bold = True
                        run.font.size = Pt(10)
                else:
                    for run in p.runs:
                        run.font.size = Pt(10)
        doc.add_paragraph()

    # Bullet list
    elif line.startswith('- '):
        p = doc.add_paragraph(style='List Bullet')
        add_run_with_bold(p, line[2:])
        i += 1

    # Numbered list
    elif re.match(r'^\d+\. ', line):
        p = doc.add_paragraph(style='List Number')
        add_run_with_bold(p, re.sub(r'^\d+\. ', '', line))
        i += 1

    # Empty line
    elif line.strip() == '':
        i += 1

    # Normal paragraph
    else:
        p = doc.add_paragraph()
        add_run_with_bold(p, line)
        i += 1

doc.save(OUT)
print(f"Saved: {OUT}")
