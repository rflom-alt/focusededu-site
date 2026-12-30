"""Builds the three files offered on /tools/substitute-teacher-request-form.

    python3 -m pip install python-docx xlsxwriter
    python3 scripts/substitute-forms/build.py                  # writes public/downloads/
    python3 scripts/substitute-forms/build.py --demo out.xlsx  # the tracker filled with made-up rows, for the page's picture

The forms carry the same fields as src/lib/tools/request-form.ts. Change both together.
"""
import datetime as dt
import pathlib
import random
import sys

import xlsxwriter
from docx import Document
from docx.enum.table import WD_ROW_HEIGHT_RULE, WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "downloads"
PAGE = "focusedu-staffing.com/tools/substitute-teacher-request-form"
STAMP = dt.datetime(2026, 12, 30, 12, 0)
NAVY, TEAL, SLATE, MIST, LINE = "0A1130", "0D8A5F", "5A6478", "F4F7F8", "C9D2DA"

# ---------------------------------------------------------------- Word forms


def shade(cell, color):
    cell._tc.get_or_add_tcPr().append(parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{color}"/>'))


def write(par, text, size=9, color=NAVY, bold=False):
    run = par.add_run(text)
    run.font.size, run.font.bold, run.font.color.rgb = Pt(size), bold, RGBColor.from_string(color)
    return run


W14 = "http://schemas.microsoft.com/office/word/2010/wordml"


def checkbox(par, label):
    """A box that ticks when clicked in Word, and prints as an empty box."""
    par._p.append(parse_xml(
        f'<w:sdt {nsdecls("w")} xmlns:w14="{W14}"><w:sdtPr><w:alias w:val="{label}"/>'
        '<w14:checkbox><w14:checked w14:val="0"/><w14:checkedState w14:val="2612" w14:font="MS Gothic"/>'
        '<w14:uncheckedState w14:val="2610" w14:font="MS Gothic"/></w14:checkbox></w:sdtPr><w:sdtContent><w:r><w:rPr>'
        '<w:rFonts w:ascii="MS Gothic" w:hAnsi="MS Gothic" w:eastAsia="MS Gothic" w:hint="eastAsia"/><w:sz w:val="22"/></w:rPr>'
        '<w:t>\u2610</w:t></w:r></w:sdtContent></w:sdt>'))
    write(par, "\u00a0" + label.replace(" ", "\u00a0") + "    ", 10)


def form(path, title, line, sections, foot):
    doc = Document()
    s = doc.sections[0]
    s.page_width, s.page_height = Inches(8.5), Inches(11)
    s.left_margin = s.right_margin = Inches(0.7)
    s.top_margin, s.bottom_margin, s.footer_distance = Inches(0.55), Inches(0.6), Inches(0.35)
    base = doc.styles["Normal"]
    base.font.name, base.font.size = "Arial", Pt(10)
    base.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
    base.paragraph_format.space_after = Pt(0)
    h = doc.add_heading(level=1)
    h.paragraph_format.space_before, h.paragraph_format.space_after = Pt(0), Pt(3)
    r = write(h, title, 20, NAVY, True)
    r.font.name = "Arial"
    p = doc.add_paragraph()
    write(p, line, 9.5, SLATE)
    for head, rows in sections:
        p = doc.add_paragraph()
        p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(9), Pt(3)
        p.paragraph_format.keep_with_next = True
        write(p, head, 11, TEAL, True)
        t = doc.add_table(rows=0, cols=12)
        t.style, t.alignment, t.autofit = "Table Grid", WD_TABLE_ALIGNMENT.CENTER, False
        t._tbl.tblPr.append(parse_xml(
            f'<w:tblBorders {nsdecls("w")}>' + "".join(f'<w:{e} w:val="single" w:sz="6" w:color="{LINE}"/>' for e in ("top", "left", "bottom", "right", "insideH", "insideV")) + "</w:tblBorders>"))
        for height, cells in rows:
            row = t.add_row()
            row.height, row.height_rule = Inches(height), WD_ROW_HEIGHT_RULE.AT_LEAST
            row._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))
            at = 0
            for label, span, *boxes in cells:
                c = row.cells[at] if span == 1 else row.cells[at].merge(row.cells[at + span - 1])
                c.width = Inches(7.1 * span / 12)
                at += span
                par = c.paragraphs[0]
                par.paragraph_format.space_before = Pt(2)
                if boxes and boxes[0] == "head":
                    shade(c, MIST)
                    write(par, label, 8.5, NAVY, True)
                    continue
                if label:
                    write(par, label, 8, SLATE)
                if boxes:
                    par = c.add_paragraph()
                    for b in boxes[0]:
                        checkbox(par, b)
                elif label:
                    # The line a person types on, so Tab moves from box to box.
                    write(c.add_paragraph(), "", 10.5)
    fp = s.footer.paragraphs[0]
    write(fp, foot, 7.5, SLATE)
    cp = doc.core_properties
    cp.title, cp.author, cp.subject = title, "FocusedEDU", "Blank form for schools"
    cp.created = cp.modified = STAMP
    cp.comments, cp.last_modified_by = "", "FocusedEDU"
    doc.save(path)


