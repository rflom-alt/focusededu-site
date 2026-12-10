import json, sys, urllib.request, time
FIPS = {'Alabama':'01','Alaska':'02','Arizona':'04','Arkansas':'05','California':'06','Colorado':'08','Connecticut':'09','Delaware':'10','District of Columbia':'11','Florida':'12','Georgia':'13','Hawaii':'15','Idaho':'16','Illinois':'17','Indiana':'18','Iowa':'19','Kansas':'20','Kentucky':'21','Louisiana':'22','Maine':'23','Maryland':'24','Massachusetts':'25','Michigan':'26','Minnesota':'27','Mississippi':'28','Missouri':'29','Montana':'30','Nebraska':'31','Nevada':'32','New Hampshire':'33','New Jersey':'34','New Mexico':'35','New York':'36','North Carolina':'37','North Dakota':'38','Ohio':'39','Oklahoma':'40','Oregon':'41','Pennsylvania':'42','Rhode Island':'44','South Carolina':'45','South Dakota':'46','Tennessee':'47','Texas':'48','Utah':'49','Vermont':'50','Virginia':'51','Washington':'53','West Virginia':'54','Wisconsin':'55','Wyoming':'56'}
OCC = {'253031':'substitute_teachers_short_term','259045':'teaching_assistants_exc_postsecondary','000000':'all_occupations'}
series = [f"OEUS{f}00000000000{o}13" for f in FIPS.values() for o in OCC]
out = []
for i in range(0, len(series), 25):
    body = json.dumps({"seriesid": series[i:i+25], "latest": True}).encode()
    req = urllib.request.Request("https://api.bls.gov/publicAPI/v2/timeseries/data/", data=body, headers={"Content-Type": "application/json"})
    out.append(json.load(urllib.request.urlopen(req)))
    time.sleep(1)
json.dump({"fips": FIPS, "occ": OCC, "responses": out}, open(sys.argv[1], "w"), indent=1)
print([r["status"] for r in out])
