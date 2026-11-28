#!/usr/bin/env node
/**
 * Bing / IndexNow 自動通知腳本
 *
 * 使用方式：
 *   npm run indexnow                       # 預設：提交最新一週各軌道靈修頁 + 首頁 + /archive + /qa
 *   npm run indexnow -- --week 2026-11-30  # 提交指定週次各軌道靈修頁 + 首頁 + /archive
 *   npm run indexnow -- --qa <slug>        # 提交指定「阿咕信箱」問答頁 + /qa（不填 slug 則取最新一篇）
 *   npm run indexnow -- --url /about       # 提交指定路徑或完整網址（可重複指定多個）
 *   npm run indexnow -- --all              # 提交全站所有頁面（適合首次上線時使用）
 *   npm run indexnow -- --dry-run          # 僅預覽將送出的網址與 JSON，不實際發送請求
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://qt-with-tychicus.vercel.app"
).replace(/\/$/, "");
const SITE_HOST = new URL(SITE_URL).host;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

const TRACKS = ["youth", "family", "encore", "mission", "solace", "exegesis"];
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat"];

function resolveIndexNowKey() {
  if (process.env.INDEXNOW_KEY) {
    return process.env.INDEXNOW_KEY.trim();
  }
  const publicDir = path.join(ROOT_DIR, "public");
  if (fs.existsSync(publicDir)) {
    const entries = fs.readdirSync(publicDir);
    for (const file of entries) {
      const match = file.match(/^([a-f0-9]{32})\.txt$/i);
      if (match) {
        const content = fs.readFileSync(path.join(publicDir, file), "utf8").trim();
        if (content === match[1]) {
          return content;
        }
      }
    }
  }
  throw new Error(
    "找不到 IndexNow 金鑰檔（public/<32碼十六進位金鑰>.txt），請先建立金鑰檔或設定 INDEXNOW_KEY 環境變數。"
  );
}

function getAllWeekIds() {
  const dataDir = path.join(ROOT_DIR, "data");
  if (!fs.existsSync(dataDir)) return [];
  return fs
    .readdirSync(dataDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(d.name))
    .map((d) => d.name)
    .sort();
}

function getDevotionalUrlsForWeek(weekId) {
  const weekDir = path.join(ROOT_DIR, "data", weekId);
  if (!fs.existsSync(weekDir)) {
    throw new Error(`找不到週次資料夾：data/${weekId}`);
  }
  const urls = [];
  for (const track of TRACKS) {
    const mdFile = path.join(weekDir, `qt_for_${track}.md`);
    if (fs.existsSync(mdFile)) {
      for (const day of DAYS) {
        urls.push(`${SITE_URL}/devotional/${track}/${weekId}/${day}`);
      }
    }
  }
  return urls;
}

function getPublishedQAArticles() {
  const qaDir = path.join(ROOT_DIR, "data", "qa");
  if (!fs.existsSync(qaDir)) return [];

  const articles = [];
  const categories = fs
    .readdirSync(qaDir, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  for (const cat of categories) {
    const catDir = path.join(qaDir, cat.name);
    const files = fs
      .readdirSync(catDir)
      .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md");
    for (const file of files) {
      const raw = fs.readFileSync(path.join(catDir, file), "utf8");
      const fmMatch = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
      const fm = fmMatch ? fmMatch[1] : "";
      const body = (fmMatch ? fmMatch[2] : raw).trim();
      const rawStatus = fm.match(/^status:\s*["']?([^"'\r\n]+)["']?/m)?.[1]?.trim();
      const status =
        rawStatus === "published" || rawStatus === "upcoming"
          ? rawStatus
          : body.length > 0
          ? "published"
          : "upcoming";
      if (status !== "published") continue;

      const slug =
        fm.match(/^slug:\s*["']?([^"'\r\n]+)["']?/m)?.[1]?.trim() ||
        file.replace(/\.md$/, "");
      const publishedAt =
        fm.match(/^publishedAt:\s*["']?([^"'\r\n]+)["']?/m)?.[1]?.trim() || "";
      articles.push({ slug, publishedAt });
    }
  }

  return articles.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function getBookUrls() {
  const booksDir = path.join(ROOT_DIR, "src", "data", "books");
  if (!fs.existsSync(booksDir)) return [];
  return fs
    .readdirSync(booksDir)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => `${SITE_URL}/books/${f.replace(/\.ts$/, "")}`);
}

function normalizeUrl(input) {
  if (/^https?:\/\//i.test(input)) {
    const parsed = new URL(input);
    if (parsed.host !== SITE_HOST) {
      throw new Error(`網址網域不符（${parsed.host} !== ${SITE_HOST}）：${input}`);
    }
    return parsed.toString();
  }
  const cleanPath = input.startsWith("/") ? input : `/${input}`;
  return `${SITE_URL}${cleanPath}`;
}

function printHelp() {
  console.log(`
Bing / IndexNow 通知腳本

用法：
  npm run indexnow                         提交最新一週各軌道靈修頁 + 首頁 + /archive + /qa
  npm run indexnow -- --week 2026-11-30    提交指定週次各軌道靈修頁 + 首頁 + /archive
  npm run indexnow -- --qa [slug]          提交指定阿咕信箱文章（省略 slug 則自動取最新一篇）
  npm run indexnow -- --url /about         提交特定路徑或完整網址（可多次指定）
  npm run indexnow -- --all                提交全站所有頁面（首次上線建議執行一次）
  npm run indexnow -- --dry-run            僅預覽要提交的網址，不實際發送請求
`);
}

function parseArgs(argv) {
  const opts = {
    all: false,
    dryRun: false,
    help: false,
    week: null,
    qaProvided: false,
    qaSlug: null,
    urls: [],
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--all") {
      opts.all = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--week") {
      opts.week = argv[++i];
      if (!opts.week || opts.week.startsWith("--")) {
        throw new Error("請在 --week 後提供週次日期，例如：--week 2026-11-30");
      }
    } else if (arg === "--qa") {
      opts.qaProvided = true;
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        opts.qaSlug = argv[++i];
      }
    } else if (arg === "--url") {
      const value = argv[++i];
      if (!value || value.startsWith("--")) {
        throw new Error("請在 --url 後提供路徑或完整網址，例如：--url /about");
      }
      opts.urls.push(value);
    } else {
      throw new Error(`不支援的參數：${arg}（可用 --help 查看用法）`);
    }
  }

  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const key = resolveIndexNowKey();
  const keyLocation = `${SITE_URL}/${key}.txt`;
  const urlSet = new Set();

  const hasExplicitTarget =
    opts.all || opts.week || opts.qaProvided || opts.urls.length > 0;

  if (opts.all) {
    urlSet.add(SITE_URL);
    urlSet.add(`${SITE_URL}/archive`);
    urlSet.add(`${SITE_URL}/qa`);
    urlSet.add(`${SITE_URL}/about`);

    for (const weekId of getAllWeekIds()) {
      for (const u of getDevotionalUrlsForWeek(weekId)) {
        urlSet.add(u);
      }
    }
    for (const article of getPublishedQAArticles()) {
      urlSet.add(`${SITE_URL}/qa/${article.slug}`);
    }
    for (const u of getBookUrls()) {
      urlSet.add(u);
    }
  } else if (!hasExplicitTarget) {
    // 預設：提交最新一週各軌道靈修頁 + 主要入口頁
    const weeks = getAllWeekIds();
    const latestWeek = weeks[weeks.length - 1];
    urlSet.add(SITE_URL);
    urlSet.add(`${SITE_URL}/archive`);
    urlSet.add(`${SITE_URL}/qa`);
    if (latestWeek) {
      for (const u of getDevotionalUrlsForWeek(latestWeek)) {
        urlSet.add(u);
      }
    }
  } else {
    if (opts.week) {
      urlSet.add(SITE_URL);
      urlSet.add(`${SITE_URL}/archive`);
      for (const u of getDevotionalUrlsForWeek(opts.week)) {
        urlSet.add(u);
      }
    }
    if (opts.qaProvided) {
      urlSet.add(`${SITE_URL}/qa`);
      if (opts.qaSlug) {
        urlSet.add(`${SITE_URL}/qa/${opts.qaSlug}`);
      } else {
        const articles = getPublishedQAArticles();
        if (articles.length > 0) {
          urlSet.add(`${SITE_URL}/qa/${articles[0].slug}`);
        }
      }
    }
    for (const rawUrl of opts.urls) {
      urlSet.add(normalizeUrl(rawUrl));
    }
  }

  const urlList = Array.from(urlSet);
  if (urlList.length === 0) {
    console.log("沒有可提交的網址。");
    return;
  }

  const payload = {
    host: SITE_HOST,
    key,
    keyLocation,
    urlList,
  };

  console.log(`目標站點：${SITE_URL}`);
  console.log(`驗證金鑰：${keyLocation}`);
  console.log(`準備提交網址數：${urlList.length} 筆`);

  if (opts.dryRun) {
    console.log("\n[Dry Run] 預覽送出內容（前 15 筆）：");
    for (const u of urlList.slice(0, 15)) {
      console.log(`  - ${u}`);
    }
    if (urlList.length > 15) {
      console.log(`  ... 尚有 ${urlList.length - 15} 筆`);
    }
    return;
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const statusTextMap = {
    200: "成功（OK）— Bing 與參與 IndexNow 的搜尋引擎已接收這批網址。",
    202: "已接受（Accepted）— 網址已收到，搜尋引擎正在驗證金鑰檔（首次提交通常會出現 202）。",
    400: "請求格式錯誤（Bad Request）— 請檢查網址編碼或 JSON 格式。",
    403: "金鑰驗證失敗（Forbidden）— 請確認金鑰檔已部署上線且可從瀏覽器打開 keyLocation。",
    422: "無法處理（Unprocessable Entity）— 網址與主機網域不符，或金鑰格式不符合規範。",
    429: "請求過於頻繁（Too Many Requests）— 請稍後再試，避免短時間內重複提交相同網址。",
  };

  const detail = statusTextMap[response.status] || `HTTP ${response.status} ${response.statusText}`;
  if (response.status === 200 || response.status === 202) {
    console.log(`✓ [${response.status}] ${detail}`);
  } else {
    const body = await response.text().catch(() => "");
    console.error(`✗ [${response.status}] ${detail}`);
    if (body) console.error(body);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`✗ 執行失敗：${err.message}`);
  process.exit(1);
});
