# 動畫主廚 Remy motion-chef-remy

你不用真的會做動畫，只要會點菜就好。用白話說你要什麼動畫，AI 照配方做好，在你的電腦渲染成 MP4 或去背影片檔。

38 道配方 × 5 種風格 × 107 檔音效，整包免費。

效果示範和介紹頁：https://hsingdaily.com/products/motion-kitchen

## 適用環境

- Claude Code 或 Codex 桌機版，擇一就好。
- 電腦裡要有 Google Chrome（渲染影片時會用到）。
- 純聊天的網頁版沒辦法用：配方要實際在你的電腦產出檔案。

## 安裝

### Claude Code：貼網址最快

打開 Claude Code，把這段貼進去送出：

```text
請幫我把 https://github.com/Hsing-Ju-Chi/motion-chef-remy 安裝成 skill，放在 ~/.claude/skills/motion-chef-remy/，完成後要有 ~/.claude/skills/motion-chef-remy/SKILL.md。
```

裝好之後開新對話，直接說你要什麼動畫。

會用終端機的話，也可以自己裝：

```bash
git clone https://github.com/Hsing-Ju-Chi/motion-chef-remy.git ~/.claude/skills/motion-chef-remy
```

### Codex 桌機版

把這段貼給 Codex：

```text
請把 https://github.com/Hsing-Ju-Chi/motion-chef-remy 下載到目前的資料夾，之後照裡面的 SKILL.md 幫我做動畫。
```

之後在同一個工作資料夾裡直接點菜。

### 不用 GitHub 也可以

到介紹頁按「免費下載」拿 zip，不用自己解壓縮，直接拖進 Claude Code 或 Codex 的對話視窗，說「幫我把這個技能包安裝好」。

## 第一次點菜（跟著唸就好）

> 「用奶油風幫我做一張數字滾動的數據卡，數字 12,340、標籤寫本月新訂閱，直式的。」

> 「用絢彩鐳射風幫我做一張『新功能上線了』的標題卡，直式的。」

AI 會：確認點菜單 → 產出動畫 → 在你的電腦渲染出 MP4 → 告訴你檔案在哪、配什麼音效。要疊在口播上，就補一句「給我去背版」。

第一次渲染時，AI 會先在這個資料夾裝好轉檔工具，等它跑完就好。

## 包內有什麼

- `SKILL.md`：AI 的出菜手冊（裝好就自動生效）
- `recipes/RECIPES.md`：38 道配方規格（01–20 就是介紹頁頂效果牆那 20 個，21–38 是加碼）
- `styles/`：5 種設計風格（奶油風／午夜電影／手帳拼貼／絢彩鐳射／3D 黏土）
- `template/base.html`：動畫底稿
- `sfx/`：107 檔音效＋效果音效對照表＋授權清冊
- `fonts/`：LINE Seed TW 字體
- `tools/render.mjs`：影片渲染器（MP4／去背 ProRes）
- `快速對照卡.html`：38 道配方 × 5 種風格一頁總覽

## 授權（白話版）

- 免費，可自由分享與轉傳。
- 你用它做出來的動畫＝你的，可自由商用（自己或客戶的影片都行）。
- 套件本身禁止轉售。

音效逐檔來源見 `sfx/授權清冊.md`；字體授權見 `fonts/LINE-Seed-TW-OFL-license.txt`。完整授權說明見 `LICENSE`。

## 卡住了？

有問題 IG 私訊 [@hsing.daily](https://www.instagram.com/hsing.daily/)。

資源中心：https://hsingdaily.com
