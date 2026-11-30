// Read-only demo of the VayuMQ console: the console UI is unchanged; this script answers its API
// calls from recording.json (recorded from a real broker under load, see demo-src/) and replays
// the live streams in a loop. Loaded before app.js.
(() => {
  const realFetch = window.fetch.bind(window);
  const rec = fetch("recording.json").then((r) => r.json());
  const start = Date.now();
  const SNAP_MS = 10000;
  const READ_ONLY = "This is a read-only demo with recorded data. Install VayuMQ to try it for real: vayu start --console";

  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

  function lookup(r, path) {
    if (r.static[path]) return r.static[path];
    const m = path.match(/^\/api\/topics\/([^/]+)\/messages$/);
    if (m) {
      const key = Object.keys(r.messages).find((k) => k.startsWith(`/api/topics/${m[1]}/messages`));
      return key ? r.messages[key] : { records: [], count: 0, next: {}, scanned: 0 };
    }
    const snaps = r.snapshots;
    const i = Math.floor((Date.now() - start) / SNAP_MS) % snaps.length;
    return snaps[i][path] || snaps.find((s) => s[path])?.[path];
  }

  window.fetch = async (input, opts = {}) => {
    const url = new URL(typeof input === "string" ? input : input.url, location.href);
    if (!url.pathname.startsWith("/api/")) return realFetch(input, opts);
    const r = await rec;
    if ((opts.method || "GET").toUpperCase() !== "GET") return json({ error: READ_ONLY }, 403);
    const body = lookup(r, url.pathname);
    return body ? json(body) : json({ error: "Not part of this demo" }, 404);
  };

  class DemoEventSource extends EventTarget {
    constructor(url) {
      super();
      this.url = url;
      this.readyState = 0;
      this.timers = [];
      const path = new URL(url, location.href).pathname;
      rec.then((r) => {
        if (this.readyState === 2) return;
        this.readyState = 1;
        this.dispatchEvent(new Event("open"));
        if (path === "/api/events") this.playEvents(r.streams.events);
        else {
          const t = decodeURIComponent((path.match(/^\/api\/topics\/([^/]+)\/tail$/) || [])[1] || "");
          this.playTail(r.streams[`tail:${t}`] || []);
        }
      });
    }
    send(name, data) {
      const e = new MessageEvent(name, { data: JSON.stringify(data) });
      if (name === "message" && this.onmessage) this.onmessage(e);
      this.dispatchEvent(e);
    }
    // Traffic samples: the recorded history first, then one sample per second, looped, with
    // timestamps moved to now so the charts scroll like a live broker.
    playEvents(evs) {
      const hist = (evs.find((e) => e.event === "history") || { data: [] }).data;
      const live = evs.filter((e) => e.event === "message").map((e) => e.data);
      const all = hist.concat(live);
      if (!all.length) return;
      const now = Date.now();
      const n = Math.min(hist.length, 120);
      this.send("history", all.slice(0, n).map((s, i) => ({ ...s, t: now - (n - i) * 1000 })));
      let i = n;
      this.timers.push(setInterval(() => {
        this.send("message", { ...all[i % all.length], t: Date.now() });
        i++;
      }, 1000));
    }
    playTail(evs) {
      if (!evs.length) return;
      let i = 0;
      this.timers.push(setInterval(() => { this.send("message", evs[i % evs.length].data); i++; }, 1000));
    }
    close() { this.readyState = 2; this.timers.forEach(clearInterval); }
  }
  DemoEventSource.CONNECTING = 0; DemoEventSource.OPEN = 1; DemoEventSource.CLOSED = 2;
  window.EventSource = DemoEventSource;
})();