F = 0.46
LENGTH = ["Full day", "Half day, morning", "Half day, afternoon"]
FOOT = f"Blank form from FocusedEDU, {PAGE}. Change anything, and delete this line if you like."

REQUEST = [
    ("When", [
        (F, [("School or building", 8), ("Date of this request", 4)]),
        (F, [("First day needed", 3), ("Last day needed", 3), ("Start time", 3), ("End time", 3)]),
        (F, [("Length of day", 12, LENGTH)]),
    ]),
    ("The assignment", [
        (F, [("Position needed", 12, ["Teacher", "Paraprofessional", "Special education teacher", "Other:"])]),
        (F, [("Who is out", 6), ("Grade and subject", 4), ("Room", 2)]),
        (0.6, [("Duties that day (bus, lunch, recess, hall)", 12)]),
    ]),
    ("When the substitute arrives", [
        (F, [("Report to (person and place)", 6), ("Where the lesson plans are", 6)]),
        (0.6, [("Anything else they need to know. Leave out student names and health details.", 12)]),
    ]),
    ("Who is asking", [
        (F, [("Requested by", 5), ("Phone", 3), ("Email", 4)]),
        (F, [("Please answer by (day and time)", 5), ("Approved by (signature)", 4), ("Date", 3)]),
    ]),
    ("Office use: how the day ended", [
        (F, [("Status", 12, ["Filled by a sub", "Covered by staff", "Not covered", "Cancelled"])]),
        (F, [("Name of the substitute, or the staff who covered", 7), ("Confirmed by", 3), ("Date and time", 2)]),
    ]),
]
ABSENCE = [
    ("About you", [
        (0.42, [("Your name", 5), ("Position", 4), ("Room", 3)]),
        (0.42, [("School or building", 8), ("Date of this form", 4)]),
    ]),
    ("When you will be out", [
        (0.42, [("First day out", 3), ("Last day out", 3), ("Start time", 3), ("End time", 3)]),
        (0.42, [("Length of day", 12, LENGTH)]),
        (0.62, [("Type of absence", 12, ["Illness", "Personal", "Professional development", "School business", "Jury duty", "Bereavement", "Other:"])]),
    ]),
    ("Covering your classes", [
        (0.42, [("Is a substitute needed?", 4, ["Yes", "No"]), ("Where your lesson plans are", 8)]),
        (0.24, [("Period or time", 3, "head"), ("Class or duty", 5, "head"), ("Room", 2, "head"), ("Grade", 2, "head")]),
        *[(0.27, [("", 3), ("", 5), ("", 2), ("", 2)]) for _ in range(7)],
    ]),
    ("Sign and approve", [
        (0.42, [("Your signature", 8), ("Date", 4)]),
        (0.42, [("Approved by (signature)", 8), ("Date", 4)]),
    ]),
    ("Office use", [
        (0.42, [("Substitute request sent (date and time)", 5), ("Name of the substitute", 7)]),
    ]),
]

