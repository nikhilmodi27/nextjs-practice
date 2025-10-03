import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const cookie = request.cookies;
  console.log("🚀 ~ GET ~ cookie:", cookie);

  const cookieStore = await cookies();
  cookieStore.set("pageSize", "20");
  return new Response("<h1>Profile Api</h1>", {
    headers: {
      "Content-Type": "text/html",
      "Set-Cookie": "theme=dark",
    },
  });
}
