"""Record a running VayuMQ console for the static demo at /demo/.

  python3 record.py http://127.0.0.1:9580 OUT_DIR SECONDS

Saves every GET the console UI makes (snapshots every 10 s, so lists and lag move), the live
traffic stream (/api/events) and a live tail per main topic, as JSON files the demo player
(public/demo/player.js) replays. Local paths and ports are rewritten to neutral values.
"""
import json, sys, threading, time, urllib.parse, urllib.request

BASE, OUT, SECS = sys.argv[1], sys.argv[2], int(sys.argv[3])
SNAP_EVERY = 10
TAIL_TOPICS = ["orders", "payments", "clickstream"]


def clean(text):
    for a, b in [("/var/tmp/vayu-rec/console.toml", "~/.config/vayu/console.toml"), ("/var/tmp/vayu-rec/data", "/var/lib/vayu/data"), ("localhost:9592", "localhost:9092"),
                 ("127.0.0.1:9580", "127.0.0.1:9080"), ("9592", "9092")]:
        text = text.replace(a, b)
    return text


def get(path):
    with urllib.request.urlopen(BASE + path, timeout=30) as r:
        return json.loads(clean(r.read().decode()))


def sse(path, until, out):
    """Collect SSE events: [{"event": name, "data": obj, "t": seconds since start}]."""
    t0 = time.time()
    req = urllib.request.Request(BASE + path, headers={"accept": "text/event-stream"})
    with urllib.request.urlopen(req, timeout=SECS + 30) as r:
        ev, data = "message", []
        for raw in r:
            if time.time() > until:
                break
            line = raw.decode().rstrip("\n")
            if line.startswith("event:"):
                ev = line[6:].strip()
            elif line.startswith("data:"):
                data.append(line[5:].strip())
            elif line == "" and data:
                out.append({"event": ev, "data": json.loads(clean("\n".join(data))), "t": round(time.time() - t0, 2)})
                ev, data = "message", []


def static_paths():
    paths = ["/api/session", "/api/features", "/api/clusters", "/api/settings", "/api/security", "/api/brokers"]
    for b in get("/api/brokers").get("brokers", []):
        paths.append(f"/api/brokers/{b['node_id'] if 'node_id' in b else b.get('id', 0)}/configs")
    for t in get("/api/topics").get("topics", []):
        n = urllib.parse.quote(t["name"], safe="")
        paths += [f"/api/topics/{n}/configs"]
    return paths


def snapshot_paths():
    paths = ["/api/overview", "/api/topics", "/api/groups", "/api/schedule"]
    for t in get("/api/topics").get("topics", []):
        n = urllib.parse.quote(t["name"], safe="")
        paths += [f"/api/topics/{n}", f"/api/topics/{n}/partitions",
                  f"/api/topics/{n}/messages?limit=50&from=latest"]
    for g in get("/api/groups").get("groups", []):
        paths.append(f"/api/groups/{urllib.parse.quote(g['group'], safe='')}")
    return paths


def main():
    import os
    os.makedirs(OUT, exist_ok=True)
    until = time.time() + SECS
    streams = {"events": []}
    threads = [threading.Thread(target=sse, args=("/api/events", until, streams["events"]))]
    for t in TAIL_TOPICS:
        streams[f"tail:{t}"] = []
        threads.append(threading.Thread(target=sse, args=(f"/api/topics/{t}/tail?limit=50", until, streams[f"tail:{t}"])))
    for th in threads:
        th.daemon = True
        th.start()
    static = {}
    for p in static_paths():
        try:
            static[p] = get(p)
        except Exception as e:  # an endpoint the cluster kind doesn't have
            print("skip", p, e)
    snaps = []
    while time.time() < until:
        t = time.time()
        s = {}
        for p in snapshot_paths():
            try:
                s[p] = get(p)
            except Exception as e:
                print("skip", p, e)
        snaps.append(s)
        print(f"snapshot {len(snaps)}: {len(s)} responses")
        time.sleep(max(0, SNAP_EVERY - (time.time() - t)))
    for th in threads:
        th.join(timeout=5)
    json.dump({"static": static, "snapshots": snaps, "streams": streams},
              open(f"{OUT}/recording.json", "w"), separators=(",", ":"))
    print("events", len(streams["events"]), {k: len(v) for k, v in streams.items()})


main()
