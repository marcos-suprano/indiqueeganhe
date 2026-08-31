const UAZAPI_BASE_URL = process.env.UAZAPI_BASE_URL;
const UAZAPI_TOKEN = process.env.UAZAPI_TOKEN;

export async function sendWhatsappText(
  number: string,
  text: string
): Promise<{ ok: boolean; error?: string }> {
  if (!UAZAPI_BASE_URL || !UAZAPI_TOKEN) {
    return { ok: false, error: "Uazapi não configurada (defina UAZAPI_BASE_URL e UAZAPI_TOKEN)" };
  }

  try {
    const res = await fetch(`${UAZAPI_BASE_URL}/send/text`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: UAZAPI_TOKEN,
      },
      body: JSON.stringify({ number, text }),
    });

    if (!res.ok) {
      const body = await res.text();
      return { ok: false, error: `Uazapi ${res.status}: ${body}` };
    }

    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Erro desconhecido" };
  }
}
