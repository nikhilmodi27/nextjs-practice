import { notFound } from "next/navigation";

export default async function Review({
  params,
}: {
  params: Promise<{ reviewId: string }>;
}) {
  const id = (await params).reviewId;
  if(parseInt(id)>100) {
    notFound();
  }
  return <div>Review {id}</div>;
}
