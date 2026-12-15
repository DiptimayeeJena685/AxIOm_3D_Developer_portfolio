import { NextResponse } from "next/server";
import { contactSchema, formatMessage } from "@/lib/contact";
export const runtime = "nodejs";

function config() {
  return {key: process.env.RESEND_API_KEY, from: process.env.CONTACT_FROM, to: process.env.CONTACT_TO};
}
export function GET() {
  const {key, from, to} = config();
  return NextResponse.json({enabled: Boolean(key && from && to)}, {headers:{"Cache-Control":"no-store"}});
}
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({error:"Unsupported content type."},{status:415});
  }
  // Enforce a small input size; no credentials or recipient details are exposed.
  const reader = request.body?.getReader();
  if (!reader) return NextResponse.json({error:"Empty request."},{status:400});
  const decoder = new TextDecoder();
  let body = "", length = 0;
  while (true) {
    const {done, value} = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 16000) {
      await reader.cancel();
      return NextResponse.json({error:"Message too large."},{status:413});
    }
    body += decoder.decode(value, {stream:true});
  }
  body += decoder.decode();
  let input: unknown;
  try { input = JSON.parse(body); }
  catch { return NextResponse.json({error:"Invalid request."},{status:400}); }
  const result = contactSchema.safeParse(input);
  if (!result.success) return NextResponse.json({error:"Please check the form fields."},{status:400});
  const {key,from,to} = config();
  if (!key || !from || !to) return NextResponse.json({error:"Email delivery has not been configured."},{status:503});
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method:"POST", headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({from,to:[to],subject:result.data.subject,reply_to:result.data.email,text:formatMessage(result.data)}),
      signal:AbortSignal.timeout(10000)
    });
    if (!response.ok) return NextResponse.json({error:"Delivery is temporarily unavailable. Please try again."},{status:502});
    return NextResponse.json({ok:true});
  } catch {
    return NextResponse.json({error:"Delivery is temporarily unavailable. Please try again."},{status:502});
  }
}
