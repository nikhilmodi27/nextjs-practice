"use client";

export default function ErrorPage({ error }: { error: Error }) {
  return <div>Error fetchin data: {error.message}</div>;
}
