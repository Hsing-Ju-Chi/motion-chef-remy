# 風格 E｜3D 黏土 Clay 3D

軟萌、立體、像捏出來的玩具。親子、生活、輕鬆科普帳號用。

## 色票
| token | 值 | 用途 |
|---|---|---|
| --bg | #CFE2FF | 舞台底（天空藍黏土板）；中央偏上用 radial 提亮到 #E2EDFF，像攝影棚打光 |
| --sur | #FFF6E6 | 卡面（奶油黏土） |
| --ink | #2B2F3A | 主文字（墨灰） |
| --sub | #3E7A69 | 次要文字（苔綠） |
| --acc | #8CEBB2 | 主黏土色（薄荷） |
| --clay1 / --clay2 / --clay3 / --clay4 | #FFCFE0 / #FFE39A / #E3D5FF / #FFD9BF | 黏土配色（粉／黃／淡紫／蜜桃） |
| --hot | #FF8A7A | 點睛（珊瑚紅），只給數字或一個關鍵字 |

## 字體與形狀
- 字體：LINE Seed TW 800。標題做成黏土字：字色用 --acc，往下疊 4 層 3px 的實心 text-shadow（一層比一層深，最深落到 --sub）做出厚度，最後加一層柔影 `0 30px 36px rgba(43,47,58,.28)`
- 所有東西都圓：球、圓角方塊（圓角約為邊長 30%）、大圓角卡片（56–64px）；不准有尖角
- 黏土質感公式（球、方塊通用，`--c` 換成要用的黏土色）：
  `background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.9) 0 5%,rgba(255,255,255,0) 17%), radial-gradient(circle at 38% 32%,color-mix(in oklab,var(--c) 72%,#fff),var(--c) 50%,color-mix(in oklab,var(--c) 80%,#2B2F3A))`
  `box-shadow:inset -16px -22px 34px rgba(43,47,58,.16), inset 12px 14px 24px rgba(255,255,255,.55)`
- 光一律從左上來，全畫面統一
- 每個落地物件底下放一顆接觸影：扁橢圓 `radial-gradient(closest-side,rgba(43,47,58,.38),rgba(43,47,58,0))`，放在物件下一層
- 卡片用 --sur 奶油黏土：同樣兩道內陰影（調淡）＋外陰影 `0 30px 46px -16px rgba(43,47,58,.35)`

## 動作個性
- 進場＝從畫面上方掉下來，落地壓扁再彈回，全程 0.9s：外層 translateY 掉落（加速）→ 小彈一次 → 停；內層 `transform-origin:50% 100%` 做壓扁：落地 `scale(1.22,.8)` → `scale(.96,1.05)` → 回正，小彈再落地時輕壓一次 `scale(1.07,.93)`
- 掉落起點要高過舞台頂端，第一格不能露出物件；掉落物在 HTML 裡寫在文字之前（畫面上就疊在文字下面），掉下來途中才不會蓋住字
- 多個物件錯開 0.15s 左右接力落地；落地那格接觸影同步放大變深
- 文字與卡片用「壓扁彈出」：`scale(.4)` → `scale(1.12,.9)` → `scale(.96,1.05)` → 1，0.8s
- 落定後的 idle 不漂浮，改成從底部微微擠壓：`scale(1.025,.975)` 2.4s 一輪（取代 `.u-breathe`）

## 質感層
- 亮色系：不上暗角；顆粒預設不上，黏土表面要乾淨
- SFX 選 land_soft／land_thud／bubble_pop／bubble_big／notify_pop 系，避免玻璃、金屬與故障音
