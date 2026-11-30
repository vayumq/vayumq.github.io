"""Shrink a recording from record.py into public/demo/recording.json.

  python3 compact.py IN/recording.json ../public/demo/recording.json

Keeps every snapshot of the small list responses (so numbers move), one copy of each topic's
messages (from the last snapshot), and about a minute of each live tail with a few records per tick.
"""
import json, sys

d = json.load(open(sys.argv[1]))
last = d["snapshots"][-1]
messages = {k: v for k, v in last.items() if "/messages" in k}
snaps = [{k: v for k, v in s.items() if "/messages" not in k} for s in d["snapshots"]]
streams = {"events": d["streams"]["events"]}
for name, evs in d["streams"].items():
    if not name.startswith("tail:"):
        continue
    out = []
    for e in [e for e in evs if e["event"] == "message"][:60]:
        data = dict(e["data"])
        data["records"] = data.get("records", [])[:4]
        out.append({"event": "message", "data": data, "t": e["t"]})
    streams[name] = out
json.dump({"static": d["static"], "messages": messages, "snapshots": snaps, "streams": streams},
          open(sys.argv[2], "w"), separators=(",", ":"))
print("wrote", sys.argv[2])
