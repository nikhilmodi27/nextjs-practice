export default async function Product({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const productId = (await params).id;
  return <div>Product {productId}</div>;
}
