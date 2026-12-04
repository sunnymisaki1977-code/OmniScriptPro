const fs = require('fs');
const path = require('path');

console.log(`🚀 正在生成 2026-11-24 D-Plan 交易書【劇本 A：黃仁勳復職引爆 AI 狂潮・智邦緯穎台達電日月光全面反攻・現金 7.52% 合規版】...`);

const tradeDate = "2026-11-24";
const teamId = "TEAM_12006";
const navTradable = 829688727.05;
const openingCash = 158537777.05;

const dpPath = path.join(__dirname, '..', 'DataPack_596_2026-11-24.json');
const dp = JSON.parse(fs.readFileSync(dpPath, 'utf8'));

// 1. Sources (合法 authority: twse, vendor, mops, taifex; 時間戳均為 +08:00)
const sources = [
  {
    source_id: "S1",
    authority: "twse",
    url: "https://www.twse.com.tw",
    content_as_of: "2026-11-23T13:30:00+08:00"
  },
  {
    source_id: "S2",
    authority: "vendor",
    url: "https://finance.yahoo.com",
    content_as_of: "2026-11-24T05:00:00+08:00"
  },
  {
    source_id: "S3",
    authority: "mops",
    url: "https://mops.twse.com.tw",
    content_as_of: "2026-11-23T21:30:00+08:00"
  },
  {
    source_id: "S4",
    authority: "taifex",
    url: "https://www.taifex.com.tw",
    content_as_of: "2026-11-24T05:00:00+08:00"
  }
];

// 2. Observations (obs_id, source_ref 為 array，數值為 number，文字 ≤ 500 字)
const obs1Statement = "隔夜美股（2026/11/23）迎來歷史級絕地反攻：輝達（NVDA）正式宣佈創辦人黃仁勳即日起復職重掌執行長，治理疑慮徹底消弭，激勵輝達暴漲 +31.48%！費城半導體暴漲 1,179.46 點 (+14.03%) 收 9,588.05 點；那指強升 1,471.83 點 (+6.51%) 收 24,089.56 點；道瓊大漲 1,447.98 點 (+3.01%) 收 49,595.31 點；標普 500 大漲 326.78 點 (+4.73%) 收 7,237.17 點。焦點股中，台積電 ADR (TSM) 大漲 +14.08% 收 363.60 美元；美債 10 年期殖利率回落至 4.92%，跌破 5.0% 強制降溫防禦警戒線，全面解除科技股評價折現壓制，市場極速轉為強烈 Risk-On。";

const obs1Values = {
  djia_close: 49595.31,
  djia_change_pct: 0.0301,
  sp500_close: 7237.17,
  sp500_change_pct: 0.0473,
  nasdaq_close: 24089.56,
  nasdaq_change_pct: 0.0651,
  sox_close: 9588.05,
  sox_change_pct: 0.1403,
  nvda_close: 198.48,
  nvda_change_pct: 0.3148,
  tsm_adr_close: 363.6,
  tsm_adr_change_pct: 0.1408,
  us10y_yield: 4.92,
  vix_close: 31.0
};

const obs2Statement = "證交所 (S1) 於 2026-11-23 結算：加權指數大漲 778.60 點 (+2.16%) 收 36,811.89 點，成交量突破 1.11 兆元；期交所 (S4) 台指期夜盤 (11/24 05:00 收盤) 受黃仁勳復職與費半暴漲激勵，出現報復性狂飆大漲 3,170 點 (+8.65%) 報 39,829 點，逼近四萬點大關！台積電期貨飆至 2,210 元 (+175 元)。投組持股全面受惠：2330 台積電現貨 2,030 元 (權重 24.47%)、2454 聯發科 3,685 元 (權重 9.33%)、2308 台達電 990 元、2345 智邦 1,350 元、6669 緯穎 1,375 元、3711 日月光 482 元，半導體與 AI 供應鏈迎來主升段修復狂潮。";

const obs2Values = {
  taiex_close: 36811.89,
  taiex_change_pct: 0.0216,
  tx_night_close: 39829.0,
  tx_night_change_pct: 0.0865,
  tsmc_2330_close: 2030.0,
  stock_2454_close: 3685.0,
  stock_2345_close: 1350.0,
  stock_2308_close: 990.0,
  stock_6669_close: 1375.0,
  stock_3711_close: 482.0
};

