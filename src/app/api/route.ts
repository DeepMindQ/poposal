import { NextResponse } from "next/server";

// Static so the route also works under `output: export` (GitHub Pages build).
export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({ message: "Hello, world!" });
}