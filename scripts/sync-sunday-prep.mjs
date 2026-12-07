import fs from "fs";
import path from "path";

const SUNDAY_PREP_CJK_TARGET = { min: 2000, max: 2700 };
const AVG_READING_CHARS_PER_MIN = 400;

const FORBIDDEN_SUNDAY_PREP_TERMS = [
  // Illustration books & compilers
  "最佳講道例證集",
  "1001 個觸動人心的例證",
  "東尼·伊文斯例證集",
  "熱門講道例證",
  "Best Sermon Illustrations",
  "1001 Illustrations That Connect",
  "Hot Sermon Illustrations",
  "Tony Evans' Book of Illustrations",
  "Movie-Based Illustrations",
  "東尼·伊文斯",
  "Tony Evans",
  "東尼·盧埃林",
  "Tony Llewellyn",
  // Prayer notebook authors & titles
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
  // Academic commentary abbreviations
  "BECNT",
  "NIGTC",
  "NICNT",
  "NIVAC",
  "PNTC",
  "WBC",
  "SoGBC",
];

function countPureChineseChars(text) {
  if (!text) return 0;
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function parseSundayPrepMarkdown(content, weekId, isCurrent, bibleCache, getBibliaUrl, errors) {
  const titleMatch = content.match(/^#\s+(?:主日預備[：:]\s*)?(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : `主日預備（${weekId}）`;

  const extractMeta = (label) => {
    const regex = new RegExp(`^\\*\\s*\\*\\*${label}\\*\\*[：:]\\s*(.+)$`, "m");
    const m = content.match(regex);
    return m ? m[1].trim() : "";
  };

  const scriptureRef = extractMeta("經文範圍");
  const goldenVerseRef = extractMeta("核心金句");
  const summary = extractMeta("本週綜覽") || extractMeta("信息大意");

  let prayerPsalm = undefined;
  const rawPsalm = extractMeta("禱讀詩篇");
  if (rawPsalm) {
    const psalmMatch = rawPsalm.match(/\*\*([^*]+)\*\*\s*[｜|]\s*(.+)$/);
    if (psalmMatch) {
      const ref = psalmMatch[1].trim();
      const theme = psalmMatch[2].trim();
      const cachedText = bibleCache[ref] ? bibleCache[ref].replace(/\\n/g, "\n") : "";
      if (!cachedText) {
        errors.missingVerses.push({ weekId, ref: `${ref}（主日預備禱讀詩篇）` });
      }
      prayerPsalm = {
        reference: ref,
        theme,
        ...(cachedText ? { text: cachedText } : {}),
        bibliaUrl: getBibliaUrl(ref),
      };
    }
  }

  const goldenVerseText =
    goldenVerseRef && bibleCache[goldenVerseRef]
      ? bibleCache[goldenVerseRef].replace(/\\n/g, "\n")
      : undefined;
  const goldenVerseBibliaUrl = goldenVerseRef ? getBibliaUrl(goldenVerseRef) : undefined;

  // Optional ## [MAP] section parsing (interactive 6-day chapter flow diagram)
  let chapterMap = undefined;
  let contentWithoutMap = content;
  const mapMatch = content.match(/(?:^|\n)##\s+\[MAP\][^\n]*\n([\s\S]*?)(?=\n---[ \t]*(?:\n|$)|\n##\s+\[CHAPTER\]|$)/);
  if (mapMatch) {
    const mapLines = mapMatch[1]
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.startsWith("*") || l.startsWith("-"));
    const nodes = [];
    for (const line of mapLines) {
      const cleaned = line.replace(/^[-*]\s*/, "");
      const cols = cleaned.split("|").map((c) => c.trim());
      if (cols.length >= 5) {
        const dayId = cols[0].replace(/\*\*/g, "").trim();
        const dayLabel = cols[1];
        const scripture = cols[2];
        const nodeTitle = cols[3];
        const note = cols[4];
        let phase = "全章脈絡";
        let isPivot = false;
        for (const extra of cols.slice(5)) {
          if (extra.startsWith("phase:")) {
            phase = extra.slice("phase:".length).trim();
          } else if (extra === "pivot:true") {
            isPivot = true;
          }
        }
        nodes.push({
          dayId,
          dayLabel,
          scripture,
          title: nodeTitle,
          note,
          phase,
          ...(isPivot ? { isPivot: true } : {}),
        });
      }
    }
    if (nodes.length > 0) {
      chapterMap = nodes;
    }
    contentWithoutMap = content.replace(mapMatch[0], "");
  }

  // Split by ## [CHAPTER]
  const rawParts = contentWithoutMap.split(/^##\s+\[CHAPTER\]\s+/m).slice(1);
  const chapters = [];

  rawParts.forEach((part, idx) => {
    const lines = part.split("\n");
    const chapterTitle = (lines[0] || `第 ${idx + 1} 段`).trim();
    const body = lines
      .slice(1)
      .join("\n")
      .replace(/\n---\s*$/g, "")
      .trim();

    const pureChineseChars = countPureChineseChars(body);
    const estimatedReadingMinutes = Math.max(1, Math.round(pureChineseChars / AVG_READING_CHARS_PER_MIN));

    chapters.push({
      id: `ch-${idx + 1}`,
      index: idx + 1,
      title: chapterTitle,
      body,
      pureChineseChars,
      estimatedReadingMinutes,
    });
  });

  const fullTranscript = chapters.map((c) => `### ${c.title}\n\n${c.body}`).join("\n\n");
  const totalPureChineseChars = chapters.reduce((sum, c) => sum + c.pureChineseChars, 0);
  const estimatedReadingMinutes = Math.max(1, Math.round(totalPureChineseChars / AVG_READING_CHARS_PER_MIN));
  const estimatedReadingLabel =
    extractMeta("預估閱讀時長") || `約 ${estimatedReadingMinutes} 分鐘閱讀`;

  // Attribution & cleanliness checks
  for (const term of FORBIDDEN_SUNDAY_PREP_TERMS) {
    if (fullTranscript.includes(term)) {
      errors.forbiddenTerms.push({ weekId, term });
    }
  }
  const greekParenMatch = fullTranscript.match(/\(\*[a-zA-ZāēīōūĀĒĪŌŪ\s-]+\*\)/);
  if (greekParenMatch) {
    errors.forbiddenTerms.push({ weekId, term: `希臘文括號拼音 ${greekParenMatch[0]}` });
  }

  return {
    weekId,
    title,
    scriptureRef,
    goldenVerseRef,
    ...(goldenVerseText ? { goldenVerseText } : {}),
    ...(goldenVerseBibliaUrl ? { goldenVerseBibliaUrl } : {}),
    ...(prayerPsalm ? { prayerPsalm } : {}),
    estimatedReadingLabel,
    estimatedReadingMinutes,
    summary,
    ...(chapterMap ? { chapterMap } : {}),
    chapters,
    fullTranscript,
    totalPureChineseChars,
    publishedAt: weekId,
    isCurrent,
  };
}

export function syncSundayPrep(bibleCache, getBibliaUrl) {
  const dataDir = path.join(process.cwd(), "data");
  const outputDir = path.join(process.cwd(), "src", "data", "sunday-prep");
  fs.mkdirSync(outputDir, { recursive: true });

  const weekDirs = fs
    .readdirSync(dataDir)
    .filter((item) => {
      const fullPath = path.join(dataDir, item);
      return fs.statSync(fullPath).isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(item);
    })
    .sort();

  const prepWeeks = weekDirs.filter((weekId) =>
    fs.existsSync(path.join(dataDir, weekId, "sunday-prep.md"))
  );

  const latestWeekId = prepWeeks[prepWeeks.length - 1];
  const errors = { missingVerses: [], forbiddenTerms: [] };
  const synced = [];

  for (const weekId of prepWeeks) {
    const mdPath = path.join(dataDir, weekId, "sunday-prep.md");
    const content = fs.readFileSync(mdPath, "utf-8");
    const isCurrent = weekId === latestWeekId;
    const prepObj = parseSundayPrepMarkdown(content, weekId, isCurrent, bibleCache, getBibliaUrl, errors);

    const outTs = path.join(outputDir, `${weekId}.ts`);
    const varName = `sundayPrep_${weekId.replace(/-/g, "_")}`;
    fs.writeFileSync(
      outTs,
      `import { SundayPrep } from "@/types/sunday-prep";\n\nexport const ${varName}: SundayPrep = ${JSON.stringify(
        prepObj,
        null,
        2
      )};\n`,
      "utf-8"
    );

    const wcOk =
      prepObj.totalPureChineseChars >= SUNDAY_PREP_CJK_TARGET.min &&
      prepObj.totalPureChineseChars <= SUNDAY_PREP_CJK_TARGET.max;
    const wcFlag = wcOk ? "✓" : "⚠️";
    const mapCount = prepObj.chapterMap ? prepObj.chapterMap.length : 0;
    console.log(
      `${wcFlag} [SundayPrep] Generated ${outTs} (${prepObj.title}, ${prepObj.chapters.length} chapters, ${mapCount} map nodes, ${prepObj.totalPureChineseChars} 純中文字, 約 ${prepObj.estimatedReadingMinutes} 分鐘閱讀)`
    );
    synced.push({ weekId, varName });
  }

  if (errors.missingVerses.length > 0) {
    console.error("\n=======================================================");
    console.error("❌ [SundayPrep Bible Cache Verification Failed] 檢測到主日預備禱讀詩篇在 data/bible-cache.json 中缺失：");
    errors.missingVerses.forEach((m) => console.error(`  - [${m.weekId}] ${m.ref}`));
    console.error("=======================================================\n");
    process.exit(1);
  }

  if (errors.forbiddenTerms.length > 0) {
    console.error("\n=======================================================");
    console.error("❌ [SundayPrep Attribution Check Failed] 檢測到主日預備文稿出現禁用出處或學術縮寫／原文拼音：");
    errors.forbiddenTerms.forEach((m) => console.error(`  - [${m.weekId}] 「${m.term}」`));
    console.error("=======================================================\n");
    process.exit(1);
  }

  if (synced.length > 0) {
    console.log(`✓ [SundayPrep Verified] 已驗證 ${synced.length} 篇主日預備（詩篇快取與去出處化全數通過）！`);
  }

  // Generate src/lib/sunday-prep-service.ts
  const servicePath = path.join(process.cwd(), "src", "lib", "sunday-prep-service.ts");
  const imports = synced
    .map((s) => `import { ${s.varName} } from "@/data/sunday-prep/${s.weekId}";`)
    .join("\n");

  const serviceCode = `// Generated by scripts/sync-sunday-prep.mjs - DO NOT EDIT MANUALLY
import { SundayPrep } from "@/types/sunday-prep";
${imports ? `${imports}\n` : ""}
export const allSundayPreps: SundayPrep[] = [${synced.map((s) => s.varName).join(", ")}];

export function getAllSundayPrepsSorted(): SundayPrep[] {
  return [...allSundayPreps].sort((a, b) => b.weekId.localeCompare(a.weekId));
}

export function getCurrentSundayPrep(): SundayPrep | undefined {
  const current = allSundayPreps.find((s) => s.isCurrent);
  return current || allSundayPreps[allSundayPreps.length - 1];
}

export function getSundayPrepByWeekId(weekId: string): SundayPrep | undefined {
  return allSundayPreps.find((s) => s.weekId === weekId);
}

export function getAdjacentSundayPrep(weekId: string): {
  prev: SundayPrep | null;
  next: SundayPrep | null;
} {
  const asc = [...allSundayPreps].sort((a, b) => a.weekId.localeCompare(b.weekId));
  const idx = asc.findIndex((s) => s.weekId === weekId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? asc[idx - 1] : null,
    next: idx < asc.length - 1 ? asc[idx + 1] : null,
  };
}

export function getAllSundayPrepParams(): { weekId: string }[] {
  return allSundayPreps.map((s) => ({ weekId: s.weekId }));
}
`;

  fs.writeFileSync(servicePath, serviceCode, "utf-8");
  console.log(`✓ Updated sunday-prep-service.ts with ${synced.length} Sunday prep(s)`);
}
