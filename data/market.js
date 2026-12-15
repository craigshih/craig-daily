// 每日市場洞察：由 scripts/fetch_market.py 自動產生（每天台灣時間 08:30，中午、傍晚各再抓一次），請不要手動改
window.CD = window.CD || {};
window.CD.marketUpdated = "2026-12-15 15:30";
window.CD.marketGroups = [{"id": "tw", "name": "財經・台股美股"}, {"id": "strategy", "name": "商業與戰略"}, {"id": "tech", "name": "科技・新創・創投"}, {"id": "growth", "name": "行銷・產品・增長"}, {"id": "smb", "name": "創業與中小企業"}];
window.CD.marketSummary = {"text": "美國聯準會持續升息與點陣圖升級，加劇全球貨幣政策緊縮；AI 仍在企業治理與員工回饋上碰壁，同時出現新興的 AI 驅動自動駕駛貨運與雲端安全挑戰；傳統產業如速食與供應鏈則因新技術與法規爭議面臨轉型與公關危機。", "watch": ["聯準會升息節奏與市場預期的落差", "AI 在企業決策與員工管理的適用範圍", "自動駕駛卡車商業化的安全與法規挑戰"]};
window.CD.marketStatus = [{"source": "市場先生", "ok": false, "error": "HTTP Error 429: Too Many Requests"}, {"source": "MacroMicro 財經M平方", "ok": true, "count": 3}, {"source": "大叔美股筆記", "ok": false, "error": "HTTP Error 429: Too Many Requests"}, {"source": "Harvard Business Review", "ok": true, "count": 3}, {"source": "Business Insider", "ok": true, "count": 3}, {"source": "Fast Company", "ok": true, "count": 3}, {"source": "TechCrunch", "ok": true, "count": 3}, {"source": "The Verge", "ok": true, "count": 2}, {"source": "Wired", "ok": true, "count": 2}, {"source": "Springwise", "ok": false, "error": "HTTP Error 429: Too Many Requests"}, {"source": "Lenny's Newsletter", "ok": true, "count": 2}, {"source": "Brian Balfour（Reforge）", "ok": true, "count": 0}, {"source": "HubSpot Blog", "ok": true, "count": 2}, {"source": "Shopify Blog", "ok": true, "count": 2}, {"source": "Entrepreneur", "ok": true, "count": 3}, {"source": "Small Business Trends", "ok": true, "count": 2}];
window.CD.market = [
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【MM一週盤前】聯準會再度升息一碼、上調點陣圖，本週歐、日、台央行接力上場！",
    "link": "https://news.google.com/rss/articles/CBMiqAJBVV95cUxPSnhBY0JfZVdFd0tuMUVJcWRlVGxjWnlDX2U2Z1Q3ZkxJbGRob2VLbXVGa2tYSFg5TGMzbGJ2WGVvcGV5WlFJNFBHWHRHcWxNaUQ2UnlXcGFzOENBZkhjZ2N6em1ZNjFlblFGak8zbk9HTW8tT2N0aHpCcHQwWWpyUkpOdEVVV2lORTZwQnN2WlhMQUJDMzI5bG9fdl8xblByTkpoMnF2R1R6dUNHc2hpZThzSHhvNFVMRVRhQkxGN3MtOXgydjB1eGVDQjhtMldTc3RmMEo5SkZkVzBCMTdCd21SM0RWc1FtWjlFbDZTY1V3NGNVclpMTllVMWl5MWlCZ1N6MzU3M0pOOVBNblB2RjFwRG5rd0hhUy1hbDFSZFNJUXg0X1Q2dg?oc=5",
    "date": "2026-12-13",
    "excerpt": "",
    "titleZh": "MM一週盤前：聯準會再度升息一碼、上調點陣圖，本週歐、日、台央行接力上場！",
    "takeaway": "央行同步緊縮，企業需提前規劃資金成本與匯率風險。"
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【展望 2027 系列六】供應鏈雜音不斷，傑文斯悖論正在鈍化？看懂 2027 AI 變現終局之戰！",
    "link": "https://news.google.com/rss/articles/CBMiigJBVV95cUxOc3BqUDJsdmtLYk1td2VOcXlMVkd0enJvaUlWTVF3eDRPbWQzMm14TVlZZU1SaG52em82SDVmZEVYTE80X09kV245VklQT3NNQ2k0TGs2MFA1cXI3ZUNpQm1fV2xSQkNKOVNmdlVpZUlfSjJjSk5hOW1VUlZyZ2hCZmh3LUdoQThEdDc1WF91RFBHbUlTSDkwZUUycWlWNHdSZXhIaS1iN0JnTEdPNzVhYzFhYXVfMkd1bHFKVUlwc0VWeThHX0s2NVF3aHA2MnplcHFQSWM4cTJqTWxNM2xjakdUcHlsZ3FUcmtDa29mYjRObHZnbzgyUXFCNDFIMUc2RjVEYXJpS1hZZw?oc=5",
    "date": "2026-12-10",
    "excerpt": "",
    "titleZh": "展望2027系列六：供應鏈雜音不斷，傑文斯悖論正在鈍化？看懂2027 AI變現終局之戰！",
    "takeaway": "AI 變現將成供應鏈競爭核心，企業要布局長期技術投資。"
  },
  {
    "source": "MacroMicro 財經M平方",
    "group": "tw",
    "title": "【行情快報】聯準會升息一碼、明年再升兩碼！何時才會停？",
    "link": "https://news.google.com/rss/articles/CBMijAJBVV95cUxQUWtQd0hKYWZ3LVBORnFxUWRMQXdYRi1EcFVKU2pZazE1UXIzUENVczFzU251c19BREExWDdJYTBhdFExWEJHVjZMX2JYVElVelQxbnZlZFlNX0lxRTFZWTJCSjJyYXVoS2cweE9QMXl6cDF6NG50cWw0WktiTFhBbi1iR3RkakpiYUNqWUxFS21TaTgtaWJEd1hoWkpIZjJnbG84RXZUY2h0MUlKVTU2RHJDSjZRdGFqNVNobjF0VjhuY0VnWXVwV2Q2bkQ4aGhrU1VUaEFnd1FYOG9NSXlsdVYtNGtJdWNxTDR1a09BVEtZZ3BDRDg0UGtIU1FaNjdzTmJwTXF2RmdEdkZm?oc=5",
    "date": "2026-12-10",
    "excerpt": "",
    "titleZh": "行情快報：聯準會升息一碼、明年再升兩碼！何時才會停？",
    "takeaway": "持續升息暗示資金成本上升，投資與營運決策需重新評估。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "How CEOs Can Tell They’re Losing the Board’s Confidence",
    "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxOLWswWi15dnV3YUFyR3F3Q3hvS1N3Q1FuNUpXZngyZjRPRm1remN0aHFGQzh0b3RKd1lQUFlUenFPSDdNVEkzZC1PeUpJd050T2hkS09uSHkxZXhwUkFGeEg0TW5tYnNFbG1KdjBOVDhWbVM5U2FvN1BDY0s5RGNFdS16NA?oc=5",
    "date": "2026-12-15",
    "excerpt": "",
    "titleZh": "CEO 如何辨識董事會信任流失",
    "takeaway": "領導者若失去董事會信任，將影響策略執行與資本取得。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "AI Is the Wrong Tool for Parsing Employee Feedback",
    "link": "https://news.google.com/rss/articles/CBMif0FVX3lxTE0zWUtVU3NEX2d6WHkwMGE2dFVpV01TeDMzdVFHcUZOeTlGMmNhYlVBdFk5a3A0QnJjaTdERVFLbm1LVk9UWFhEU1F1ZDctRzJEU016clhYd1N2TGtqdTZ3UnJtYks2anQ1dVYtYVp5RDhRX3VPQlRUaWFaTEtXdTA?oc=5",
    "date": "2026-12-14",
    "excerpt": "",
    "titleZh": "AI 不是解析員工回饋的好工具",
    "takeaway": "過度依賴 AI 可能忽略員工情感，導致決策失真。"
  },
  {
    "source": "Harvard Business Review",
    "group": "strategy",
    "title": "Is Fear Undermining Your AI Transformation?",
    "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE00NTJvNTB2Yy02T3B0ZkdIcmJpQk1oVTRlaWRwWjZ0WWN3ZUl2THBDT2dGUWZFSUdwVFZiLUZXSlNmcWM1dzBacVViMTVEZUt5ZWxIbjRpV1ZXVFZDTi1iZnR0NnB2UlZSdURYQTVOVmxDQXhX?oc=5",
    "date": "2026-12-14",
    "excerpt": "",
    "titleZh": "恐懼是否削弱你的 AI 轉型？",
    "takeaway": "組織恐懼會阻礙 AI 導入，需要文化與溝通同步。"
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "A Chinese CEO has a 'magic' formula for getting people hooked on short videos and microdramas",
    "link": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNc1dhWFd4Y2lOOWRqbXFkaFhOUkl4bWd4cTQ5T205RjNMQi1IQzJXS2hqVTFJakhyejAxcEpCTXY1bUtkS2htWWhMV2R5N2tjYTR3Zy0yTHpuUVktNVBJZ2d1Sk1fNU9IUi1pT0s0NzJleDlzNFpnYzFCNzV0S2pZNXd0QVBfWGI0XzhsZ3llaElyRUowSlRfdVhQX0ZnaXpw?oc=5",
    "date": "2026-12-15",
    "excerpt": "",
    "titleZh": "中國 CEO 揭密短影片與微劇的「魔法」公式",
    "takeaway": "內容碎片化策略可提升用戶黏著，適用品牌行銷。"
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "How to Pronounce Nvidia, According to Nvidia",
    "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxOSXdjRUhTZ0VLSnNoRndCLVRpaGlXMWZwQnN6blRjTldsejV6eEM3Si04THlDTEZ5dFZvN3VGWWpBeGxYUDk4clY1WTh3Rk1vc3dsVFVCX0paVUtUNlQzc1NXLTdzYllTS2ZyYzRXRGdLNGpiMkI5cnlIdnNhRUFYUGtB?oc=5",
    "date": "2026-12-15",
    "excerpt": "",
    "titleZh": "如何正確發音 Nvidia：根據 Nvidia 自己的說法",
    "takeaway": "品牌發音統一有助於全球行銷溝通與辨識度。"
  },
  {
    "source": "Business Insider",
    "group": "strategy",
    "title": "Cloudflare’s CEO says banks are facing ‘Y2K every single day’ as AI uncovers security flaws",
    "link": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOMmc3SGNwdzB3NmlUMUl0amZhcW9HdXlRUzFYSVN3S2s4ZEdlOE5pZzJIanJBaDZXeGpUeGtKUHM3TDl1emZIR0FicS1YbXk4LUJwUjQtQjYxZk42dm54SC1RLUV0eHg0SGRCVHJYRVFTU2VGT25RQ2E4WG90UXNadlJ5QWZoNFpIM2dYZ25pMXdRZklCblJHdW1SOGU2blFwTVRURDJB?oc=5",
    "date": "2026-12-15",
    "excerpt": "",
    "titleZh": "Cloudflare CEO：AI 揭露安全缺口，銀行每日面臨『Y2K』",
    "takeaway": "AI 既是威脅也能偵測漏洞，金融機構需加強資安防護。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "When computer magazines were still king",
    "link": "https://www.fastcompany.com/91643398/computer-magazine-history",
    "date": "2026-12-15",
    "excerpt": "In 1996, the World Wide Web was still emerging as a communications medium. But it had already become a cultural phenomenon. Millions of people who weren’t yet online wanted instructions on how to make their way there.…",
    "titleZh": "1996 年電腦雜誌仍稱王：網路崛起的文化現象",
    "takeaway": "早期媒體形態提醒企業關注新興平台的內容需求。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "OpenAI’s Skydive AI model can see your screen, listen to your commands, and operate desktop software in real time",
    "link": "https://www.fastcompany.com/91658001/openai-skydive-ai-model-release",
    "date": "2026-12-15",
    "excerpt": "OpenAI may have finally delivered on the long-sought-after goal of controlling a computer using one’s voice. The company announced on Monday an AI -powered computer-use interface called Skydive, which is presented as a…",
    "titleZh": "OpenAI Skydive AI 能即時看螢幕、聽指令、操作桌面軟體",
    "takeaway": "語音控制與螢幕感知將改變工作流程與軟體介面設計。"
  },
  {
    "source": "Fast Company",
    "group": "strategy",
    "title": "Chipotle vows it will ‘transition to a new cooking procedure’ as grill rollout provokes a customer backlash",
    "link": "https://www.fastcompany.com/91657949/chipotle-vows-it-will-transition-to-a-new-cooking-procedure-as-customers-express-safety-concerns-over-grills",
    "date": "2026-12-15",
    "excerpt": "Chipotle fans on social media are pushing back on its rollout of new grills, and the fast-casual Mexican chain has taken notice. Backlash over Chipotle ’s appliances, which replace traditional flat-top grills with…",
    "titleZh": "Chipotle 因新烤爐程序遭客訴，承諾轉換烹飪方式",
    "takeaway": "產品改變需提前測試與溝通，避免品牌形象受損。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "Oracle said it immediately sold Microsoft’s abandoned GPUs",
    "link": "https://techcrunch.com/2026/12/14/oracle-said-it-immediately-sold-microsofts-abandoned-gpus/",
    "date": "2026-12-15",
    "excerpt": "Oracle confirmed on Monday that Microsoft wound down a large contract to use Oracle's cloud. But the database giant says it had the last, profitable laugh.",
    "titleZh": "Oracle 表示立即出售微軟棄用的 GPU",
    "takeaway": "資產快速變現顯示雲端硬體市場的供需波動。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "Oracle thumbs its nose at AI bears, says it’s ‘fully funded’ through 2030 for its AI build-out",
    "link": "https://techcrunch.com/2026/12/14/oracle-thumbs-its-nose-at-ai-bears-says-its-fully-funded-through-2030-for-its-ai-build-out/",
    "date": "2026-12-15",
    "excerpt": "Still, Oracle's remaining performance obligations illustrate the gap between capital expenditures and revenue.",
    "titleZh": "Oracle 向 AI 熊市挑戰，宣稱資金充足至2030年",
    "takeaway": "長期資金布局讓 Oracle 在 AI 競爭中保持韌性。"
  },
  {
    "source": "TechCrunch",
    "group": "tech",
    "title": "Kodiak AI makes the leap to commercial driverless trucking on public highways",
    "link": "https://techcrunch.com/2026/12/14/kodiak-ai-makes-the-leap-to-commercial-driverless-trucking-on-public-highways/",
    "date": "2026-12-15",
    "excerpt": "A driverless big rig is carrying goods daily for Ikea on a stretch of highway in Texas without a human safety operator behind the wheel.",
    "titleZh": "Kodiak AI 在公路上實驗商業自動駕駛卡車",
    "takeaway": "自動駕駛貨運進入商業化階段，物流成本或大幅下降。"
  },
  {
    "source": "The Verge",
    "group": "tech",
    "title": "State AGs sue to block federal rule governing sports betting on prediction markets",
    "link": "https://www.theverge.com/policy/1056094/states-sue-cftc-block-federal-rule",
    "date": "2026-12-15",
    "excerpt": "A group of 24 state attorneys general is suing to block a federal rule that would allow prediction markets, like Kalshi and Polymarket, to offer sports gambling, as reported earlier by Reuters. In a lawsuit filed on…",
    "titleZh": "州檢察長起訴阻止聯邦規則允許預測市場體育博彩",
    "takeaway": "法規爭議可能限制新興金融產品的市場擴張。"
  },
  {
    "source": "The Verge",
    "group": "tech",
    "title": "Kodiak launches daily driverless freight runs in Texas",
    "link": "https://www.theverge.com/transportation/1055949/kodiak-ai-driverless-trucks-ikea-freight-texas",
    "date": "2026-12-15",
    "excerpt": "Kodiak AI has officially pulled the human safety driver out of its long-haul semitrucks on public highways, launching daily driverless freight operations for Ikea between Dallas and Houston. The inaugural run took place…",
    "titleZh": "Kodiak 在德州啟動每日無人貨運營運",
    "takeaway": "無人卡車正式上路，顯示技術與安全監管的同步進展。"
  },
  {
    "source": "Wired",
    "group": "tech",
    "title": "The Internet Turned on Chipotle’s New ‘Teflon’ Grill. Lots of Fast-Food Chains Use It",
    "link": "https://www.wired.com/story/the-internet-turned-on-chipotles-new-teflon-grill-lots-of-fast-food-chains-use-it/",
    "date": "2026-12-15",
    "excerpt": "After weeks of outrage, Chipotle has ditched a new clamshell grill design that has been an uncontroversial staple of McDonald’s, Chili’s, and other fast-food restaurants for years.",
    "titleZh": "網路對 Chipotle 新『特氟龍』烤爐發起攻擊，其他速食連鎖也使用相同設備",
    "takeaway": "公共輿論可迅速放大產品缺陷，危機管理必須即時。"
  },
  {
    "source": "Wired",
    "group": "tech",
    "title": "Mexican Cattle Ranchers Are Using Kalshi to Hedge Against Screwworms",
    "link": "https://www.wired.com/story/mexican-cattle-ranchers-are-using-kalshi-to-hedge-against-screwworms/",
    "date": "2026-12-15",
    "excerpt": "A flesh-eating parasite has disrupted the cross-border cattle trade. Now, ranchers are wagering on when they could sell their livestock to the US.",
    "titleZh": "墨西哥牧場主利用 Kalshi 對蠅蛆風險對沖",
    "takeaway": "預測市場成為農業風險管理新工具，跨境貿易受益。"
  },
  {
    "source": "Lenny's Newsletter",
    "group": "growth",
    "title": "🎙️ How I AI: GPT-6.3 Astra review + How Metaview hit 90% AI adoption company-wide",
    "link": "https://www.lennysnewsletter.com/p/how-i-ai-gpt-63-astra-review-how",
    "date": "2026-12-15",
    "excerpt": "Your weekly listens from How I AI, part of the Lenny’s Podcast Network",
    "titleZh": "How I AI：GPT-6.3 Astra 評測 + Metaview 全公司 90% AI 採用",
    "takeaway": "高階模型與全員 AI 採用顯示企業內部 AI 成熟度提升。"
  },
  {
    "source": "Lenny's Newsletter",
    "group": "growth",
    "title": "A grounding conversation on what AI is not changing | Jeff Patton",
    "link": "https://www.lennysnewsletter.com/p/a-grounding-conversation-on-what",
    "date": "2026-12-13",
    "excerpt": "Listen now (77 mins) | Jeff Patton on ditching the user story template, “dancing bearware,” and the two things every great product team does",
    "titleZh": "Jeff Patton 討論 AI 不會改變的事與產品團隊的兩大關鍵",
    "takeaway": "即使有 AI，核心產品流程與團隊協作仍是成功關鍵。"
  },
  {
    "source": "HubSpot Blog",
    "group": "growth",
    "title": "Grounding AI: What it is and why marketers should care",
    "link": "https://blog.hubspot.com/marketing/grounding-ai",
    "date": "2026-12-14",
    "excerpt": "Grounding AI connects a generative AI system to real, external information so that its answers are based on trusted, approved evidence.",
    "titleZh": "Grounding AI：什麼是它、為何行銷人員應在意",
    "takeaway": "將生成式 AI 與真實資料連結，提高行銷決策可信度。"
  },
  {
    "source": "HubSpot Blog",
    "group": "growth",
    "title": "How to create advanced marketing performance reports in HubSpot",
    "link": "https://blog.hubspot.com/marketing/create-advanced-reports-marketing-performance",
    "date": "2026-12-14",
    "excerpt": "Leaders want to know what marketing contributes to pipeline and revenue, but much marketing reporting stops at clicks and opens. Marketers need advanced performance reporting to connect their work to deals, defend their…",
    "titleZh": "如何在 HubSpot 建立進階行銷績效報表",
    "takeaway": "深入報表能把行銷活動直接對應到營收，提升預算說服力。"
  },
  {
    "source": "Shopify Blog",
    "group": "growth",
    "title": "What Is TikTok Creator Next? How To Monetize TikTok in 2027",
    "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9zdlAwZ3VXSGpnRl82T1pjd3F6bkZkby1qOHBGV01MUTl2dTRpT2Znd0JSRFA3WkFiakZ0RGpOR0NNdGJfb3ZUOERYNmduZFFUNFNBNjFLR2RMVmF2?oc=5",
    "date": "2026-12-15",
    "excerpt": "",
    "titleZh": "TikTok Creator Next 是什麼？2027 年如何變現 TikTok",
    "takeaway": "平台創作者經濟持續演進，品牌可透過新工具獲利。"
  },
  {
    "source": "Shopify Blog",
    "group": "growth",
    "title": "What Is a Trademark? Definition and Guide (2027)",
    "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFB3eHdlLVJtWW9DOENUVDJKTVg5SEJtYmJvaVlmZjN1dHVuNEtnOEdGaTluaHp2YUdsQW5EU1p4a3NaSEt4WkNDeGRjUjJ5Z0FzaGhMWjM4YjVZOVZn?oc=5",
    "date": "2026-12-11",
    "excerpt": "",
    "titleZh": "什麼是商標？定義與指南（2027）",
    "takeaway": "商標保護仍是品牌資產管理的基礎，需定期檢視。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "This $250 Accessory Transformed My Writing. Here’s What 3 Years With the Qwerkywriter Taught Me.",
    "link": "https://www.entrepreneur.com/building-a-business/this-250-accessory-transformed-my-writing-heres-what-3-years-with-the-qwerkywriter-taught-me",
    "date": "2026-12-15",
    "excerpt": "It's heavy, loud and pricey, yet it's been on my desk for three years.",
    "titleZh": "這款 250 美元配件改變我的寫作：Qwerkywriter 三年使用心得",
    "takeaway": "高價硬體若能提升創作效率，值得企業考慮投資。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "Your Business May Be Showing Up in AI Search — But Is It Bringing in Clients? Here’s How to Find Out.",
    "link": "https://www.entrepreneur.com/building-a-business/marketing/your-business-may-be-showing-up-in-ai-search-but-is-it-bringing-in-clients-heres-how-to-find-out",
    "date": "2026-12-15",
    "excerpt": "Keeping business information accurate, sharing helpful content, and tracking results regularly help firms see which marketing efforts are worth investing in.",
    "titleZh": "你的企業可能出現在 AI 搜尋結果中，但是否帶來客戶？",
    "takeaway": "AI 搜尋曝光需配合轉換追蹤，才能證明行銷投資回報。"
  },
  {
    "source": "Entrepreneur",
    "group": "smb",
    "title": "Agentic SEO Is Here — and It’s Growing. Is Your Business Ready?",
    "link": "https://www.entrepreneur.com/business-news/tech/agentic-seo-is-here-and-its-growing-is-your-business-ready",
    "date": "2026-12-15",
    "excerpt": "What happens when AI agents search for your customers in 2027?",
    "titleZh": "Agentic SEO 正式登場且持續成長：你的企業準備好嗎？",
    "takeaway": "AI 代理搜尋將改寫 SEO 生態，企業需調整關鍵字策略。"
  },
  {
    "source": "Small Business Trends",
    "group": "smb",
    "title": "Conflict Resolution Tips That Work for Small Businesses",
    "link": "https://smallbiztrends.com/conflict-resolution-tips/",
    "date": "2026-12-15",
    "excerpt": "Discover practical conflict resolution tips for small businesses to address disagreements, improve communication, and build a stronger, more productive team.",
    "titleZh": "小企業衝突解決技巧",
    "takeaway": "有效衝突管理提升團隊協作與營運效率。"
  },
  {
    "source": "Small Business Trends",
    "group": "smb",
    "title": "How to Build Engaged Online Communities That Last",
    "link": "https://smallbiztrends.com/online-communities/",
    "date": "2026-12-15",
    "excerpt": "Learn how to build lasting online communities by fostering meaningful connections, encouraging engagement, and creating a space where members thrive.",
    "titleZh": "如何打造持久的線上社群",
    "takeaway": "建立活躍社群可增強客戶黏著與口碑行銷。"
  }
];
