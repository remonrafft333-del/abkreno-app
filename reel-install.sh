#!/bin/bash
# Abkreno reel exporter: a small separate service (port 8005, docker bridge only). Does not touch n8n or the other servers.
set -e
if ! systemctl is-active -q abk-reel && ss -ltn | grep -q ":8005 "; then echo "PORT 8005 BUSY, nothing installed"; exit 1; fi
D=/opt/abk-reel; mkdir -p $D
echo "[1/4] files"
cat > $D/abk_reel.py <<'PYEOF'
#!/usr/bin/env python3
# Abkreno reel exporter: POST /reel {"js":"fbr-4.js","job":{...}} -> mp4
import base64, json, os, re, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from playwright.sync_api import sync_playwright

HOST, PORT = os.environ.get("ABK_HOST", "172.17.0.1"), int(os.environ.get("ABK_PORT", "8005"))
BASE = os.environ.get("ABK_BASE", "https://remonrafft333-del.github.io/abkreno-app/")
ARGS = ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"]
PW = sync_playwright().start()
S = {"b": None}
READ = """async()=>{const o=window.OUT||{m:{err:'no output'}};if(!o.b)return{m:o.m};
const r=new FileReader();return new Promise(y=>{r.onload=()=>y({m:o.m,v:r.result.split(',')[1]});r.readAsDataURL(o.b)})}"""


def browser():
    if not S["b"] or not S["b"].is_connected():
        S["b"] = PW.chromium.launch(args=ARGS)
    return S["b"]


def reel(js, job):
    if not re.fullmatch(r"fbr-\d+\.js", js):
        raise ValueError("bad js")
    job.pop("hook", None)
    page = browser().new_page(viewport={"width": 500, "height": 300})
    try:
        page.route(BASE + "_host", lambda r: r.fulfill(body="<!doctype html><meta charset=utf-8><body>", content_type="text/html"))
        page.goto(BASE + "_host")
        page.evaluate("j=>{window.JOB=j}", job)
        page.add_script_tag(url=BASE + js)
        page.wait_for_function("window.DONE", timeout=150000, polling=100)
        return page.evaluate(READ)
    finally:
        page.close()


class H(BaseHTTPRequestHandler):
    def out(self, code, body, ctype="application/json", extra=None):
        self.send_response(code)
        for k, v in {"Content-Type": ctype, "Content-Length": str(len(body)), **(extra or {})}.items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self.out(200, b"ok", "text/plain")

    def do_POST(self):
        t = time.time()
        try:
            d = json.loads(self.rfile.read(int(self.headers.get("Content-Length", "0"))))
            r = reel(d.get("js", ""), d["job"])
            sec = str(round(time.time() - t, 1))
            if r.get("v"):
                return self.out(200, base64.b64decode(r["v"]), "video/mp4", {"X-Sec": sec, "X-Mv": str(r["m"].get("mv", "")), "Content-Disposition": 'attachment; filename="reel.mp4"'})
            if r["m"].get("skip"):
                return self.out(200, b'{"skip":1}')
            self.out(500, json.dumps({"error": r["m"].get("err", "?")}).encode())
        except Exception as e:
            S["b"] = None if "closed" in str(e).lower() else S["b"]
            self.out(500, json.dumps({"error": str(e)[:300]}).encode())

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    browser()
    HTTPServer((HOST, PORT), H).serve_forever()
PYEOF
echo "[2/4] python"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq >/dev/null; apt-get install -y -qq python3-venv curl >/dev/null
[ -x $D/venv/bin/python ] || python3 -m venv $D/venv
$D/venv/bin/pip install -q --upgrade playwright
echo "[3/4] browser (2-4 minutes)"
export PLAYWRIGHT_BROWSERS_PATH=$D/browsers
$D/venv/bin/python -m playwright install --with-deps chromium >/dev/null
cat > /etc/systemd/system/abk-reel.service <<'EOF'
[Unit]
Description=Abkreno reel exporter
After=network-online.target docker.service

[Service]
Environment=PLAYWRIGHT_BROWSERS_PATH=/opt/abk-reel/browsers
ExecStart=/opt/abk-reel/venv/bin/python /opt/abk-reel/abk_reel.py
Restart=always
RestartSec=5
Nice=10
MemoryMax=1800M

[Install]
WantedBy=multi-user.target
EOF
if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then ufw allow from 172.16.0.0/12 to any port 8005 proto tcp >/dev/null; fi
systemctl daemon-reload; systemctl enable -q abk-reel; systemctl restart abk-reel
# close leftover browser pages from the card server that have been open for more than 5 minutes (a card takes seconds)
K=$(ps -eo pid=,etimes=,args= | awk '$2>300 && /\/tmp\/shot_[A-Za-z0-9_]+\/page.html/ && !/awk/ {print $1}'); [ -n "$K" ] && kill $K 2>/dev/null; echo "old pages closed: $(echo $K | wc -w)"
echo "[4/4] test"
U=http://172.17.0.1:8005; for i in $(seq 1 30); do curl -s -m 2 $U/ >/dev/null && break; sleep 1; done
t(){ curl -s -m 180 -o /tmp/abk_t.mp4 -w "$1: code %{http_code}, %{size_download} bytes, %{time_total} sec\n" -H 'Content-Type: application/json' -d "$2" $U/reel; [ $(stat -c %s /tmp/abk_t.mp4) -lt 2000 ] && head -c 400 /tmp/abk_t.mp4 && echo; true; }
N='{"js":"fbr-4.js","job":{"kind":"now","o":{"name":"Test","per":"","act":"-1.9","exp":"6.8","d":-1,"ts":1798472299,"fx":[{"k":"USD","v":"x"}],"why":"test"}}}'
t FAST "$N"; t FAST2 "$N"
t HOUR '{"js":"fbr-4.js","job":{"kind":"after","act":[{"ts":29967210,"k":"مؤشر PCE الأساسي (سنوي)","f":"🇺🇸","a":"3.4%","e":"3.3%"}]}}'
rm -f /tmp/abk_t.mp4; echo "DONE"