# ---------------------------------------------------------------- Excel tracker

FIRST, LAST = 6, 2005  # 2,000 rows of log
LOG_PRINT, SUBS_PRINT = 55, 36  # the last row of the one page each long tab prints. Past that, people print a selection.
STATUSES = ["Open", "Filled", "Covered by staff", "Not covered", "Cancelled"]
POSITIONS = ["Teacher", "Special education teacher", "Paraprofessional", "Nurse", "Office", "Other"]
BUILDINGS = ["Elementary school", "Middle school", "High school"]
COLS = [("Date needed", 14), ("Building", 21), ("Who is out", 19), ("Position", 23), ("Grade, subject or room", 25), ("Length of day", 17),
        ("Date requested", 15), ("Status", 17), ("Substitute", 20), ("Notes", 28), ("Days ahead", 13), ("To fix", 23)]
SAMPLE = [  # date needed, building, who, position, class, length, date requested, status, substitute
    ((2026, 11, 9), "Elementary school", "A. Rivera", "Teacher", "Grade 3, Room 14", "Full day", (2026, 11, 2), "Filled", "J. Brooks"),
    ((2026, 11, 10), "Elementary school", "A. Rivera", "Teacher", "Grade 3, Room 14", "Full day", (2026, 11, 2), "Filled", "J. Brooks"),
    ((2026, 11, 12), "Middle school", "T. Osei", "Teacher", "Science, Room 208", "Full day", (2026, 11, 12), "Covered by staff", ""),
    ((2026, 11, 13), "High school", "M. Lane", "Paraprofessional", "Room 112", "Half day, morning", (2026, 11, 10), "Filled", "D. Quinn"),
    ((2026, 11, 13), "High school", "M. Lane", "Paraprofessional", "Room 112", "Half day, afternoon", (2026, 11, 10), "Filled", "S. Hall"),
    ((2026, 11, 16), "Middle school", "K. Patel", "Teacher", "Math, Room 215", "Full day", (2026, 11, 15), "Not covered", ""),
    ((2026, 11, 18), "High school", "R. Stone", "Teacher", "History, Room 301", "Full day", (2026, 11, 9), "Cancelled", ""),
]


def demo_rows():
    """Made-up rows. Each person keeps one building, position and room, and is out once a day at most."""
    rnd = random.Random(12)
    subs = ["J. Brooks", "D. Quinn", "S. Hall", "P. Moreno", "L. Chen"]
    staff = [("Elementary school", "A. Rivera", "Teacher", "Grade 3, Room 14"), ("Elementary school", "B. Nolan", "Paraprofessional", "Room 9"),
             ("Elementary school", "C. Diaz", "Teacher", "Grade 5, Room 21"), ("Middle school", "T. Osei", "Teacher", "Science, Room 208"),
             ("Middle school", "K. Patel", "Teacher", "Math, Room 215"), ("High school", "M. Lane", "Paraprofessional", "Room 112"),
             ("High school", "R. Stone", "Teacher", "History, Room 301"), ("High school", "V. Hart", "Special education teacher", "Room 118")]
    rows, day = [], dt.date(2026, 9, 8)
    while day <= dt.date(2026, 12, 18):
        if day.weekday() < 5:
            free = rnd.sample(subs, len(subs))
            for who in rnd.sample(staff, rnd.choice([0, 1, 1, 2, 3])):
                ahead = rnd.choice([0, 1, 2, 5, 7, 10])
                req = day - dt.timedelta(days=ahead)
                while req.weekday() > 4:
                    req -= dt.timedelta(days=1)
                filled = rnd.random() < (0.72 if ahead < 2 else 0.93)
                st = "Cancelled" if rnd.random() < 0.04 else "Filled" if filled else rnd.choice(["Covered by staff", "Covered by staff", "Not covered"])
                rows.append(((day.year, day.month, day.day), *who, rnd.choice(LENGTH[:1] * 4 + LENGTH[1:]), (req.year, req.month, req.day), st, free.pop() if st == "Filled" else ""))
        day += dt.timedelta(days=1)
    return rows


