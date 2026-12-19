"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProductDetail } from "@/components/pages";

// 後台新增的產品沒有靜態頁面，改用 ?id= 顯示詳細內容，避免點進去 404
function Inner() {
  const id = useSearchParams().get("id") || "";
  return <ProductDetail slug={id} />;
}
export default function Page() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
