// apps/frontend/src/app/api/chat/route.ts
import { NextRequest } from "next/server";
import { generateComponent } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, stream = false } = body;

    if (!prompt) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }

    // Вызываем FastAPI бэкенд напрямую
    const result = await generateComponent({ prompt, stream });

    return Response.json(result);
  } catch (error: any) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}