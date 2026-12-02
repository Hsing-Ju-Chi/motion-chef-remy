# 風格 D｜絢彩鐳射 Holo Chrome

冷調、精準、有未來感。科技、AI 工具、新品發表類帳號用。

## 色票
| token | 值 | 用途 |
|---|---|---|
| --bg | #0B0C14 | 舞台底（近黑藏青） |
| --sur | #141A3E | 卡面（深藏青） |
| --ink | #F4F5FF | 主文字（冷白） |
| --sub | #9FB4FF | 次要文字（霧藍） |
| --acc / --acc2 | #4F6BFF / #7C6CFF | 強調（藍／藍紫）：底線、數據重點、小圖示 |
| --holo1 / --holo2 / --holo3 / --holo4 | #9FB4FF / #FF8AD8 / #7FF4FF / #C9B6FF | 鐳射光譜四色，只放在 conic-gradient 裡流動，不單獨當大面積實色 |

## 字體與形狀
- 字體：LINE Seed TW 800 為主、700 為輔；英數大字字距收緊（letter-spacing -.01em），英文小標全大寫、字距 .3em 起
- 主標題或關鍵字吃鐳射材質（`background-clip:text; color:transparent`），其餘文字用冷白；一個畫面鐳射字最多一組
- 卡片：深藏青卡面＋3px 鐳射細框，圓角 32–40px。做法是雙層背景：
  `border:3px solid transparent; background:linear-gradient(160deg,#1A2150,var(--sur)) padding-box, conic-gradient(from var(--ang),var(--holo1),var(--holo2),var(--holo3),var(--holo4),var(--holo1)) border-box`
- 形狀以正圓、細圓環、圓角方卡為主。圓球上的鐳射把 conic 的中心移到高光位置（`conic-gradient(from … at 35% 30%, …)`），再疊一顆白色 radial 高光，色帶接縫就藏在高光下
- 舞台光：中央偏上放一團大範圍藍紫 radial 光（--acc2，透明度 .2 上下），只有一團、靜止不動

## 動作個性
- 進場＝失焦到對焦：從 `blur(18px)`、`translateY(46px)`、`scale(1.06)`、透明，0.8–0.9s 收到清晰，緩動 `cubic-bezier(.16,1,.3,1)`（前段快、尾段長而穩）；不彈跳
- 錯開進場，每個元素差 0.15–0.25s，主標最先
- 全畫面唯一一直在動的是鐳射材質：`@property --ang{syntax:'<angle>';inherits:true;initial-value:0deg}` 掛在 `.stage` 上，5s 一圈 linear，所有鐳射面共用同一個角度，顏色才會一起流
- 進場的 filter 動畫和柔光的 drop-shadow 分在內外兩層（外層進場、內層柔光），同一層會互相覆蓋
- 進場包裝層用 `position:absolute; inset:0`，進場期間的 transform 才不會改變裡面元素的定位基準
- 落定元素上 `.u-breathe`

## 質感層（必上）
- 顆粒：`.q-grain` 的 opacity 降到 .35（比午夜電影輕，避免吃掉光譜）
- 暗角：`.q-vignette` 照 base.html 預設
- 柔光：鐳射元素加 `filter:drop-shadow(0 0 6px rgba(201,182,255,.5)) drop-shadow(0 0 22px rgba(79,107,255,.3))`
- 和 15 霓虹光暈的分別：霓虹是光從字裡透出來；鐳射是光在表面流動。同一個畫面二選一
- SFX 選 shimmer／glass_tap／phaser_up／whoosh_deep 系，避免木質、紙感與卡通 pop
