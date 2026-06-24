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

### 方式 A：GitHub 版本化 + 自動部署（建議）

推到 `main` 後，GitHub Actions 會用 repo secret `VERCEL_TOKEN` 部署到 Vercel production：

```bash
# 修改靜態站
git add .
git commit -m "feat: update monitor shell"
git push origin main

# 或用 gh 手動觸發部署 workflow
gh workflow run deploy-vercel.yml --repo JeffWang110/julia-hermes-monitor --ref main
```

### 方式 B：本機手動部署

```bash
./scripts/deploy-production.sh
```

> Token / API key / secret 不應寫入 repo。GitHub Actions 只保存 secret 名稱；secret value 由 GitHub Secrets 管理，不進入版本庫。
