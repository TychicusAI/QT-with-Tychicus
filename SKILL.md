---
name: tychicus-qt-generator
description: Generate complete weekly devotional materials for the QT-with-Tychicus project strictly following WORKFLOW.md. Use when the user requests generating weekly devotionals, academic study notes (study.md), illustration collections (illustrations.md), Psalm prayer libraries (prayers.md), topic plans (topics_*.md), youth/family/encore/mission/solace/exegesis devotionals (qt_for_youth.md, qt_for_family.md, qt_for_encore.md, qt_for_mission.md, qt_for_solace.md, qt_for_exegesis.md), or weekly Sunday Prep overviews (sunday-prep.md) in the QT-with-Tychicus repository.
allowed-tools: client default_api notebooklm
---
# Tychicus QT Generator

A specialized skill for executing the complete four-phase weekly devotional material generation workflow in the QT-with-Tychicus repository, strictly adhering to WORKFLOW.md and prompts/ templates.

## Target Directory

All operations must be performed within the repository root: `/Users/winston/Repo/QT-with-Tychicus`

## When to Use

Use this skill when the user asks to:

  - Generate weekly devotional materials for a specific week (e.g. YYYY-MM-DD).
  - Create academic study notes (`study.md`), illustration collections (`illustrations.md`), and Psalm prayer libraries (`prayers.md`).
  - Plan weekly topics for youth (`topics_for_youth.md`), family (`topics_for_family.md`), encore/50+ (`topics_for_encore.md`), mission (`topics_for_mission.md`), solace (`topics_for_solace.md`), or exegesis (`topics_for_exegesis.md`).
  - Write in-depth daily devotionals for youth (`qt_for_youth.md`), family (`qt_for_family.md`), encore/50+ (`qt_for_encore.md`), mission (`qt_for_mission.md`), solace (`qt_for_solace.md`), or exegesis (`qt_for_exegesis.md`).
  - Generate the weekly Sunday Prep overview (`sunday-prep.md`) summarizing the week's Mon–Sat passage for local church Sunday worship.
  - Run the full end-to-end devotional generation pipeline for QT-with-Tychicus.

## Workflow Parameters

The skill expects or extracts three key parameters from the user request:

1.  Target Date: `[YYYY-MM-DD]` (e.g. 2026-09-28)
2.  Scripture Range: `[Book Chapter:Verse-Chapter:Verse]` (e.g. 哥林多後書 4:1-4:15)
3.  Target Deliverables: Youth version (`qt_for_youth.md`), Family version (`qt_for_family.md`), Encore 50+ version (`qt_for_encore.md`), Mission version (`qt_for_mission.md`), Solace version (`qt_for_solace.md`), Exegesis version (`qt_for_exegesis.md`), Sunday Prep (`sunday-prep.md`, included by default for full weekly runs), or any combination.

If any parameter is missing, extract it from existing files under `data/` or ask the user.

## Four-Phase Execution Pipeline

### Phase 1: Groundwork (Three Foundations: Study Notes, Illustrations, and Psalm Prayers)

Never skip Phase 1. Groundwork must be established before planning topics or writing devotionals.

1.  Ensure target directory `data/<YYYY-MM-DD>/` exists.
2.  Read `prompts/study.txt` and query the corresponding book-specific exegesis NotebookLM notebook **「研經推基古：[書卷]」** (e.g., `研經推基古：羅馬書` `notebooks/79e21a83-9b85-4237-b472-7fcc22a0e01c`, `研經推基古：哥林多後書` `notebooks/ca9c010e-9c96-410c-bfbe-95762c047dce`, etc.; optionally co-query `神學推基古` `notebooks/9f0f227e-e040-4fa9-b7b2-6b873b167972` via `notebooklm:retrieve_relevant_chunks`).
3.  Generate academic exegesis notes covering all five core modules of the Textual Micro-Exegesis Toolkit:
      - Module 0: Pericope delimitation and boundary markers
      - Module 1: The 6 Micro-Exegesis Tools (lexical/semantic domains & multi-version table, syntactical/verbal aspect & connectives, literary topology/chiasmus, rhetorical pragmatics, deictic/pronominal shifts, canonical echoes)
      - Module 2: Genre-specific dynamic adaptation
      - Module 3: 1,800–2,000 word continuous theological prose synthesis
      - Module 4 & 5: Dual-level big ideas / redemptive ladder, verse-by-verse commentary synthesis, crux interpretum, scholarly debates (with English scholar names), and refutations
