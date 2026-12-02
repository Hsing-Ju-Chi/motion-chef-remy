# 風格 A｜奶油風 Butter Soft

親和、圓潤、Q 彈。IG 生活系帳號的預設選擇。

## 色票
| token | 值 | 用途 |
|---|---|---|
| --bg | #FFF3E2 | 舞台底（奶油） |
| --sur | #FFFDF8 | 卡面 |
| --ink | #4A3B2C | 主文字（深可可） |
| --sub | #A08662 | 次要文字 |
| --acc | #F5913D | 強調（焦糖橘） |
| --soft1 / --soft2 | #FFD9A8 / #FFC4C4 | 背景光暈色塊 |

## 字體與形狀
- 字體：LINE Seed TW（fonts/ 內附，OFL 授權）800 為主、700 為輔；`font-family:"LINE Seed TW","PingFang TC",sans-serif`
- 圓角大（卡片 22–28px）、卡片外圈 4–5px 白描邊（貼紙感）：`box-shadow:0 0 0 5px #fff, 0 14px 30px rgba(160,110,50,.22)`
- 背景放 1–2 顆大模糊色塊（blur 22px+）製造柔光

## 動作個性
- 進場一律 overshoot：`cubic-bezier(.34,1.56,.64,1)`，起手縮小微旋（scale .3 rotate -6deg）彈到定位
- 落定後元素保持微呼吸；小裝飾（✦ 星星）延遲 0.4s pop
- 節奏輕快：主元素 0.5–0.7s 進場，段與段間隔短

## 質感層
- 不上顆粒與暗角（亮色系減半原則→直接歸零，乾淨才是奶油）
- SFX 選 bubble_pop／notify_pop 系，避免金屬與碎裂重音
