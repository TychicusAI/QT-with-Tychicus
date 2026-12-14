# 每週經課靈修與釋經生成工作流（Workflow Specification）

本專案旨在將每週教會經課與 NotebookLM 研經資料庫，高品質轉化為針對六個不同生命階段、苦難安慰、使命視角與解經深度的族群軌道——**「青年版 Youth」**、**「家庭版 Family（父母與青少年）」**、**「樂齡版 Encore（50 歲以上熟齡與樂齡）」**、**「宣教版 Mission（雙軌整合使命人生篇）」**、**「微光版 Solace（病痛與苦難中的安慰同行）」**與**「釋經版 Exegesis（純文字微觀釋經深研）」**——的六日（週一至週六）靈修與釋經材料。

> **核心準則：以 `prompts/` 為唯一真理來源（SSOT），以 `study.md`、`illustrations.md` 與 `prayers.md` 為三基石**  
> 所有提示詞設計、內容細節、字數規範、釋經架構與排版要求，皆由 `prompts/` 目錄下的模板檔案直接定義與主導。本工作流文件專注於定義執行架構、環境配置、目錄映射、六軌版本牧養與釋經定位及階段任務推進流程。**工作流強制實施「三基石先行」與「逐日深耕」**：在規劃主題與撰寫每日專文前，必須先以 `prompts/study.txt` 產生學術研經筆記 `study.md`、以 `prompts/prayers.txt` 產生六軌共用之詩篇禱告庫 `prayers.md`（若目標包含牧養五軌，並以 `prompts/illustrations.txt` 產生「三軌分流喻道素材庫」`illustrations.md`）；而在撰寫每日信息時，**一律採行「一天一指令、逐日深耕打磨」**，徹底杜絕批量產出造成的細節稀釋與品質退化。

---

## 1. 核心原則與預設設定（Default Policy）

1. **檔案覆蓋策略：預設「重新生成並覆蓋」（Overwrite = true）**：
   * 當目標日期目錄或檔案已存在時，工作流預設**直接重新生成並覆蓋現有檔案**。
   * 確保每次執行都能取得最新、最完整的內容，無需手動刪除舊檔。

2. **核心解經、喻道與禱告基石：預設「三基石先行」（Three Foundations First Policy）**：
   * 在進行任何群體主題規劃或每日寫作之前，**必須優先執行 `prompts/study.txt` 生成 `study.md` 與 `prompts/prayers.txt` 生成 `prayers.md`**；若目標包含牧養五軌（青年、家庭、樂齡、宣教、微光），則同步執行 `prompts/illustrations.txt` 生成 `illustrations.md`（若僅單獨生成「釋經版 `qt_for_exegesis.md`」，則無需生成或讀取 `illustrations.md`）。
   * `study.md` 採用權威的**「文本微觀解經工具箱（Textual Micro-Exegesis Toolkit）」五大模組架構**（模組零：經文邊界論證；模組一：六大微觀工具實戰剖析；模組二：文體動態對焦；模組三：1,800–2,000 字純散文體微觀解經綜合重構；模組四：雙層核心主旨與救贖神學階梯；模組五：逐節深度釋經、難解經文剖析、學者爭鳴與文獻駁斥），嚴格僅依賴「**研經推基古：[書卷]**」（及必要時協同「**神學推基古**」）之註釋書文獻。
   * `illustrations.md` 採用**「三軌分流喻道架構（Tri-Track Illustration Architecture）」**，優先從獨立的「**喻道推基古**」與「**微光推基古**」筆記本（並以「**研經推基古：[書卷]**」註釋書內嵌比喻為備援），按每日經文小段同步萃取例證 A（通用）、例證 B（宣教）與例證 C（微光）三類素材。
   * `prayers.md` 為六軌共用之**「每日詩篇禱告素材庫」**，嚴格檢索獨立的「**禱告推基古**」（`notebooks/eb751b0e-b37f-41e5-93f6-9a70783258f6`，收錄 Bonhoeffer, Keller, Brueggemann, Peterson, Wenham, Billings 與 *Endless Grace* 等 8 部詩篇禱告經典），為每日經文配對一段不重複的「禱讀詩篇」（新標點和合本）、布魯格曼三態座標（定向／失向／新定向）、基督論禱告樞紐與六軌轉調指引，讓讀者在每日【建議禱告】中真正學會以詩篇向神禱告。
   * **完整性保障與中斷續寫機制（Continuation & Append Protocol）**：
     * 由於學術研經追求高規格的深度與逐節詳解，若單次輸出達到長度上限而中斷，模型會在最後一句提示「內容未完，可輸入『繼續』以產出剩餘部分」，使用者輸入「繼續」後將無縫追加寫入至完整收尾。
   * **後續所有主題進程規劃與每日專文撰寫，皆必須以 `study.md`、`prayers.md`（及牧養五軌所用的 `illustrations.md`）為共同的唯一事實來源**，實現完全本地化、零矛盾的資料依託，徹底杜絕外求與幻覺。

3. **執行模式：唯一採行「逐日深耕模式」（Day-by-Day Deep-Dive Mode，一天一指令）**：
   * **徹底廢除「一次生成全週 6 天」的批次指令**：單次輸出高達 1.2 萬字以上會導致模型注意力預算稀釋、句型模式化、故事被草草略述以及釋經與靈性深度扁平化。
   * **落實一天一指令**：每天集中模型 100% 的推理與修辭算力，深耕約 2,000 字具文學呼吸感的深度散文或高密度微觀釋經論述、希臘原文語義場與動詞體貌拆解，以及真摯的第一人稱禱告詞。
   * **單一檔案無縫追加**：每日信息直接依序寫入/追加至本機的 `qt_*.md` 檔案中，使用者無需手動建立多個檔案再費力複製合併，兼顧「極致精緻」與「操作流暢」。

