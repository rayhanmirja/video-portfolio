// The contact form posts here. The server forwards the message to FormSubmit, which emails it
// to Rayhan. Some networks can't reach FormSubmit from a visitor's browser, so the server does it.
// The first message ever sent makes FormSubmit email Rayhan an activation link to confirm once.

const TO = "rayhanmirja.official@gmail.com";
const SITE = "https://rayhanmirja-video.vercel.app";

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad-request" }, { status: 400 });
  }
  if (data._honey) return Response.json({ ok: true });

  const name = String(data.name || "").trim().slice(0, 200);
  const email = String(data.email || "").trim().slice(0, 200);
  const message = String(data.message || "").trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return Response.json({ ok: false, error: "missing-fields" }, { status: 400 });
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: SITE, Referer: `${SITE}/` },
      body: JSON.stringify({
        name,
        email,
        need: String(data.need || "").slice(0, 100),
        budget: String(data.budget || "").slice(0, 100),
        message,
        _replyto: email,
        _subject: `Portfolio enquiry: ${String(data.need || "project").slice(0, 60)}`,
        _template: "table",
        _captcha: "false",
      }),
      signal: AbortSignal.timeout(15000),
    });
    const json = await res.json().catch(() => ({}));
    if (String(json.success) === "true") return Response.json({ ok: true });
    return Response.json({ ok: false, error: "relay", detail: String(json.message || res.status).slice(0, 300) }, { status: 502 });
  } catch (e) {
    return Response.json({ ok: false, error: "timeout" }, { status: 504 });
  }
}
