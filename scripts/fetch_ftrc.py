"""政大金融科技研究中心最新消息：抓公告列表，寫成 data/ftrc.js（跟每日市場洞察一起跑）。

本機手動跑：SSL_CERT_FILE=/etc/ssl/cert.pem python3 scripts/fetch_ftrc.py
抓不到或網站改版時直接報錯結束，保留上一次的資料。
"""
import json
import os
import re
from datetime import datetime

from fetch_market import ROOT, TW, clean, fetch

BASE = "https://www.ftrc.nccu.edu.tw/news"
CATS = {"931": "學生專區", "930": "會員專區", "948": "其他資訊"}
ITEM = re.compile(
    r'<a class="news_items" href="(https://www\.ftrc\.nccu\.edu\.tw/news/display/\d+)">.*?<h3[^>]*>(.*?)</h3>\s*<small>(\d{4}-\d\d-\d\d)</small>', re.S)


def items(path=""):
    found = ITEM.findall(fetch(BASE + path).decode("utf-8"))
    assert found, f"{BASE}{path} 一則都沒抓到，網站可能改版了"
    return found


cat_of = {link: name for cid, name in CATS.items() for link, _, _ in items(f"/dataList/{cid}")}
# 順序照中心網站（他們會把舊公告改成新內容，日期不一定準）
news = [{"title": clean(t, 200), "date": d, "cat": cat_of.get(link, "最新消息"), "link": link} for link, t, d in items()][:8]

with open(os.path.join(ROOT, "data", "ftrc.js"), "w", encoding="utf-8") as f:
    f.write("// 政大金融科技研究中心最新消息：由 scripts/fetch_ftrc.py 每天自動產生，請不要手動改\n"
            "window.CD = window.CD || {};\n"
            f"window.CD.ftrcUpdated = {json.dumps(datetime.now(TW).strftime('%Y-%m-%d'))};\n"
            f"window.CD.ftrcNews = {json.dumps(news, ensure_ascii=False, indent=2)};\n")
print(f"金融科技研究中心 {len(news)} 則")