4. **延伸研讀經文快取全覆蓋規範（Bible Cache Full Coverage Policy）**：
   * 所有在每日專文【延伸研讀】中引用的經文章節，必須同步收錄於 `data/bible-cache.json` 中（包含完整新標點和合本經文字句與節數標註）。
   * 前台閱讀器採用點擊展開經文設計，若快取中無此經文，讀者展開時會顯示「未收錄本處經文文字」。
   * **硬性中斷保護**：在執行 `npm run sync` 時，系統會自動嚴格校驗全站所有延伸研讀經文的快取覆蓋率；若檢測到任何未收錄之經文，同步腳本將**強制拋錯並中斷退出（Exit Code 1）**，徹底阻斷缺失經文發布到前台，嚴防此項疏漏。
   * **排版格式防呆（No Literal \n Rule）**：經文文字與 Markdown 文件中所有換行必須為標準真實換行字元（`\n`），嚴禁帶有字面雙反斜線轉義字元（`\\n`），杜絕前台展開卡片或研經文件渲染出 raw `\n` 字樣。同步腳本與前台閱讀器已全面配置自動清洗過濾層。

5. **釋經版響應式結構圖解與高可讀性排版規範（Exegetical Discourse Charts & Readability Policy）**：
   * **四大樂章小標題導航與短句呼吸（Four Movements & Readable Cadence）**：
     * 釋經版每篇信息採用**四個 `####` 樂章小標題**（如 `#### 一、...` 至 `#### 四、...`）引導結構推進，全文切分為 **12～15 個精煉自然段**（每段 120～180 字，單句黃金長度 20～38 字），徹底消除 500 字巨型段落與長難句。
     * **括號瘦身與張力先行**：括號內嚴禁塞入超過 3 個單詞的希臘文長句或長篇背景解釋（長解釋一律化為獨立正文短句）；行文採「經文懸念與神學張力先行 ➔ 原文語法作破案證據」節奏，每次僅聚焦 1～2 位最具代表性之學者洞見，並在第四樂章末段自然完成「文本原意 ➔ 十架救贖樞紐 ➔ 當代門徒呼召」的收束（不再於文末重複列出三點命題清單）。
   * **視覺拓撲錨點**：當經文具備顯著篇章結構（交叉對稱樞紐 Chiasmus / Pivot Center、二元神學對決與語意分流如「依神憂愁 vs 世俗憂愁」、複雜文法論證鏈 Syntactic Flow 或宣教行旅時間軸）時，於該日釋經專文中配置專屬結構圖解。
   * **佔位符架構（Markdown Placeholder Architecture，嚴禁內嵌原始多行 SVG/HTML）**：
     1. 在 Markdown 檔案（`qt_for_exegesis.md`）中，**嚴格禁止直接貼入多行原始 SVG 或 HTML**。一律使用標準 HTML 註解佔位符：`<!-- CHART:<chart-id> -->`（例如 `<!-- CHART:two-sorrows -->`），統一置於**第一樂章結束後、第二樂章 `#### 二、...` 標題之前**，作為開篇即見的視覺導航錨點。
     2. **單一佔位符防重鐵律**：每篇專文**嚴格僅能包含 1 個圖解佔位符**，嚴禁重複連續插入，避免前台重複渲染雙重圖表。
   * **純 React 響應式 HTML + Tailwind 卡片元件實作三大鐵律**：圖表一律於 `src/components/charts/<ChartName>.tsx` 實作為響應式 HTML + Tailwind CSS Grid/Flex 結構卡片元件，配備：
     1. **全面禁止固定座標 SVG `<rect>` + `<text>` 畫文字色框**：所有卡片、標題列、交叉層級與中希雙語文字一律使用 HTML `<div>` + Tailwind `grid` / `flex` / `break-words` 自然換行並自動撐開高度，搭配 `lucide-react` 方向箭頭（桌機橫向顯示右箭頭、手機縱向自動折疊並顯示下箭頭），從根本上杜絕文字溢框與手機端橫向捲動。
     2. **JSX 語義斜體鐵律（嚴禁星號）**：JSX 文字節點中**絕對禁止出現 Markdown 星號 `*`**，希臘文音譯斜體一律使用 `<span className="italic">...</span>` 或 `<em>...</em>` 呈現。
     3. **完整深色模式與容器掛載**：完整配置 `dark:` 深色模式配色，並於 `DevotionalReader.tsx` 透過 `ResponsiveChartWrapper` 自動掛載（同時支援全螢幕燈箱縮放與複製樣式表之開新分頁檢視）。

---

## 2. Spark 環境配置與前置準備（Setup in Spark）

在 Gemini Spark 中執行此工作流，請確認以下兩項設定：

1. **已連結本機資料夾（Connected Folders）**：
   * 請確認 Spark 的 Connected Folders 已加入本專案根目錄：`/Users/winston/Repo/QT-with-Tychicus`。
   * 這允許 Spark 直接讀取 `prompts/` 中的指令模板，並自動將產出檔案寫入 `data/`。

2. **掛載與檢索 NotebookLM 筆記本（NotebookLM Modular Architecture）**：
   * 專案採用**「研經、喻道、苦難牧養與詩篇禱告分離」**的模組化知識庫架構：
     * **書卷專屬研經庫**：「**研經推基古：[書卷]**」（如「研經推基古：羅馬書」`notebooks/79e21a83-9b85-4237-b472-7fcc22a0e01c`、「研經推基古：哥林多後書」`notebooks/ca9c010e-9c96-410c-bfbe-95762c047dce` 等），收錄純粹的高階學術註釋書，供生成 `study.md` 使用（亦可協同檢索「**神學推基古**」`notebooks/9f0f227e-e040-4fa9-b7b2-6b873b167972`）。
     * **跨卷通用喻道庫**：「**喻道推基古**」（`notebooks/69625716-c3ce-455a-8054-208fd88db91e`），收錄全聖經通用的講道例證、宣教歷史與基督徒傳記文獻，供生成 `illustrations.md` 軌道 A 與軌道 B 第一優先檢索（並以當卷「研經推基古：[書卷]」內嵌例證為備援）。
     * **苦難牧養專屬庫**：「**微光推基古**」（`notebooks/01edb97b-a4f9-485f-bcd9-b23bc44c2b89`），收錄苦難神學、聖經哀歌、身體神學與受苦見證經典文獻（Carson, Keller, Vroegop, Kapic, Tripp, Ash, Elisabeth Elliot），供生成 `illustrations.md` 軌道 C 第一優先檢索（並以「喻道推基古」與當卷「研經推基古：[書卷]」為備援）。
     * **詩篇禱告專屬庫**：「**禱告推基古**」（`notebooks/eb751b0e-b37f-41e5-93f6-9a70783258f6`），收錄 Bonhoeffer, Keller, Brueggemann, Peterson, Wenham, Billings 與 *Endless Grace* 等 8 部詩篇禱告經典，供生成六軌共用之 `prayers.md` 使用（必要時輔以「研經推基古：詩篇」`notebooks/b8232274-3396-4d23-b972-1837511617ba` 核對脈絡）。
   * 在 Spark 輸入框旁點選附件「+」掛載對應筆記本，或由 Agent 直接透過 `notebooklm` 工具依階段定向檢索對應筆記本。

