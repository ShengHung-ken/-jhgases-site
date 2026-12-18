-- 京和科技官網 Supabase 結構與權限（在 Supabase SQL Editor 執行，可重複執行）
-- 設計重點（修正鈦鼎首次儲存未測問題）：登入的管理員同時有 INSERT 與 UPDATE 權限，
-- 後台用 upsert(id=1)，第一次儲存會自動建列，不會被 RLS 擋下。
create table if not exists public.jhs_site_content (
  id int primary key check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.jhs_inquiries (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.jhs_site_content enable row level security;
alter table public.jhs_inquiries enable row level security;
-- 網站內容：所有人可讀（前台顯示），只有登入的管理員可新增/修改
drop policy if exists "jhs content public read" on public.jhs_site_content;
create policy "jhs content public read" on public.jhs_site_content for select using (true);
drop policy if exists "jhs content admin insert" on public.jhs_site_content;
create policy "jhs content admin insert" on public.jhs_site_content for insert to authenticated with check (true);
drop policy if exists "jhs content admin update" on public.jhs_site_content;
create policy "jhs content admin update" on public.jhs_site_content for update to authenticated using (true) with check (true);
-- 詢價留言：訪客只能送出（insert），只有登入的管理員能看/刪
drop policy if exists "jhs inquiries public insert" on public.jhs_inquiries;
create policy "jhs inquiries public insert" on public.jhs_inquiries for insert with check (true);
drop policy if exists "jhs inquiries admin read" on public.jhs_inquiries;
create policy "jhs inquiries admin read" on public.jhs_inquiries for select to authenticated using (true);
drop policy if exists "jhs inquiries admin delete" on public.jhs_inquiries;
create policy "jhs inquiries admin delete" on public.jhs_inquiries for delete to authenticated using (true);
-- 圖片儲存空間（後台點圖換圖上傳用）：公開讀、登入者上傳
insert into storage.buckets (id, name, public) values ('jhs-images','jhs-images',true)
on conflict (id) do nothing;
drop policy if exists "jhs images public read" on storage.objects;
create policy "jhs images public read" on storage.objects for select using (bucket_id = 'jhs-images');
drop policy if exists "jhs images admin upload" on storage.objects;
create policy "jhs images admin upload" on storage.objects for insert to authenticated with check (bucket_id = 'jhs-images');
drop policy if exists "jhs images admin update" on storage.objects;
create policy "jhs images admin update" on storage.objects for update to authenticated using (bucket_id = 'jhs-images');
