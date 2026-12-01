import { createAnonClient } from "@/lib/supabase/server";

// Razorpay → POST /api/razorpay/webhook. The signature is checked inside the database (razorpay_webhook()),
// against a secret only the database can read, so this site never holds a service-role key.
// Responses: 200 processed or duplicate, 400 bad signature, 500 retry later (Razorpay retries non-2xx).
const MAX_BODY = 256 * 1024;

export async function POST(request: Request) {
  const signature = request.headers.get("x-razorpay-signature");
  const eventId = request.headers.get("x-razorpay-event-id");
  const body = await request.text();
  if (!signature || body.length === 0 || body.length > MAX_BODY) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const { data, error } = await createAnonClient().rpc("razorpay_webhook", {
    p_body: body,
    p_signature: signature,
    p_event_id: eventId ?? "",
  });
  if (error) {
    console.error("razorpay_webhook rpc failed", error.code, error.message);
    return Response.json({ ok: false }, { status: 500 });
  }
  const result = data as { ok: boolean; code: string };
  if (result.ok) return Response.json({ ok: true });
  if (result.code === "bad_signature") return Response.json({ ok: false }, { status: 400 });
  if (result.code === "not_configured") return Response.json({ ok: false }, { status: 503 });
  return Response.json({ ok: false }, { status: 500 });
}
