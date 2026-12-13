import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { preview } from "vite";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const resultDir = path.join(root, "test-results");
fs.mkdirSync(resultDir, { recursive: true });
let app, browser, originalServer;
let checks = 0;
const check = (condition, message) => {
  assert.ok(condition, message);
  checks++;
  console.log("PASS " + message);
};
const originalArg = process.argv.find((a) =>
  a.startsWith("--compare-original="),
);
try {
  app = await preview({
    root,
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  const base = "http://127.0.0.1:" + app.httpServer.address().port;
  const chrome =
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe";
  browser = await chromium.launch({
    headless: true,
    ...(fs.existsSync(chrome) ? { executablePath: chrome } : {}),
  });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    colorScheme: "dark",
  });
  // Remote image availability is deliberately outside these deterministic checks.
  await context.route("https://**/*", (r) => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (dialog) => dialog.accept());
  await page.goto(base + "/");
  await page.waitForSelector(".loading-card");
  check(
    (await page.locator(".progress-bar").count()) === 1,
    "splash progress bar",
  );
  await page.waitForURL("**/home", { timeout: 7000 });
  await page.waitForSelector(".program-card img");
  check(
    (await page.locator(".program-card img").count()) === 4,
    "four array-driven program images",
  );
  await page.screenshot({
    path: path.join(resultDir, "react-home-desktop.png"),
    fullPage: true,
  });
  await page.click("#themeToggle");
  check(
    (await page.getAttribute("html", "data-theme")) === "light",
    "light theme",
  );
  await page.reload();
  check(
    (await page.getAttribute("html", "data-theme")) === "light",
    "theme persistence",
  );
  await page.click("#themeToggle");
  for (const slug of [
    "strength-training",
    "cardio-fitness",
    "flexibility-mobility",
    "nutrition-coaching",
  ]) {
    await page.goto(base + "/programs/" + slug);
    await page.waitForSelector(".program-hero h1");
    check(
      await page.locator(".program-hero h1").isVisible(),
      slug + " details",
    );
  }
  await page.goto(base + "/html/register.html");
  await page.waitForURL("**/register");
  for (const [id, value] of Object.entries({
    registerName: "Jane Doe",
    registerEmail: "jane@example.com",
    registerPassword: "StrongPassword2026!",
    registerConfirm: "DifferentPassword!",
  }))
    await page.fill("#" + id, value);
  await page.click("#registerForm button");
  check(
    (await page.textContent("#registerError")).includes(
      "Passwords do not match",
    ),
    "password mismatch error",
  );
  await page.fill("#registerConfirm", "StrongPassword2026!");
  await page.click("#registerForm button");
  await page.waitForURL("**/login");
  await page.fill("#loginEmail", "jane@example.com");
  await page.fill("#loginPassword", "incorrect");
  await page.click("#loginForm button");
  await page.waitForFunction(() =>
    document.querySelector("#loginError")?.textContent.includes("Incorrect"),
  );
  check(
    await page.locator("#loginError").isVisible(),
    "wrong credentials rejected",
  );
  await page.fill("#loginPassword", "StrongPassword2026!");
  await page.click("#loginForm button");
  await page.waitForURL("**/profile");
  await page.waitForFunction(
    () => document.querySelector("#profileName")?.textContent === "Jane Doe",
  );
  check(
    (await page.textContent("#profileEmail")) === "jane@example.com",
    "registered profile",
  );
  check(
    (await page.textContent("#profileAvatar")) === "JD",
    "profile initials",
  );
  check(
    !(await page.textContent("#jsonViewer")).includes("passwordHash"),
    "inspector redacts credentials",
  );
  const pending = page.waitForEvent("download");
  await page.click("#downloadJsonBtn");
  check((await pending).suggestedFilename() === "users.json", "JSON download");
  await page.reload();
  await page.waitForFunction(
    () => document.querySelector("#profileName")?.textContent === "Jane Doe",
  );
  check(true, "persistent session");
  await page.screenshot({
    path: path.join(resultDir, "react-profile-desktop.png"),
    fullPage: true,
  });
  await page.goto(base + "/home");
  check(
    (await page.textContent(".desktop-nav .signin")).includes("JANE"),
    "shared navbar auth",
  );
  await page.goto(base + "/contact");
  for (const [id, value] of Object.entries({
    fullName: "Jane Doe",
    emailAddr: "jane@example.com",
    phoneNum: "+91 98765 43210",
    messageBox: "Please help me with a training plan.",
  }))
    await page.fill("#" + id, value);
  await page.click("#contactForm button");
  check(
    await page.locator("#contactForm button").isDisabled(),
    "inquiry loading state",
  );
  await page.waitForFunction(() => !!localStorage.getItem("vybe-inquiries"));
  const inquiry = await page.evaluate(
    () => JSON.parse(localStorage.getItem("vybe-inquiries"))[0],
  );
  check(
    inquiry.message === "Please help me with a training plan." &&
      inquiry.phone === "+91 98765 43210",
    "complete inquiry saved",
  );
  await page.goto(base + "/profile");
  await page.click("#logoutProfileBtn");
  await page.waitForURL("**/home");
  check(
    (await page.textContent("#signupBtn")) === "SIGN UP",
    "logout updates navbar",
  );
  await page.goto(base + "/profile");
  await page.waitForSelector("#guestSection");
  check(
    await page.locator("#guestSection").isVisible(),
    "guest profile fallback",
  );
  await page.goto(base + "/login");
  await page.fill("#loginEmail", "athlete@thevybe.com");
  await page.fill("#loginPassword", "password");
  await page.click("#loginForm button");
  await page.waitForURL("**/profile");
  await page.waitForFunction(
    () => document.querySelector("#profileName")?.textContent === "Alex Morgan",
  );
  check(true, "demo credentials work");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "/home");
  await page.click(".menu-button");
  check(
    (await page.locator(".mobile-menu").getAttribute("open")) !== null,
    "mobile menu opens",
  );
  await page.keyboard.press("Escape");
  check(
    (await page.locator(".mobile-menu").getAttribute("open")) === null,
    "Escape closes menu",
  );
  await page.click(".menu-button");
  await page
    .locator(".mobile-menu-content a")
    .filter({ hasText: "CONTACT US" })
    .click();
  await page.waitForURL("**/contact");
  check(
    (await page.locator(".mobile-menu").getAttribute("open")) === null,
    "mobile links close menu",
  );
  for (const route of [
    "/home",
    "/exercises",
    "/contact",
    "/login",
    "/register",
    "/programs/strength-training",
    "/profile",
  ]) {
    await page.goto(base + route);
    await page.waitForSelector("main");
    await page.waitForTimeout(80);
    check(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      route + " fits mobile",
    );
  }
  await page.goto(base + "/home");
  await page.waitForSelector(".program-card img");
  await page.screenshot({
    path: path.join(resultDir, "react-home-mobile.png"),
    fullPage: true,
  });
  await page.goto(base + "/missing");
  await page.waitForSelector("h1");
  check(
    await page.getByRole("heading", { name: "PAGE NOT FOUND" }).isVisible(),
    "not-found fallback",
  );
  check(
    errors.length === 0,
    "no browser JavaScript errors: " + errors.join("; "),
  );
  if (originalArg) {
    const source = path.resolve(
      originalArg.slice("--compare-original=".length),
    );
    const mime = {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "application/javascript",
      ".png": "image/png",
      ".json": "application/json",
    };
    originalServer = http.createServer((req, res) => {
      const file = path.resolve(
        source,
        "." + decodeURIComponent(req.url.split("?")[0]),
      );
      if (!file.startsWith(source + path.sep)) {
        res.writeHead(403);
        res.end();
        return;
      }
      fs.readFile(file, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end();
          return;
        }
        res.setHeader(
          "Content-Type",
          mime[path.extname(file)] || "application/octet-stream",
        );
        res.end(data);
      });
    });
    await new Promise((resolve) =>
      originalServer.listen(0, "127.0.0.1", resolve),
    );
    const old = "http://127.0.0.1:" + originalServer.address().port;
    const baseline = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      colorScheme: "dark",
    });
    await baseline.route("https://**/*", (r) => r.abort());
    const oldPage = await baseline.newPage(),
      newPage = await baseline.newPage();
    const pairs = [
      ["home.html", "/home"],
      ["strength-training.html", "/programs/strength-training"],
      ["cardio-fitness.html", "/programs/cardio-fitness"],
      ["flexibility-mobility.html", "/programs/flexibility-mobility"],
      ["nutrition-coaching.html", "/programs/nutrition-coaching"],
      ["contact.html", "/contact"],
      ["html/login.html", "/login"],
      ["html/register.html", "/register"],
    ];
    const measure = (p) =>
      p.evaluate(() => {
        const box = (selector) => {
          const el = document.querySelector(selector);
          if (!el) return null;
          const b = el.getBoundingClientRect(),
            s = getComputedStyle(el);
          return {
            x: Math.round(b.x),
            y: Math.round(b.y),
            width: Math.round(b.width),
            height: Math.round(b.height),
            color: s.color,
            fontSize: s.fontSize,
          };
        };
        return {
          header: box("header"),
          main: box("main"),
          heading: box("h1"),
          footer: box("footer"),
        };
      });
    for (const viewport of [
      { width: 1280, height: 800 },
      { width: 390, height: 844 },
    ]) {
      await oldPage.setViewportSize(viewport);
      await newPage.setViewportSize(viewport);
      for (const theme of ["dark", "light"])
        for (const [file, route] of pairs) {
          await oldPage.goto(old + "/" + file);
          await oldPage.evaluate(
            (theme) => localStorage.setItem("vybe-theme", theme),
            theme,
          );
          await oldPage.reload();
          await newPage.goto(base + route);
          await newPage.evaluate(
            (theme) => localStorage.setItem("vybe-theme", theme),
            theme,
          );
          await newPage.reload();
          for (const candidate of [oldPage, newPage]) {
            await candidate.waitForFunction(
              (theme) =>
                localStorage.getItem("vybe-theme") === theme &&
                (document.documentElement.getAttribute("data-theme") ===
                  "light") ===
                  (theme === "light"),
              theme,
            );
          }
          await Promise.all([
            oldPage.waitForTimeout(600),
            newPage.waitForTimeout(600),
          ]);
          const before = await measure(oldPage),
            after = await measure(newPage);
          assert.deepEqual(
            after,
            before,
            "layout parity " + route + " " + viewport.width + " " + theme,
          );
          checks++;
          console.log(
            "PASS layout parity " + route + " " + viewport.width + " " + theme,
          );
          if (route === "/home" && theme === "dark")
            await oldPage.screenshot({
              path: path.join(
                resultDir,
                "original-home-" + viewport.width + ".png",
              ),
              fullPage: true,
            });
        }
    }
    await baseline.close();
  }
  console.log(checks + " browser checks passed. Screenshots: " + resultDir);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  if (app) await new Promise((resolve) => app.httpServer.close(resolve));
  if (originalServer)
    await new Promise((resolve) => originalServer.close(resolve));
}