---

## 3. 是否需要建立新工作？（Task Management Strategy）

### **強烈建議：每一週（或每個新進程）建立一個「新工作」（New Chat / Task）**

雖然在同一個對話中可以繼續進行下一週，但採用**「一週一工作」**是最佳實踐，原因如下：
1. **防止上下文過度膨脹（Context Window Bloat）**：
   * 每一週工作流包含學術研經筆記、喻道素材庫、主題進程及逐日深耕生成的完整專文，總字數達 2 萬至 6 萬字以上。若數週疊加在同一個對話中，龐大的歷史紀錄會消耗大量上下文，可能導致生成速度變慢或格式精確度下降。
2. **乾淨的解經與喻道資料庫分離對應**：
   * 藉由將通用例證與苦難牧養文獻分別獨立至「喻道推基古」與「微光推基古」，各卷「研經推基古：[書卷]」保持 100% 純粹的學術註釋文獻。當進度切換至不同書卷（如從《哥林多後書》換到《羅馬書》），在新工作中直接對應當卷「研經推基古」、通用的「喻道推基古」與苦難牧養專屬的「微光推基古」，能確保學術釋經不被通俗故事稀釋，且無需跨卷重複上傳喻道與牧養文獻。
3. **專案管理清晰**：
   * 每個工作專注於單一週次的產出與檢驗，若需要針對該週細節微調（如重新潤飾某天的禱告或信息），紀錄單純且易於追溯。

---

## 4. 目錄與 Prompt 映射關係（I/O Mapping）

所有生成輸入皆以 `prompts/` 內檔案為準，產出成果皆存儲於 `data/<YYYY-MM-DD>/`：

| 階段 | 族群版本 | Prompt 來源模板（SSOT） | 輸出目標檔案 | 產出說明 |
| :--- | :--- | :--- | :--- | :--- |
| **第 1 階段：學術研經** | 全體共用 | `prompts/study.txt` | `data/<YYYY-MM-DD>/study.md` | 檢索「研經推基古：[書卷]」，採用「文本微觀解經工具箱」五大模組產出之深度學術研經筆記（邊界論證、六大微觀工具、文體對焦、2,000字綜合重構、救贖階梯與逐節釋經爭鳴） |
| **第 1 階段：喻道素材** | 牧養五軌共用 | `prompts/illustrations.txt` | `data/<YYYY-MM-DD>/illustrations.md` | 優先從「喻道推基古」與「微光推基古」（及備援自「研經推基古：[書卷]」）依**三軌分流架構**萃取每日例證 A、B、C（若僅生成釋經版則跳過此項） |
| **第 1 階段：詩篇禱告** | 全體六軌共用 | `prompts/prayers.txt` | `data/<YYYY-MM-DD>/prayers.md` | 檢索「禱告推基古」（`notebooks/eb751b0e-b37f-41e5-93f6-9a70783258f6`）為每日經文配對不重複之「禱讀詩篇」、布魯格曼三態座標、基督論禱告樞紐與六軌轉調指引 |
| **第 2 階段：主題規劃** | 釋經版 (`exegesis`) | `prompts/topics_for_exegesis.txt` | `data/<YYYY-MM-DD>/topics_for_exegesis.md` | 嚴格參考 `study.md`（去案例化），擬定微觀釋經深研總主題、導讀與週一至週六釋經命題規劃 |
| **第 2 階段：主題規劃** | 青年篇 (`youth`) | `prompts/topics_for_youth.txt` | `data/<YYYY-MM-DD>/topics_for_youth.md` | 嚴格參考 `study.md` 與 `illustrations.md`（主力對應例證 A），擬定青年總主題、導讀與週一至週六進程規劃 |
| **第 2 階段：主題規劃** | 家庭篇 (`family`) | `prompts/topics_for_family.txt` | `data/<YYYY-MM-DD>/topics_for_family.md` | 嚴格參考 `study.md` 與 `illustrations.md`（主力對應例證 A），擬定家庭總主題、導讀與週一至週六進程規劃 |
| **第 2 階段：主題規劃** | 樂齡篇 (`encore`) | `prompts/topics_for_encore.txt` | `data/<YYYY-MM-DD>/topics_for_encore.md` | 嚴格參考 `study.md` 與 `illustrations.md`（主力對應例證 A），擬定樂齡總主題、導讀與週一至週六進程規劃 |
| **第 2 階段：主題規劃** | 宣教篇 (`mission`) | `prompts/topics_for_mission.txt` | `data/<YYYY-MM-DD>/topics_for_mission.md` | 嚴格參考 `study.md` 與 `illustrations.md`（主力對應例證 B），依雙軌整合節奏擬定宣教總主題、導讀與週一至週六進程規劃 |
| **第 2 階段：主題規劃** | 微光篇 (`solace`) | `prompts/topics_for_solace.txt` | `data/<YYYY-MM-DD>/topics_for_solace.md` | 嚴格參考 `study.md` 與 `illustrations.md`（主力對應例證 C），擬定病痛與苦難同行總主題、導讀與週一至週六進程規劃 |
| **第 3 階段：逐日深耕** | 釋經版 (`exegesis`) | `prompts/qt_for_exegesis.txt` | `data/<YYYY-MM-DD>/qt_for_exegesis.md` | 唯一依據 `study.md`（嚴禁外部例證），**逐日下達指令無縫追加寫入**週一至週六四大樂章（含 `####` 小標題導航、12–15 短段與短句節奏）微觀釋經深研 |
| **第 3 階段：逐日深耕** | 青年篇 (`youth`) | `prompts/qt_for_youth.txt` | `data/<YYYY-MM-DD>/qt_for_youth.md` | 依據 `study.md`（釋經）與 `illustrations.md`（優先調用例證 A，可跨軌借用），**逐日下達指令無縫追加寫入**週一至週六完整信息 |
| **第 3 階段：逐日深耕** | 家庭篇 (`family`) | `prompts/qt_for_family.txt` | `data/<YYYY-MM-DD>/qt_for_family.md` | 依據 `study.md`（釋經）與 `illustrations.md`（優先調用例證 A，可跨軌借用），**逐日下達指令無縫追加寫入**週一至週六完整信息 |
| **第 3 階段：逐日深耕** | 樂齡篇 (`encore`) | `prompts/qt_for_encore.txt` | `data/<YYYY-MM-DD>/qt_for_encore.md` | 依據 `study.md`（釋經）與 `illustrations.md`（優先調用例證 A，可跨軌借用），**逐日下達指令無縫追加寫入**週一至週六完整信息 |
| **第 3 階段：逐日深耕** | 宣教篇 (`mission`) | `prompts/qt_for_mission.txt` | `data/<YYYY-MM-DD>/qt_for_mission.md` | 依據 `study.md`（釋經）與 `illustrations.md`（優先調用例證 B，可跨軌借用），**逐日下達指令無縫追加寫入**週一至週六完整信息 |
| **第 3 階段：逐日深耕** | 微光篇 (`solace`) | `prompts/qt_for_solace.txt` | `data/<YYYY-MM-DD>/qt_for_solace.md` | 依據 `study.md`（釋經）與 `illustrations.md`（優先調用例證 C，可跨軌借用），**逐日下達指令無縫追加寫入**週一至週六完整信息 |
| **第 3 階段：主日預備** | 全體共用 | `prompts/sunday-prep.txt` | `data/<YYYY-MM-DD>/sunday-prep.md` | 整合 `study.md`、`prayers.md` 與 `illustrations.md`，撰寫約 2,000–2,600 純中文字之全週經文地圖 `[MAP]` 與五大 `[CHAPTER]` 主日赴會收心導讀與詩篇禱告 |
| **第 3 階段：經文快取** | 全體共用 | 每日專文之【延伸研讀】、禱讀詩篇與主日預備核心金句 | `data/bible-cache.json` | 延伸研讀、禱讀詩篇與主日預備核心金句之完整和合本內文快取，確保前台點擊展開能即時檢視經文 |

