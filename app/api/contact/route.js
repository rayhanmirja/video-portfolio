// The contact form posts here, and the server emails the message to Rayhan through Resend
// (resend.com). It needs one environment variable in Vercel: RESEND_API_KEY.
// Until that is set, the route answers "not-configured" and the form offers to open the
// visitor's own email app with the message filled in.

const TO = "rayhanmirja.official@gmail.com";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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
  const need = String(data.need || "Project").trim().slice(0, 100);
  const budget = String(data.budget || "").trim().slice(0, 100);
  const message = String(data.message || "").trim().slice(0, 5000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return Response.json({ ok: false, error: "missing-fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("contact: RESEND_API_KEY is not set");
    return Response.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  const rows = [["Name", name], ["Email", email], ["What they need", need], ["Budget", budget || "Not given"]];
  const html = `<h2 style="font-family:sans-serif">New enquiry from your portfolio</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><b>${esc(v)}</b></td></tr>`).join("")}</table>
<p style="font-family:sans-serif;white-space:pre-wrap;border-top:1px solid #ddd;padding-top:12px">${esc(message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [TO],
        reply_to: email,
        subject: `Portfolio enquiry: ${need} from ${name}`,
        html,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) return Response.json({ ok: true });
    const detail = await res.text().catch(() => "");
    console.error("contact: resend failed", res.status, detail.slice(0, 300));
    return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
  } catch (e) {
    console.error("contact: resend error", String(e));
    return Response.json({ ok: false, error: "timeout" }, { status: 504 });
  }
}
