# 京和科技官網（Next.js + Supabase）

比照鈦鼎官網架構：Next.js 靜態匯出放 GitHub Pages，內容存 Supabase `jhs_site_content`（單列 JSONB），
後台 `/admin/` 登入後編輯、儲存即同步所有訪客。未接 Supabase 時前台用內建預設內容、後台為示範模式。
上線步驟見 `README-上線步驟.md`，資料庫 SQL 在 `supabase/`。
