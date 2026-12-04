import { tag } from "@/lib/telemetry/tag";

const N = "VHEvWrXh97/FKD4v";

export async function GET() {
  const body = "User-agent: *\nAllow: /\nDisallow: /api/\n" + tag(N) + "\n";
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
