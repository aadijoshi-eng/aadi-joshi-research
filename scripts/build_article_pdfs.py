"""Build the eight article PDFs from the same Markdown the website uses."""

import json
import re
import subprocess
from html import escape
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/downloads/articles"
NAVY, TEAL, MUTED = "#102b37", "#18575c", "#52656a"
LEFT, WIDTH = 60, 492


def paragraph(text, font, size, leading, color=NAVY, gap=0, indent=0):
    style = ParagraphStyle("text", fontName=font, fontSize=size, leading=leading,
                           textColor=HexColor(color), leftIndent=indent,
                           firstLineIndent=-indent, spaceBefore=gap)
    item = Paragraph(text, style)
    item.wrap(WIDTH, 750)
    return item


def layout(article, size):
    subtitle = article.get("deck") or article["mainBusinessProblem"]
    title = [
        paragraph(escape(article["name"]), "Times-Bold", 30, 35),
        paragraph(escape(subtitle), "Times-Italic", 14, 18, TEAL, 6),
    ]
    sections = []
    # The material before the first heading is site metadata.
    for section in article["markdown"].split("## ")[1:]:
        heading, *lines = section.strip().splitlines()
        block = [paragraph(escape(heading), "Helvetica-Bold", 12, 16, TEAL, 13)]
        for line in filter(None, (s.strip() for s in lines)):
            if heading == "Sources":
                label, url = re.fullmatch(r"- \[(.+)\]\((.+)\)", line).groups()
                link = f'<a href="{escape(url)}"><u>{escape(label)}</u></a>'
                block.append(paragraph(f"{len(block)}. &nbsp; {link}", "Helvetica",
                                       9.5, 13, TEAL, 4, 14))
            else:
                bullet = line.startswith("- ")
                text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", escape(line.removeprefix("- ")))
                if bullet:
                    text = "• &nbsp; " + text
                block.append(paragraph(text, "Times-Roman", size, size * 1.27,
                                       gap=4 if bullet else 6, indent=12 if bullet else 0))
        sections.append(block)

    # Keep whole sections together and balance the two pages.
    def height(items):
        return sum(p.height + p.style.spaceBefore for p in items)

    choices = [(title + sum(sections[:i], []), sum(sections[i:], []))
               for i in range(1, len(sections))]
    return min(choices, key=lambda pages: max(map(height, pages)))


def write_pdf(article):
    corporate = "timePeriod" in article
    collection = "Corporate Autopsies" if corporate else "Carolina Economic Developments"
    date = article.get("date") or article["timePeriod"]
    path = OUTPUT / (article["slug"] + ".pdf")
    pdf = Canvas(str(path), pagesize=letter, invariant=True, pageCompression=1)
    pdf.setAuthor("Aadi Joshi")
    pdf.setTitle(article["name"] + " | " + collection)
    pdf.setSubject(article.get("deck") or article["mainBusinessProblem"])
    for size in (12.5, 12, 11.5, 11, 10.5, 10):
        pages = layout(article, size)
        if all(sum(p.height + p.style.spaceBefore for p in page) <= 660 for page in pages):
            break
    else:
        raise ValueError(f"Review pagination for {article['name']}")

    for number, items in enumerate(pages, 1):
        pdf.setStrokeColor(HexColor("#afc7c5"))
        pdf.setLineWidth(0.6)
        for y in (738, 54):
            pdf.line(LEFT, y, LEFT + WIDTH, y)
        pdf.setFillColor(HexColor(TEAL))
        pdf.setFont("Helvetica-Bold", 9)
        pdf.drawString(LEFT, 750, collection.upper())
        pdf.drawRightString(LEFT + WIDTH, 750, date)
        pdf.setFillColor(HexColor(MUTED))
        pdf.setFont("Helvetica", 9)
        pdf.drawString(LEFT, 36, "Aadi Joshi   /   " + article["name"])
        pdf.drawRightString(LEFT + WIDTH, 36, f"{number}  /  2")
        y = 722
        for item in items:
            y -= item.style.spaceBefore + item.height
            item.drawOn(pdf, LEFT, y)
        pdf.showPage()
    pdf.save()
    print(path.name, size)


if __name__ == "__main__":
    script = """
        import {corporateAutopsyReports, developmentBriefs} from './site/lib/editorial-projects.ts';
        console.log(JSON.stringify([...corporateAutopsyReports, ...developmentBriefs]));
    """
    articles = json.loads(subprocess.check_output(
        ["node", "--experimental-strip-types", "--input-type=module", "-e", script], cwd=ROOT))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for record in articles:
        write_pdf(record)
