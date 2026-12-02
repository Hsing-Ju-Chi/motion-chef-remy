# 風格 B｜午夜電影 Midnight Cinema

穩重、高級、慢。知識型與質感型帳號用。

## 色票
| token | 值 | 用途 |
|---|---|---|
| --bg | #0A0A0E | 舞台底（近黑） |
| --ink | #F2EAD8 | 主文字（米白） |
| --acc | #D8B36A | 強調（米金） |
| --sub | #8D846F | 次要文字 |

## 字體與形狀
- 標題：襯線 `"Songti TC","Noto Serif TC",serif`，字距拉開（letter-spacing .1em 起）
- 小標全大寫 mono 或 sans、letter-spacing .4em 起
- 上下加黑色 letterbox 條（畫面高度各 ~5%）＝電影比例暗示
- 中央後方放暗金 radial 光暈（radial-gradient 半徑大、透明度 .12–.18）

## 動作個性
- 只用慢升與淡入：`cubic-bezier(.2,.8,.3,1)`、0.8–1.2s；**絕不彈跳**
- 標題定住後給一次光掃（背景漸層 background-clip:text 掃過），只掃一次
- 全片節奏留白，元素少而大

## 質感層（必上）
- 顆粒：SVG turbulence 疊層（baseFrequency .82、numOctaves 3、seed 23、220px tile、opacity ~.5、mix-blend-mode:overlay、steps() 抖動）
- 暗角：radial-gradient 四角壓暗至 rgba(0,0,0,.66)
- SFX 選 bell_ding／shimmer／whoosh_deep 系，音量比其他風格再低 3dB
