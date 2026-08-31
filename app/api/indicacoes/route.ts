import { NextResponse } from "next/server";
import { insertReferral, updateMessageStatuses, type MessageStatus } from "@/lib/db";
import { isValidName, isValidPhone, normalizePhone } from "@/lib/validation";
import { sendWhatsappText } from "@/lib/uazapi";
import { referrerMessage, friendMessage } from "@/lib/messages";

interface ReferralBody {
  referrerName: string;
  referrerPhone: string;
  friend1Name: string;
  friend1Phone: string;
  friend2Name: string;
  friend2Phone: string;
}

const REQUIRED_FIELDS: (keyof ReferralBody)[] = [
  "referrerName",
  "referrerPhone",
  "friend1Name",
  "friend1Phone",
  "friend2Name",
  "friend2Phone",
];

export async function POST(request: Request) {
  let body: Partial<ReferralBody>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }

  for (const field of REQUIRED_FIELDS) {
    if (!body[field] || typeof body[field] !== "string") {
      return NextResponse.json(
        { ok: false, error: `Campo obrigatório ausente: ${field}` },
        { status: 400 }
      );
    }
  }

  const data = body as ReferralBody;

  if (!isValidName(data.referrerName) || !isValidName(data.friend1Name) || !isValidName(data.friend2Name)) {
    return NextResponse.json({ ok: false, error: "Nome inválido" }, { status: 400 });
  }

  for (const phone of [data.referrerPhone, data.friend1Phone, data.friend2Phone]) {
    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { ok: false, error: `Número de telefone inválido: ${phone}` },
        { status: 400 }
      );
    }
  }

  const referrerPhone = normalizePhone(data.referrerPhone);
  const friend1Phone = normalizePhone(data.friend1Phone);
  const friend2Phone = normalizePhone(data.friend2Phone);

  const id = insertReferral({
    referrerName: data.referrerName.trim(),
    referrerPhone,
    friend1Name: data.friend1Name.trim(),
    friend1Phone,
    friend2Name: data.friend2Name.trim(),
    friend2Phone,
  });

  const [referrerResult, friend1Result, friend2Result] = await Promise.allSettled([
    sendWhatsappText(
      referrerPhone,
      referrerMessage(data.referrerName.trim(), data.friend1Name.trim(), data.friend2Name.trim())
    ),
    sendWhatsappText(friend1Phone, friendMessage(data.friend1Name.trim(), data.referrerName.trim())),
    sendWhatsappText(friend2Phone, friendMessage(data.friend2Name.trim(), data.referrerName.trim())),
  ]);

  const toStatus = (r: PromiseSettledResult<{ ok: boolean; error?: string }>): MessageStatus =>
    r.status === "fulfilled" && r.value.ok ? "sent" : "failed";

  const statuses = {
    referrer: toStatus(referrerResult),
    friend1: toStatus(friend1Result),
    friend2: toStatus(friend2Result),
  };

  updateMessageStatuses(id, statuses);

  const errors = [referrerResult, friend1Result, friend2Result]
    .map((r) => (r.status === "fulfilled" ? r.value.error : r.reason?.message))
    .filter(Boolean);

  return NextResponse.json({ ok: true, id, statuses, errors });
}
