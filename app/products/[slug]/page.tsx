import { ProductDetail } from "@/components/pages";
import defaults from "@/lib/default-content.json";
export function generateStaticParams() { return (defaults as any).products.map((p: any) => ({ slug: p.id })); }
export const metadata = { title: "產品詳細｜京和科技股份有限公司" };
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}
