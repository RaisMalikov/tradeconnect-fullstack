import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const { jobId, price, message } = await req.json();
    const resendKey = process.env.RESEND_API_KEY;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (!resendKey || !serviceKey || !supabaseUrl || !jobId) {
      return NextResponse.json({ skipped: true }, { status: 200 });
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceKey);

    const { data: job } = await supabaseAdmin
      .from("jobs")
      .select("title, user_id")
      .eq("id", jobId)
      .single();

    if (!job?.user_id) {
      return NextResponse.json({ skipped: true }, { status: 200 });
    }

    const { data: userData } = await supabaseAdmin.auth.admin.getUserById(job.user_id);
    const posterEmail = userData?.user?.email;

    if (!posterEmail) {
      return NextResponse.json({ skipped: true }, { status: 200 });
    }

    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "TradeConnect <info@tradieconnects.co.nz>",
        to: [posterEmail],
        subject: `New quote received for: ${job.title}`,
        html: `
          <h2>You have a new quote on TradeConnect!</h2>
          <p><strong>Job:</strong> ${job.title}</p>
          <p><strong>Estimate / Rate:</strong> ${price}</p>
          <p><strong>Message:</strong><br/>${String(message).replace(/\n/g, "<br/>")}</p>
          <p><a href="https://www.tradieconnects.co.nz/dashboard">View quote in your Dashboard</a></p>
          <p>— The TradeConnect NZ Team</p>
        `,
      }),
    });

    return NextResponse.json({ sent: true });
  } catch (err) {
    console.error("Notify quote error:", err);
    return NextResponse.json({ error: "Failed to notify" }, { status: 500 });
  }
}