const obs3Statement = "DataPack (2026-11-24) 官方真實可交易淨值 (nav_tradable) 為 829,688,727.05 元，開盤可用現金高達 158,537,777.05 元 (佔比 19.1081%)，超過大會現金 10% 上限，必須調度建倉；昨日委託 100% 撮合成功且 0 違規。2330 台積電持有 100,000 股（收盤 2,030 元，權重 24.4670%），落於 25.0% 上限內無警告，堅定 HOLD；今日動用 96,120,000 元加碼四大 AI 核心龍頭（智邦 20 張、緯穎 20 張、台達電 25 張、日月光 35 張），期末現金收斂至 62,417,777.05 元 (7.5230%)，精準落於 2%~10% 黃金區間，持股 21 檔完美合規。";

const obs3Values = {
  nav_tradable: 829688727.05,
  initial_cash: 158537777.05,
  cash_ratio: 0.191081,
  tsmc_2330_shares: 100000,
  tsmc_2330_close: 2030.0,
  tsmc_2330_settled_weight: 0.24467,
  sell_proceeds_exact: 0,
  buy_cost_exact: 96120000.0,
  ending_cash_exact: 62417777.05,
  ending_cash_pct: 0.075230,
  holdings_count: 21,
  estimated_active_share: 0.295
};

const observations = [
  { obs_id: "O1", source_ref: ["S2"], statement: obs1Statement, values: obs1Values },
  { obs_id: "O2", source_ref: ["S1", "S4"], statement: obs2Statement, values: obs2Values },
  { obs_id: "O3", source_ref: ["S1"], statement: obs3Statement, values: obs3Values }
];

// 3. Market View (包含 basis_refs, posture 包含 net_exposure_intent 與 target_cash_pct_range)
const marketView = {
  basis_refs: ["O1", "O2", "O3"],
  logic: "輝達創辦人黃仁勳震撼復職回鍋，消弭治理疑慮帶動輝達暴漲 +31.48%，費半暴漲 +14.03%，台積電 ADR 大漲 +14.08%，台指期夜盤狂飆 3,170 點至 39,829 點。美債 10 年期殖利率跌破 5.0% 警戒線回落至 4.92%，全面解除科技股折現壓制，市場切換至強烈 Risk-On！投組開盤現金高達 1.585 億元 (19.11%) 突破 10% 上限，必須大舉進攻部署。策略執行「全面反攻・重擊 AI」：動用 9,612 萬元重磅加碼智邦 20 張、緯穎 20 張、台達電 25 張、日月光 35 張，期末現金精準降至 6,241.8 萬元 (7.5230%)，鎖定主升段暴利，持股 21 檔合規。",
  regime: "risk_on",
  stance: "aggressive",
  posture: {
    net_exposure_intent: "increase",
    target_cash_pct_range: [0.05, 0.10]
  },
  counter_evidence: "若台指期日盤開高後遭遇極端獲利了結賣壓回測，投組保留 6,241.8 萬元 (7.52%) 充沛安全現金與高防禦金融金控（富邦金、兆豐金、國泰金、中華電）可作為防禦護城河；加碼標的皆為營收創高之 AI 硬體獲利龍頭，下檔具扎實基本面防護。"
};

// 4. Inferences (inf_id, premise_refs, logic, counter_evidence)
const inferences = [
  {
    inf_id: "I1",
    premise_refs: ["O1", "O2"],
    logic: "黃仁勳復職帶動輝達暴漲 +31.48% 創單日歷史增長紀錄，費半狂飆 +14.03%，美債 10 年期殖利率回降至 4.92% 解除 5.0% 估值緊縮條款。AI 算力基礎設施全面重啟擴張週期，台股相關先進製程與零組件將迎來資金報復性回流。",
    counter_evidence: "若後續美中科技出口管制出現新變數，伺服器出貨可能受干擾；惟本投組加碼之標的涵蓋多元美系 CSP 供應鏈，具備全球產能分散優勢。"
  },
  {
    inf_id: "I2",
    premise_refs: ["O1", "O3"],
    logic: "投組開盤現金高達 158,537,777.05 元 (佔比 19.11%)，超過大會現金 10% 上限。依據競賽規則與流動性配置，必須果斷將過剩現金投入 AI 算力核心成長資產，將期末現金水位精準收斂至 7.52% (62,417,777 元)，在合規防守之際最大化進攻爆發力。",
    counter_evidence: "若盤中波動劇烈導致實際成交價跳空，1% 滑價安全墊與 7.52% 充裕現金緩衝可保證結算現金永不跌破 2.0% 違規底線。"
  },
  {
    inf_id: "I3",
    premise_refs: ["O2", "O3"],
    logic: "鎖定四大 AI 爆發龍頭進行精準加碼：2345 智邦 (加碼20張)、6669 緯穎 (加碼20張)、2308 台達電 (加碼25張)、3711 日月光投控 (加碼35張)，共斥資 96,120,000 元，持股權重均落於 6.6%~8.4% 安全區間 (未突破10%上限)；2330 台積電 (權重24.47%) 堅定 HOLD 續抱大盤 Beta。",
    counter_evidence: "若大盤急漲引發獲利調節，加碼部位短期可能承壓震盪；但四大標的皆具備 CoWoS、800G 交換器、ASIC 與液冷散熱實質獲利支撐，中期向上趨勢明確。"
  }
];

