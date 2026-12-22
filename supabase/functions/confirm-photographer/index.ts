import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const siteUrl = Deno.env.get("SITE_URL") || "https://fotografayiti.com";

  if (!token) {
    return new Response("Lien de confirmation invalide.", { status: 400 });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(supabaseUrl, serviceRoleKey);

  const { data, error } = await admin
    .from("photographer_profiles")
    .update({ status: "approved" })
    .eq("confirm_token", token)
    .select("id")
    .maybeSingle();

  if (error || !data) {
    return new Response("Jeton introuvable ou déjà utilisé.", { status: 404 });
  }

  return Response.redirect(`${siteUrl}/?confirmed=1`, 302);
});