// 每日市場洞察：由 scripts/fetch_market.py 自動產生（每天台灣時間 08:30，中午、傍晚各再抓一次），請不要手動改
window.CD = window.CD || {};
window.CD.marketUpdated = "2027-01-02 02:05";
window.CD.marketGroups = [{"id": "tw", "name": "財經・台股美股"}, {"id": "strategy", "name": "商業與戰略"}, {"id": "tech", "name": "科技・新創・創投"}, {"id": "growth", "name": "行銷・產品・增長"}, {"id": "smb", "name": "創業與中小企業"}];
window.CD.marketSummary = {"text": "今日焦點集中在金融科技與AI的雙重演進：基金平台安全性與合規性受關注、AI技術快速滲透企業與政府流程、以及SPAC與機器人產業的再度活躍。宏觀層面上，利率與流動性成為2027年經濟走向的關鍵，貿易緊張緩和與政策變動亦持續影響供應鏈與市場情緒。", "watch": ["基金平台倒閉風險與監管落差", "AI在企業與公共部門的治理與隱私挑戰", "SPAC回暖對機器人與新創資金配置的影響"]};
window.CD.marketStatus = [{"source": "市場先生", "ok": true, "count": 3}, {"source": "MacroMicro 財經M平方", "ok": true, "count": 3}, {"source": "大叔美股筆記", "ok": true, "count": 3}, {"source": "Harvard Business Review", "ok": true, "count": 3}, {"source": "Business Insider", "ok": true, "count": 3}, {"source": "Fast Company", "ok": true, "count": 3}, {"source": "TechCrunch", "ok": true, "count": 3}, {"source": "The Verge", "ok": true, "count": 2}, {"source": "Wired", "ok": true, "count": 1}, {"source": "Springwise", "ok": true, "count": 0}, {"source": "Lenny's Newsletter", "ok": true, "count": 2}, {"source": "Brian Balfour（Reforge）", "ok": true, "count": 0}, {"source": "HubSpot Blog", "ok": true, "count": 2}, {"source": "Shopify Blog", "ok": false, "error": "HTTP Error 429: Too Many Requests"}, {"source": "Entrepreneur", "ok": true, "count": 3}, {"source": "Small Business Trends", "ok": true, "count": 2}];
window.CD.market = [
  {
    "source": "市場先生",
    "group": "tw",
    "title": "基金平台安全嗎？會倒閉嗎？3大基金平台安全性合法性比較",
    "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5XREJGRFhIX2JOWlpKUjdHTTN1UzdwQTk3V0JUaWhyWW1IMGQ4dkpvc3ZmMzA5bU1ESGMxX1lId200N09KejZ5Y0RKUDZCN1RRWm8wVA?oc=5",
    "date": "2026-12-31",
    "excerpt": "",
    "titleZh": "基金平台安全嗎？會倒閉嗎？3大基金平台安全性合法性比較",
    "takeaway": "比較三大基金平台的合規與資金保護機制，協助投資人評估平台倒閉風險與選擇安全入口。"
  },
  {
    "source": "市場先生",
    "group": "tw",
    "title": "交易深度是什麼？和流動性有什麼不同？",
    "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFAwbVRpaDhwVVo0bEstalVqcUJZVjhSZWUwdC1JU2JqTlJvTlpBX3UtMVdPRmNzWHpTbzBobm1XRmV1TVFXR25XY09nV2xQcVBrYXc?oc=5",
    "date": "2026-12-31",
    "excerpt": "",
    "titleZh": "交易深度是什麼？和流動性有什麼不同？",
    "takeaway": "說明交易深度與流動性的概念差異，幫助投資者判斷市場衝擊成本與執行策略。"
  },
  {
    "source": "市場先生",
    "group": "tw",
    "title": "好多金是什麼/如何使用折抵年費？好多金陷阱是什麼？",
    "link": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE1zRFB1MndOdTZaTXZ4a3FId3NrRU9jNEtqOXQtQzlVS2Y4TXdBcXNpOWgzR21LLUUxMGpQaW9oZEJYbzFXMV9IR1FHdnFEV3NiekpkZUFDZTlDbEFrbVZr?oc=5",
    "date": "2026-12-31",
    "excerpt": "",
    "titleZh": "好多金是什麼/如何使用折抵年費？好多金陷阱是什麼？",
    "takeaway": "解析「好多金」優惠機制與年費折抵方式，提醒消費者避免隱藏費用與條款陷阱。"
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【創辦人撰文】三大循環同步趨緩，2027 全年展望：利率與流動性成關鍵！",
    "link": "https://news.google.com/rss/articles/CBMi9AFBVV95cUxPOG9iTVdhQ2pNUTh2SVFaaGc4ek4yWmhjMHgtYWplMzNsN1FhV2c1MHhVZk5zU09IRjA0Snc1czJycF9BbFg3SjJZbWozTVdONm9ibUUydzFjYjZTMDgwZnlJb01tOXVqWThtS1AzNmlQX2IxNHhZMkd4VzU3bHd6ZmgtVVAtVDFkYXJkYTFZWkNoQldNUTNlbHF6YTVDTWpMX29PVllQU1haS2lkWFBnaEZCSVJtUDBKMktTMk9LRk1zMk5DNTh6UUgtc1lrc0dTZktfdHhwSGtCc3FUdjVjMWhHX05nS1pxckJNRk03aWdxRXBp?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "【創辦人撰文】三大循環同步趨緩，2027 全年展望：利率與流動性成關鍵！",
    "takeaway": "創辦人指出經濟循環同步放緩，利率與流動性將主導2027決策，企業需調整資金與投資布局。"
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【上線 11 週年】財經 M 平方創辦人給大家的一封信",
    "link": "https://news.google.com/rss/articles/CBMilwFBVV95cUxNLVo2REo1S3NxcjhmZGx4by1qR3ZEUzA2Ni1mT2hYUHU4YzR6QnBPUUZ6ak9ZR1FtdVVnWDNKMm1tbjEtT2E2enVLRXpnaFQ5TzhpN3Q4bnY1X1ZzRF9fSWx0MkRDcjVXRWZJelVuMlJDQ3B6SXRoTmoyZXRlNXVBVHNXOXBEeEtiUnhJLXdmVFl0cWhJbGVz?oc=5",
    "date": "2026-12-29",
    "excerpt": "",
    "titleZh": "【上線 11 週年】財經 M 平方創辦人給大家的一封信",
    "takeaway": "創辦人回顧平台成長，強調資訊透明與跨領域合作是未來財經洞察的核心。"
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【MM一週盤前】中美貿易休戰延長半年，本週關注聯準會會議紀要！",
    "link": "https://news.google.com/rss/articles/CBMi4wFBVV95cUxNSVZRZU5XY3NjQkM4SUtMSWZnM2h0S04yeG1OY2c4QXZNZkVMTmZRU3hEYnZmZ2ZyX192SWpBRXpJUnk3aU5MX2FsUmNvYzhhQlQ2aFVRV2pDVnQzbENGVzJMVDdCQjY4T0tKUU5KbUtUa1RUZVBZY1M4dG9GV0xIX0l1LW9VeGQ3c2Rwd2NabWV6U2pZVEFHT0JSVW5YSWNjVU5QTHFFWFpqSmRJc2pGOWwtdWVUNmgzLXZCcUNiaG4tZHl6TTlybmFObmFkVGs1bVVHMkVub2FXck1hVVJfWmZydw?oc=5",
    "date": "2026-12-27",
    "excerpt": "",
    "titleZh": "【MM一週盤前】中美貿易休戰延長半年，本週關注聯準會會議紀要！",
    "takeaway": "中美貿易緩和降低供應鏈風險，聯準會紀要將揭示利率走向，影響資本成本與匯率。"
  },
  {
    "source": "大叔美股筆記",
    "group": "tw",
    "title": "12 月 FOMC 紀要判讀",
    "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5WVDRyakRVYkM4a2lFb1M2UXJKSGNrMHJYTXQxRVRZTDl2NmhMd2E0X19scDZZWWZsWHFCamZibF9abS1WeDlBSXBUWkRMZThhNHk5S3B2ZGJjUQ?oc=5",
    "date": "2026-12-31",
    "excerpt": "",
    "titleZh": "12 月 FOMC 紀要判讀",
    "takeaway": "解析12月FOMC會議要點，重點在利率政策微調與通膨預期，指引企業資金規劃。"
  },
  {
    "source": "大叔美股筆記",
    "group": "tw",
    "title": "每日重點 261230 Substack 大叔留言重點",
    "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1lVTdmamFRSjQ2bEticnNXYVdkZVlKYnRMUmduTGtsc00zckhkZ256ZkhqQllZS3hJb2dMYjJ6RGl4Vi1DMjRiY2toSEUzVndZS283YkJYLTc2aWxSTTItck5vMGI?oc=5",
    "date": "2026-12-31",
    "excerpt": "",
    "titleZh": "每日重點 261230 Substack 大叔留言重點",
    "takeaway": "彙整當日市場與政策要點，提供投資人快速掌握關鍵資訊的參考。"
  },
  {
    "source": "大叔美股筆記",
    "group": "tw",
    "title": "每日重點 261229 Substack 大叔留言重點",
    "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9KMEFPVUgwT2xVdVZRczdFeGdRRnhjOG5uZFFOcm44VjdMb1hBSmdBMzJYQTV3NFdzcm5mS09YX0J0TVJyd2thdU9FLVBqbE1ZWFltRFNhdG1HX1UxZ0d3OU4xSjc?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "每日重點 261229 Substack 大叔留言重點",
    "takeaway": "同上，聚焦前一天的市場動態與投資策略建議。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "7 Things to Stop Doing in 2027",
    "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9nNlp4WFFNdU1YWFhxcU1zZFZTTXVvRUt1bjlMR1ZNdzdBMnJtMThnaHBURTFpMXZLd1hrTzh2SmhQdzFzNHhFcTZUVmhBM1k0Ny1xQWtFTFFXSklyNTNScWRsN1E?oc=5",
    "date": "2027-01-01",
    "excerpt": "",
    "titleZh": "2027 年要停止的 7 件事",
    "takeaway": "HBR 提出七項過時做法，提醒企業在2027年聚焦效率、創新與永續。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "The 10 Most Popular HBR Articles of December 2026",
    "link": "https://news.google.com/rss/articles/CBMifkFVX3lxTE1HX3hJQWhmSXM1dG9yTXMwSjZXOU1HblRVSHJuRVZnZ3d3WDVDNVp0YjNPelo0Y2hqNl9pb3YybFZ4OG9JVWt1MzJxdEgxd2hqT1ZWQ2EyZ3pyU3VFQjhpYlBveUFVdDljWjlhV2V1S2VkUjk5QVhaSWd3OS1ydw?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "2026 年 12 月最受歡迎的 10 篇 HBR 文章",
    "takeaway": "列出熱門商業洞見，顯示領導力、數位轉型與組織韌性是讀者關注焦點。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "A Year of “Life’s Work” Interviews",
    "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBiN1JDZWh1RnQyMXZ6WU00UWpHMDd5WmxhdTdkcVdSZl9DbE5DLVY4eE5YQmo3SVlfYklBYjF5MUhDV3Y3Y25wT3NHeFdROFg3Nk5RTERUN3NYMXgxcTFnNENKeUdRQQ?oc=5",
    "date": "2026-12-30",
    "excerpt": "",
    "titleZh": "一年「人生工作」訪談回顧",
    "takeaway": "透過訪談呈現職涯意義與企業文化的連結，對人才管理與品牌塑造具啟發。"
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "Artificial Intelligence",
    "link": "https://news.google.com/rss/articles/CBMickFVX3lxTFBORklrYmVicGlRNnFCUm5qbjlzNGFmN1MyazRPcWwzTUJHdFBsMUNKT3hCNFVYR1NReHF2bDROMWJaNG5GU0FqZXpaaTBjZWV3ZFh3UGg2cXFOcUlGQ1pibGNyRm5IMmRmSzFKbFhjR0V5Zw?oc=5",
    "date": "2027-01-02",
    "excerpt": "",
    "titleZh": "人工智慧",
    "takeaway": "Business Insider 聚焦AI最新發展與產業應用，提示企業加速AI導入的必要性。"
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "8 new state laws aimed at keeping work and life more human in 2027",
    "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNLWpNMjlHTnhqOEhWd1QwcFlzUDVaVnN1dS1fcnhiYS1rRTBPSmE2bU9ZeWZpUy1meXM2MERBbWtpMlJEc1B5YTNBQXQzcTloSHBxenROTVRNR3pETzJYWVpIa01XMHlIMUNIRFppMVVGOWhPTVM4SXA2TDFJYWtRM0psd0ZIU0V3ODZjZTFMTmZ3Vksxa1hyTzVsOVM2N2hCQ1JFSm5RWEU?oc=5",
    "date": "2027-01-02",
    "excerpt": "",
    "titleZh": "8 項新州法案讓工作與生活更人性化（2027）",
    "takeaway": "新州立法聚焦勞動權益與彈性工作，企業需調整人資政策以符合法規與員工期待。"
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "I lost my job as a Boston news anchor at 28. I'm now a content creator making $4,000 per Instagram reel on average.",
    "link": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOVGk2MkZydVJkb3cyMl9PUng3eXgyTi1hTll5VlZxZUNwcGd4aDgzWDV5Yks0Z1hhNFRPemlUUF9Ga2p6TDdvU0FXQm9HWDIteUZsWFJFMUdKaG9LbkRpdlAyR3M0Z3RfOXJfZm4yYjU4VHp5X3JXbHpvMVl5OUI5QTdjYVlUNlY3MUhKRjZKQW9HSmZTWGVrSVRsSmw?oc=5",
    "date": "2027-01-02",
    "excerpt": "",
    "titleZh": "我在波士頓當新聞主播被裁 28 歲，現在靠 Instagram Reel 每支賺 4,000 美元",
    "takeaway": "個人案例說明內容創作與社群平台變現的商業模式，對媒體與行銷人員具參考價值。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "What’s open and closed on New Year’s Day 2027? Fast food, groceries, CVS, Walmart, Costco, and more",
    "link": "https://www.fastcompany.com/91663686/whats-open-and-closed-on-new-years-day-2027-fast-food-groceries-walmart-costco-and-more",
    "date": "2027-01-01",
    "excerpt": "The beauty of New Year’s Day is that the world pauses for a moment to dwell in possibility. There are fresh opportunities just around the corner for wonderful things to happen. That doesn’t mean you won’t have to run an…",
    "titleZh": "2027 元旦哪些店鋪營業？快餐、雜貨、藥局、沃爾瑪、好市多等",
    "takeaway": "列出新年假期營業資訊，顯示消費者行為與零售業務規劃的時間窗口。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "7 CEOs to watch in 2027",
    "link": "https://www.fastcompany.com/91662998/7-ceos-to-watch-in-2027",
    "date": "2027-01-01",
    "excerpt": "Being a CEO in 2026 wasn’t for the faint of heart. Executives faced pressure from all sides as AI advanced at record speed, and the year brought its fair share of leadership dramas, including the controversy surrounding…",
    "titleZh": "2027 年值得關注的 7 位 CEO — 2026 年 AI 迅速發展，領導者面臨壓力與爭議",
    "takeaway": "挑選七位在AI浪潮中突圍的CEO，提供領導者在技術變革下的策略與心態參考。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "How to make a great first impression—according to science",
    "link": "https://www.fastcompany.com/91661959/how-to-make-a-great-first-impression-according-to-science",
    "date": "2027-01-01",
    "excerpt": "They say you shouldn’t judge a book by its cover. But when it comes to first impressions, most of us are guilty of doing so. Now, new research from Virginia Tech sheds light on how exactly to best present a solid first…",
    "titleZh": "根據科學，如何留下好第一印象",
    "takeaway": "新研究揭示首印象的心理機制，對行銷、招聘與客戶互動提供實務建議。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "How to regain control of your feed if you’re sticking with social media",
    "link": "https://techcrunch.com/2027/01/01/social-medias-next-evolution-user-controlled-algorithms/",
    "date": "2027-01-02",
    "excerpt": "Quitting social media is easier said than done. But, if you're tired of your feeds and aren't ready to give up social media altogether, you can take steps to reclaim your feed and make it work for you again.",
    "titleZh": "若仍使用社群媒體，如何重新掌控你的資訊流",
    "takeaway": "提供步驟讓使用者在不完全退出的情況下，調整演算法與內容來源，提升資訊品質。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "SPACs are back, and robot makers are lining up to use them",
    "link": "https://techcrunch.com/2027/01/01/spacs-are-back-and-robot-makers-are-lining-up-to-use-them/",
    "date": "2027-01-02",
    "excerpt": "Mergers with special purpose acquisition companies were a favored route to the public markets in 2026.",
    "titleZh": "SPAC 回潮，機器人公司排隊使用",
    "takeaway": "說明SPAC在2026年重新受歡迎，特別是機器人新創利用其快速上市優勢。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "The government squeezes in one more startup stake before 2027",
    "link": "https://techcrunch.com/2026/12/31/the-government-squeezes-in-one-more-startup-stake-before-2027/",
    "date": "2027-01-01",
    "excerpt": "The FAA is already paying this AI startup to help untangle air traffic, and now it has a shot at owning up to 10% of it, too.",
    "titleZh": "政府在 2027 前再投資一家新創股權 — FAA 支付 AI 初創公司協助空中交通，或持有 10% 股權",
    "takeaway": "FAA 介入AI空管新創，示範公共部門與高科技創業的資本合作模式。"
  },
  {
    "source": "The Verge",
    "group": "tech",
    "title": "Google raises Pixel 11 prices by up to $350",
    "link": "https://www.theverge.com/tech/1063999/google-pixel-11-price-hike",
    "date": "2027-01-02",
    "excerpt": "Google has raised prices across its Pixel 11 lineup, with the 512GB model going from $1,019 to $1,099, as spotted earlier by Tom's Guide and Droid Life. The price increases impact the Pixel 11 Pro models the most, as…",
    "titleZh": "Google 將 Pixel 11 部分機型價格上調最高 350 美元",
    "takeaway": "Pixel 11 定價上調顯示高階手機市場價格彈性，對競爭者與供應鏈成本有指標意義。"
  },
  {
    "source": "The Verge",
    "group": "tech",
    "title": "Anthropic says it ‘unintentionally’ sent chat and location data to a third party",
    "link": "https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift",
    "date": "2027-01-02",
    "excerpt": "Anthropic said it \"unintentionally\" sent Claude chat titles and location data to the third-party fraud prevention platform, Sift, for more than two years. In an update on Friday, Anthropic wrote that \"Sift doesn't need…",
    "titleZh": "Anthropic 表示「不小心」將聊天與定位資料傳給第三方兩年",
    "takeaway": "AI 公司資料外洩事件提醒隱私合規與供應鏈安全的重要性。"
  },
  {
    "source": "Wired",
    "group": "tech",
    "title": "The Biggest Bet in Prediction Markets Isn’t Sports. It’s ‘Perps’",
    "link": "https://www.wired.com/story/expired-tired-wired-prediction-markets-perps/",
    "date": "2026-12-31",
    "excerpt": "Want to short a stock while avoiding brokerages? “Perpetual futures” let you do so on prediction markets. Seems fine.",
    "titleZh": "預測市場最大賭注不是體育，而是「永續合約」",
    "takeaway": "永續合約在預測市場提供新型投機工具，對金融產品創新與風險管理有啟示。"
  },
  {
    "source": "Lenny's Newsletter",
    "group": "growth",
    "title": "🎙️ How I AI: Inside Microsoft’s bet on AI coworkers + Loom’s AI playbook",
    "link": "https://www.lennysnewsletter.com/p/how-i-ai-inside-microsofts-bet-on",
    "date": "2026-12-29",
    "excerpt": "Your weekly listens from How I AI, part of the Lenny’s Podcast Network",
    "titleZh": "AI 內部：微軟對 AI 同事的投注 + Loom 的 AI 手冊",
    "takeaway": "探討微軟與 Loom 如何將 AI 融入工作流程，為企業 AI 策略提供實務藍圖。"
  },
  {
    "source": "Lenny's Newsletter",
    "group": "growth",
    "title": "Inside Loom’s AI playbook: Codex, Cursor, and tiny teams",
    "link": "https://www.lennysnewsletter.com/p/inside-looms-ai-playbook-codex-cursor",
    "date": "2026-12-28",
    "excerpt": "Watch now (27 mins) | 🎙️ Loom’s Zach Waugh and Rick Messer show how they rebuilt the Loom Mac app from scratch with AI in six weeks",
    "titleZh": "Loom 的 AI 手冊：Codex、Cursor 與小團隊",
    "takeaway": "分享 Loom 以 AI 重構 Mac 應用的六週開發案例，展示小團隊快速迭代的可能性。"
  },
  {
    "source": "HubSpot Blog",
    "group": "growth",
    "title": "Model Context Protocol: How it connects AI to your CRM",
    "link": "https://blog.hubspot.com/marketing/model-context-protocol",
    "date": "2026-12-30",
    "excerpt": "Model Context Protocol (MCP) is an open standard that connects AI assistants to approved tools and data sources, such as customer relationship management (CRM) software. Instead of copying CRM data into a chat, a…",
    "titleZh": "Model Context Protocol：如何將 AI 連接到你的 CRM",
    "takeaway": "MCP 作為開放標準，讓 AI 助手安全存取 CRM 資料，提升客戶服務自動化水平。"
  },
  {
    "source": "HubSpot Blog",
    "group": "growth",
    "title": "How to measure ChatGPT referral traffic in HubSpot",
    "link": "https://blog.hubspot.com/marketing/measure-chatgpt-referral-traffic",
    "date": "2026-12-30",
    "excerpt": "HubSpot lets marketers measure ChatGPT referral traffic by identifying visits from the answer engine. On eligible plans, attribution reporting can also help marketers connect tracked interactions to contacts, deals, and…",
    "titleZh": "如何在 HubSpot 測量 ChatGPT 來源流量",
    "takeaway": "說明 HubSpot 追蹤 ChatGPT 產生的訪問與轉換，協助行銷人員量化 AI 帶來的流量價值。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "This Family Started Posting Comedy Videos on TikTok During the Pandemic. Now They Run a Family-Owned, 7-Figure Business.",
    "link": "https://www.entrepreneur.com/building-a-business/this-family-started-posting-comedy-videos-on-tiktok-during-the-pandemic-now-they-run-a-family-owned-7-figure-business",
    "date": "2027-01-01",
    "excerpt": "Some say don't work with family. Zoya Garg and her family say otherwise. Here's how they built a seven-figure media company.",
    "titleZh": "疫情期間一家人拍搞笑 TikTok，現在經營七位數媒體公司",
    "takeaway": "案例展示家庭團隊如何將社群內容商業化，對創業者的品牌與營收模式提供參考。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "Don’t Set a New Year’s Resolution. There’s a Better Way to Achieve Your Goals in 2027.",
    "link": "https://www.entrepreneur.com/leadership/dont-set-a-new-years-resolution-do-this-instead/501453",
    "date": "2026-12-31",
    "excerpt": "Here's why not setting a 2027 resolution might actually be better for you.",
    "titleZh": "別立新年目標，2027 年更好達成方式",
    "takeaway": "提出不設定傳統新年決議的替代方法，強調持續小步驟與系統化目標管理。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "I Asked 24 Leaders About Their Biggest Risks. Here’s What Every Entrepreneur Should Know.",
    "link": "https://www.entrepreneur.com/building-a-business/i-asked-24-leaders-about-their-biggest-risks-heres-what-every-entrepreneur-should-know",
    "date": "2026-12-31",
    "excerpt": "Two dozen business leaders shared their biggest risks, and none of them called it a leap of faith.",
    "titleZh": "24 位領導人談最大風險，創業者必知",
    "takeaway": "彙整領導者面臨的主要風險，提醒創業者在決策時要考慮市場、技術與組織不確定性。"
  },
  {
    "source": "Small Business Trends",
    "group": "smb",
    "title": "How to Make Your Own Clothing Website From Setup to Launch",
    "link": "https://smallbiztrends.com/how-to-make-your-own-clothing-website/",
    "date": "2027-01-02",
    "excerpt": "Learn how to make your own clothing website, from choosing a platform and setting up your store to showcasing products and launching your fashion brand online.",
    "titleZh": "如何從設定到上線打造自己的服裝網站",
    "takeaway": "提供服裝電商建站全流程指南，適合新創品牌快速進入線上零售。"
  },
  {
    "source": "Small Business Trends",
    "group": "smb",
    "title": "Fiserv and AmEx Plan Clover Small-Business Credit Card for 2027",
    "link": "https://smallbiztrends.com/fiserv-and-amex-plan-clover-small-business-credit-card-for-2027/",
    "date": "2027-01-01",
    "excerpt": "Fiserv and American Express plan a Clover small-business credit card for 2027, alongside new payment and Shop Small tools. Here’s what merchants know—and what remains unclear.",
    "titleZh": "Fiserv 與美國運通規劃 2027 年 Clover 小企業信用卡",
    "takeaway": "新信用卡結合支付與行銷工具，預示小企業金融服務將更聚焦數位生態系統。"
  }
];
