# 風格 C｜手帳拼貼 Washi Craft

活潑、手作、親手感。日常記錄與教學帳號用。

## 色票
| token | 值 | 用途 |
|---|---|---|
| --bg | #F7F2E8 | 紙感底 |
| --sur | #FFFEFA | 便條紙／拍立得白 |
| --ink | #3E3428 | 主文字 |
| --mark | #FFE27A | 螢光筆黃 |
| --tape1 / --tape2 | #F5B0C4 / #A8D8C8 | 紙膠帶粉／綠 |

## 字體與形狀
- 粗圓黑體（LINE Seed TW 800 或 PingFang 800）；重點詞背後壓螢光筆色塊（傾 -1deg、蓋字下半）
- 元素全部帶 1–3deg 隨機傾角；便條紙直角小圓角（3–4px）＋紙陰影
- 紙膠帶＝半透明斜紋條（repeating-linear-gradient 45deg 雙色），壓在卡片角上（z-index 高於卡）
- 數據卡做成拍立得（白框、下方留寬、手寫感圖說）；背景鋪細點陣（radial-gradient 1px 點、15–18px 間距）

## 動作個性
- 進場歪斜甩入：起手 rotate ±8deg scale .5，`cubic-bezier(.34,1.4,.5,1)` 回正
- 線條類用描邊畫入（stroke-dashoffset）；螢光筆色塊從左 scaleX 掃出
- 小裝飾（✿ ☆）錯開延遲輕輕 pop

## 質感層
- 不上顆粒暗角（紙感自帶質地）；SFX 選 paper_fan／page_flip／pen_scratch／camera_shutter 系
