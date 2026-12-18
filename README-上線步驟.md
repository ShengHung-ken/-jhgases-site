# 京和科技官網正式版 — 上線步驟

架構比照鈦鼎官網：Next.js 靜態網站放 GitHub Pages，後台內容存 Supabase 雲端資料庫，
你在後台改完按儲存，客人重新整理就看到。舊站先不動，預覽確認沒問題才切網域。

## 第 1 步：建 GitHub repo
1. 到 GitHub 新增 repo，名稱建議 `jhgases-site`（公開或私人都可以；GitHub Pages 免費版需公開 repo）。
2. repo 的 Settings → Pages → Source 選 **GitHub Actions**。

## 第 2 步：建 Supabase 專案（免費）
1. 到 supabase.com 新增專案（地區選 Singapore 或 Tokyo）。
2. 左邊 SQL Editor，依序貼上執行：
   - `supabase/01-schema-rls.sql`（建表＋權限＋圖片空間）
   - `supabase/02-seed-content.sql`（放入目前網站內容）
3. Authentication → Users → Add user，建立你的管理員信箱＋密碼（勾 Auto Confirm）。
4. Authentication → Providers → Email，把 **Allow new users to sign up 關掉**（避免別人註冊進後台）。
5. Project Settings → API，記下 **Project URL** 與 **publishable（anon）key**。
   ⚠ 不要用 service_role key，那把是最高權限，絕不能放網站。

## 第 3 步：設定 GitHub 變數
repo → Settings → Secrets and variables → Actions → **Variables**，新增：
- `NEXT_PUBLIC_SUPABASE_URL` = 上面的 Project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = publishable key
- `NEXT_PUBLIC_BASE_PATH` = `/jhgases-site`（預覽期用；綁自訂網域後改成空字串）

## 第 4 步：推送程式碼（你自己推，跟鈦鼎一樣）
先確認 bundle 檔已下載、放在你電腦的資料夾裡，再依序執行（一次一步，看結果再下一步）：

```
git clone <你的新repo網址> jhgases-site
cd jhgases-site
git pull <bundle檔的完整路徑> main
git push origin main
```

推完到 repo 的 Actions 頁籤看部署是否綠勾，網址會是
`https://<你的帳號>.github.io/jhgases-site/`

## 第 5 步：預覽驗收（切網域前必做）
- [ ] 首頁、關於、產品、服務、實績、消息、聯絡每一頁打開正常、選單下拉能跳區塊
- [ ] 手機打開正常
- [ ] `…/jhgases-site/login/` 用管理員信箱登入後台
- [ ] 後台改一個標題 → 儲存 → 開無痕視窗看前台有沒有變（有變＝雲端同步成功）
- [ ] 後台新增一個選單分類 → 前台選單出現
- [ ] 前台送一則詢價留言 → 後台「看詢價留言」看得到
- [ ] 換一張圖片（點圖上傳）→ 前台圖片更新

## 第 6 步：切換正式網域（預覽 PASS、舊站完整備份後才做）
1. 先把舊 WordPress 站完整備份（檔案＋資料庫）下載保存。
2. repo 根目錄把 `public/CNAME.example` 改名為 `public/CNAME`（內容已是 www.jhgases.com.tw），
   GitHub Variables 的 `NEXT_PUBLIC_BASE_PATH` 改空字串，推送一次。
3. repo Settings → Pages → Custom domain 填 `www.jhgases.com.tw`，勾 Enforce HTTPS（等憑證生效）。
4. DNS（在網域註冊商/主機商後台改，**只改網站、不要動 MX 信箱紀錄**）：
   - `www` CNAME → `<你的帳號>.github.io`
   - 根網域 `@` A 紀錄 → 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
5. 等 DNS 生效（數分鐘到數小時），確認 https://www.jhgases.com.tw 是新站、信箱收發正常。

## 回退
DNS 改回舊主機即可，舊站全程沒動，隨時切得回去。

## 之後補內容
照片、新聞、證書、實績、沿革、三語全文、除 N2O 外產品規格目前是佔位，
從舊站匯出後在後台逐項換上即可，不用改程式。
詢價留言目前存雲端後台；若要同時寄信通知公司信箱，之後加 Supabase Edge Function 或表單服務。
舊網址（about-us-jhs、service-1…6、contact-3-2、product-category/…等）已做自動轉址到新頁面。
