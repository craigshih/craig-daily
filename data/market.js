// 每日市場洞察：由 scripts/fetch_market.py 自動產生（每天台灣時間 08:30，中午、傍晚各再抓一次），請不要手動改
window.CD = window.CD || {};
window.CD.marketUpdated = "2027-01-02 15:00";
window.CD.marketGroups = [{"id": "tw", "name": "財經・台股美股"}, {"id": "strategy", "name": "商業與戰略"}, {"id": "tech", "name": "科技・新創・創投"}, {"id": "growth", "name": "行銷・產品・增長"}, {"id": "smb", "name": "創業與中小企業"}];
window.CD.marketSummary = {"text": "今日觀察到三大趨勢：宏觀經濟循環同步放緩，利率與流動性成為2027年關鍵變數；AI 深入企業營運與金融服務，從產品管理到預測市場皆出現新工具與風險；資本市場出現 SPAC 復甦與創新融資模式，特別是機器人與 AI 新創受青睞。", "watch": ["利率與流動性走向如何影響企業資金成本", "AI 生成內容與資料安全的法規風險", "SPAC 重新興起對新創估值與併購策略的衝擊"]};
window.CD.marketStatus = [{"source": "市場先生", "ok": false, "error": "HTTP Error 429: Too Many Requests"}, {"source": "MacroMicro 財經M平方", "ok": true, "count": 3}, {"source": "大叔美股筆記", "ok": true, "count": 3}, {"source": "Harvard Business Review", "ok": true, "count": 3}, {"source": "Business Insider", "ok": true, "count": 3}, {"source": "Fast Company", "ok": true, "count": 3}, {"source": "TechCrunch", "ok": true, "count": 3}, {"source": "The Verge", "ok": true, "count": 2}, {"source": "Wired", "ok": true, "count": 1}, {"source": "Springwise", "ok": false, "error": "HTTP Error 429: Too Many Requests"}, {"source": "Lenny's Newsletter", "ok": true, "count": 2}, {"source": "Brian Balfour（Reforge）", "ok": true, "count": 0}, {"source": "HubSpot Blog", "ok": true, "count": 2}, {"source": "Shopify Blog", "ok": true, "count": 2}, {"source": "Entrepreneur", "ok": true, "count": 3}, {"source": "Small Business Trends", "ok": true, "count": 2}];
window.CD.market = [
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【創辦人撰文】三大循環同步趨緩，2027 全年展望：利率與流動性成關鍵！",
    "link": "https://news.google.com/rss/articles/CBMi9AFBVV95cUxPOG9iTVdhQ2pNUTh2SVFaaGc4ek4yWmhjMHgtYWplMzNsN1FhV2c1MHhVZk5zU09IRjA0Snc1czJycF9BbFg3SjJZbWozTVdONm9ibUUydzFjYjZTMDgwZnlJb01tOXVqWThtS1AzNmlQX2IxNHhZMkd4VzU3bHd6ZmgtVVAtVDFkYXJkYTFZWkNoQldNUTNlbHF6YTVDTWpMX29PVllQU1haS2lkWFBnaEZCSVJtUDBKMktTMk9LRk1zMk5DNTh6UUgtc1lrc0dTZktfdHhwSGtCc3FUdjVjMWhHX05nS1pxckJNRk03aWdxRXBp?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "創辦人撰文：三大循環同步趨緩，2027 全年展望：利率與流動性成關鍵！",
    "takeaway": "宏觀循環同時放緩，利率與市場流動性將左右企業投資與資金配置，決策者需提前規劃資金成本與風險管理。"
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【上線 11 週年】財經 M 平方創辦人給大家的一封信",
    "link": "https://news.google.com/rss/articles/CBMilwFBVV95cUxNLVo2REo1S3NxcjhmZGx4by1qR3ZEUzA2Ni1mT2hYUHU4YzR6QnBPUUZ6ak9ZR1FtdVVnWDNKMm1tbjEtT2E2enVLRXpnaFQ5TzhpN3Q4bnY1X1ZzRF9fSWx0MkRDcjVXRWZJelVuMlJDQ3B6SXRoTmoyZXRlNXVBVHNXOXBEeEtiUnhJLXdmVFl0cWhJbGVz?oc=5",
    "date": "2026-12-29",
    "excerpt": "",
    "titleZh": "",
    "takeaway": ""
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【MM一週盤前】中美貿易休戰延長半年，本週關注聯準會會議紀要！",
    "link": "https://news.google.com/rss/articles/CBMi4wFBVV95cUxNSVZRZU5XY3NjQkM4SUtMSWZnM2h0S04yeG1OY2c4QXZNZkVMTmZRU3hEYnZmZ2ZyX192SWpBRXpJUnk3aU5MX2FsUmNvYzhhQlQ2aFVRV2pDVnQzbENGVzJMVDdCQjY4T0tKUU5KbUtUa1RUZVBZY1M4dG9GV0xIX0l1LW9VeGQ3c2Rwd2NabWV6U2pZVEFHT0JSVW5YSWNjVU5QTHFFWFpqSmRJc2pGOWwtdWVUNmgzLXZCcUNiaG4tZHl6TTlybmFObmFkVGs1bVVHMkVub2FXck1hVVJfWmZydw?oc=5",
    "date": "2026-12-27",
    "excerpt": "",
    "titleZh": "MM一週盤前：中美貿易休戰延長半年，本週關注聯準會會議紀要！",
    "takeaway": "中美貿易緩和降低供應鏈不確定性，聯準會紀要將揭示利率政策走向，影響跨境貿易與資金成本。"
  },
  {
    "source": "大叔美股筆記",
    "group": "tw",
    "title": "12 月 FOMC 紀要判讀",
    "link": "https://unclestocknotes.substack.com/p/12-fomc",
    "date": "2026-12-31",
    "excerpt": "鷹派紀要撞上聖誕行情：Fed 不替 AI 的下跌托底",
    "titleZh": "12 月 FOMC 紀要判讀 — 鷹派紀要撞上聖誕行情：Fed 不替 AI 的下跌托底",
    "takeaway": "鷹派紀要顯示美聯儲維持緊縮，AI 相關股價仍受市場波動挑戰，投資人須分散風險。"
  },
  {
    "source": "大叔美股筆記",
    "group": "tw",
    "title": "每日重點 261230 Substack 大叔留言重點",
    "link": "https://unclestocknotes.substack.com/p/261230-substack",
    "date": "2026-12-31",
    "excerpt": "內容皆為當日聊天紀錄，沒提到的股票只是沒提及",
    "titleZh": "",
    "takeaway": ""
  },
  {
    "source": "大叔美股筆記",
    "group": "tw",
    "title": "每日重點 261229 Substack 大叔留言重點",
    "link": "https://unclestocknotes.substack.com/p/261229-substack",
    "date": "2026-12-30",
    "excerpt": "內容皆為當日聊天紀錄，沒提到的股票只是沒提及",
    "titleZh": "",
    "takeaway": ""
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "7 Things to Stop Doing in 2027",
    "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9nNlp4WFFNdU1YWFhxcU1zZFZTTXVvRUt1bjlMR1ZNdzdBMnJtMThnaHBURTFpMXZLd1hrTzh2SmhQdzFzNHhFcTZUVmhBM1k0Ny1xQWtFTFFXSklyNTNScWRsN1E?oc=5",
    "date": "2027-01-01",
    "excerpt": "",
    "titleZh": "2027 年要停止的 7 件事",
    "takeaway": "企業應拋棄低效流程與過時技術，聚焦數位轉型與 AI 驅動的創新，以提升競爭力。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "The 10 Most Popular HBR Articles of December 2026",
    "link": "https://news.google.com/rss/articles/CBMifkFVX3lxTE1HX3hJQWhmSXM1dG9yTXMwSjZXOU1HblRVSHJuRVZnZ3d3WDVDNVp0YjNPelo0Y2hqNl9pb3YybFZ4OG9JVWt1MzJxdEgxd2hqT1ZWQ2EyZ3pyU3VFQjhpYlBveUFVdDljWjlhV2V1S2VkUjk5QVhaSWd3OS1ydw?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "2026年12月最受歡迎的10篇HBR文章",
    "takeaway": ""
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "A Year of “Life’s Work” Interviews",
    "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBiN1JDZWh1RnQyMXZ6WU00UWpHMDd5WmxhdTdkcVdSZl9DbE5DLVY4eE5YQmo3SVlfYklBYjF5MUhDV3Y3Y25wT3NHeFdROFg3Nk5RTERUN3NYMXgxcTFnNENKeUdRQQ?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "一年「人生工作」訪談回顧",
    "takeaway": ""
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "US and Israel carry out fresh strikes against Iranian commanders, missile sites, and air defenses",
    "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNVGxMTmNLQW5laFR0MFRKc3A5SkNuNG41VXVlWkFYX0lZZDY3Ti0zVG9HOUNtaVd1YXJVVzFQNXVyT0tkbmxUZnBEZDBIcm9EQ2tDQlVDQjFsdFVUZWtVaGI0WFlfaUxPMHNLamV0VDJQM0pHdENlelh5ZXJobUVGT3k5dkpIdElWNE9mdWlKdUVESUh0YTRGd0FDXzJ6U2xBUjl4a2JVUHM?oc=5",
    "date": "2027-01-02",
    "excerpt": "",
    "titleZh": "美國與以色列對伊朗指揮官、導彈據點與防空系統發動新一輪空襲",
    "takeaway": ""
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "One city will try a new way to catch wages up to housing costs",
    "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxQTlU5NHpzLXBYb3lER1BFRUw5MXN1X2t1U1RrMnlveHdZQXcxWEI1X3FRYWlTUTJXXy1adG1BNTV3SkhGQUloREN1b3RnMEhYR1BGZ2E3QXZOdE43VnlnS1IyekZJYk1DaGloV3pNblBMbnR6R3lrQVJhcUpkS2c3RUdBT0dpMVo3cEZKZGhEMkQwR1RoLTJzT1FRSmdyMmRh?oc=5",
    "date": "2027-01-02",
    "excerpt": "",
    "titleZh": "某城市嘗試新方式讓薪資跟得上房價",
    "takeaway": ""
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "American fast-food giant behind KFC moves to acquire one of West Africa’s largest restaurant chains",
    "link": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxQVzh4MTJXQU1kaU1lMV9uXzRlNGVZY3VjM1hUMDl3dFcwTzZVZjJ3QWs3aVowXzJhZmtVaXFSa1RIeE5ZOXFVYjBuRVJoU1haQTViRnJockpmdGc0ajBFRUNrdWxiVks1RkVtVzdzTG1PMWdJRzdpSnIyWG5SS0xIYlk4djlLa3ZVR2Q0amNZc21WWHdBNjFUY1lEQlpXQlYwMjg2bkRJaXFGZ3BySzZ0LTRBWTBJYzBndlplX1Z6ZWFXek9XcXNjUGFVbUc5QkpCbFFB?oc=5",
    "date": "2027-01-02",
    "excerpt": "",
    "titleZh": "美國速食巨頭KFC背後公司欲收購西非最大餐飲集團之一",
    "takeaway": ""
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "3 AI resolutions for 2027",
    "link": "https://www.fastcompany.com/91659130/3-ai-resolutions-for-2027",
    "date": "2027-01-02",
    "excerpt": "Every January, we make New Year’s resolutions to better ourselves. Exercise more. Spend less time in front of screens. Finally read that book. Call your mother more. For 2027, consider adding a few AI -related…",
    "titleZh": "2027 年的 3 個 AI 新年決議",
    "takeaway": "企業與個人應將 AI 融入目標設定與執行，提升效率並避免過度依賴螢幕，促進可持續創新。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "4 crucial tips for working moms in 2027",
    "link": "https://www.fastcompany.com/91659345/4-crucial-tips-for-working-moms-in-2027",
    "date": "2027-01-02",
    "excerpt": "When Charles Dickens wrote, “It was the best of times, it was the worst of times,” he wasn’t talking about being a working mom. But he could have been. It’s the constant feeling of not having enough time or energy to…",
    "titleZh": "2027年在職媽媽的4項關鍵建議",
    "takeaway": ""
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "3 habits from product management that can get your career unstuck in 2027",
    "link": "https://www.fastcompany.com/91659898/3-product-management-habits-that-can-get-your-career-unstuck-in-2027",
    "date": "2027-01-02",
    "excerpt": "When most professionals feel stuck, they often rush to an answer: They feel sure that a more prestigious company or a bigger title will give them what they want. But the obvious answer isn’t always the right one. I was…",
    "titleZh": "2027年產品管理的3個習慣，助你職涯突破瓶頸",
    "takeaway": ""
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "How to regain control of your feed if you’re sticking with social media",
    "link": "https://techcrunch.com/2027/01/01/social-medias-next-evolution-user-controlled-algorithms/",
    "date": "2027-01-02",
    "excerpt": "Quitting social media is easier said than done. But, if you're tired of your feeds and aren't ready to give up social media altogether, you can take steps to reclaim your feed and make it work for you again.",
    "titleZh": "若仍使用社群平台，如何重新掌控你的資訊流",
    "takeaway": ""
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "SPACs are back, and robot makers are lining up to use them",
    "link": "https://techcrunch.com/2027/01/01/spacs-are-back-and-robot-makers-are-lining-up-to-use-them/",
    "date": "2027-01-02",
    "excerpt": "Mergers with special purpose acquisition companies were a favored route to the public markets in 2026.",
    "titleZh": "SPAC 回歸，機器人製造商排隊使用",
    "takeaway": "特殊目的收購公司再度成為機器人與 AI 新創的上市管道，提供快速資金與市場曝光。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "The government squeezes in one more startup stake before 2027",
    "link": "https://techcrunch.com/2026/12/31/the-government-squeezes-in-one-more-startup-stake-before-2027/",
    "date": "2027-01-01",
    "excerpt": "The FAA is already paying this AI startup to help untangle air traffic, and now it has a shot at owning up to 10% of it, too.",
    "titleZh": "政府在 2027 前再投資一家新創股權",
    "takeaway": "美國政府持續以股權方式支援 AI 航空交通新創，示範公共資金與私營創新合作模式。"
  },
  {
    "source": "The Verge",
    "group": "tech",
    "title": "Plaud says a hacker may have accessed your private recordings and conversations",
    "link": "https://www.theverge.com/tech/1064085/plaud-data-breach-december-2026-ai-recorder",
    "date": "2027-01-02",
    "excerpt": "Has someone ever recorded you with a Plaud AI voice recorder? It's possible that a hacker now has a complete recording, transcription, and / or AI summary of things you said. Plaud just announced a data breach, one…",
    "titleZh": "Plaud 透露駭客可能取得私人錄音與對話",
    "takeaway": "AI 語音錄製服務的資料安全漏洞凸顯隱私風險，企業需加強資安防護與合規措施。"
  },
  {
    "source": "The Verge",
    "group": "tech",
    "title": "Google raises Pixel 11 prices by up to $350",
    "link": "https://www.theverge.com/tech/1063999/google-pixel-11-price-hike",
    "date": "2027-01-02",
    "excerpt": "Google has raised prices across its Pixel 11 lineup, with the 512GB model going from $1,019 to $1,099, as spotted earlier by Tom's Guide and Droid Life. The price increases impact the Pixel 11 Pro models the most, as…",
    "titleZh": "Google將Pixel 11價格最高調升350美元",
    "takeaway": ""
  },
  {
    "source": "Wired",
    "group": "tech",
    "title": "The Biggest Bet in Prediction Markets Isn’t Sports. It’s ‘Perps’",
    "link": "https://www.wired.com/story/expired-tired-wired-prediction-markets-perps/",
    "date": "2026-12-31",
    "excerpt": "Want to short a stock while avoiding brokerages? “Perpetual futures” let you do so on prediction markets. Seems fine.",
    "titleZh": "預測市場最大賭注不是體育，而是『永續合約』",
    "takeaway": "永續合約提供無到期日的投機工具，吸引投資者在預測市場中做空或做多，需留意監管與流動性風險。"
  },
  {
    "source": "Lenny's Newsletter",
    "group": "growth",
    "title": "🎙️ How I AI: Inside Microsoft’s bet on AI coworkers + Loom’s AI playbook",
    "link": "https://www.lennysnewsletter.com/p/how-i-ai-inside-microsofts-bet-on",
    "date": "2026-12-29",
    "excerpt": "Your weekly listens from How I AI, part of the Lenny’s Podcast Network",
    "titleZh": "How I AI：微軟 AI 同事與 Loom AI 手冊",
    "takeaway": "微軟與 Loom 展示 AI 助手在工作流程中的實務應用，企業可參考其 AI 整合策略提升團隊效率。"
  },
  {
    "source": "Lenny's Newsletter",
    "group": "growth",
    "title": "Inside Loom’s AI playbook: Codex, Cursor, and tiny teams",
    "link": "https://www.lennysnewsletter.com/p/inside-looms-ai-playbook-codex-cursor",
    "date": "2026-12-28",
    "excerpt": "Watch now (27 mins) | 🎙️ Loom’s Zach Waugh and Rick Messer show how they rebuilt the Loom Mac app from scratch with AI in six weeks",
    "titleZh": "Loom AI攻略手冊：Codex、Cursor與小型團隊",
    "takeaway": ""
  },
  {
    "source": "HubSpot Blog",
    "group": "growth",
    "title": "Model Context Protocol: How it connects AI to your CRM",
    "link": "https://blog.hubspot.com/marketing/model-context-protocol",
    "date": "2026-12-30",
    "excerpt": "Model Context Protocol (MCP) is an open standard that connects AI assistants to approved tools and data sources, such as customer relationship management (CRM) software. Instead of copying CRM data into a chat, a…",
    "titleZh": "Model Context Protocol：將 AI 連結至 CRM",
    "takeaway": "開放標準讓 AI 直接存取 CRM 資料，提升客戶洞察與自動化服務的精準度。"
  },
  {
    "source": "HubSpot Blog",
    "group": "growth",
    "title": "How to measure ChatGPT referral traffic in HubSpot",
    "link": "https://blog.hubspot.com/marketing/measure-chatgpt-referral-traffic",
    "date": "2026-12-30",
    "excerpt": "HubSpot lets marketers measure ChatGPT referral traffic by identifying visits from the answer engine. On eligible plans, attribution reporting can also help marketers connect tracked interactions to contacts, deals, and…",
    "titleZh": "如何在HubSpot中衡量ChatGPT的推薦流量",
    "takeaway": ""
  },
  {
    "source": "Shopify Blog",
    "group": "growth",
    "title": "How East Fork Built Customer Loyalty That Money Couldn’t Buy (2026)",
    "link": "https://news.google.com/rss/articles/CBMikwFBVV95cUxQanphTEhjbGNad09LZ09pdlFweXV6Y3BHYjBCUVpqMTZzRzlHNllLZ19aM05XRUhOb1NyUkhac2lqeUxCTVdTS2o5aEpNNVdpMXlMR1JoMWpHQ1NOYkE5QVczNk5ZclY5Y2ZwMmtjUkdsdmhJREpvZXVQTktGLURmRWhTcDhTMFplSWs1eWdkZ1pydUk?oc=5",
    "date": "2026-12-31",
    "excerpt": "",
    "titleZh": "East Fork 如何打造金錢買不到的客戶忠誠度",
    "takeaway": "透過情感連結與社群經營，品牌可建立高黏著度客群，提升長期營收穩定性。"
  },
  {
    "source": "Shopify Blog",
    "group": "growth",
    "title": "How Naomi’s Founder Used Forcing Functions to Turn a Garage Side Project Into a Bon Appétit Pick (2026)",
    "link": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxOX3FVTkV4Rjk1a3ZuQnBoNlp4anpOX01wOXY5SzBwcXk5YlVMRHVDQjZ3VEVqdzllMllEOXBrOUloYjhMRHVld3A3bnlKUUdDNVAzbHY5cm1oUjhZVUphRVBFbVpjX3Q1RHlGSEpRUHk0a3M5LWpiRGxrQ3RELU9rc1lYSUpsU2piREZPeE5lRE9SWEgwUFdIaG40N3Q0bElLSkF5LURuODVIaExUMWxaNGpMX0RNdmpTa3RUSFlwS2ZMemM?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "Naomi創辦人如何利用強制機制將車庫副業變成Bon Appétit推薦（2026）",
    "takeaway": ""
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "Your One-Person Business Might Not Need More Leads in 2027. Here’s the ChatGPT Growth Audit I’d Run to Find Out.",
    "link": "https://www.entrepreneur.com/building-a-business/how-to-turn-chatgpt-into-a-growth-team-for-your-one-person-business",
    "date": "2027-01-02",
    "excerpt": "Before you create more marketing, use AI to find out whether marketing is really what your business needs.",
    "titleZh": "單人事業或不需要更多潛在客戶：2027 年的 ChatGPT 成長審核",
    "takeaway": "AI 可協助單人創業者評估是否真的需要擴大行銷，避免資源浪費。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "This Family Started Posting Comedy Videos on TikTok During the Pandemic. Now They Run a Family-Owned, 7-Figure Business.",
    "link": "https://www.entrepreneur.com/building-a-business/this-family-started-posting-comedy-videos-on-tiktok-during-the-pandemic-now-they-run-a-family-owned-7-figure-business",
    "date": "2027-01-01",
    "excerpt": "Some say don't work with family. Zoya Garg and her family say otherwise. Here's how they built a seven-figure media company.",
    "titleZh": "疫情期間家庭拍搞笑影片，現在成為七位數 TikTok 事業",
    "takeaway": "內容創作與平台經營結合家庭品牌，可快速累積粉絲與商業變現。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "Don’t Set a New Year’s Resolution. There’s a Better Way to Achieve Your Goals in 2027.",
    "link": "https://www.entrepreneur.com/leadership/dont-set-a-new-years-resolution-do-this-instead/501453",
    "date": "2026-12-31",
    "excerpt": "Here's why not setting a 2027 resolution might actually be better for you.",
    "titleZh": "別立新年目標，2027年有更好方法實現願望",
    "takeaway": ""
  },
  {
    "source": "Small Business Trends",
    "group": "smb",
    "title": "Best Communication Frameworks for Conflict Resolution at Work",
    "link": "https://smallbiztrends.com/best-communication-frameworks-for-conflict-resolution/",
    "date": "2027-01-02",
    "excerpt": "Explore the best communication frameworks for conflict resolution at work, with practical strategies to address disagreements, build understanding, and strengthen collaboration.",
    "titleZh": "職場衝突解決的最佳溝通框架",
    "takeaway": ""
  },
  {
    "source": "Small Business Trends",
    "group": "smb",
    "title": "How to Define Social Media Engagement and What It Measures",
    "link": "https://smallbiztrends.com/define-engagement-social-media/",
    "date": "2027-01-02",
    "excerpt": "Learn how to define engagement social media, what metrics it includes, and how to measure audience interactions across your social channels.",
    "titleZh": "社群媒體互動的定義與衡量指標",
    "takeaway": ""
  }
];
