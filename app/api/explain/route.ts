import { NextResponse } from "next/server";
import { getExplanation } from "../../lib/aiClient";

export async function POST(req: Request) {
  const body = await req.json();
  const topic = body.topic;

  const explanation = await getExplanation(topic);

  return NextResponse.json({
    explanation,
  });
}