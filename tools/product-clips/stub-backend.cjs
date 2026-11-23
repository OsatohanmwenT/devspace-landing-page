// A stand-in for the Devspace backend, only for recording landing-page clips locally.
// Answers the few calls the frontend makes to the backend; everything else the app reads from its own mocks.
const http = require("http");
const path = require("path");

const examples = require(path.join(process.argv[2], "src/contract/backend-examples.json"));
const SEED = examples.onboarding_put.profile;
let profile = null; // GET /__seed sets the demo learner; GET /__reset clears it for onboarding

const send = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(body === undefined ? "" : JSON.stringify(body));
};

http
  .createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      const url = req.url.split("?")[0].replace(/^\/+/, "/");
      const p = url.replace(/^\/api\/backend/, "");
      if (p === "/__seed") { profile = { ...SEED, completedAt: new Date().toISOString() }; return send(res, 200, { ok: true }); }
      if (p === "/__reset") { profile = null; return send(res, 200, { ok: true }); }
      if (p.endsWith("/auth/session")) {
        return send(res, 200, { authenticated: true, csrf_token: "demo", expires_at: new Date(Date.now() + 864e5).toISOString(), identity: { issuer: "demo", subject: "demo-learner" } });
      }
      if (p.endsWith("/auth/logout")) return send(res, 204);
      if (p.endsWith("/learners/me/onboarding")) {
        if (req.method === "PUT") {
          try { profile = JSON.parse(raw).profile; } catch { return send(res, 400, { error: { code: "BAD_REQUEST" } }); }
          return send(res, 200, { profile });
        }
        return profile ? send(res, 200, { profile }) : send(res, 404, { error: { code: "ONBOARDING_NOT_FOUND", message: "No profile" } });
      }
      if (p.endsWith("/learners/me/rewards/balance")) return send(res, 200, { gems: 240 });
      if (p.includes("/learners/me/rewards/history")) return send(res, 200, { items: [] });
      console.log("unhandled", req.method, req.url);
      return send(res, 404, { error: { code: "NOT_FOUND", message: "stub" } });
    });
  })
  .listen(3001, () => console.log("stub backend on 3001"));
