export default async function NewsArticle({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: "en" | "fr" }>;
}) {
  const { articleId } = await params;
  console.log("🚀 ~ NewsArticle ~ articleId:", articleId)
  const { lang = "en" } = await searchParams;
  console.log("🚀 ~ NewsArticle ~ lang:", lang)
  return <div>News article id</div>;
}
