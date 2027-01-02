// 業師・職涯資源：以政大商學院 OSAAS（osaas.commerce.nccu.edu.tw）為主要來源，每週手動更新一次（說「跑業師雷達」）
// cat：商學院／職涯中心／校內其他／校外（網站的篩選按鈕依這欄自動產生）
// 每筆：regStart / regEnd 為報名期間（YYYY-MM-DD，可留空）；status: "tbd" 代表下一梯次還沒公布
// grad：碩士生能不能參加（"可"／"優先"／"待確認"）；fintech：1–3，跟金融科技的關聯度
// regEnd 有填的會顯示倒數，也會自動出現在私人行事曆；verify: true 代表二手資料，報名前請看官方公告
window.CD = window.CD || {};
window.CD.mentorsUpdated = "2027-01-03";
window.CD.mentors = [
  {
    id: "osaas-counseling", cat: "商學院", name: "一對一職涯諮詢",
    org: "商學院 OSAAS", grad: "可", fintech: 3,
    status: "tbd", when: "上學期已結束；下學期諮詢在 4–5 月，報名時間待公布・每次 40 分鐘",
    what: "政大商學院校友顧問一對一諮詢。報名後 3 個工作天內要到 818 室繳 300 元保證金，出席後退還；爽約會被停權。",
    who: "上學期顧問有郭信宏（蝦皮金流）、張喆（Microsoft 雲端與 AI，曾任職花旗）、傅肇弘（PIMCO）、李青洋（瑞銀）、許維浩（創投）、彭怡翔（Gogolook）、王任澤（Ogilvy 數據）",
    contact: "陳助教 02-2939-3091 #88826・osaas@nccu.edu.tw",
    link: "https://osaas.commerce.nccu.edu.tw/counseling"
  },
  {
    id: "cd-consultant", cat: "職涯中心", name: "業師諮詢面對面",
    org: "政大職涯中心", grad: "可", fintech: 1,
    status: "tbd", when: "1 月上旬班表沒有開放時段，下一梯待公布",
    what: "免費一對一，每人限 1 場；爽約會被取消之後的資格。",
    link: "https://cd.nccu.edu.tw/career_consultant"
  },
  {
    id: "ai-internship", cat: "職涯中心", name: "AI 課程實習「生成式 AI 應用專題」115-2",
    org: "政大職涯中心・應數系", grad: "可", fintech: 3,
    regEnd: "2027-01-11", when: "1/11 前投履歷・1/15 前面試・1/18 前填志願・1/25 公告錄取・3 學分",
    what: "企業出題、3–5 人一組做 AI 專案，2 月到 6 月。金融業有三家：中國信託「A2A × Agentic Payments」（5 名、遠距、無給薪、只看書審）、國泰金控「AI 知識萃取」（3 名、時薪 230 元、每週 24 小時）、全球人壽（3 名、每週 2.5 天）。另有研華（1/4 就截止）、和碩、Deloitte 等。履歷要照各職缺寫的方式投，不是都在平台上送出。",
    contact: "02-2939-3091 #63298", link: "https://cd.nccu.edu.tw/ai_course_internship"
  },
  {
    id: "sinopac-2027", cat: "校外", name: "2027 第六屆永豐金控商業競賽",
    org: "永豐金控・政大金融科技研究中心", grad: "可", fintech: 3,
    regEnd: "2027-03-03", when: "3/31 公告決賽 8 隊・4–5 月工作坊與決賽・3–5 人一隊",
    what: "分析永豐的數位金融產品，提出新的服務、商業模式或行銷方案，交 10 頁以內的企劃書。可跨校系組隊，在職專班不能參加；報名後不能換人。冠軍 10 萬元，並有永豐實習資格。",
    contact: "ftrc@nccu.edu.tw・02-2939-3091 #65105／#65390", link: "https://www.ftrc.nccu.edu.tw/news/display/29"
  },
  {
    id: "ctbc-8schools", cat: "校內其他", name: "中信 × 八校聯盟 金融科技趨勢與創新課程",
    org: "政大金融科技研究中心・中信金控", grad: "待確認", fintech: 3, status: "tbd",
    when: "已連續五年合作・115-2 是否開課待確認",
    what: "中信會指派企業導師，期末有創新提案競賽（上一屆 238 人、37 組，首獎 5 萬元，由政大團隊拿下）；另有實習名額與創新參訪營。",
    contact: "政大金融科技研究中心", link: "https://www.ftrc.nccu.edu.tw/news/display/24"
  },
  {
    id: "taipei-youth", cat: "校外", name: "臺北青年職涯諮詢＋職涯進修補助",
    org: "臺北市青年局", grad: "可", fintech: 1,
    regStart: "2027-01-10", regEnd: "2027-11-30", when: "補助每年 1/10–11/30 受理・申請前要先完成職涯諮詢",
    what: "18 到未滿 30 歲、設籍臺北市 6 個月以上；課程學費最高補助 1 萬元。",
    link: "https://www.yourator.co/articles/801?locale=en", verify: true
  },
  {
    id: "esg-internship", cat: "職涯中心", name: "ESG 跨領域實習課程",
    org: "政大職涯中心", grad: "可", fintech: 2, status: "tbd",
    when: "115-2 職缺還沒公布・3 學分・大三以上含碩士生",
    what: "上一輪有南山人壽、Deloitte、安侯永續、鴻海、華碩等職缺。",
    link: "https://cd.nccu.edu.tw/esg_course_internship"
  },
  {
    id: "domestic-internship", cat: "職涯中心", name: "政植計畫國內實習",
    org: "政大職涯中心", grad: "可", fintech: 2,
    when: "職缺不定期上架",
    what: "有政大限定的實習職缺。",
    contact: "02-2939-3091 #63297", link: "https://cd.nccu.edu.tw/domestic_internship/collaboration_job"
  },
  {
    id: "youth-career", cat: "校外", name: "台灣就業通「YOUTH 職涯」線上諮詢",
    org: "勞動部", grad: "可", fintech: 1,
    when: "隨時線上預約",
    what: "職涯顧問線上一對一諮詢，免費。",
    contact: "02-8995-6000", link: "https://www.mol.gov.tw/1607/1632/1633/86334/"
  },
  {
    id: "adplist", cat: "校外", name: "ADPList 線上 mentor",
    org: "ADPList", grad: "可", fintech: 2,
    when: "隨時預約・線上視訊",
    what: "免費的國際 mentor 平台，台灣約 97 位以上 mentor；以設計、產品、工程為主，金融科技 mentor 要在平台上自己搜尋。",
    link: "https://adplist.org/mentors/location/taiwan"
  },
  {
    id: "osaas-mentor", cat: "商學院", name: "商學院企業導師計畫",
    org: "商學院 OSAAS・EMBA 校友會", grad: "優先", fintech: 3,
    regStart: "2026-09-16", regEnd: "2026-10-04", when: "計畫期間 10 月–隔年 6 月・下一屆推估 2027 年 9 月中報名",
    what: "8 位 EMBA 校友導師各帶 6–10 人，有企業參訪、座談和面談。115 學年金融導師有 4 位，另有資訊科技、軟體各 1 位。已錄取財管系或 MBA 企業導師計畫的人不能重複申請。",
    contact: "osaas@nccu.edu.tw・02-2939-3091", link: "https://osaas.commerce.nccu.edu.tw/mentor"
  },
  {
    id: "career-month", cat: "職涯中心", name: "政大徵才月 2027",
    org: "政大職涯中心", grad: "可", fintech: 2,
    regStart: "2027-03-02", regEnd: "2027-03-26", when: "企業說明會 3/2–3/26・徵才博覽會 3/19",
    what: "約 60 場企業說明會，另有企業參訪、工作坊和系列講座。",
    link: "https://cd.nccu.edu.tw/career_month"
  },
  {
    id: "overseas-subsidy", cat: "職涯中心", name: "海外實習補助",
    org: "政大職涯中心", grad: "可", fintech: 1,
    regEnd: "2027-05-31", when: "每年 5/31 前申請・需連續實習 30 天以上",
    what: "在學學生取得海外機構實習資格就能申請，要附系所蓋章的申請表、實習計畫書和機構同意證明。金額頁面沒寫。",
    contact: "02-2939-3091 #63257", link: "https://cd.nccu.edu.tw/overseas_internship/scholarships"
  },
  {
    id: "sherolab", cat: "校內其他", name: "英雄實驗室（師徒制）",
    org: "政大 X 實驗學院", grad: "待確認", fintech: 1, status: "tbd",
    when: "「114學年度 學生登錄系統」已停止收件",
    what: "約 30 位業師的師徒制；頁面只寫「設籍 NCCU」，研究生能不能參加要再確認。",
    contact: "yenchenh@nccu.edu.tw・02-2939-3091 #62605", link: "https://sherolab.nccu.edu.tw"
  }
];