### 4.1 六軌版本牧養與釋經定位總覽（Six-Track Persona & Style Matrix）

以下記錄六個版本的受眾定位、核心焦點與文風設定，作為日後動態調整各版 Prompt 模板之基準：

| 設定維度 | 青年版 Youth (`youth`) | 家庭版 Family (`family`) | 樂齡版 Encore (`encore`) | 宣教版 Mission (`mission`) | 微光版 Solace (`solace`) | 釋經版 Exegesis (`exegesis`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **目標受眾** | 升學、初入職場、面臨生涯未知與信仰拉扯的當代青年 | 面對家庭教養、溝通張力與同行成長的父母與青少年 | 步入 50 歲以上人生下半場（含 50–65 歲熟齡轉折與 65+ 退休樂齡）的基督徒 | 雙軌整合「使命人生」讀者群（跨文化前線工人／差傳同工，與本地日常職場鄰舍中的使命門徒） | 正在經歷肉身病痛、醫療煎熬、心靈暗夜、漫長等待或陪伴照顧重擔的弟兄姊妹 | 牧者、傳道人、神學生、查經帶領者與渴慕深研聖經原文肌理的成熟門徒 |
| **Markdown 標頭** | `# 每日靈修：青年篇（YYYY-MM-DD）` | `# 每日靈修：家庭篇（YYYY-MM-DD）` | `# 每日靈修：樂齡篇（YYYY-MM-DD）` | `# 每日靈修：宣教篇（YYYY-MM-DD）` | `# 每日靈修：微光篇（YYYY-MM-DD）` | `# 每日釋經深研（YYYY-MM-DD）` |
| **作者人設與語氣** | 敏銳、熱血、直球破除虛假人設的屬靈導師 | 溫柔、同理兩代張力、引導換位思考的家庭牧者 | 溫厚、沉靜、同走過半生風雨的屬靈同行摯友（嚴禁哄長輩或晚輩說教口吻） | 兼具田野滄桑、救贖歷史厚度與溫柔同理的國度同行旅伴（嚴禁道德綁架與空泛凱旋口號） | 守在病榻旁先安靜同哭再輕聲開口的屬靈同伴（嚴禁成功神學檢討與急於說教） | 融合德英美嚴謹文法歷史解經傳統與斯托得／卡森般清晰穿透力的解經學者與導師 |
| **文風與節奏氣質** | 如擊石出火，節奏明快、穿透力強 | 如餐桌夜談，溫暖平實、具對話感 | 如陳年醇酒與晨間微光，洗鍊從容、飽含歲月餘韻與安慰力道 | 如使徒行旅書簡，深邃洗鍊、兼具救贖歷史縱深與異鄉人間煙火氣 | 如暗夜床邊的微光與輕聲嘆息，節奏平緩溫厚、字字接住軟弱 | 如偵探破案與交響樂章，四樂章 `####` 小標題導航 × 12–15 短段 × 短句穿透（去案例化、括號極簡、張力先行） |
| **核心焦點／五大痛點** | 1. 社群人設防衛與冒牌者症候群<br>2. 計畫變折的猜忌與生涯焦慮<br>3. 職場權力壓迫與績效偶像<br>4. 群體冷暴力與取消文化<br>5. 盲目追求產能效率而失去安息 | 1. 餐桌防衛與兩代沉默<br>2. 承諾落空的信任裂痕<br>3. 以愛為名的掌控與轄管界線<br>4. 犯錯後的冷戰與翻舊帳<br>5. 追求外在成敗而忽略家人呼求 | 1. 外體漸衰與面對有限的從容<br>2. 空巢期的放手與成年親子界線<br>3. 職場交棒與自我價值重尋（從 Do 轉向 Be）<br>4. 照顧年邁雙親負荷與面對生離死別<br>5. 半生回顧和解與安可使命（Encore） | 1. 前線跨文化瓦器軟弱與孤寂<br>2. 日常安舒區慣性與對跨文化鄰舍冷漠<br>3. 放下文化優越感與道成肉身轉譯<br>4. 後方「看守器具者」代禱與管家職分<br>5. 個人破碎與 Missio Dei 及萬族敬拜連結 | 1. 肉身病痛、手術化療與醫療煎熬<br>2. 心靈暗夜、憂鬱失眠與靈裡枯乾<br>3. 漫長等待與「還要多久」的掙扎<br>4. 陪伴照顧者的透支與隱形愧疚<br>5. 重大失落與身體得贖的終末盼望 | 1. 篇章座標與同心圓／交叉拓撲結構<br>2. 詞族語意域、多譯本張力與語意安全防線<br>3. 句法骨架、動詞體貌與標記性詞序前置<br>4. 修辭風暴、人稱變焦與自義防線拆解<br>5. 正典互文迴響與十架救贖神學高峰 |
| **建議禱告** | 「主啊，我……」聚焦突破懼怕與委身呼召 | 「天父，我們……」聚焦全家關係修復與彼此饒恕 | 「主啊，走過這許多年日，我……」聚焦數算恩典、交託兒女雙親與迎向永恆 | 「萬國的主，我……」聚焦拆毀文化優越感、托住前線工人、與神同工 | 「主啊／親愛的主耶穌，在身體軟弱與暗夜之中，我……」融入哀歌四步與閉眼短句呼求 | 「全能的父神／至聖的主，我們……」聚焦緊扣當日經文神學核心之認罪、敬拜與降服 |
| **默想問題／安息交託引導** | 檢視自我動機、恐懼與偶像 | 適合父母與孩子餐桌敞開對話 | 適合個人晨間靜思、與老伴散步對談或熟齡團契分享 | 適合宣教代禱小組或跨文化團契分享，檢視跨越邊界行動 | **安息交託引導**：不帶行動壓力與自責，引導病中或低谷肢體停留在主的一句應許裡 | 錨定微觀文本線索 ➔ 推敲神學意圖 ➔ 省察講台教學或個人事奉盲點 |

---

## 5. 標準操作流程（Day-by-Day Deep-Dive SOP）

工作流全面採行「**研經奠基、定立骨架、逐日打磨、同步驗證**」的四階段推進流程：

```
步驟 1：建立新工作 (New Task in Spark)
   │
步驟 2：確認 Connected Folders 包含 QT-with-Tychicus，並確認對應 NotebookLM（「研經推基古：[書卷]」、「喻道推基古」、「微光推基古」與「禱告推基古」）
   │
步驟 3【第 1 階段：三基石奠基】：發送指令生成 study.md、illustrations.md 與 prayers.md
   │   ├─ 3a. Spark 讀取 prompts/study.txt，檢索「研經推基古：[書卷]」依五大模組在 data/<YYYY-MM-DD>/ 寫入 study.md
   │   │     └─ [若遇長度上限中斷]：末句提示「內容未完，可輸入『繼續』以產出剩餘部分」
   │   │           └─ 使用者輸入「繼續」 ──> Spark 續寫並無縫追加（Append）寫入 study.md，直至五大模組完整收尾
   │   ├─ 3b. [若目標包含牧養五軌] Spark 讀取 prompts/illustrations.txt，優先檢索「喻道推基古」與「微光推基古」（並以「研經推基古：[書卷]」為備援）萃取三軌喻道素材寫入 data/<YYYY-MM-DD>/illustrations.md
   │   └─ 3c. Spark 讀取 prompts/prayers.txt，檢索「禱告推基古」生成六日共用詩篇禱告素材庫寫入 data/<YYYY-MM-DD>/prayers.md
   │
步驟 4【第 2 階段：主題骨架】：發送指令生成「主題進程規劃」
   │   └─ Spark 讀取 prompts/topics_*.txt 並嚴格參考完整之 study.md (+ illustrations.md)，在 data/<YYYY-MM-DD>/ 覆蓋寫入 topics_for_exegesis.md、topics_for_youth.md、topics_for_family.md、topics_for_encore.md、topics_for_mission.md 或 topics_for_solace.md
   │
步驟 5【第 3 階段：逐日深耕（一天一指令，打磨最極致品質）】：
   │   ├─ 5a. 初始化全週檔案骨架（寫入頂部標籤與總主題導讀）
   │   ├─ 5b. 週一深耕：發送週一指令 ──> Spark 調用 prompts/qt_*.txt 撰寫約 2,000 字散文，寫入 qt_*.md
   │   ├─ 5c. 週二深耕：發送週二指令 ──> Spark 撰寫週二信息，無縫追加（Append）至 qt_*.md
   │   ├─ 5d. 週三深耕：發送週三指令 ──> Spark 撰寫週三信息，無縫追加至 qt_*.md
   │   ├─ 5e. 週四深耕：發送週四指令 ──> Spark 撰寫週四信息，無縫追加至 qt_*.md
   │   ├─ 5f. 週五深耕：發送週五指令 ──> Spark 撰寫週五信息，無縫追加至 qt_*.md
   │   ├─ 5g. 週六深耕：發送週六指令 ──> Spark 撰寫週六信息，無縫追加至 qt_*.md
   │   └─ 5h. 主日預備全週綜覽（Sunday Prep）：讀取 prompts/sunday-prep.txt，整合 study.md、prayers.md 與本週脈絡，撰寫 2,000–2,600 字全章回顧與主日收心禱告，寫入 data/<YYYY-MM-DD>/sunday-prep.md
   │
步驟 6【第 4 階段：同步與檢驗】：確認 data/bible-cache.json 補全（含延伸研讀、禱讀詩篇與主日預備核心金句），執行 npm run sync 與 npx tsc --noEmit
       └─ 自動校驗經文快取覆蓋率（100% 覆蓋方可通過）、解析六軌每日靈修與主日預備 Markdown、生成前台 TypeScript 資料庫（含 src/data/sunday-prep/）並通過型別編譯檢驗
   │
步驟 7【第 6 階段：部署上線與搜尋引擎通知】：執行 npm run build 並 git push origin main 觸發 Vercel 部署
       └─ 等待 Vercel 部署完成後，執行 npm run indexnow（若為新增阿咕信箱則執行 npm run indexnow -- --qa <slug>）主動通知 Bing 即時收錄
```

### ⚡ 一鍵觸發專屬技能（Recommended Shortcut）
專案已配置 Gemini Spark 專屬技能 **`tychicus-qt-generator`**，只要輸入以下指令即可全自動執行四階段工作流：
```text
@tychicus-qt-generator 請為我生成 [YYYY-MM-DD]（[書卷 章:節–章:節]）的釋經版、青年篇、家庭篇、樂齡篇、宣教篇與微光篇全套材料。
```
> **提示**：亦可單獨指定生成特定軌道，例如：`@tychicus-qt-generator 產生 2026-10-26（哥林多後書 7:1-7:16）的微光篇內容`。

---

## 6. 工作流內部執行流水線（Pipeline Details）

### 第 1 階段：生成學術研經筆記與三軌喻道素材庫（Foundational Knowledge Base）
1. **目錄初始化**：
   * 依據輸入日期確認或建立目錄：`data/<YYYY-MM-DD>/`。預設採覆蓋寫入（`Overwrite: true`）。
2. **1a. 學術研經筆記（Academic Micro-Exegesis Study Notes）**：
   * Spark 讀取 `prompts/study.txt` 生成 `data/<YYYY-MM-DD>/study.md`。
   * 嚴格且完全僅依賴「**研經推基古：[書卷]**」（及必要時協同「**神學推基古**」）筆記本中的註釋書文獻，中文經文參考「新標點和合本」（CUV）並於表格對照 RCUV、NCV、ESV/NASB。
   * 完整呈現「文本微觀解經工具箱」五大核心模組：
     * **模組零：經文邊界論證（Pericope Delimitation）**：前向邊界、內在遠距鉤連復歸、後向邊界與大段落收結。
     * **模組一：六大微觀工具實戰剖析（The 6 Micro-Exegesis Tools）**：（1）字詞、詞族與語意域分析（嚴格執行語意安全防線）及多譯本對照表；（2）句法骨架、動詞體貌（Verbal Aspect）與邏輯連接詞鏈；（3）文學結構與論證拓撲圖（標定結構核心 Pivot）；（4）修辭論辯、語用情境與張力；（5）指示語與人稱／視角變焦；（6）正典迴響、盟約意象與互文驗證。
     * **模組二：文體動態對焦（Genre-Specific Dynamic Adaptation）**。
     * **模組三：微觀解經綜合重構（Textual Synthesis & Discourse Flow）**：1,800–2,000 字一氣呵成的純散文體高密度神學論述（嚴禁條列式清單）。
     * **模組四：雙層核心主旨與救贖神學階梯（Dual-Level Big Ideas & Redemptive Ladder）**：文本解經命題、正典救贖神學樞紐、講道／教學命題。
     * **模組五：逐節深度釋經、難解經文剖析、學者爭鳴與文獻駁斥（Verse-by-Verse Commentary Synthesis, Crux Interpretum & Scholarly Debates）**。
3. **1b. 三軌分流喻道素材庫（Tri-Track Illustrations Knowledge Base）**：
   * 若目標包含青年、家庭、樂齡、宣教或微光篇，Spark 讀取 `prompts/illustrations.txt`，優先檢索獨立的「**喻道推基古**」（`notebooks/69625716-c3ce-455a-8054-208fd88db91e`）與「**微光推基古**」（`notebooks/01edb97b-a4f9-485f-bcd9-b23bc44c2b89`），並以「**研經推基古：[書卷]**」中註釋書內嵌之歷史軼事、教父比喻或文學引述作為備援，按每日經文小段同步產出**「例證 A」**、**「例證 B」**與**「例證 C」**三類素材，生成 `data/<YYYY-MM-DD>/illustrations.md`（若僅生成釋經版 `qt_for_exegesis.md` 則跳過此步驟）。
4. **1c. 每日詩篇禱告素材庫（Psalm Prayer Library，六軌共用）**：
   * Spark 讀取 `prompts/prayers.txt`，嚴格檢索「**禱告推基古**」（`notebooks/eb751b0e-b37f-41e5-93f6-9a70783258f6`），為週一至週六每日經文配對不重複之「禱讀詩篇」（新標點和合本）、布魯格曼靈命三態座標、基督論禱告樞紐、詩篇詞彙意象庫與六軌轉調指引，生成 `data/<YYYY-MM-DD>/prayers.md`。

### 第 2 階段：生成每週主題規劃（Topics Planning）
1. Spark 直接讀取對應模板執行生成：
   * 釋經版：讀取 `prompts/topics_for_exegesis.txt` 輸出 `data/<YYYY-MM-DD>/topics_for_exegesis.md`
   * 青年篇：讀取 `prompts/topics_for_youth.txt` 輸出 `data/<YYYY-MM-DD>/topics_for_youth.md`
   * 家庭篇：讀取 `prompts/topics_for_family.txt` 輸出 `data/<YYYY-MM-DD>/topics_for_family.md`
   * 樂齡篇：讀取 `prompts/topics_for_encore.txt` 輸出 `data/<YYYY-MM-DD>/topics_for_encore.md`
   * 宣教篇：讀取 `prompts/topics_for_mission.txt` 輸出 `data/<YYYY-MM-DD>/topics_for_mission.md`
   * 微光篇：讀取 `prompts/topics_for_solace.txt` 輸出 `data/<YYYY-MM-DD>/topics_for_solace.md`

### 第 3 階段：逐日深耕材料生成（Day-by-Day Deep-Dive Generation）
1. **資料源規範**：
   * **釋經版（`qt_for_exegesis.md`）**：100% 唯一取材自 `study.md`，徹底去案例化（嚴禁任何外部生活故事或通俗比喻），以**四個 `####` 樂章小標題**推進 12–15 個精煉短段（每段 120–180 字、短句穿透、括號極簡化、張力先行），並在第四樂章末段自然完成「文本原意 ➔ 十架救贖樞紐 ➔ 當代門徒呼召」的收束（不再於文末附三點條列）。若遇顯著篇章結構或二元神學對決，於第一樂章結束後、第二樂章標題前插入 `<!-- CHART:<chart-id> -->` 佔位符，並於 `src/components/charts/` 實作對應之純 React SVG 向量圖解元件。
   * **牧養五軌（`qt_for_youth.md`, `qt_for_family.md`, `qt_for_encore.md`, `qt_for_mission.md`, `qt_for_solace.md`）**：釋經骨架 100% 取材自 `study.md`，敘事例證 100% 取材自 `illustrations.md`——其中**青年、家庭、樂齡三軌優先調用「例證 A（通用生活／歷史／人文）」**，**宣教軌優先調用「例證 B（宣教／跨文化歷史與國度見證）」**，**微光軌優先調用「例證 C（微光／苦難神學與病榻安慰）」**（各軌契合時亦可跨軌借用）。
2. **檔案初始化與標頭結構**：
   * 先行在 `qt_*.md` 頂部寫入週次元資料（供前台同步腳本自動解析）：
     * 青年篇：`# 每日靈修：青年篇（YYYY-MM-DD）`
     * 家庭篇：`# 每日靈修：家庭篇（YYYY-MM-DD）`
     * 樂齡篇：`# 每日靈修：樂齡篇（YYYY-MM-DD）`
     * 宣教篇：`# 每日靈修：宣教篇（YYYY-MM-DD）`
     * 微光篇：`# 每日靈修：微光篇（YYYY-MM-DD）`
     * 釋經版：`# 每日釋經深研（YYYY-MM-DD）`
3. **排版與專有名詞四大規範（六軌強制執行）**：
   1. **非聖經耳熟能詳之現代學者/文豪/宣教先驅/苦難神學作家/教父人名**：首次出現時必須在中文譯名後括弧附上英文原名，如「哈夫曼（Scott Hafemann）」、「哈里斯（Murray Harris）」、「葛斯理（George Guthrie）」、「凱利·卡皮克（Kelly M. Kapic）」、「馬克·弗羅戈普（Mark Vroegop）」、「金口若望（John Chrysostom）」。
   2. **原文與外語呈現規範（「中文為主體、原文退居括弧」原則，極重要）**：
      * **括號剝離原則**：正文為流暢優美的中文散文，希臘原文、希伯來文或拉丁外語絕對禁止直接充當中文句子的主詞、受詞或表語。整篇散文即使剝離所有括號內容，中文語意與行氣必須依然完全通順、完整無缺（TTS 語音生成亦會自動過濾括號內容純讀中文）。
   3. **正文經節引用規範**：【信息】正文散文行氣中提及經節時，一律嚴格寫全，使用阿拉伯數字搭配中文量詞（例如「哥林多後書 7 章 1 節」、「7 章 8 至 10 節」），嚴格禁止在正文敘事主句中使用冒號簡寫（如「7:1」）或國字大寫（如「七章一節」）。句尾括號輔助出處則保留緊湊簡短縮寫即可（例如「（結 36:25–27）」）。
   4. **喻道與禱告去出處化規範（《喻道推基古》＆《禱告推基古》免標出處，極重要）**：凡取材自《喻道推基古》的故事與比喻進入【信息】正文時一律不標明合輯書名或編者姓名；同樣地，凡取材自《禱告推基古》的禱告素材進入【建議禱告】正文時**一律不得出現**作者姓名（潘霍華、布魯格曼、畢德生、凱勒、溫漢、比林斯等）或書名，且首行依規範標註 `* **禱讀詩篇**：**詩篇 XX:X-X**｜<禱告焦點>`（由 `npm run sync` 自動解析為前台可展開詩篇學習卡、檢核 `data/bible-cache.json` 覆蓋率並攔截違規出處字詞）。
4. **主日預備全週綜覽（`sunday-prep.md`，全體共用）**：
   * 完成週一至週六每日靈修後，Spark 讀取 `prompts/sunday-prep.txt`，綜合本週 `study.md`、`prayers.md` 與 `illustrations.md`（若存在），產出 `data/<YYYY-MM-DD>/sunday-prep.md`。
   * 嚴格遵守「**地方教會優先（Church-First）**」溫厚同行語氣，全文須包含標準頂部元資料（含核心金句與禱讀詩篇）、6 節點 `## [MAP] 全章脈絡圖`（標定神學高峰 `| pivot:true`）及 5 大 `## [CHAPTER]` 散文章節（合計 **2,000–2,600 純中文字**，五章末為地方教會主日崇拜與講台牧者代禱並以「阿們」收束，嚴禁祭司祝福語）。
   * 嚴禁希臘／希伯來文括號音譯（`(*...*)`）、註釋書縮寫（`BECNT`/`NIGTC` 等）、條列清單、Markdown 表格以及任何《喻道推基古》／《禱告推基古》作者或書名出處（由 `scripts/sync-sunday-prep.mjs` 於 `npm run sync` 自動嚴格攔截）。

### 第 4 階段：資料同步與編譯檢驗（Data Sync & Verification）
1. **經文快取全覆蓋檢查（Bible Cache Audit）**：
   * 檢查本週所有 `qt_for_*.md` 中【延伸研讀】引用的經文、每日 `禱讀詩篇`，以及 `sunday-prep.md` 之 `核心金句` 與 `禱讀詩篇`，確認每一處皆已將完整和合本經文寫入 `data/bible-cache.json`。
2. **執行同步與自動校驗**：
   ```bash
   npm run sync
   ```
   * 會同步執行 `sync-markdown.mjs` 與 `sync-sunday-prep.mjs`，自動產出 `src/data/weeks/`、`src/data/sunday-prep/<YYYY-MM-DD>.ts` 與 `src/lib/sunday-prep-service.ts`，並校驗字數區間、快取覆蓋率與去出處化規範。
3. **執行靜態型別檢驗與建置測試**：
   ```bash
   npx tsc --noEmit
   npm run build
   ```

### 第 5 階段：TTS 語音生成（Text-to-Speech Generation）

專案預設採用 **F5-TTS MLX 原生架構**（具備 58.4 萬詞繁體原生大辭典、繁體多音字專用詞庫校正與精準 G2P 控制，發音零差錯率，音質清澈穩定），亦整合支援 **CosyVoice 3.0 (`Fun-CosyVoice3-0.5B-2512` MLX 8-bit)** 作為實驗性語音引擎。全管線運用 Apple Silicon GPU 統一記憶體進行零樣本語音克隆，並自動執行文本清洗（小括號過濾、阿拉伯數字轉中文數字、未帶引號冒號轉逗號）：

> **重要原則：釋經版（Exegesis）暫不生成語音**  
> 釋經版定位為高密度、學術微觀解經與原文句法深度研讀材料，不適合語音聆聽，因此在預設全週生成語音時**不包含釋經版**（`npm run tts` 預設僅處理 `youth`, `family`, `encore`, `mission`, `solace` 五軌）。未來若有特殊需求，方可透過 `--version exegesis` 單獨指定生成。

#### 5.1 一鍵全自動語音克隆指令
```bash
# 預設採用 F5-TTS MLX 為最新一週進行增量生成（已存在的音檔自動略過）
npm run tts

# 僅為特定族群版本生成
npm run tts -- --version youth        # 青年版
npm run tts -- --version family       # 家庭版
npm run tts -- --version encore       # 樂齡版
npm run tts -- --version mission      # 宣教版
npm run tts -- --version solace       # 微光版
npm run tts -- --version exegesis     # 釋經版
```

#### 5.2 客製化專屬音色庫（`data/voices/`）
音色來源直接依賴 `data/voices/` 中的參考音訊與對應文字檔：
* `family_female.wav` + `family_female.txt`（青年版 `youth`、家庭版 `family` 與微光版 `solace` 預設參考聲音，約 5～10 秒；微光版亦可獨立配置溫柔舒緩之 `solace_female.wav`）
* `mission_male.wav` + `mission_male.txt`（樂齡版 `encore`、宣教版 `mission` 與釋經版 `exegesis` 參考聲音，約 5～10 秒）

#### 5.3 語音工程黃金標準與避坑備忘錄（TTS Engineering Standards & Gotchas）

1. **黃金聲學參數配方（Sample 4）**：
   * **最佳設定值**：`steps=32, cfg=1.2, speed=1.03`，音訊規格為 44.1 kHz / 192 kbps MP3。
2. **G2P 切詞與斷詞三重防護體系（Triple-Layer Segmentation Architecture）**：
   * 底層：Jieba 官方繁體大詞庫（`scripts/dict.txt.big`）。
   * 中層：`tw2s` 投影機制（在 `segment_text` 中）。
   * 頂層：聖經神學專用核心辭典（`DEVOTIONAL_LEXICON`）。
3. **音節邊界空格規範（不得移除音節間的空格，防吃字與發音形變）**。
4. **文本寫作與排版鐵律（外文退居括弧原則，確保 TTS 零外文發音事故）**。

---

### 第 6 階段：部署上線與搜尋引擎通知（Deployment & IndexNow Notification）

專案已內建動態 `src/app/sitemap.ts`（`/sitemap.xml`）、`src/app/robots.ts`（`/robots.txt`）與 Bing IndexNow 通知腳本（`scripts/submit-indexnow.mjs`，驗證金鑰檔位於 `public/a4e7c91f2b8d40639e5a1d7c3f8b20e4.txt`）。

> **部署指令固定提醒規範（Mandatory Post-Deploy Reminder）**：  
> 每當完成本週靈修、新增「阿咕信箱」問答，或使用者詢問「更新網站的指令」時，**必須固定附上部署完成後的 `npm run indexnow` 步驟**，確保新上線頁面能即時通知 Bing 與其他支援 IndexNow 的搜尋引擎。

1. **推送至 GitHub 觸發 Vercel 部署**：
   ```bash
   cd /Users/winston/Repo/QT-with-Tychicus
   npm run build
   git add .
   git commit -m "feat: publish <YYYY-MM-DD> devotionals"
   git push origin main
   ```
2. **等待 Vercel 部署完成（約 1 分鐘）後，執行 IndexNow 通知**：
   ```bash
   # 每週新靈修上線（預設送出最新週次六大軌道 36 頁 + 首頁 + /archive + /qa）
   npm run indexnow

   # 新增「阿咕信箱」回信上線（省略 <slug> 則自動送出最新一篇）
   npm run indexnow -- --qa <slug>

   # 補送特定週次
   npm run indexnow -- --week <YYYY-MM-DD>

   # 首次上線或全站大改版時使用（送出全站所有頁面）
   npm run indexnow -- --all

   # 僅預覽將提交的網址，不實際發送請求
   npm run indexnow -- --dry-run
   ```
