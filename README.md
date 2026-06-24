# Julia Hermes Monitor

Vercel 主站，使用 **Julia 行動大樓** 的外皮，完整串接：

- Production: <https://julia-hermes-monitor.vercel.app>
- NB Hermes dashboard: <https://jeffwang110.github.io/dashboard/>
- Julia 行動大樓 updates: <https://julia-xingdong-dalou.web.app/#updates>

## 架構

- `index.html`：靜態 shell 與內容區塊
- `styles.css`：行動大樓紙感 / 朱色 / serif editorial 風格
- `app.js`：讀取 dashboard 公開 `warroom-data` JSON，並維持 iframe live bridge
- `vercel.json`：Vercel static deployment 設定

## 更新流程

```bash
# 修改靜態站
git add .
git commit -m "feat: update monitor shell"
git push origin main

# 部署 production
vercel deploy --prod --yes
```

> Token / API key / secret 不應寫入 repo。Vercel token 只在 CLI 部署時以環境變數或 `--token` 傳入。
