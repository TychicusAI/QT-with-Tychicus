import fs from "fs";
import path from "path";
import { syncQA } from "./sync-qa.mjs";
import { syncSundayPrep } from "./sync-sunday-prep.mjs";

let BIBLE_CACHE = {};
const bibleCachePath = path.join(process.cwd(), "data", "bible-cache.json");
if (fs.existsSync(bibleCachePath)) {
  try {
    BIBLE_CACHE = JSON.parse(fs.readFileSync(bibleCachePath, "utf-8"));
    for (const [k, v] of Object.entries(BIBLE_CACHE)) {
      if (typeof v === "string" && v.includes("\\n")) {
        BIBLE_CACHE[k] = v.replace(/\\n/g, "\n");
      }
    }
  } catch (e) {
    console.warn("Failed to load bible-cache.json", e);
  }
}

const missingCacheVerses = [];
const forbiddenIllustrationAttributions = [];
const forbiddenPrayerAttributions = [];
const wordCountReports = [];

const PURE_CJK_TARGETS = {
  lifestyle: { min: 1750, max: 2050, label: "生活軌" },
  exegesis: { min: 2100, max: 2500, label: "釋經版" },
};

function countPureChineseChars(text) {
  if (!text) return 0;
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function getWordCountTarget(version) {
  return version === "exegesis" ? PURE_CJK_TARGETS.exegesis : PURE_CJK_TARGETS.lifestyle;
}

function summarizeWeekWordCount(weekObj) {
  const target = getWordCountTarget(weekObj.version);
  const dayCounts = weekObj.days.map((d) => {
    const cjk = countPureChineseChars(d.message);
    const status = cjk < target.min ? "short" : cjk > target.max ? "long" : "ok";
    return { dayLabel: d.dayLabel, cjk, total: d.message.length, status };
  });
  const avgCjk = dayCounts.length
    ? Math.round(dayCounts.reduce((sum, d) => sum + d.cjk, 0) / dayCounts.length)
    : 0;
  const minCjk = dayCounts.length ? Math.min(...dayCounts.map((d) => d.cjk)) : 0;
  const maxCjk = dayCounts.length ? Math.max(...dayCounts.map((d) => d.cjk)) : 0;
  const outOfRange = dayCounts.filter((d) => d.status !== "ok");
  const summary = {
    weekId: weekObj.id,
    version: weekObj.version,
    isCurrent: weekObj.isCurrentWeek,
    target,
    avgCjk,
    minCjk,
    maxCjk,
    dayCounts,
    outOfRange,
  };
  wordCountReports.push(summary);
  return summary;
}

const FORBIDDEN_ILLUSTRATION_BOOKS = [
  "最佳講道例證集",
  "1001 個觸動人心的例證",
  "東尼·伊文斯例證集",
  "熱門講道例證",
  "Best Sermon Illustrations",
  "1001 Illustrations That Connect",
  "Hot Sermon Illustrations",
  "Tony Evans' Book of Illustrations",
  "Movie-Based Illustrations",
];

const FORBIDDEN_ILLUSTRATION_COMPILERS = [
  "東尼·伊文斯",
  "Tony Evans",
  "東尼·盧埃林",
  "Tony Llewellyn",
];

const FORBIDDEN_PRAYER_ATTRIBUTIONS = [
  "禱告推基古",
  "潘霍華",
  "Bonhoeffer",
  "布魯格曼",
  "Brueggemann",
  "畢德生",
  "Eugene Peterson",
  "提摩太·凱勒",
  "Timothy Keller",
  "凱西·凱勒",
  "Kathy Keller",
  "戈登·溫漢",
  "Gordon Wenham",
  "陶德·比林斯",
  "Todd Billings",
  "Dan Wilt",
  "Ryan Whitaker Smith",
  "Songs of Jesus",
  "Endless Grace",
  "Rejoicing in Lament",
  "Psalter Reclaimed",
  "Praying the Psalms",
  "The Prayer Book of the Bible",
];

const DAY_MAP = {
  週一: { id: "mon", dayNumber: 1 },
  週二: { id: "tue", dayNumber: 2 },
  週三: { id: "wed", dayNumber: 3 },
  週四: { id: "thu", dayNumber: 4 },
  週五: { id: "fri", dayNumber: 5 },
  週六: { id: "sat", dayNumber: 6 },
  週日: { id: "sun", dayNumber: 7 },
};

const BIBLE_BOOK_MAP = {
  創世記: "Gen", 出埃及記: "Exod", 利未記: "Lev", 民數記: "Num", 申命記: "Deut",
  約書亞記: "Josh", 士師記: "Judg", 路得記: "Ruth", 撒母耳記上: "1Sam", 撒母耳記下: "2Sam",
  列王紀上: "1Kgs", 列王紀下: "2Kgs", 歷代志上: "1Chr", 歷代志下: "2Chr", 以斯拉記: "Ezra",
  尼希米記: "Neh", 以斯帖記: "Esth", 約伯記: "Job", 詩篇: "Ps", 箴言: "Prov",
  傳道書: "Eccl", 雅歌: "Song", 以賽亞書: "Isa", 耶利米書: "Jer", 耶利米哀歌: "Lam",
  以西結書: "Ezek", 但以理書: "Dan", 何西阿書: "Hos", 約珥書: "Joel", 阿摩司書: "Amos",
  俄巴底亞書: "Obad", 約拿書: "Jonah", 彌迦書: "Mic", 那鴻書: "Nah", 哈巴谷書: "Hab",
  西番雅書: "Zeph", 哈該書: "Hag", 撒迦利亞書: "Zech", 瑪拉基書: "Mal",
  馬太福音: "Matt", 馬可福音: "Mark", 路加福音: "Luke", 約翰福音: "John", 使徒行傳: "Acts",
  羅馬書: "Rom", 哥林多前書: "1Cor", 哥林多後書: "2Cor", 加拉太書: "Gal", 以弗所書: "Eph",
  腓立比書: "Phil", 歌羅西書: "Col", 帖撒羅尼迦前書: "1Thess", 帖撒羅尼迦後書: "2Thess",
  提摩太前書: "1Tim", 提摩太後書: "2Tim", 提多書: "Titus", 腓利門書: "Phlm", 希伯來書: "Heb",
  雅各書: "Jas", 彼得前書: "1Pet", 彼得後書: "2Pet", 約翰一書: "1John", 約翰二書: "2John",
  約翰三書: "3John", 猶大書: "Jude", 啟示錄: "Rev"
};

function getBibliaUrl(ref) {
  if (!ref) return "";
  const match = ref.match(/^([\u4e00-\u9fa5]+)\s*(\d+)(?:[:：](\d+(?:-\d+)?))?/);
  if (!match) return "";
  const bookName = match[1];
  const chapter = match[2];
  const verse = match[3];
  const bookCode = BIBLE_BOOK_MAP[bookName];
  if (!bookCode) return "";
  const passage = verse ? `${bookCode}${chapter}.${verse}` : `${bookCode}${chapter}`;
  return `https://biblia.com/books/hlybbltrdshndtn/${passage}`;
}

function parseMarkdown(content, fileId, version, isCurrent = true) {
  const lines = content.split("\n");

  let title = "";
  let book = "";
  let foreword = "";

  // 1. Check for bullet-style metadata
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.includes("【經文範圍】")) {
      const m = trimmed.match(/【經文範圍】[＊*]*\s*(.+)$/);
      if (m) book = m[1].replace(/^[：:\s]+/, "").trim();
    } else if (trimmed.includes("經文範圍：")) {
      book = trimmed.replace("經文範圍：", "").trim();
    }

    if (trimmed.includes("【總主題】")) {
      const m = trimmed.match(/【總主題】[＊*]*\s*(.+)$/);
      if (m) title = m[1].replace(/^[：:\s]+/, "").trim();
    }

    if (trimmed.includes("【簡述】")) {
      const m = trimmed.match(/【簡述】[＊*]*\s*([\s\S]+)$/);
      if (m) foreword = m[1].replace(/^[：:\s]+/, "").trim();
    }
  }

  // Fallback for title and book from header lines if not matched above
  if (!title || !book || !foreword) {
    let i = 0;
    while (i < lines.length && !lines[i].startsWith("## ")) {
      const line = lines[i].trim();
      if (!title && line && !line.startsWith("===") && !line.startsWith("#") && !line.startsWith("*") && !line.startsWith("經文範圍")) {
        title = line;
      }
      if (!book && line.startsWith("經文範圍：")) {
        book = line.replace("經文範圍：", "").trim();
      }
      i++;
    }

    if (!foreword && i < lines.length && lines[i].includes("前言")) {
      i++;
      const forewordLines = [];
      while (i < lines.length && !lines[i].startsWith("## ")) {
        forewordLines.push(lines[i]);
        i++;
      }
      foreword = forewordLines.join("\n").trim();
    }
  }

  if (!title) {
    title =
      version === "exegesis"
        ? "聖約應許的成聖動力與依神憂愁的復和神學"
        : version === "solace"
        ? "在瓦器裂痕與死蔭暗夜裡，仰望主釘痕手的恩典微光"
        : version === "mission"
        ? "在跨越邊界的差遣裡，參與神更新萬有的宣教"
        : version === "encore"
        ? "在歲月淬煉的安可樂章裡，活出日新又新的榮耀盼望"
        : version === "family"
        ? "在家庭張力與承諾轉折中重建信任"
        : "活在坦誠與恩典中：重塑誠信與愛";
  }
  if (!book) {
    book = "哥林多後書 1:12-2:13";
  }

  // 2. Parse Day sections
  const daySections = content.split(/(?=##\s*(?:【)?週[一二三四五六日](?:】)?)/g);
  const days = [];

  for (const sec of daySections) {
    const trimmed = sec.trim();
    if (!trimmed) continue;

    const dayMatch = trimmed.match(/##\s*(?:【)?(週[一二三四五六日])(?:】)?(?:[^\n]*)?\n([\s\S]*)/);
    if (!dayMatch) continue;

    const dayLabel = dayMatch[1];
    const dayBody = dayMatch[2];
    const dayInfo = DAY_MAP[dayLabel] || { id: "mon", dayNumber: 1 };

    // Theme
    const themeMatch = dayBody.match(/###\s*【主題】\s*\n+([^\n#]+)/);
    const dayTheme = themeMatch ? themeMatch[1].trim() : `${dayLabel} 靈修`;

    // Scripture
    let scriptureRef = book;
    let scriptureText = "";
    let scriptureVersion = "";

    const versionMatch = dayBody.match(/###\s*【經文】[（(]([^）)]+)[）)]/);
    if (versionMatch) {
      scriptureVersion = versionMatch[1].trim();
    }

    const scriptureBlockMatch = dayBody.match(/###\s*【經文】[^\n]*\n+([\s\S]*?)(?=###|$)/);
    if (scriptureBlockMatch) {
      const block = scriptureBlockMatch[1].trim();
      const boldRefMatch = block.match(/^\*\*([^*]+)\*\*\s*\n+([\s\S]*)/);
      if (boldRefMatch) {
        scriptureRef = boldRefMatch[1].trim();
        const textContent = boldRefMatch[2].replace(/^>\s*/gm, "").trim();
        scriptureText = textContent.replace(/^[「"“]|["”」]$/g, "").trim();
      } else {
        const trailingRefMatch = block.match(/[（(]([^）)]+)[）)]\s*$/);
        if (trailingRefMatch) {
          scriptureRef = trailingRefMatch[1].trim();
        }
        const cleanBlock = block.replace(/[（(][^）)]+[）)]\s*$/, "").replace(/^>\s*/gm, "").trim();
        scriptureText = cleanBlock.replace(/^[「"“]|["”」]$/g, "").trim();
      }
    }

    // Message
    let message = "";
    const messageMatch = dayBody.match(/###\s*【信息】\s*\n+([\s\S]*?)(?=###\s*【建議禱告】|\n###(?!#)|$)/);
    if (messageMatch) {
      message = messageMatch[1].trim();
      for (const term of FORBIDDEN_ILLUSTRATION_BOOKS) {
        if (message.includes(term)) {
          forbiddenIllustrationAttributions.push({ fileId, version, day: dayLabel, term });
        }
      }
      if (fileId >= "2026-11-23") {
        for (const term of FORBIDDEN_ILLUSTRATION_COMPILERS) {
          if (message.includes(term)) {
            forbiddenIllustrationAttributions.push({ fileId, version, day: dayLabel, term });
          }
        }
      }
    }

    // Suggested Prayer (with optional Psalm Prayer metadata line)
    let suggestedPrayer = "";
    let prayerPsalm = undefined;
    const prayerMatch = dayBody.match(/###\s*【建議禱告】\s*\n+([\s\S]*?)(?=###\s*【延伸研讀】|\n###(?!#)|$)/);
    if (prayerMatch) {
      let rawPrayer = prayerMatch[1].trim();
      const psalmLineMatch = rawPrayer.match(
        /^(?:(?:\*|-|•)\s*)?(?:\*\*)?禱讀詩篇(?:\*\*)?[：:]\s*\*\*([^*]+)\*\*\s*[｜|]\s*([^\n]+)\n+/
      );
      if (psalmLineMatch) {
        const ref = psalmLineMatch[1].trim();
        const theme = psalmLineMatch[2].trim();
        const cachedText = BIBLE_CACHE[ref] ? BIBLE_CACHE[ref].replace(/\\n/g, "\n") : "";
        if (!cachedText) {
          missingCacheVerses.push({ fileId, version, day: dayLabel, ref: `${ref}（禱讀詩篇）` });
        }
        prayerPsalm = {
          reference: ref,
          theme,
          ...(cachedText ? { text: cachedText } : {}),
          bibliaUrl: getBibliaUrl(ref),
        };
        rawPrayer = rawPrayer.slice(psalmLineMatch[0].length).trim();
      }
      suggestedPrayer = rawPrayer.replace(/^[「"“]|["”」]$/g, "");
      for (const term of FORBIDDEN_PRAYER_ATTRIBUTIONS) {
        if (suggestedPrayer.includes(term)) {
          forbiddenPrayerAttributions.push({ fileId, version, day: dayLabel, term });
        }
      }
    }

    // Extended Study
    const extendedStudy = [];
    const extendedMatch = dayBody.match(/###\s*【延伸研讀】\s*\n+([\s\S]*?)(?=###\s*【(?:默想問題|安息交託引導)】|###|$)/);
    if (extendedMatch) {
      const extContent = extendedMatch[1].trim();
      const extLines = extContent.split("\n");
      let currentItem = null;

      const pushExtendedItem = (item) => {
        if (!item) return;
        if (!item.text && BIBLE_CACHE[item.reference]) {
          item.text = BIBLE_CACHE[item.reference];
        }
        if (item.text) {
          item.text = item.text.replace(/\\n/g, "\n");
        }
        if (!item.text) {
          missingCacheVerses.push({ fileId, version, day: dayLabel, ref: item.reference });
        }
        extendedStudy.push(item);
      };

      for (const el of extLines) {
        const line = el.trim();
        if (!line) continue;

        // Pattern 1: * **約翰一書 1:5-7**｜神就是光... (支援任意清單符號、序號或無前綴)
        const pipeMatch = line.match(/^(?:(?:\d+\.|\*|•|-)\s*)?\*\*([^*]+)\*\*\s*[｜|]\s*(.*)$/);
        if (pipeMatch) {
          if (currentItem) {
            pushExtendedItem(currentItem);
          }
          const ref = pipeMatch[1].trim();
          const desc = pipeMatch[2].trim();
          currentItem = {
            title: ref,
            reference: ref,
            text: BIBLE_CACHE[ref] || "",
            question: desc, // 符號「｜」右邊對這段經文的補述
            bibliaUrl: getBibliaUrl(ref),
          };
          continue;
        }

        // Pattern 2: 1. **以弗所書 1:3-4**  or * **以弗所書 1:3-4**
        const numMatch = line.match(/^(?:\d+\.|\*|-)\s*\*\*([^*]+)\*\*(?:\s*(.*))?$/);
        if (numMatch) {
          if (currentItem) {
            pushExtendedItem(currentItem);
          }
          const ref = numMatch[1].trim();
          currentItem = {
            title: ref,
            reference: ref,
            text: BIBLE_CACHE[ref] || "",
            question: numMatch[2] ? numMatch[2].trim() : "",
            bibliaUrl: getBibliaUrl(ref),
          };
          continue;
        }

        // Sublines: > quote or *question*
        if (line.startsWith(">") && currentItem) {
          const scriptureQuote = line.replace(/^>\s*/, "").replace(/^[「"“]|["”」]$/g, "").trim();
          currentItem.text = currentItem.text ? `${currentItem.text}\n${scriptureQuote}` : scriptureQuote;
        } else if (line.startsWith("*") && currentItem) {
          const content = line.replace(/^\*+|\*+$/g, "").trim();
          currentItem.question = currentItem.question ? `${currentItem.question} ${content}` : content;
        } else if (currentItem) {
          currentItem.question = currentItem.question ? `${currentItem.question} ${line}` : line;
        }
      }
      if (currentItem) {
        pushExtendedItem(currentItem);
      }
    }

    // Meditation Question (supports both 【默想問題】 and 【安息交託引導】 for solace)
    let meditationQuestion = "";
    const medMatch = dayBody.match(/###\s*【(?:默想問題|安息交託引導)】\s*\n+([\s\S]*?)(?=##|$)/);
    if (medMatch) {
      meditationQuestion = medMatch[1]
        .replace(/---+/g, "")
        .trim()
        .replace(/^[「"“]|["”」]$/g, "");
    }

    const cleanQuote = scriptureText.replace(/^[「"“]|["”」]$/g, "");
    const goldenVerse = cleanQuote.length > 100 ? `${cleanQuote.slice(0, 100)}...` : cleanQuote;

    const audioRelativePath = `/audio/${fileId}/${version}/${dayInfo.id}.mp3`;
    const audioDiskPath = path.join(process.cwd(), "public", "audio", fileId, version, `${dayInfo.id}.mp3`);
    const hasAudio = fs.existsSync(audioDiskPath);

    days.push({
      id: dayInfo.id,
      dayNumber: dayInfo.dayNumber,
      dayLabel,
      title: dayTheme,
      scriptureRef,
      scriptureVersion,
      scriptureText,
      goldenVerse,
      readTimeMinutes: Math.max(5, Math.ceil(message.length / 280)),
      message,
      suggestedPrayer,
      ...(prayerPsalm ? { prayerPsalm } : {}),
      extendedStudy,
      meditationQuestion,
      audioUrl: audioRelativePath,
      hasAudio,
    });
  }

  const defaultGoldenVerse = days[2]?.goldenVerse || days[0]?.goldenVerse || "神的應許，不論有多少，在基督都是是的。所以藉著他也都是實在的，叫神因我們得榮耀。";
  const defaultGoldenRef = days[2]?.scriptureRef || days[0]?.scriptureRef || "哥林多後書 1:20";

  return {
    id: fileId,
    version,
    startDate: fileId,
    title,
    book,
    goldenVerse: {
      text: defaultGoldenVerse,
      reference: defaultGoldenRef,
    },
    foreword,
    days,
    publishedAt: fileId,
    isCurrentWeek: isCurrent,
  };
}

// Scanning routine
const dataDir = path.join(process.cwd(), "data");
const targetBaseDir = path.join(process.cwd(), "src", "data", "weeks");

if (!fs.existsSync(dataDir)) {
  console.error("data/ directory not found!");
  process.exit(1);
}

const youthOutputDir = path.join(targetBaseDir, "youth");
const familyOutputDir = path.join(targetBaseDir, "family");
const encoreOutputDir = path.join(targetBaseDir, "encore");
const missionOutputDir = path.join(targetBaseDir, "mission");
const solaceOutputDir = path.join(targetBaseDir, "solace");
const exegesisOutputDir = path.join(targetBaseDir, "exegesis");

fs.mkdirSync(youthOutputDir, { recursive: true });
fs.mkdirSync(familyOutputDir, { recursive: true });
fs.mkdirSync(encoreOutputDir, { recursive: true });
fs.mkdirSync(missionOutputDir, { recursive: true });
fs.mkdirSync(solaceOutputDir, { recursive: true });
fs.mkdirSync(exegesisOutputDir, { recursive: true });

const items = fs.readdirSync(dataDir).sort();
const weekDirs = items.filter((item) => {
  const fullItemPath = path.join(dataDir, item);
  return (
    (fs.statSync(fullItemPath).isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(item)) ||
    (fs.statSync(fullItemPath).isFile() && /^\d{4}-\d{2}-\d{2}\.md$/.test(item))
  );
}).map(item => item.replace(/\.md$/, "")).sort();

const latestWeekId = weekDirs[weekDirs.length - 1];

const youthWeeks = [];
const familyWeeks = [];
const encoreWeeks = [];
const missionWeeks = [];
const solaceWeeks = [];
const exegesisWeeks = [];

for (const item of items) {
  const fullItemPath = path.join(dataDir, item);
  const stat = fs.statSync(fullItemPath);

  // Subdirectory mode e.g. data/2026-09-14/
  if (stat.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(item)) {
    const weekId = item;
    const isCurrent = (weekId === latestWeekId);

    // 1. Youth
    const youthPath = path.join(fullItemPath, "qt_for_youth.md");
    if (fs.existsSync(youthPath)) {
      const content = fs.readFileSync(youthPath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "youth", isCurrent);
      const outTs = path.join(youthOutputDir, `${weekId}.ts`);
      const varName = `youth_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      const wc = summarizeWeekWordCount(weekObj);
      console.log(`✓ [Youth] Generated ${outTs} (${weekObj.title}, ${weekObj.days.length} days, 純中文 avg ${wc.avgCjk} 字 [${wc.minCjk}–${wc.maxCjk}], isCurrent: ${isCurrent})`);
      youthWeeks.push({ weekId, varName });
    }

    // 2. Family
    const familyPath = path.join(fullItemPath, "qt_for_family.md");
    if (fs.existsSync(familyPath)) {
      const content = fs.readFileSync(familyPath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "family", isCurrent);
      const outTs = path.join(familyOutputDir, `${weekId}.ts`);
      const varName = `family_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      const wc = summarizeWeekWordCount(weekObj);
      console.log(`✓ [Family] Generated ${outTs} (${weekObj.title}, ${weekObj.days.length} days, 純中文 avg ${wc.avgCjk} 字 [${wc.minCjk}–${wc.maxCjk}], isCurrent: ${isCurrent})`);
      familyWeeks.push({ weekId, varName });
    }

    // 3. Encore
    const encorePath = path.join(fullItemPath, "qt_for_encore.md");
    if (fs.existsSync(encorePath)) {
      const content = fs.readFileSync(encorePath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "encore", isCurrent);
      const outTs = path.join(encoreOutputDir, `${weekId}.ts`);
      const varName = `encore_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      const wc = summarizeWeekWordCount(weekObj);
      console.log(`✓ [Encore] Generated ${outTs} (${weekObj.title}, ${weekObj.days.length} days, 純中文 avg ${wc.avgCjk} 字 [${wc.minCjk}–${wc.maxCjk}], isCurrent: ${isCurrent})`);
      encoreWeeks.push({ weekId, varName });
    }

    // 4. Mission
    const missionPath = path.join(fullItemPath, "qt_for_mission.md");
    if (fs.existsSync(missionPath)) {
      const content = fs.readFileSync(missionPath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "mission", isCurrent);
      const outTs = path.join(missionOutputDir, `${weekId}.ts`);
      const varName = `mission_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      const wc = summarizeWeekWordCount(weekObj);
      console.log(`✓ [Mission] Generated ${outTs} (${weekObj.title}, ${weekObj.days.length} days, 純中文 avg ${wc.avgCjk} 字 [${wc.minCjk}–${wc.maxCjk}], isCurrent: ${isCurrent})`);
      missionWeeks.push({ weekId, varName });
    }

    // 5. Solace
    const solacePath = path.join(fullItemPath, "qt_for_solace.md");
    if (fs.existsSync(solacePath)) {
      const content = fs.readFileSync(solacePath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "solace", isCurrent);
      const outTs = path.join(solaceOutputDir, `${weekId}.ts`);
      const varName = `solace_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      const wc = summarizeWeekWordCount(weekObj);
      console.log(`✓ [Solace] Generated ${outTs} (${weekObj.title}, ${weekObj.days.length} days, 純中文 avg ${wc.avgCjk} 字 [${wc.minCjk}–${wc.maxCjk}], isCurrent: ${isCurrent})`);
      solaceWeeks.push({ weekId, varName });
    }

    // 6. Exegesis
    const exegesisPath = path.join(fullItemPath, "qt_for_exegesis.md");
    if (fs.existsSync(exegesisPath)) {
      const content = fs.readFileSync(exegesisPath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "exegesis", isCurrent);
      const outTs = path.join(exegesisOutputDir, `${weekId}.ts`);
      const varName = `exegesis_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      const wc = summarizeWeekWordCount(weekObj);
      console.log(`✓ [Exegesis] Generated ${outTs} (${weekObj.title}, ${weekObj.days.length} days, 純中文 avg ${wc.avgCjk} 字 [${wc.minCjk}–${wc.maxCjk}], isCurrent: ${isCurrent})`);
      exegesisWeeks.push({ weekId, varName });
    }
  }

  // Direct file mode e.g. data/2026-09-07.md
  if (stat.isFile() && item.endsWith(".md")) {
    const weekId = item.replace(/\.md$/, "");
    if (/^\d{4}-\d{2}-\d{2}$/.test(weekId)) {
      const isCurrent = (weekId === latestWeekId);
      const content = fs.readFileSync(fullItemPath, "utf-8");
      const weekObj = parseMarkdown(content, weekId, "youth", isCurrent);
      const outTs = path.join(youthOutputDir, `${weekId}.ts`);
      const varName = `youth_${weekId.replace(/-/g, "_")}`;
      fs.writeFileSync(
        outTs,
        `import { DevotionalWeek } from "@/types/devotional";\n\nexport const ${varName}: DevotionalWeek = ${JSON.stringify(
          weekObj,
          null,
          2
        )};\n`,
        "utf-8"
      );
      console.log(`✓ [Youth Legacy] Generated ${outTs} (${weekObj.title})`);
      youthWeeks.push({ weekId, varName });
    }
  }
}

if (missingCacheVerses.length > 0) {
  console.error("\n=======================================================");
  console.error("❌ [Bible Cache Verification Failed] 檢測到延伸研讀經文在 data/bible-cache.json 中缺失文字內容：");
  missingCacheVerses.forEach(m => {
    console.error(`  - [${m.fileId} ${m.version} ${m.day}] ${m.ref}`);
  });
  console.error("\n請務必將上述經文收錄至 data/bible-cache.json 中，以避免前台點擊展開經文時出現「未收錄本處經文文字」之缺失！");
  console.error("=======================================================\n");
  process.exit(1);
} else {
  console.log("✓ [Bible Cache Verified] 所有延伸研讀經文均已 100% 收錄於 data/bible-cache.json 中！");
}

if (forbiddenIllustrationAttributions.length > 0) {
  console.error("\n=======================================================");
  console.error("❌ [Illustration Attribution Check Failed] 檢測到【信息】正文出現禁止之《喻道推基古》書名或編者出處：");
  forbiddenIllustrationAttributions.forEach(m => {
    console.error(`  - [${m.fileId} ${m.version} ${m.day}] 禁用字詞：「${m.term}」`);
  });
  console.error("\n依專案規範，參考自《喻道推基古》的喻道故事與比喻不需標明書名或編者出處，請改為自然散文敘事後再同步。");
  console.error("=======================================================\n");
  process.exit(1);
} else {
  console.log("✓ [Illustration Attribution Verified] 所有信息正文均符合《喻道推基古》去出處化規範！");
}

if (forbiddenPrayerAttributions.length > 0) {
  console.error("\n=======================================================");
  console.error("❌ [Prayer Attribution Check Failed] 檢測到【建議禱告】正文出現禁止之《禱告推基古》作者姓名或書名出處：");
  forbiddenPrayerAttributions.forEach(m => {
    console.error(`  - [${m.fileId} ${m.version} ${m.day}] 禁用字詞：「${m.term}」`);
  });
  console.error("\n依專案規範，【建議禱告】為直接向神傾心吐意的祈禱，不得出現《禱告推基古》作者或書名，請改為純粹禱告詞後再同步。");
  console.error("=======================================================\n");
  process.exit(1);
} else {
  console.log("✓ [Prayer Attribution Verified] 所有建議禱告均符合《禱告推基古》去出處化規範！");
}

// Pure Chinese Word Count Check (Soft Warning for Latest Week)
const latestWeekReports = wordCountReports.filter((r) => r.isCurrent);
if (latestWeekReports.length > 0) {
  const latestWarnings = latestWeekReports.flatMap((r) =>
    r.outOfRange.map((d) => ({ ...d, weekId: r.weekId, version: r.version, target: r.target }))
  );
  console.log(`\n📊 [Pure Chinese Word Count — 最新週次 ${latestWeekId}]`);
  console.log(`   標準區間：生活軌 ${PURE_CJK_TARGETS.lifestyle.min}–${PURE_CJK_TARGETS.lifestyle.max} 純中文字｜釋經版 ${PURE_CJK_TARGETS.exegesis.min}–${PURE_CJK_TARGETS.exegesis.max} 純中文字`);
  for (const r of latestWeekReports) {
    const flag = r.outOfRange.length === 0 ? "✓" : "⚠️";
    console.log(
      `   ${flag} ${r.version.padEnd(8)} | avg ${String(r.avgCjk).padStart(4)} 字 (${r.minCjk}–${r.maxCjk}) | 達標 ${r.dayCounts.length - r.outOfRange.length}/${r.dayCounts.length} 天`
    );
  }
  if (latestWarnings.length > 0) {
    console.warn("\n⚠️  [Word Count Warning] 以下單日【信息】純中文字數超出建議甜蜜帶：");
    for (const w of latestWarnings) {
      const tag = w.status === "short" ? `偏短（< ${w.target.min}）` : `偏長（> ${w.target.max}）`;
      console.warn(`   - [${w.weekId} ${w.version} ${w.dayLabel}] ${w.cjk} 純中文字（${tag}，含標點總長 ${w.total} 字元）`);
    }
    console.warn("   （此為提示警示，不中斷同步；若尚未生成 TTS 音檔，建議先調整篇幅再行發布。）\n");
  } else {
    console.log("✓ [Word Count Verified] 最新週次所有軌道之每日【信息】均落在純中文字數甜蜜帶內！\n");
  }
}

// Generate devotional-service.ts
const servicePath = path.join(process.cwd(), "src", "lib", "devotional-service.ts");

const youthImports = youthWeeks
  .map((w) => `import { ${w.varName} } from "@/data/weeks/youth/${w.weekId}";`)
  .join("\n");

const familyImports = familyWeeks
  .map((w) => `import { ${w.varName} } from "@/data/weeks/family/${w.weekId}";`)
  .join("\n");

const encoreImports = encoreWeeks
  .map((w) => `import { ${w.varName} } from "@/data/weeks/encore/${w.weekId}";`)
  .join("\n");

const missionImports = missionWeeks
  .map((w) => `import { ${w.varName} } from "@/data/weeks/mission/${w.weekId}";`)
  .join("\n");

const solaceImports = solaceWeeks
  .map((w) => `import { ${w.varName} } from "@/data/weeks/solace/${w.weekId}";`)
  .join("\n");

const exegesisImports = exegesisWeeks
  .map((w) => `import { ${w.varName} } from "@/data/weeks/exegesis/${w.weekId}";`)
  .join("\n");

const serviceCode = `import { DevotionalDay, DevotionalWeek, DevotionalVersion } from "@/types/devotional";

${youthImports}

${familyImports}
${encoreImports ? `\n${encoreImports}\n` : ""}${missionImports ? `\n${missionImports}\n` : ""}${solaceImports ? `\n${solaceImports}\n` : ""}${exegesisImports ? `\n${exegesisImports}\n` : ""}
export const allYouthWeeks: DevotionalWeek[] = [${youthWeeks.map((w) => w.varName).join(", ")}];
export const allFamilyWeeks: DevotionalWeek[] = [${familyWeeks.map((w) => w.varName).join(", ")}];
export const allEncoreWeeks: DevotionalWeek[] = [${encoreWeeks.map((w) => w.varName).join(", ")}];
export const allMissionWeeks: DevotionalWeek[] = [${missionWeeks.map((w) => w.varName).join(", ")}];
export const allSolaceWeeks: DevotionalWeek[] = [${solaceWeeks.map((w) => w.varName).join(", ")}];
export const allExegesisWeeks: DevotionalWeek[] = [${exegesisWeeks.map((w) => w.varName).join(", ")}];

export function getWeeksByVersion(version: DevotionalVersion): DevotionalWeek[] {
  if (version === "family") return allFamilyWeeks;
  if (version === "encore") return allEncoreWeeks.length > 0 ? allEncoreWeeks : allFamilyWeeks;
  if (version === "mission") return allMissionWeeks.length > 0 ? allMissionWeeks : allYouthWeeks;
  if (version === "solace") return allSolaceWeeks.length > 0 ? allSolaceWeeks : allEncoreWeeks.length > 0 ? allEncoreWeeks : allFamilyWeeks;
  if (version === "exegesis") return allExegesisWeeks.length > 0 ? allExegesisWeeks : allYouthWeeks;
  return allYouthWeeks;
}

export function getAllWeeksSorted(version: DevotionalVersion): DevotionalWeek[] {
  const weeks = getWeeksByVersion(version);
  return [...weeks].sort((a, b) => b.id.localeCompare(a.id));
}

export function getCurrentWeek(version: DevotionalVersion = "youth"): DevotionalWeek {
  const weeks = getWeeksByVersion(version);
  const current = weeks.find((w) => w.isCurrentWeek);
  return current || weeks[weeks.length - 1] || weeks[0];
}

export function getWeekById(version: DevotionalVersion, weekId: string): DevotionalWeek | undefined {
  const weeks = getWeeksByVersion(version);
  const found = weeks.find((w) => w.id === weekId);
  if (found) return found;
  if (version === "encore") {
    return allFamilyWeeks.find((w) => w.id === weekId) || allYouthWeeks.find((w) => w.id === weekId);
  }
  if (version === "mission") {
    return allYouthWeeks.find((w) => w.id === weekId) || allFamilyWeeks.find((w) => w.id === weekId);
  }
  if (version === "solace") {
    return allEncoreWeeks.find((w) => w.id === weekId) || allFamilyWeeks.find((w) => w.id === weekId) || allYouthWeeks.find((w) => w.id === weekId);
  }
  if (version === "exegesis") {
    return allExegesisWeeks.find((w) => w.id === weekId) || allYouthWeeks.find((w) => w.id === weekId);
  }
  return undefined;
}

export function getDayById(
  version: DevotionalVersion,
  weekId: string,
  dayId: string
): { week: DevotionalWeek; day: DevotionalDay } | null {
  const week = getWeekById(version, weekId);
  if (!week) return null;
  const day = week.days.find((d) => d.id === dayId);
  if (!day) return null;
  return { week, day };
}

export interface AdjacentDayInfo {
  version: DevotionalVersion;
  weekId: string;
  dayId: string;
  dayLabel: string;
  title: string;
  isCrossWeek?: boolean;
}

export function getAdjacentDay(
  version: DevotionalVersion,
  weekId: string,
  dayId: string
): { prev: AdjacentDayInfo | null; next: AdjacentDayInfo | null } {
  const weeksAsc = [...getWeeksByVersion(version)].sort((a, b) => a.id.localeCompare(b.id));
  const weekIndex = weeksAsc.findIndex((w) => w.id === weekId);
  if (weekIndex === -1) return { prev: null, next: null };

  const currentWeek = weeksAsc[weekIndex];
  const dayIndex = currentWeek.days.findIndex((d) => d.id === dayId);
  if (dayIndex === -1) return { prev: null, next: null };

  let prev: AdjacentDayInfo | null = null;
  let next: AdjacentDayInfo | null = null;

  // Previous Day
  if (dayIndex > 0) {
    const prevDay = currentWeek.days[dayIndex - 1];
    prev = {
      version,
      weekId: currentWeek.id,
      dayId: prevDay.id,
      dayLabel: prevDay.dayLabel,
      title: prevDay.title,
      isCrossWeek: false,
    };
  } else if (weekIndex > 0) {
    const prevWeek = weeksAsc[weekIndex - 1];
    if (prevWeek.days.length > 0) {
      const prevDay = prevWeek.days[prevWeek.days.length - 1];
      prev = {
        version,
        weekId: prevWeek.id,
        dayId: prevDay.id,
        dayLabel: \`\${prevDay.dayLabel}（上週）\`,
        title: prevDay.title,
        isCrossWeek: true,
      };
    }
  }

  // Next Day
  if (dayIndex < currentWeek.days.length - 1) {
    const nextDay = currentWeek.days[dayIndex + 1];
    next = {
      version,
      weekId: currentWeek.id,
      dayId: nextDay.id,
      dayLabel: nextDay.dayLabel,
      title: nextDay.title,
      isCrossWeek: false,
    };
  } else if (weekIndex < weeksAsc.length - 1) {
    const nextWeek = weeksAsc[weekIndex + 1];
    if (nextWeek.days.length > 0) {
      const nextDay = nextWeek.days[0];
      next = {
        version,
        weekId: nextWeek.id,
        dayId: nextDay.id,
        dayLabel: \`\${nextDay.dayLabel}（下週）\`,
        title: nextDay.title,
        isCrossWeek: true,
      };
    }
  }

  return { prev, next };
}

export function getAllParams(): { version: DevotionalVersion; weekId: string; dayId: string }[] {
  const params: { version: DevotionalVersion; weekId: string; dayId: string }[] = [];
  for (const week of allYouthWeeks) {
    for (const day of week.days) {
      params.push({ version: "youth", weekId: week.id, dayId: day.id });
    }
  }
  for (const week of allFamilyWeeks) {
    for (const day of week.days) {
      params.push({ version: "family", weekId: week.id, dayId: day.id });
    }
  }
  const encoreWeekIds = new Set<string>();
  for (const week of allEncoreWeeks) {
    encoreWeekIds.add(week.id);
    for (const day of week.days) {
      params.push({ version: "encore", weekId: week.id, dayId: day.id });
    }
  }
  for (const week of allFamilyWeeks) {
    if (!encoreWeekIds.has(week.id)) {
      for (const day of week.days) {
        params.push({ version: "encore", weekId: week.id, dayId: day.id });
      }
    }
  }
  const missionWeekIds = new Set<string>();
  for (const week of allMissionWeeks) {
    missionWeekIds.add(week.id);
    for (const day of week.days) {
      params.push({ version: "mission", weekId: week.id, dayId: day.id });
    }
  }
  for (const week of allYouthWeeks) {
    if (!missionWeekIds.has(week.id)) {
      for (const day of week.days) {
        params.push({ version: "mission", weekId: week.id, dayId: day.id });
      }
    }
  }
  const solaceWeekIds = new Set<string>();
  for (const week of allSolaceWeeks) {
    solaceWeekIds.add(week.id);
    for (const day of week.days) {
      params.push({ version: "solace", weekId: week.id, dayId: day.id });
    }
  }
  for (const week of allEncoreWeeks.length > 0 ? allEncoreWeeks : allFamilyWeeks) {
    if (!solaceWeekIds.has(week.id)) {
      for (const day of week.days) {
        params.push({ version: "solace", weekId: week.id, dayId: day.id });
      }
    }
  }
  const exegesisWeekIds = new Set<string>();
  for (const week of allExegesisWeeks) {
    exegesisWeekIds.add(week.id);
    for (const day of week.days) {
      params.push({ version: "exegesis", weekId: week.id, dayId: day.id });
    }
  }
  for (const week of allYouthWeeks) {
    if (!exegesisWeekIds.has(week.id)) {
      for (const day of week.days) {
        params.push({ version: "exegesis", weekId: week.id, dayId: day.id });
      }
    }
  }
  return params;
}

export function formatWeekDateRange(week: DevotionalWeek): string {
  try {
    const monday = new Date(week.id);
    if (isNaN(monday.getTime())) {
      return week.id;
    }
    const saturday = new Date(monday);
    saturday.setDate(monday.getDate() + 5);

    const pad = (n: number) => String(n).padStart(2, "0");
    const mYear = monday.getFullYear();
    const mMonth = pad(monday.getMonth() + 1);
    const mDate = pad(monday.getDate());

    const sMonth = pad(saturday.getMonth() + 1);
    const sDate = pad(saturday.getDate());

    if (monday.getMonth() === saturday.getMonth()) {
      return \`\${mYear}.\${mMonth}.\${mDate} - \${sDate}\`;
    }
    return \`\${mYear}.\${mMonth}.\${mDate} - \${sMonth}.\${sDate}\`;
  } catch {
    return week.id;
  }
}

export function getMondayDateString(date: Date = new Date()): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  const pad = (n: number) => String(n).padStart(2, "0");
  return \`\${d.getFullYear()}-\${pad(d.getMonth() + 1)}-\${pad(d.getDate())}\`;
}

export function getCurrentWeekForDate(
  version: DevotionalVersion = "youth",
  date: Date = new Date()
): DevotionalWeek {
  const weeks = getWeeksByVersion(version);
  if (weeks.length === 0) return getCurrentWeek(version);

  const mondayStr = getMondayDateString(date);
  const exact = weeks.find((w) => w.id === mondayStr);
  if (exact) return exact;

  const weeksAsc = [...weeks].sort((a, b) => a.id.localeCompare(b.id));
  const startedWeeks = weeksAsc.filter((w) => w.id <= mondayStr);
  if (startedWeeks.length > 0) {
    return startedWeeks[startedWeeks.length - 1];
  }

  return weeksAsc[0];
}

export function getRecommendedDayIdForToday(date: Date = new Date()): string {
  if (typeof window === "undefined") {
    return "mon";
  }
  const dayOfWeek = date.getDay();
  switch (dayOfWeek) {
    case 1:
      return "mon";
    case 2:
      return "tue";
    case 3:
      return "wed";
    case 4:
      return "thu";
    case 5:
      return "fri";
    case 6:
      return "sat";
    case 0:
      return "sun";
    default:
      return "mon";
  }
}
`;

fs.writeFileSync(servicePath, serviceCode, "utf-8");
console.log(`✓ Updated devotional-service.ts with ${youthWeeks.length} Youth week(s), ${familyWeeks.length} Family week(s), ${encoreWeeks.length} Encore week(s), ${missionWeeks.length} Mission week(s), ${solaceWeeks.length} Solace week(s) & ${exegesisWeeks.length} Exegesis week(s)`);

// ==========================================
// Books / Bibliographies Scanning Routine
// ==========================================
const booksDir = path.join(process.cwd(), "books");
const booksOutputDir = path.join(process.cwd(), "src", "data", "books");
fs.mkdirSync(booksOutputDir, { recursive: true });

function parseBookMarkdown(content, filename) {
  const slug = filename.replace(/\.md$/, "").replace(/_/g, "-");
  const lines = content.split("\n");
  const firstLine = lines[0]?.trim() || "";
  const bookNameMatch = firstLine.match(/參考書目[：:]\s*(.+)/);
  const bookName = bookNameMatch ? bookNameMatch[1].trim() : "哥林多後書";
  const title = `${bookName} 釋經參考書目`;

  const sections = content.split(/\n---\s*\n/);
  const items = [];

  function getCategory(author, series, titleStr) {
    const accessibleSeries = ["TNTC", "TOTC", "For Everyone", "BST", "EBSOT", "Encountering Biblical Studies", "聖經信息", "丁道爾"];
    const pastoralSeries = ["CSC", "SoGBC", "TTCS", "NIVAC", "REC", "CCE", "ESVEC", "PTW", "INT", "Teach the Text", "Story of God", "Application Commentary", "Reformed Expository", "Christ-Centered Exposition", "ESV Expository Commentary", "Preaching the Word", "Interpretation"];
    
    if (author.includes("Packer") || author.includes("Bailey") || accessibleSeries.some(s => series.includes(s) || titleStr.includes(s))) {
      return { category: "accessible", categoryLabel: "大眾初學與靈修入門" };
    }
    if (pastoralSeries.some(s => series.includes(s) || titleStr.includes(s))) {
      return { category: "pastoral", categoryLabel: "教牧講道與當代應用" };
    }
    return { category: "academic", categoryLabel: "嚴謹釋經與高階學術" };
  }

  for (const s of sections) {
    const headerMatch = s.match(/###\s*(\d+)\.\s*([^\n—]+)\s*—\s*([^\n]+)/);
    if (!headerMatch) continue;
    
    const id = parseInt(headerMatch[1], 10);
    const author = headerMatch[2].trim();
    const bookTitle = headerMatch[3].trim();
    
    const seriesMatch = s.match(/\*\s*\*\*書系\*\*[：:]\s*([^\n]+)/);
    const series = seriesMatch ? seriesMatch[1].trim() : "";
    
    let authorBackground = "";
    const bgMatch = s.match(/\*\s*\*\*(?:作者|作者／編者)背景\*\*[：:]\s*\n([\s\S]*?)(?=\*\s*\*\*內容特色\*\*)/);
    if (bgMatch) {
      authorBackground = bgMatch[1].trim();
    }
    
    const features = [];
    const featSectionMatch = s.match(/\*\s*\*\*內容特色\*\*[：:]\s*\n([\s\S]*)$/);
    if (featSectionMatch) {
      const featLines = featSectionMatch[1].trim().split("\n");
      let currentBullet = "";
      for (const fl of featLines) {
        const trimmed = fl.trim();
        if (!trimmed) continue;
        if (trimmed.startsWith("*") || trimmed.startsWith("-") || /^\d+\./.test(trimmed)) {
          if (currentBullet) features.push(currentBullet);
          currentBullet = trimmed.replace(/^[*•-]\s*/, "");
        } else {
          currentBullet = currentBullet ? `${currentBullet} ${trimmed}` : trimmed;
        }
      }
      if (currentBullet) features.push(currentBullet);
    }
    
    const cat = getCategory(author, series, bookTitle);
    items.push({
      id,
      author,
      bookTitle,
      series,
      authorBackground,
      category: cat.category,
      categoryLabel: cat.categoryLabel,
      features
    });
  }

  return {
    slug,
    title,
    bookName,
    description: `本靈修材料奠基於當代 ${items.length} 部福音派頂尖釋經著作與神學專論，涵蓋社會修辭學、語篇結構分析、歷史背景考證與牧養實踐。`,
    totalBooks: items.length,
    items
  };
}

const bookFiles = fs.existsSync(booksDir) ? fs.readdirSync(booksDir).filter(f => f.endsWith(".md")) : [];
const allBibliographies = [];

for (const bf of bookFiles) {
  const content = fs.readFileSync(path.join(booksDir, bf), "utf-8");
  const biblio = parseBookMarkdown(content, bf);
  const outPath = path.join(booksOutputDir, `${biblio.slug}.ts`);
  const varName = `biblio_${biblio.slug.replace(/-/g, "_")}`;
  
  fs.writeFileSync(
    outPath,
    `import { BookBibliography } from "@/types/book";\n\nexport const ${varName}: BookBibliography = ${JSON.stringify(biblio, null, 2)};\n`,
    "utf-8"
  );
  console.log(`✓ Generated ${outPath} (${biblio.bookName}, ${biblio.totalBooks} books)`);
  allBibliographies.push({ slug: biblio.slug, varName });
}

// Generate src/lib/books-service.ts
const booksServicePath = path.join(process.cwd(), "src", "lib", "books-service.ts");
const booksServiceCode = `// Generated by scripts/sync-markdown.mjs - DO NOT EDIT MANUALLY
import { BookBibliography } from "@/types/book";
${allBibliographies.map((b) => `import { ${b.varName} } from "@/data/books/${b.slug}";`).join("\n")}

export const allBibliographies: BookBibliography[] = [${allBibliographies.map((b) => b.varName).join(", ")}];

export function getBookBibliography(slug: string): BookBibliography | undefined {
  return allBibliographies.find((b) => b.slug === slug);
}

export function getAllBookBibliographies(): BookBibliography[] {
  return allBibliographies;
}

export function getBibliographyByScripture(scripture?: string): BookBibliography {
  if (!scripture) return allBibliographies[0];
  const matched = allBibliographies.find((b) => scripture.includes(b.bookName));
  return matched || allBibliographies[0];
}
`;

fs.writeFileSync(booksServicePath, booksServiceCode, "utf-8");
console.log(`✓ Updated books-service.ts with ${allBibliographies.length} bibliography collection(s)`);

// ==========================================
// QA / 阿咕信箱 Scanning Routine
// ==========================================
syncQA();

// ==========================================
// Sunday Prep / 主日預備 Scanning Routine
// ==========================================
syncSundayPrep(BIBLE_CACHE, getBibliaUrl);
