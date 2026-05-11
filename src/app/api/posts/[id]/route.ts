import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, createServerSupabaseClient } from "@/lib/supabase-server";
import { estimateReadingTime } from "@/lib/utils";

async function authCheck() {
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await authCheck();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, slug, content, excerpt, featured_image, category_id, tag_ids, status, seo_title, seo_description, reading_time } = body;

  const admin = createAdminClient();

  const updatePayload: Record<string, any> = {
    title,
    slug,
    content,
    excerpt,
    featured_image: featured_image || null,
    category_id: category_id || null,
    status,
    reading_time: reading_time ?? estimateReadingTime(content ?? ""),
    seo_title: seo_title || null,
    seo_description: seo_description || null,
    updated_at: new Date().toISOString(),
  };

  // Set published_at when publishing for the first time
  if (status === "published") {
    const { data: existing } = await admin.from("posts").select("published_at").eq("id", params.id).single();
    if (!existing?.published_at) updatePayload.published_at = new Date().toISOString();
  }

  const { error } = await admin
    .from("posts")
    .update(updatePayload)
    .eq("id", params.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Sync tags
  await admin.from("post_tags").delete().eq("post_id", params.id);
  if (tag_ids?.length) {
    await admin.from("post_tags").insert(
      tag_ids.map((tag_id: string) => ({ post_id: params.id, tag_id }))
    );
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const user = await authCheck();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const admin = createAdminClient();
  const { error } = await admin.from("posts").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