def tracker(path, rows=()):
    wb = xlsxwriter.Workbook(str(path))
    wb.set_properties({"title": "Substitute teacher tracker", "author": "FocusedEDU", "created": STAMP})
    wb.set_calc_mode("auto")
    base = {"font_name": "Arial", "font_size": 10, "font_color": "#" + NAVY, "valign": "vcenter"}
    f = lambda **k: wb.add_format({**base, **k})
    box = {"border": 1, "border_color": "#" + LINE}
    title = f(font_size=18, bold=True)
    sub = f(font_color="#" + SLATE)
    wrap = f(text_wrap=True, valign="top", font_size=11)
    bold = f(bold=True, font_size=11, valign="top")
    pad = {"indent": 1}
    head = f(bold=True, **pad, font_color="#FFFFFF", bg_color="#" + NAVY, text_wrap=True, **box)
    h2 = f(bold=True, font_size=13, font_color="#" + TEAL)
    cell, date = f(**box, **pad), f(num_format="mmm d, yyyy", align="left", **box, **pad)
    fixed = f(bg_color="#" + MIST, font_color="#" + SLATE, **box, **pad)
    # No number format on day counts, so 25 reads "25" and 24.5 reads "24.5".
    num, pct = f(align="center", **box), f(num_format="0%", align="center", bold=True, **box)
    label, tot = f(bold=True, **box, **pad), {"bold": True, "bg_color": "#" + MIST, "align": "center", **box}
    tnum, tpct, tlab = f(**tot), f(num_format="0%", **tot), f(**{**tot, "align": "left", **pad})
    typed = f(bg_color="#FFF8E1", **box, **pad)
    typed_date = f(bg_color="#FFF8E1", num_format="mmmm d, yyyy", align="left", **box, **pad)
    start, log, rate, subs, lists = (wb.add_worksheet(n) for n in ("Start here", "Request log", "Fill rate", "Substitutes", "Lists"))
    for ws in (start, log, rate, subs, lists):
        ws.hide_gridlines(2)
        ws.set_landscape()
        ws.set_paper(1)
        ws.fit_to_pages(1, 0)
        ws.set_margins(0.4, 0.4, 0.5, 0.5)
        ws.set_row(0, 30)

    # Lists: the words in the dropdowns, and the school year
    lists.write("A1", "Lists", title)
    lists.write("A2", "Type over the yellow boxes. The dropdowns and the Fill rate tab follow.", sub)
    for c, (name, items, n, w) in enumerate([("Buildings", BUILDINGS, 20, 26), ("Positions", POSITIONS, 12, 27), ("Length of day", LENGTH, 3, 22), ("Status (do not change)", STATUSES, 5, 23)]):
        lists.set_column(c, c, w)
        lists.write(3, c, name, head)
        for i in range(n):
            lists.write(4 + i, c, items[i] if i < len(items) else "", typed if c < 2 else fixed)
    lists.set_column(4, 4, 3)
    lists.set_column(5, 5, 26)
    lists.set_column(6, 7, 15)
    lists.write("F4", "School year starts on", head)
    lists.write_datetime("F5", dt.datetime(2026, 7, 1), typed_date)
    lists.write("F6", "Set this to the first of a month.", sub)
    for c, t in enumerate(["Months (worked out)", "From", "Up to"]):
        lists.write(7, 5 + c, t, head)
    ld = f(num_format="mmm d, yyyy", align="left", bg_color="#" + MIST, font_color="#" + SLATE, **box)
    serial = lambda y, m: (dt.date(y, m, 1) - dt.date(1899, 12, 30)).days
    months = [(2026 + (6 + i) // 12, (6 + i) % 12 + 1) for i in range(13)]
    lists.write("F9", "Whole year", fixed)
    lists.write_formula("G9", "=F5", ld, serial(*months[0]))
    lists.write_formula("H9", "=EDATE(F5,12)", ld, serial(*months[12]))
    for i in range(12):
        r = 10 + i
        lists.write_formula(f"F{r}", f'=TEXT(G{r},"mmm yyyy")', fixed, dt.date(*months[i], 1).strftime("%b %Y"))
        lists.write_formula(f"G{r}", f"=EDATE($F$5,{i})", ld, serial(*months[i]))
        lists.write_formula(f"H{r}", f"=EDATE($F$5,{i + 1})", ld, serial(*months[i + 1]))

    # Request log
    log.write("A1", "Substitute request log", title)
    log.write("A2", "One row for each person out, each day. A three-day absence is three rows. A day split between two people is two half-day rows. The two gray columns fill themselves in.", sub)
    log.write("A3", "Status: leave it Open until the day is settled, then choose how it ended. To print: select your filled rows first, then print the selection.", sub)
    for c, (name, w) in enumerate(COLS):
        log.set_column(c, c, w)
        log.write(FIRST - 2, c, name, head)
    log.set_row(FIRST - 2, 30)
    log.freeze_panes(FIRST - 1, 1)
    log.autofilter(FIRST - 2, 0, LAST - 1, len(COLS) - 1)
    log.repeat_rows(FIRST - 2)
    log.print_area(0, 0, LOG_PRINT - 1, len(COLS) - 1)
    ahead = f(num_format="0", align="center", bg_color="#" + MIST, font_color="#" + SLATE, **box)
    for i in range(LAST - FIRST + 1):
        r = FIRST + i
        for c in range(10):
            log.write_blank(r - 1, c, None, date if c in (0, 6) else cell)
        if i < len(rows):
            d, *mid, q, st, who = rows[i]
            log.write_datetime(r - 1, 0, dt.datetime(*d), date)
            for c, v in enumerate(mid, 1):
                log.write(r - 1, c, v, cell)
            log.write_datetime(r - 1, 6, dt.datetime(*q), date)
            log.write(r - 1, 7, st, cell)
            log.write(r - 1, 8, who, cell)
        log.write_formula(r - 1, 10, f'=IF(OR(A{r}="",G{r}=""),"",A{r}-G{r})', ahead, "")
        log.write_formula(r - 1, 11, (
            f'=IF(COUNTA(A{r}:J{r})=0,"",IF(A{r}="","Add the date needed",IF(B{r}="","Choose a building",IF(COUNTIF(Lists!$A$5:$A$24,B{r})=0,"Building not on Lists",'
            f'IF(H{r}="","Choose a status",IF(F{r}="","Choose the length of day",IF(AND(H{r}="Open",A{r}<TODAY()),"Past, still open",IF(AND(H{r}="Filled",I{r}=""),"Add the substitute",IF(K{r}="","",IF(K{r}<0,"Check the two dates",""))))))))))'), fixed, "")
    rng = lambda c: f"{c}{FIRST}:{c}{LAST}"
    warn = {"error_type": "warning", "error_title": "Not on the list"}
    log.data_validation(rng("B"), {"validate": "list", "source": "=Lists!$A$5:$A$24", "error_message": "Add the building on the Lists tab first, so its fill rate is counted.", **warn})
    log.data_validation(rng("D"), {"validate": "list", "source": "=Lists!$B$5:$B$16", "error_message": "You can add positions on the Lists tab.", **warn})
    log.data_validation(rng("F"), {"validate": "list", "source": "=Lists!$C$5:$C$7", "error_message": "Choose a length from the list.", **warn})
    log.data_validation(rng("H"), {"validate": "list", "source": "=Lists!$D$5:$D$9", "error_title": "Choose a status", "error_message": "Pick one of the five, or the fill rate will miss this row."})
    log.data_validation(rng("I"), {"validate": "list", "source": "=Substitutes!$A$7:$A$206", "error_message": "This name is not on the Substitutes tab. You can keep it anyway.", **warn})
    for c in "AG":
        log.data_validation(rng(c), {"validate": "date", "criteria": ">=", "value": dt.date(2020, 1, 1), "error_title": "Not a date", "error_message": "Type a date, like 1/12/2027."})
    for text, bg, fg in [("Filled", "#D9F5E8", "#0A6B4A"), ("Not covered", "#FBDAD7", "#8A1C13"), ("Covered by staff", "#FBEFCF", "#6B4A00"), ("Open", "#DDE3F8", "#20307F"), ("Cancelled", "#E9EEF1", "#5A6478")]:
        log.conditional_format(rng("H"), {"type": "cell", "criteria": "==", "value": f'"{text}"', "format": wb.add_format({"bg_color": bg, "font_color": fg})})
    log.conditional_format(rng("L"), {"type": "formula", "criteria": f'=LEN(L{FIRST})>0', "format": wb.add_format({"bg_color": "#FBDAD7", "font_color": "#8A1C13", "bold": True})})

    # Fill rate
    L = lambda c: f"'Request log'!${c}${FIRST}:${c}${LAST}"
    rate.write("A1", "Fill rate", title)
    rate.write("A2", "Fill rate = days filled by a substitute ÷ days that needed one. A half day counts as 0.5. Cancelled and open days are left out. Type only in the yellow box.", sub)
    names = ["Needed a sub", "Filled by a sub", "Covered by staff", "Not covered", "Fill rate", "Asked the day before or same day", "Still open", "Cancelled"]
    rate.set_column(0, 0, 25)
    rate.set_column(1, 8, 15)

    def line(r, lab, labfmt, frm, to, where, n, p):
        rate.write_formula(f"A{r}", lab[0], labfmt, lab[1])
        w = f',{L("A")},">="&{frm},{L("A")},"<"&{to}{where}'
        # Days, not rows: each half-day row takes back half of its 1.
        half = f',{L("F")},"Half day*"'
        count = lambda st, more="": f'COUNTIFS({L("H")},"{st}"{more}{w})-0.5*COUNTIFS({L("H")},"{st}"{more}{w}{half})'
        guard = (lambda x: f'=IF($A{r}="","",{x})') if where else (lambda x: "=" + x)
        zero = "" if where and not lab[1] else 0
        rate.write_formula(f"B{r}", guard(f"C{r}+D{r}+E{r}"), n, zero)
        for c, st in zip("CDE", STATUSES[1:4]):
            rate.write_formula(f"{c}{r}", guard(count(st)), n, zero)
        rate.write_formula(f"F{r}", f'=IF(N(B{r})=0,"",C{r}/B{r})', p, "")
        rate.write_formula(f"G{r}", guard("+".join(count(st, f',{L("K")},"<=1"') for st in STATUSES[1:4])), n, zero)
        rate.write_formula(f"H{r}", guard(count("Open")), n, zero)
        rate.write_formula(f"I{r}", guard(count("Cancelled")), n, zero)

    rate.write("A4", "By month", h2)
    for c, t in enumerate(["Month", *names]):
        rate.write(4, c, t, head)
        rate.write(38, c, "Building" if c == 0 else t, head)
    rate.set_row(4, 42)
    rate.set_row(38, 42)
    for i in range(12):
        line(6 + i, (f"=Lists!F{10 + i}", dt.date(*months[i], 1).strftime("%b %Y")), label, f"Lists!$G${10 + i}", f"Lists!$H${10 + i}", "", num, pct)
    line(18, ("=Lists!F9", "Whole year"), tlab, "Lists!$G$9", "Lists!$H$9", "", tnum, tpct)
    rate.write_formula("A19", f'=IF(COUNT({L("A")})=COUNTIFS({L("A")},">="&Lists!$G$9,{L("A")},"<"&Lists!$H$9),"","Some rows in the log fall outside this school year. Check the start date on the Lists tab.")', f(bold=True, font_color="#8A1C13"), "")
    ch = wb.add_chart({"type": "column", "subtype": "stacked"})
    for c, col in (("C", "#14A673"), ("D", "#E9C46A"), ("E", "#C8453A")):
        ch.add_series({"name": f"='Fill rate'!${c}$5", "categories": "='Fill rate'!$A$6:$A$17", "values": f"='Fill rate'!${c}$6:${c}$17", "fill": {"color": col}, "gap": 60})
    font = {"name": "Arial", "size": 9, "color": "#" + SLATE}
    ch.set_title({"name": "How the days that needed a sub ended", "name_font": {"name": "Arial", "size": 12, "color": "#" + NAVY}, "overlay": False})
    ch.set_legend({"position": "bottom", "font": font})
    ch.set_x_axis({"num_font": font})
    ch.set_y_axis({"num_font": font, "major_gridlines": {"visible": True, "line": {"color": "#E9EEF1"}}, "min": 0, "num_format": "0"})
    ch.set_size({"width": 1010, "height": 270})
    rate.insert_chart("A21", ch, {"x_offset": 2, "description": "Days filled by a sub, covered by staff and not covered, by month"})
    rate.write("A36", "By building", h2)
    rate.write("A37", "Show which month?", f(bold=True))
    rate.write("B37", "Whole year", typed)
    rate.data_validation("B37", {"validate": "list", "source": "=Lists!$F$9:$F$21", "error_message": "Choose Whole year or a month from the list."})
    look = lambda c: f"INDEX(Lists!${c}$9:${c}$21,MATCH($B$37,Lists!$F$9:$F$21,0))"
    for i in range(20):
        r = 40 + i
        b = BUILDINGS[i] if i < len(BUILDINGS) else ""
        line(r, (f'=IF(Lists!A{5 + i}="","",Lists!A{5 + i})', b), label, look("G"), look("H"), f",{L('B')},$A{r}", num, pct)
    rate.freeze_panes(2, 1)
    rate.set_h_pagebreaks([35])

    # Substitutes
    subs.write("A1", "Substitutes", title)
    subs.write("A2", "Your call list. Names typed here appear in the dropdown on the Request log. A half day counts as half.", sub)
    subs.write("A3", "On the list", label)
    subs.write_formula("B3", "=COUNTA(A7:A206)", num, 0)
    subs.write("A4", "Worked at least one day", label)
    subs.write_formula("B4", '=COUNTIF(G7:G206,">0")', num, 0)
    for c, (t, w) in enumerate([("Name", 26), ("Phone", 18), ("Email", 28), ("Permit or license ends", 18), ("Clearances end", 18), ("Can cover", 30), ("Days worked this year", 14)]):
        subs.set_column(c, c, w)
        subs.write(5, c, t, head)
    subs.set_row(5, 30)
    subs.freeze_panes(6, 1)
    subs.repeat_rows(5)
    subs.print_area(0, 0, SUBS_PRINT - 1, 6)
    gray = f(num_format="0.0", align="center", bg_color="#" + MIST, font_color="#" + SLATE, **box)
    known = sorted({r[-1] for r in rows if r[-1]})
    for i in range(200):
        r = 7 + i
        for c in range(6):
            subs.write_blank(r - 1, c, None, date if c in (3, 4) else cell)
        if i < len(known):
            subs.write(r - 1, 0, known[i], cell)
        w = f'{L("I")},A{r},{L("H")},"Filled",{L("A")},">="&Lists!$G$9,{L("A")},"<"&Lists!$H$9'
        subs.write_formula(r - 1, 6, f'=IF(A{r}="","",COUNTIFS({w})-0.5*COUNTIFS({w},{L("F")},"Half day*"))', gray, "")
    subs.conditional_format("D7:E206", {"type": "formula", "criteria": "=AND(D7<>\"\",D7<TODAY()+30)", "format": wb.add_format({"bg_color": "#FBDAD7", "font_color": "#8A1C13"})})

    # Start here
    start.set_column(0, 0, 13)
    for c, w in enumerate((14, 20, 13, 17, 24, 18, 16, 17, 14), 1):
        start.set_column(c, c, w)
    start.write("A1", "Substitute teacher tracker", title)
    start.write("A2", "Works in Excel and Google Sheets. Keep one copy for each school year.", sub)
    steps = [("Step 1", "Lists tab: type your buildings over the three we put in. Set the month your school year starts."),
             ("Step 2", "Substitutes tab: add the people you call. A permit or clearance that ends within 30 days turns red."),
             ("Step 3", "Request log tab: add one row for each person out, each day. If two people split a day, add one row for each half. Choose from the dropdowns."),
             ("Step 4", "When the day is settled, change the status from Open to Filled, Covered by staff, Not covered or Cancelled."),
             ("Step 5", "Fill rate tab: read your fill rate by month and by building. It works itself out from the log. A half day counts as 0.5."),
             ("Print", "To print the log or the Substitutes tab, select your filled rows first, then choose File, Print, Print Selection (Selected cells in Google Sheets). Otherwise Excel prints only the first page."),
             ("Google", "In Google Sheets, choose File, Import, Upload, pick this file, then Replace spreadsheet.")]
    for i, (a, b) in enumerate(steps):
        start.set_row(3 + i, 22)
        start.write(3 + i, 0, a, bold)
        start.write(3 + i, 1, b, f(font_size=11, valign="top"))
    start.write("A12", "What filled-in rows look like", h2)
    start.write("A13", "These rows are examples. They stay on this tab and are not counted anywhere else. M. Lane's day was split between two subs, so it has two rows.", sub)
    for c, t in enumerate(["", "Date needed", "Building", "Who is out", "Position", "Grade, subject or room", "Length of day", "Date requested", "Status", "Substitute"]):
        start.write(13, c, t, head)
    start.set_row(13, 20)
    ex = f(bold=True, font_size=8, bg_color="#FFF8E1", align="center", **box)
    for i, (d, *mid, q, st, who) in enumerate(SAMPLE):
        r = 14 + i
        start.write(r, 0, "EXAMPLE", ex)
        start.write_datetime(r, 1, dt.datetime(*d), date)
        for c, v in enumerate(mid, 2):
            start.write(r, c, v, cell)
        start.write_datetime(r, 7, dt.datetime(*q), date)
        start.write(r, 8, st, cell)
        start.write(r, 9, who, cell)
    start.write("A23", "What those seven rows add up to", h2)
    days = lambda s: f'COUNTIF(I15:I21,"{s}")-0.5*COUNTIFS(I15:I21,"{s}",G15:G21,"Half day*")'
    for r, t, fx, v, fm in [(24, "Days that needed a sub (not the cancelled day)", "=" + "+".join(days(s) for s in STATUSES[1:4]), 5, num), (25, "Days filled by a sub (the two halves make one)", "=" + days("Filled"), 3, num), (26, "Fill rate", "=E25/E24", 0.6, pct)]:
        start.merge_range(r - 1, 0, r - 1, 3, t, label)
        start.write_formula(f"E{r}", fx, fm, v)
    start.write("A28", f"From FocusedEDU. The matching request form is at {PAGE}", sub)
    start.activate()
    wb.close()


if __name__ == "__main__":
    if "--demo" in sys.argv:
        tracker(sys.argv[-1], demo_rows())
    else:
        OUT.mkdir(parents=True, exist_ok=True)
        form(OUT / "substitute-teacher-request-form.docx", "Substitute teacher request form", "One form for each absence. Give it to the person who calls substitutes as soon as the date is known.", REQUEST, FOOT)
        form(OUT / "teacher-absence-form.docx", "Teacher absence form", "Fill this in as soon as you know the date. It stays in the office: the type of absence does not go on the substitute request.", ABSENCE, FOOT)
        tracker(OUT / "substitute-teacher-tracker.xlsx")
