import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { generateSlug, estimateReadingTime } from "@/lib/utils";

export async function POST(req: NextRequest) {
  // Auth check
  const supabase = createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, slug, content, excerpt, featured_image, category_id, tag_ids, status, seo_title, seo_description } = body;

  if (!title) return NextResponse.json({ error: "Title required" }, { status: 400 });

  const admin = createAdminClient();
  const finalSlug = slug || generateSlug(title);
  const reading_time = estimateReadingTime(content ?? "");

  const { data: post, error } = await admin
    .from("posts")
    .insert({
      title,
      slug: finalSlug,
      content,
      excerpt,
      featured_image: featured_image || null,
      category_id: category_id || null,
      status,
      reading_time,
      seo_title: seo_title || null,
      seo_description: seo_description || null,
      published_at: status === "published" ? new Date().toISOString() : null,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Insert tags
  if (tag_ids?.length && post) {
    await admin.from("post_tags").insert(
      tag_ids.map((tag_id: string) => ({ post_id: post.id, tag_id }))
    );
  }

  return NextResponse.json({ post });
}