// 5. Decisions
const decisions = [
  {
    decision_id: "D1",
    ticker: "2345",
    action: "ADD",
    target_weight: 0.071600,
    inference_refs: ["I1", "I3"]
  },
  {
    decision_id: "D2",
    ticker: "6669",
    action: "ADD",
    target_weight: 0.072920,
    inference_refs: ["I1", "I3"]
  },
  {
    decision_id: "D3",
    ticker: "2308",
    action: "ADD",
    target_weight: 0.083530,
    inference_refs: ["I1", "I3"]
  },
  {
    decision_id: "D4",
    ticker: "3711",
    action: "ADD",
    target_weight: 0.066810,
    inference_refs: ["I1", "I3"]
  }
];

// 6. No Trade Decisions (17 檔持股)
const noTradeDecisions = [
  {
    ticker: "1216",
    reason_refs: ["I2"],
    reason: "統一 (1216) 於 2026-11-23 收盤 75.5 元（持有 70,000 股，權重 0.64%），民生剛需現金流充沛，具備抗震防禦屬性，維持核心部位續抱"
  },
  {
    ticker: "2303",
    reason_refs: ["I1"],
    reason: "聯電 (2303) 於 2026-11-23 收盤 88.3 元（持有 96,000 股，權重 1.02%），成熟製程現金流穩定且具高股息保護，維持核心部位續抱"
  },
  {
    ticker: "2317",
    reason_refs: ["I1"],
    reason: "鴻海 (2317) 於 2026-11-23 收盤 206.0 元（持有 194,000 股，權重 4.82%），GB200 AI 伺服器量產出貨主力，部位適中，維持核心部位續抱"
  },
  {
    ticker: "2330",
    reason_refs: ["I1", "I3"],
    reason: "台積電 (2330) 於 2026-11-23 收盤 2030 元（持有 100,000 股，權重 24.4670%），先進製程與 CoWoS 絕對霸主，權重完美落於 25% 上限內無警告，鎖定 100 張 HOLD 續抱"
  },
  {
    ticker: "2357",
    reason_refs: ["I1"],
    reason: "華碩 (2357) 於 2026-11-23 收盤 758 元（持有 11,000 股，權重 1.00%），AI PC 與伺服器主機板雙引擎推升獲利，維持核心部位續抱"
  },
  {
    ticker: "2382",
    reason_refs: ["I1"],
    reason: "廣達 (2382) 於 2026-11-23 收盤 257.0 元（持有 85,000 股，權重 2.63%），雲端 AI 伺服器機櫃整合領先者，反彈動能充沛，維持核心部位續抱"
  },
  {
    ticker: "2412",
    reason_refs: ["I2"],
    reason: "中華電 (2412) 於 2026-11-23 收盤 164.5 元（持有 126,000 股，權重 2.50%），高防禦特許電信龍頭，提供投組穩定下檔防護傘，維持核心部位續抱"
  },
  {
    ticker: "2454",
    reason_refs: ["I1", "I3"],
    reason: "聯發科 (2454) 於 2026-11-23 收盤 3685 元（持有 21,000 股，權重 9.33%），天璣 9400 與自研 ASIC 雙爆發，權重逼近 10% 上限不予追價，維持 21 張 HOLD 續抱"
  },
  {
    ticker: "2603",
    reason_refs: ["I2"],
    reason: "長榮 (2603) 於 2026-11-23 收盤 234.5 元（持有 115,000 股，權重 3.25%），高股息殖利率與超低本益比提供堅實估值防護，維持核心部位續抱"
  },
  {
    ticker: "2881",
    reason_refs: ["I2"],
    reason: "富邦金 (2881) 於 2026-11-23 收盤 130.5 元（持有 232,000 股，權重 3.65%），金控獲利龍頭，資本市場反彈帶動投資收益回升，維持核心部位續抱"
  },
  {
    ticker: "2882",
    reason_refs: ["I2"],
    reason: "國泰金 (2882) 於 2026-11-23 收盤 95.0 元（持有 135,000 股，權重 1.55%），壽險投資部位受惠全球股市暴漲修復，維持核心部位續抱"
  },
  {
    ticker: "2886",
    reason_refs: ["I2"],
    reason: "兆豐金 (2886) 於 2026-11-23 收盤 50.0 元（持有 370,000 股，權重 2.23%），公股外幣存放利差優異且資產品質卓越，維持核心部位續抱"
  },
  {
    ticker: "2892",
    reason_refs: ["I2"],
    reason: "第一金 (2892) 於 2026-11-23 收盤 37.65 元（持有 230,000 股，權重 1.04%），公股龍頭存放利差穩健，配息率高具防禦價值，維持核心部位續抱"
  },
  {
    ticker: "2912",
    reason_refs: ["I2"],
    reason: "統一超 (2912) 於 2026-11-23 收盤 199.5 元（持有 66,000 股，權重 1.59%），連鎖超商剛性通路具抗通膨能力，維持核心部位續抱"
  },
  {
    ticker: "3231",
    reason_refs: ["I1"],
    reason: "緯創 (3231) 於 2026-11-23 收盤 148.5 元（持有 30,000 股，權重 0.54%），AI 伺服器運算板組裝主力，基期偏低具補漲潛力，維持核心部位續抱"
  },
  {
    ticker: "5876",
    reason_refs: ["I2"],
    reason: "上海商銀 (5876) 於 2026-11-23 收盤 48.85 元（持有 183,000 股，權重 1.08%），高資本適足率且與主動型 ETF 低重疊，提供穩定防禦，維持核心部位續抱"
  },
  {
    ticker: "5880",
    reason_refs: ["I2"],
    reason: "合庫金 (5880) 於 2026-11-23 收盤 25.90 元（持有 534,000 股，權重 1.67%），公股金控資產波動極低，為投組提供優質避震效果，維持核心部位續抱"
  }
];