// OSAAS 最新公告（每週更新時重抓 /news 前 2–3 頁，只留跟職涯、實習、說明會有關的；end 過了網站會自動隱藏）
window.CD.osaasNews = [
  { title: "溫世仁文教基金會 NXT Fresh 人才培育計畫 春季班（免費，碩博士可）", kind: "培訓", end: "2027-01-13", link: "https://osaas.commerce.nccu.edu.tw/news/view/570" },
  { title: "廣達儲備幹部 MA 線上說明會（1/12、1/26）", kind: "說明會", end: "2027-01-26", link: "https://osaas.commerce.nccu.edu.tw/news/view/566" },
  { title: "台積電 2027 Finance Intern 實習生（截止日未公布）", kind: "徵才", end: "", link: "https://osaas.commerce.nccu.edu.tw/news/view/567" },
  { title: "施羅德投資 多元資產團隊 半年期實習（截止日未公布）", kind: "徵才", end: "", link: "https://osaas.commerce.nccu.edu.tw/news/view/562" }
];

// 學分／專長學程：只放碩士生（科智所，屬商學院）能申請的；ineligible 是查過只收學士班的，unchecked 是還沒查資格的
// 欄位同上：regStart / regEnd / status: "tbd"；credits 學分數；fit 1–3 跟目前規劃（金融科技 × 供應鏈 × 行銷）的契合度
window.CD.programs = [
  {
    id: "p-fintech", name: "金融科技專長學程", org: "商學院・金融科技研究中心", school: "商學院",
    credits: "15 學分（最新細則；115-2 公告仍寫 21）", grad: "可（大二以上與碩士生）", fit: 3, status: "tbd",
    when: "115-2 已在 2026/12/20 截止，2027 年 1 月公布錄取；每年 6 月、11 月公告申請",
    what: "科智所等九個系所一起開課，會結合業界提供實習機會。審查看修課、金融競賽、活動參與和實習經驗，不只看成績；每學年最多收 150 名。",
    contact: "黃助理 02-2939-3091 #65504",
    link: "https://www.ftrc.nccu.edu.tw/fintech/display/1"
  },
  {
    id: "p-scm", name: "供應鏈管理專長學程（碩士班）", org: "商學院", school: "商學院",
    credits: "9 學分（五門選三）", grad: "可（全校碩一、碩二）", fit: 3, status: "tbd",
    when: "115 學年報名已在 2026/12/31 截止；可以寫信問能不能補件，或等 116 學年",
    what: "課程有作業管理、策略性生產與作業管理、供應鏈整合、供應鏈管理實務、供應鏈管理，五門選三。",
    perks: "學程生可申請大聯大獎學金 10 萬元，附大聯大控股實習；每年第二學期公告，大學部、碩士班各 1 名。",
    contact: "scm@nccu.edu.tw", link: "https://commerce.nccu.edu.tw/zh_tw/feature/feature6/DProgram2"
  },
  {
    id: "p-sustain", name: "企業永續經營與永續金融專長學程", org: "商學院", school: "商學院",
    credits: "待確認", grad: "商學院碩士生可", fit: 3, status: "tbd",
    when: "每年 4 月中–5 月下旬報名（2026 年是 4/13–5/22），6 月公布錄取",
    what: "永續金融和金融科技互補，ESG 也能接上原本的研究方向。資格寫「本校大學部及商學院碩士生」，送件前跟承辦人確認。",
    link: "https://sp.nccu.edu.tw/"
  },
  {
    id: "p-marketing", name: "行銷學程（碩士班）", org: "企管系", school: "商學院",
    credits: "18 學分（必修行銷管理、消費者行為、行銷研究）", grad: "可（各系所碩士班）", fit: 2, status: "tbd",
    when: "每學期初公告受理，115-2 的公告還沒出來（約 2027 年 2 月）",
    what: "選修有數位與社群媒體行銷、大數據品牌行銷、Google 數位行銷，廣告背景最好上手。結業要學分平均 80 分以上，還要參加 5 場行銷演講。",
    link: "https://ba.nccu.edu.tw/zh_tw/Programs/Programs102/SCMPROG108"
  },
  {
    id: "p-ccis", name: "創新與創造力學分學程", org: "創新與創造力研究中心", school: "其他學院",
    credits: "15 學分（必修「X 創業家」）", grad: "可（學士班、碩士班，不分院系）", fit: 2, status: "tbd",
    when: "每年 10 月招生，下一次約 2027 年 10 月",
    what: "每學年約收 40 人；群修「跨界專題–X 計畫」或「新媒體與創業」擇一。",
    contact: "ccis@nccu.edu.tw・02-2939-3091 #65771", link: "https://ccis.nccu.edu.tw/PageDoc?fid=13582"
  }
];
window.CD.programsIneligible = [
  { name: "創新創業學程", org: "商院創新創業辦公室", link: "https://oie.nccu.edu.tw/program/about" },
  { name: "營運與供應鏈管理學程", org: "企管系", link: "https://ba.nccu.edu.tw/zh_tw/programs/Programs105" },
  { name: "巨量資料分析學程", org: "統計系", link: "https://stat.nccu.edu.tw/zh_tw/Program/BigData/programmethod2" },
  { name: "CFA 核心學程", org: "財管系", link: "https://finance.nccu.edu.tw/zh_tw/Curriculum/admission_06" }
];
window.CD.programsUnchecked = [
  { name: "商業分析微學程", org: "國貿系", link: "https://ib.nccu.edu.tw/zh_tw/Programs/Microprogram/BusinessAnalysis" },
  { name: "管理會計（CIMA）學程", org: "商學院", link: "https://commerce.nccu.edu.tw/zh_tw/feature" }
];
window.CD.programsSource = "https://commerce.nccu.edu.tw/zh_tw/feature";