4.  Write to `data/<YYYY-MM-DD>/study.md`. If generation hits token limits, append continuously until all modules are fully completed.
5.  If target deliverables include Youth, Family, Encore, Mission, or Solace tracks, read `prompts/illustrations.txt` and extract a **Tri-Track Illustration Collection** for each daily pericope segment:
      - **Track A (`例證 A：通用生活／歷史／人文`)**: Query **「喻道推基古」** (`notebooks/69625716-c3ce-455a-8054-208fd88db91e`) as primary source (with book's **「研經推基古：[書卷]」** as fallback) for general life analogies, world literature, historical/biographical anecdotes, and pastoral metaphors, with Youth, Family, and Encore application angles.
      - **Track B (`例證 B：宣教／跨文化歷史與國度見證`)**: Query **「喻道推基古」** (`notebooks/69625716-c3ce-455a-8054-208fd88db91e`) as primary source (with **「研經推基古：[書卷]」** as fallback) for cross-cultural missionary accounts, church history & martyrdoms, redemptive analogies, and broader *Missio Dei* / cross-boundary witness stories, with Frontline Worker, Everyday Missional Disciple, and optional cross-track angles.
      - **Track C (`例證 C：微光／苦難神學與病榻安慰`)**: Query **「微光推基古」** (`notebooks/01edb97b-a4f9-485f-bcd9-b23bc44c2b89`, housing Carson, Keller, Vroegop, Kapic, Tripp, Ash, Elisabeth Elliot) as primary source (with **「喻道推基古」** and **「研經推基古：[書卷]」** as fallback) for theology of the cross & lament insights, embodied hope / physical suffering reflections, pastoral trauma insights, and authentic suffering testimonies, with Medical/Physical Pain, Dark Night/Lament, and Caregiver application angles.
    Write to `data/<YYYY-MM-DD>/illustrations.md` (skip if only generating `qt_for_exegesis.md`).
6.  **Psalm Prayer Library (`prayers.md`, Shared by All 6 Tracks)**: Read `prompts/prayers.txt` and query **「禱告推基古」** (`notebooks/eb751b0e-b37f-41e5-93f6-9a70783258f6`, housing Bonhoeffer, Keller, Brueggemann, Peterson, Wenham, Billings, and *Endless Grace*; optional secondary backup `研經推基古：詩篇` `notebooks/b8232274-3396-4d23-b972-1837511617ba`) to pair each day's passage (Mon–Sat) with a non-repeating Psalm (New Punctuation CUV), Brueggemann 3-state coordinate, Bonhoeffer/Keller Christological pivot, prayer imagery, and 6-track transposition hints. Write to `data/<YYYY-MM-DD>/prayers.md`.

### Phase 2: Topics Planning

1.  Read `prompts/topics_for_youth.txt`, `prompts/topics_for_family.txt`, `prompts/topics_for_encore.txt`, `prompts/topics_for_mission.txt`, and/or `prompts/topics_for_solace.txt`.
2.  Strictly base topic design on `study.md` and `illustrations.md` (Youth/Family/Encore primarily aligned with Track A `例證 A`; Mission primarily aligned with Track B `例證 B`; Solace primarily aligned with Track C `例證 C`).
3.  Plan the overall weekly theme, introductory guidance, and Monday-to-Saturday daily breakdown (scripture division, daily theme, and core thesis).
      - For **Mission (`topics_for_mission.md`)**, weave the **Dual-Track Missional Progression** across Monday to Saturday (interleaving frontline cross-cultural realities with everyday missional discipleship: Mon calibrating to *Missio Dei*, Tue crossing everyday local/cross-cultural borders, Wed frontline "jars of clay" vulnerability, Thu guarding the baggage via intercession & support, Fri incarnational translation & dying to cultural superiority, Sat eschatological hope & global worship).
      - For **Solace (`topics_for_solace.md`)**, weave a compassionate **Six-Day Lament & Solace Progression** across Monday to Saturday (organically covering physical pain/medical strain, emotional/spiritual dark nights, prolonged waiting/unanswered prayer, at least one day supporting exhausted family caregivers, Christ's nail-scarred presence in fragile jars of clay, and bodily resurrection / new creation hope).
4.  Write to `data/<YYYY-MM-DD>/topics_for_youth.md`, `data/<YYYY-MM-DD>/topics_for_family.md`, `data/<YYYY-MM-DD>/topics_for_encore.md`, `data/<YYYY-MM-DD>/topics_for_mission.md`, and/or `data/<YYYY-MM-DD>/topics_for_solace.md`.

### Phase 3: Day-by-Day Deep Dive (Mon-Sat)

Never batch all six days together in a single prompt or step. Write day by day (Monday to Saturday) to maintain maximum literary depth, theological rigor, and psychological insight.

For each target deliverable (Youth / Family / Encore / Mission / Solace / Exegesis):

1.  Initialize file header in `data/<YYYY-MM-DD>/qt_*.md` with `# 每日靈修：青年篇（YYYY-MM-DD）` / `# 每日靈修：家庭篇（YYYY-MM-DD）` / `# 每日靈修：樂齡篇（YYYY-MM-DD）` / `# 每日靈修：宣教篇（YYYY-MM-DD）` / `# 每日靈修：微光篇（YYYY-MM-DD）` / `# 每日釋經深研（YYYY-MM-DD）`, followed by the three standard metadata bullets (`* **【經文範圍】**`, `* **【總主題】**`, `* **【簡述】**`).
2.  For each day from Monday to Saturday, write the daily devotional adhering strictly to `prompts/qt_for_youth.txt`, `prompts/qt_for_family.txt`, `prompts/qt_for_encore.txt`, `prompts/qt_for_mission.txt`, `prompts/qt_for_solace.txt`, and `prompts/qt_for_exegesis.txt`:
      - **Scripture**: Chinese Union Version (CUV) text.
      - **Theme**: Derived from `topics_*.md`.
      - **Six-Track Persona & Pastoral/Exegetical Focus**:
          - **Youth (`youth`)**: Sensitive, incisive mentor addressing social persona anxiety, career competition, authority pressure, cancel culture, and productivity idolatry.
          - **Family (`family`)**: Warm, empathetic family pastor addressing dinner-table silence, broken promises, control vs. grace boundaries, cold wars, and cross-generational reconciliation.
          - **Encore (`encore`, 50+)**: Warm, seasoned spiritual companion (never patronizing or preachy) addressing physical decline ("jars of clay"), empty-nest letting go (from helm-holder to prayer watchman), career handoff (from Do to Be), caregiving for aging parents & bereavement, and reconciling past regrets into a glorious second-half Encore.
          - **Mission (`mission`, 雙軌整合「使命人生篇」)**: Seasoned, empathetic kingdom fellow traveler with field depth and historical vision (like Tychicus, Luke, or Barnabas—never using guilt-driven mobilization or triumphalist slogans). Integrates frontline cross-cultural workers and everyday missional believers across 5 core pain points.
          - **Solace (`solace`, 微光篇)**: Gentle, unhurried bedside companion grounded in the Theology of the Cross and Biblical Lament (never offering cheap prosperity-gospel fixes, guilt-tripping, or high-pressure action demands). Addresses 5 core suffering realities: (1) physical pain & medical strain, (2) emotional/spiritual dark nights, (3) prolonged waiting & unanswered prayers, (4) invisible caregiver exhaustion, and (5) profound loss anchored in embodied resurrection hope.
          - **Exegesis (`exegesis`, 釋經版高可讀性微觀釋經深研)**: 100% grounded in `study.md` (zero illustrations, zero modern anecdotes). Structured into **4 organic movements headed by `#### 一、...` to `#### 四、...` subheadings** across **12–15 concise paragraphs** (120–180 chars per paragraph, 20–38 chars per sentence). Strictly enforce **Insight/Tension First, Grammar as Evidence** (forbid formulaic meta-openings), **Parenthetical Discipline** (max 15 chars in parentheses; only 1–3 word Greek terms, English scholar names, or brief verse refs; move all longer explanations into standalone Chinese sentences), **Focused Scholarly Attribution** (cite at most 1–2 representative scholars per point, never 3–4 name-lists), and **Natural Convergence in Movement 4** (no redundant trailing 3-bullet summary at the end of the message).
          - **Exegetical Discourse Responsive Card Charts Specification (釋經響應式結構圖解規範)**:
              - When pericope features significant structural topology (e.g. Chiastic pivot center, dual theological contrasts & semantic bifurcation, complex syntactic flow, or epistolary route), plan an accompanying discourse structural diagram.
              - **Markdown Placeholder Architecture (Strictly Forbid Inline Multi-Line Raw SVG/HTML)**: In markdown (`qt_for_exegesis.md`), strictly forbid pasting raw multi-line SVG or HTML XML. Always use a clean HTML comment placeholder: `<!-- CHART:<chart-id> -->` (e.g. `<!-- CHART:two-sorrows -->`), placed right after Movement 1 and before the `#### 二、...` subheading.
              - **Native React HTML + Tailwind Grid/Flex Component (No Fixed-Coordinate SVG Text Boxes)**: Implement the chart under `src/components/charts/<ChartName>.tsx` as a responsive HTML + Tailwind CSS (`grid` / `flex` / `rounded-2xl` / `border`) structured card component with `lucide-react` directional arrows (`ArrowRight`, `ArrowDown`, `ArrowLeftRight`, `RefreshCw`) and full Dark Mode (`dark:`) styling. Strictly avoid hand-coded fixed-coordinate `<svg><rect><text>` boxes so CJK + Greek text wraps naturally and never overflows on desktop or mobile.
      - **Opening Diversity & Anti-Formula Policy (開篇多樣性與反模式化規範)**:
          - Strictly forbid beginning every devotional with formulaic societal/stage/mission generalizations (e.g., "在當代/現代社會中，青年/家庭往往面臨...", "步入人生下半場/隨著年歲漸長，我們往往面臨...", "在當今全球化/大使命的時代，我們往往面臨...", "還有數以十億的未得之民...", "當我們面臨病痛與苦難時，往往會感到...").
          - Strictly forbid transitional cliches (e.g., "正是在這種...中，使徒保羅在...為我們帶來了...") and overused clichés (e.g., 演算法/內耗 for youth; 餐桌沉默/刺蝟心態 for family; 夕陽無限好/白髮蒼蒼/含飴弄孫/老驥伏櫪/風燭殘年 for encore; 認領群體/突破營壘/福音收割/宣教動員/大使命口號 for mission; 吃得苦中苦/神給你這個病是要考驗你/只要信心夠大就必得醫治/一切都會過去的/雨過就會天晴 for solace).
          - Rotate across distinct opening paradigms across the 6 days:
              - Paradigm A [Paradoxical Hook / 語言與神學悖論]: Open with shocking, counter-intuitive scripture terms or theological conflicts (e.g., why the sovereign God entrusts the gospel of glory to fragile, tongue-tied earthen vessels).
              - Paradigm B [Story/Image-First / 喻道畫面先行]: Begin immediately with a vivid scene, church/mission history anecdote, or metaphor from `illustrations.md`.
              - Paradigm C [Micro-moment / 微觀心靈切片]: Capture a quiet, intimate, highly concrete sensory moment in daily life (e.g., late-night subway for youth; living room light left on for family; 5 AM dawn light, one fewer set of chopsticks, or reading glasses for encore; unfamiliar spice scents or dawn call-to-prayer in a foreign city, unpacking an overweight suitcase before departure, catching the eye of a hijabi migrant caregiver on the MRT, or reading a missionary prayer letter at a quiet kitchen table for mission; 2 AM IV drip rhythm in a hospital ward, a cool hospital wristband, medication packet instructions, waiting-room display numbers, or the first breath facing morning pain for solace).
              - Paradigm D [Historical Immersion / 歷史現場還原]: Anchor opening in 1st-century Roman/Greek historical settings, paved imperial roads, ports, workshops, sounds, scents, or physical environments.
              - Paradigm E [Direct Provocation / 直球反思提問]: Launch with a penetrating, honest question that cuts through defenses, comfort-zone attachments, or hidden cultural superiority.
      - **Message & Sentence Rhythm (文風與句式節奏規範：意斷氣連，短句穿透，篇幅錨定)**:
          - 1,800 to 2,200 words of pure literary/exegetical prose. No numbered lists (1. 2. 3.), no bullet points.
          - Single sentence golden length: 20–35 characters (20–38 for Exegesis). Strictly avoid convoluted compound sentences over 45–48 characters.
          - Punctuation temperance: Max 1–2 commas per sentence. Decisively end thoughts and transitions with periods ("。"), refusing cascading commas.
          - Transform long compound clauses into crisp, declarative short sentences.
          - Coherence without dilution ("意斷氣連"): Maintain tight inner theological logic, redemptive-historical development, and dialectical tension between sentences; never degrade into disjointed slogans.
          - Paragraph breathing & count anchor: Keep natural paragraphs to 120–180 characters (approx. 4–6 concise sentences). Strictly enforce 12–15 natural paragraphs per message to fulfill the ~2,000-word depth requirement. Never compress devotionals into 4–8 giant paragraphs.
      - **Exegesis**: 100% grounded in `study.md`. Adhere strictly to the "Chinese first, Greek in parentheses" policy. Always cite the CUV term first in quotation marks followed by the transliterated Greek term in parentheses (e.g. 「良心」（*syneidēsis*）). Greek terms must NEVER serve as the grammatical subject or object of a Chinese sentence. Strip all parentheses and the prose must remain 100% fluent. First mention of modern scholars includes English name in parentheses.
      - **Scripture Citation in Narrative**: In narrative text, strictly write out full scripture references with Chinese measure words and Arabic numerals (e.g., "哥林多後書 4 章 17 節", "4 章 1 節", "第 16 節"). For continuous verses, strictly use "至" (e.g., "4 章 16 至 18 節"). Strictly forbid colon notations (like "4:16") or Chinese numerals (like "四章十七節") in narrative prose. Parenthetical citations at sentence end may keep concise abbreviations (e.g., "(徒 18:3)").
      - **Illustrations (Tri-Track Routing & Source Anonymization)**: 100% grounded in `illustrations.md`. For **Youth, Family, and Encore**, primarily draw from **Track A (`例證 A：通用生活／歷史／人文`)**. For **Mission**, primarily draw from **Track B (`例證 B：宣教／跨文化歷史與國度見證`)**. For **Solace**, primarily draw from **Track C (`例證 C：微光／苦難神學與病榻安慰`)** (all pastoral tracks may organically cross-borrow when fitting). **Strictly omit source attributions for `《喻道推基古》` materials**: NEVER cite illustration compilation titles (e.g., `《最佳講道例證集》`, `《1001 個觸動人心的例證》`, `Best Sermon Illustrations`) or illustration-book compilers/storytellers (including `東尼·伊文斯 / Tony Evans`, `東尼·盧埃林 / Tony Llewellyn`) in devotional prose; weave the scene, metaphor, or historical event directly into the narrative.
      - **Suggested Prayer (Praying Through the Psalms)**: Grounded 100% in `prayers.md`. Begin with the metadata line `* **禱讀詩篇**：**詩篇 <章:節>**｜<12–24字禱告焦點>` (parsed & stripped by `sync-markdown.mjs` into `day.prayerPsalm` for the expandable UI learning card while keeping `suggestedPrayer` clean for TTS), followed by 250–300 words in first person weaving 1–2 lines/images from the paired Psalm into track-specific tone. **Zero author/book attribution leakage**: NEVER mention 《禱告推基古》 authors (Bonhoeffer, Brueggemann, Peterson, Keller, Wenham, Billings, etc.) or book titles inside prayer text (enforced by `npm run sync`).
      - **Extended Study**: Exactly 3 cross-testament scriptures formatted as `* **書卷 章:節**｜說明...` with 4-5 sentences explaining the redemptive theological connection (for Mission, highlight Old Testament covenant promises to the nations, prophetic vision, and Acts/Epistles cross-cultural breakthroughs; for Solace, highlight Psalms of lament, Job, Jesus' healing/suffering touch, and resurrection/new-creation bodily redemption).
      - **Reflection Question / Rest & Surrender Guide**: 1 probing, non-judgmental open question tailored to the target group (for Solace, formatted under `### 【安息交託引導】`—and ensure `sync-markdown.mjs` matches `【(?:默想問題|安息交託引導)】`—as a zero-pressure, guilt-free invitation to rest and surrender one burden into Christ's hands without demanding action items).
3.  Append each completed day cleanly to `data/<YYYY-MM-DD>/qt_*.md`.
4.  **Weekly Sunday Prep (`sunday-prep.md`)**: After completing Mon–Sat devotionals (or when specifically requested), read `prompts/sunday-prep.txt` and synthesize `study.md`, `prayers.md`, and `illustrations.md` into `data/<YYYY-MM-DD>/sunday-prep.md`. Strictly enforce:
      - Header metadata (`週次`, `經文範圍`, `核心金句`, `禱讀詩篇`, `預估閱讀時長`, `本週綜覽`), 6-node `## [MAP] 全章脈絡圖` (with theological peak marked `| pivot:true`), and 5 `## [CHAPTER]` pure-prose sections totaling **2,000–2,600 pure Chinese characters**.
      - Warm Church-First companion tone: weave 1–2 concise real testimonies from `illustrations.md` in Chapter 3, weave the paired Psalm in Chapter 5 while explicitly praying for today's local church Sunday worship, pulpit pastors/preachers, and congregation unity, ending with「阿們」(strictly NO priestly benediction).
      - Zero Greek/Hebrew parenthetical transliterations (`(*...*)`), zero commentary abbreviations (`BECNT`/`NIGTC`/etc.), zero Markdown tables or bullet lists inside chapters, and zero `《喻道推基古》`/`《禱告推基古》` author or book-title attribution.
5.  Bible Cache Maintenance: Ensure all extended study scripture references, all paired `禱讀詩篇` references, AND the `sunday-prep.md` `核心金句` and `禱讀詩篇` references are populated in `data/bible-cache.json` with full CUV text. Never use literal double-backslash `\\n` strings; use standard newline characters.

### Phase 4: Database Sync, Verification, and Deployment Handoff

1.  Verify word counts for all daily messages (must reach 1,800–2,200 words across 12–15 paragraphs) and `sunday-prep.md` (2,000–2,600 pure CJK characters across 5 chapters, 6 `[MAP]` nodes).
2.  Execute sync script in project root: Run command: `npm run sync` Confirm that all extended study, `禱讀詩篇`, and Sunday Prep golden verse scriptures exist in `data/bible-cache.json` (100% coverage required by sync script) and TypeScript database files under `src/data/weeks/` and `src/data/sunday-prep/` (plus `src/lib/sunday-prep-service.ts`) are successfully regenerated.
3.  Execute type check: Run command: `npx tsc --noEmit` Verify 0 type compilation errors.
4.  Report completion to user with daily word count stats, Sunday Prep verification stats, and clickable markdown links to created files.
5.  Deployment & IndexNow Reminder: Whenever providing website update or deployment commands (`npm run build`, `git add .`, `git commit`, `git push origin main`), ALWAYS remind the user to run `npm run indexnow` after Vercel finishes deploying (or `npm run indexnow -- --qa <slug>` when publishing QA articles, and `npm run indexnow -- --all` on initial launch) to notify Bing and IndexNow-compatible search engines.

## Critical Rules and Gotchas

  - Repository Locking: Always operate within `/Users/winston/Repo/QT-with-Tychicus`.
  - Three Foundations First: `study.md`, `illustrations.md` (Tri-Track A/B/C, for pastoral 5 tracks), and `prayers.md` (Psalm Prayer Library from `禱告推基古`, shared by all 6 tracks) must be completed before writing devotionals.
  - No Batch Compression: Strictly generate devotionals day by day.
  - Sunday Prep Included in Full Weekly Runs: Always generate `data/<YYYY-MM-DD>/sunday-prep.md` per `prompts/sunday-prep.txt` (2,000–2,600 pure CJK chars, 6 `[MAP]` nodes, 5 `[CHAPTER]` sections, Church-First tone, zero Greek parentheticals/commentary abbreviations/forbidden attributions) and ensure its `核心金句` and `禱讀詩篇` exist in `data/bible-cache.json`.
  - Opening Diversity: Ensure all 6 days exhibit diverse, non-repetitive literary openings.
  - Sentence Rhythm & Paragraph Count Anchor: Strictly maintain 20–38 chars per sentence (max 48 chars), 1–2 commas max, and 120–180 chars per paragraph across 12–15 paragraphs per day (~2,000 words). Forbid convoluted Western translationese and cascading commas; write with crisp, piercing declarative cadence while preserving rigorous theological depth and life applications.
  - In-line Scripture Formats: Always write "4 章 16 至 18 節", never "4:16" or "四章十六節" in message body.
  - No Illustration or Prayer Source Attribution (`《喻道推基古》` & `《禱告推基古》` 去出處化): Never mention illustration compilation titles/compilers in `【信息】`, and NEVER mention `《禱告推基古》` authors (Bonhoeffer, Brueggemann, Peterson, Keller, Wenham, Billings, etc.) or book titles in `【建議禱告】` or `sunday-prep.md` (both enforced automatically by `npm run sync`).
  - No Literal Backslash-N: Never insert literal `\\n` characters in markdown or JSON files.
  - Bible Cache Required: Every extended study reference, every `禱讀詩篇` reference, and every `sunday-prep.md` `核心金句` / `禱讀詩篇` reference must exist in `data/bible-cache.json` or `npm run sync` will abort with exit code 1.
  - Exegetical Discourse Charts (3 Golden Rules):
      1. Single Placeholder: Exactly one `<!-- CHART:<chart-id> -->` per day, never duplicate.
      2. HTML + Tailwind Grid/Flex Cards (No Fixed SVG Text Boxes): Build all cards, borders, badges, and CJK + Greek text using responsive HTML/Tailwind (`grid`/`flex`/`break-words`) with `lucide-react` arrows so text wraps naturally and never overflows.
      3. No Raw Markdown Asterisks in JSX Text: Use `<span className="italic">...</span>` or `<em>...</em>` for Greek italics and full `dark:` classes for dark mode.
  - Post-Deployment IndexNow Notification: Whenever giving website update or deployment commands, always include running `npm run indexnow` (or `npm run indexnow -- --qa <slug>` for 阿咕信箱 updates) after Vercel finishes deploying so Bing and IndexNow-compatible search engines index the newly published URLs promptly.
