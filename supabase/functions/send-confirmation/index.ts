Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const record = payload?.record;

    if (!record?.email || !record?.confirm_token) {
      return new Response("Missing email or confirm_token", { status: 400 });
    }

    const resendKey = Deno.env.get("RESEND_API_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const confirmUrl = `${supabaseUrl}/functions/v1/confirm-photographer?token=${record.confirm_token}`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "FotografAyiti <onboarding@resend.dev>",
        to: [record.email],
        subject: "Confirme ton compte photographe — FotografAyiti",
        html: `
          <p>Bonjour ${record.full_name || "photographe"},</p>
          <p>Clique sur le lien ci-dessous pour confirmer ton compte et ouvrir ton espace photographe :</p>
          <p><a href="${confirmUrl}">Confirmer mon compte FotografAyiti</a></p>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return new Response(`Resend error: ${errText}`, { status: 500 });
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(String(err), { status: 500 });
  }
});