"""Builds every input and score for the FocusedEDU 2026 support-staff pressure ranking.
usage: compute.py <raw_dir> <out_csv>"""
import csv, json, sys, statistics, openpyxl
RAW, OUT = sys.argv[1], sys.argv[2]
b = json.load(open(f"{RAW}/bls_oews_latest.json"))
STATES = list(b["fips"].keys())
def tbl(path):
    r = list(csv.reader(open(path, encoding="utf-8-sig")))
    h = [i for i, x in enumerate(r) if x and x[0].strip() == "Year"][0]
    return r[h], r[h+1:]
def num(x):
    x = x.strip().replace(",", "")
    return None if x in ("", "-", "*", "x") else float(x)
def personnel(path):
    _, rows = tbl(path); P = {}
    for x in rows:
        if len(x) >= 6 and x[2].strip() in ("Total Special Education Teachers", "Total Special Education Paraprofessionals"):
            P.setdefault(x[1].strip(), {})[x[2].strip()] = (num(x[3]), num(x[4]), num(x[5]))
    return P
def childcount(path):
    hdr, rows = tbl(path); ci = {k.strip(): i for i, k in enumerate(hdr)}; C = {}
    for x in rows:
        if len(x) < 10 or x[3].strip() != "All Disabilities": continue
        if x[2].strip() == "Total, Early Childhood": C.setdefault(x[1].strip(), {})["ec"] = num(x[ci["Age 3 to 5 (Early Childhood)"]])
        if x[2].strip() == "Total, School Age": C.setdefault(x[1].strip(), {})["sa"] = num(x[ci["Age 5 (School Age)-21"]])
    return C
ws = openpyxl.load_workbook(f"{RAW}/d24_203.20.xlsx", data_only=True).active
allr = list(ws.iter_rows(values_only=True))
def enroll(label):
    col = [i for i, v in enumerate(allr[1]) if v == label][0]
    return {r[0].strip(): r[col] for r in allr if isinstance(r[0], str) and r[0].strip() in STATES}
DATA = {"2023-24": (personnel(f"{RAW}/bpersonnel2023-24.csv"), childcount(f"{RAW}/bchildcount2023-24.csv"), enroll("Fall 2023")),
        "2022-23": (personnel(f"{RAW}/bpersonnel2022-23.csv"), childcount(f"{RAW}/bchildcount2022-23.csv"), enroll("Fall 2022"))}
V = {}
for resp in b["responses"]:
    for s in resp["Results"]["series"]:
        V[s["seriesID"]] = float(s["data"][0]["value"]) if s["data"] else None
rows = []
for st in STATES:
    yr = "2023-24"
    P, C, E = DATA[yr]
    if P[st]["Total Special Education Teachers"][2] is None or C[st].get("sa") is None:
        yr = "2022-23"; P, C, E = DATA[yr]   # most recent year the state reported (New Mexico)
    t, p = P[st]["Total Special Education Teachers"], P[st]["Total Special Education Paraprofessionals"]
    f = b["fips"][st]
    sub, ta, allocc = (V[f"OEUS{f}00000000000{o}13"] for o in ("253031", "259045", "000000"))
    iep = C[st]["ec"] + C[st]["sa"]
    rows.append(dict(state=st, idea_school_year=yr, public_enrollment=E[st], idea_students_3_21=iep,
        sped_teachers_fte=t[2], sped_teachers_not_fully_certified_fte=t[1], sped_paras_fte=p[2],
        sub_median_annual_wage=sub, teaching_asst_median_annual_wage=ta, all_occupations_median_annual_wage=allocc,
        i1_iep_share_pct=100 * iep / E[st], i2_iep_per_sped_teacher=iep / t[2],
        i3_pct_sped_teachers_not_fully_certified=100 * t[1] / t[2], i4_iep_per_sped_para=iep / p[2],
        i5_sub_pay_ratio=(sub / allocc) if sub else None, i6_ta_pay_ratio=ta / allocc))
# indicator, weight, direction (+1: higher value = more pressure; -1: lower value = more pressure)
IND = [("i1_iep_share_pct", 15, 1), ("i2_iep_per_sped_teacher", 20, 1), ("i3_pct_sped_teachers_not_fully_certified", 20, 1),
       ("i4_iep_per_sped_para", 15, 1), ("i5_sub_pay_ratio", 15, -1), ("i6_ta_pay_ratio", 15, -1)]
CAP = 3.0
for k, w, d in IND:
    vals = [r[k] for r in rows if r[k] is not None]
    mu, sd = statistics.mean(vals), statistics.pstdev(vals)
    for r in rows:
        r["z_" + k[:2]] = None if r[k] is None else max(-CAP, min(CAP, d * (r[k] - mu) / sd))
for r in rows:
    have = [(w, r["z_" + k[:2]]) for k, w, d in IND if r["z_" + k[:2]] is not None]
    r["composite_z"] = sum(w * z for w, z in have) / sum(w for w, _ in have)
lo, hi = min(r["composite_z"] for r in rows), max(r["composite_z"] for r in rows)
for r in rows:
    r["score_0_100"] = 100 * (r["composite_z"] - lo) / (hi - lo)
rows.sort(key=lambda r: -r["score_0_100"])
for i, r in enumerate(rows, 1): r["rank"] = i
cols = ["rank", "state", "score_0_100"] + [k for k in rows[0] if k not in ("rank", "state", "score_0_100")]
with open(OUT, "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=cols); w.writeheader()
    for r in rows:
        w.writerow({k: (round(v, 4) if isinstance(v, float) else ("" if v is None else v)) for k, v in r.items()})
for r in rows: print(r["rank"], r["state"], round(r["score_0_100"], 1), r["idea_school_year"], *[round(r[k], 2) if r[k] is not None else None for k, _, _ in IND])