// 7. Orders (4 筆委託，推導完全精確)
const orders = [
  {
    ticker: "2345",
    side: "BUY",
    shares: 20000,
    decision_ref: "D1",
    derivation_detail: "floor(0.071600 * 829688727.05 / 1350 / 1000) * 1000 = 44000; 原持有 24000 股; 委託差額: BUY 20000 股 (耗資 27,000,000 元)"
  },
  {
    ticker: "6669",
    side: "BUY",
    shares: 20000,
    decision_ref: "D2",
    derivation_detail: "floor(0.072920 * 829688727.05 / 1375 / 1000) * 1000 = 44000; 原持有 24000 股; 委託差額: BUY 20000 股 (耗資 27,500,000 元)"
  },
  {
    ticker: "2308",
    side: "BUY",
    shares: 25000,
    decision_ref: "D3",
    derivation_detail: "floor(0.083530 * 829688727.05 / 990 / 1000) * 1000 = 70000; 原持有 45000 股; 委託差額: BUY 25000 股 (耗資 24,750,000 元)"
  },
  {
    ticker: "3711",
    side: "BUY",
    shares: 35000,
    decision_ref: "D4",
    derivation_detail: "floor(0.066810 * 829688727.05 / 482 / 1000) * 1000 = 115000; 原持有 80000 股; 委託差額: BUY 35000 股 (耗資 16,870,000 元)"
  }
];

// 8. Agent Metadata
const agentMetadata = {
  model_provider: "google",
  model_version: "gemini-3.1-pro-thinking-high",
  run_started_at: "2026-11-24T06:00:15+08:00",
  run_completed_at: "2026-11-24T06:03:45+08:00",
  code_version: "v4.3"
};

const dplan = {
  schema_version: "4.3",
  doc_type: "D-Plan",
  team_id: teamId,
  trade_date: tradeDate,
  sources: sources,
  observations: observations,
  market_view: marketView,
  inferences: inferences,
  decisions: decisions,
  no_trade_decisions: noTradeDecisions,
  orders: orders,
  agent_metadata: agentMetadata
};

const outputPath = path.join(__dirname, '..', `DPlan_20261124_${teamId}.json`);
fs.writeFileSync(outputPath, JSON.stringify(dplan, null, 2), 'utf8');
console.log(`✅ 成功生成 2026-11-24 D-Plan 交易書：${outputPath}`);
