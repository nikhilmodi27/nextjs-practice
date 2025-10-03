import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get("id");
    console.log("🚀 ~ GET ~ id:", id)
  return Response.json({ message: "Hello from server" });
}


export async function POST(request: Request) {
    const data = await request.json();
    console.log("🚀 ~ POST ~ data:", data)
    return Response.json({ message: "Post request successful" });
}
