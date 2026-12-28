// Records design/practice-video.html into public/practice.mp4 (takes 2 minutes;
// needs a Mac with Google Chrome):  node design/render-practice-video.mjs
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "zippy-video-"));
const types = { ".html": "text/html", ".svg": "image/svg+xml" };
let chrome;
const server = http.createServer((req, res) => {
  if (req.method === "POST") { // the finished recording
    const raw = path.join(tmp, "raw.mp4"), out = path.join(root, "public/practice.mp4");
    req.pipe(fs.createWriteStream(raw)).on("finish", () => {
      res.end();
      // Chrome's file has no length in it; avconvert (part of macOS) writes a normal one
      execFileSync("avconvert", ["-s", raw, "-o", out, "-p", "PresetPassthrough", "--replace"]);
      console.log("saved", out, Math.round(fs.statSync(out).size / 1024) + " KB");
      chrome.kill();
      server.close();
      process.exit();
    });
    return;
  }
  const page = req.url === "/" ? "/design/practice-video.html" : req.url;
  const file = path.join(root, page);
  if (!file.startsWith(root) || !fs.existsSync(file)) return res.writeHead(404).end();
  let text = fs.readFileSync(file, "utf8");
  if (req.url === "/") text += "<script>ready.then(record)</script>";
  res.writeHead(200, { "content-type": types[path.extname(file)] || "text/plain" }).end(text);
}).listen(0, "127.0.0.1", () => {
  chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ["--headless=new", "--enable-automation", `--user-data-dir=${tmp}/profile`, "--window-size=900,520", `http://127.0.0.1:${server.address().port}/`], { stdio: "ignore" });
});
