import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { Post, Category, Tag } from "@/types";

type CookieToSet = { name: string; value: string; options: Record<string, unknown> };

export function createServerSupabaseClient() {
  const cookieStore = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options as any)
            );
          } catch {}
        },
      },
    }
  );
}

// Service-role client for admin operations (bypasses RLS)
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

// ─── Public data fetchers ────────────────────────────────────────────────────

export async function getPosts(limit?: number): Promise<Post[]> {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("posts")
    .select("*, category:categories(id,name,slug)")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) {
    console.error("getPosts error:", error.message);
    return [];
  }
  return data as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, category:categories(id,name,slug), post_tags(tag:tags(id,name,slug))")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error) return null;

  // Flatten tags
  const post = data as any;
  post.tags = post.post_tags?.map((pt: any) => pt.tag) ?? [];
  delete post.post_tags;
  return post as Post;
}

export async function getRelatedPosts(postId: string, categoryId: string | null): Promise<Post[]> {
  const supabase = createServerSupabaseClient();
  let query = supabase
    .from("posts")
    .select("id,title,slug,excerpt,featured_image,published_at,reading_time,author_name")
    .eq("status", "published")
    .neq("id", postId)
    .limit(3);

  if (categoryId) query = query.eq("category_id", categoryId);

  const { data } = await query.order("published_at", { ascending: false });
  return (data ?? []) as Post[];
}

export async function getCategories(): Promise<Category[]> {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("name");
  return (data ?? []) as Category[];
}

export async function getCategoryWithPosts(slug: string): Promise<{ category: Category; posts: Post[] } | null> {
  const supabase = createServerSupabaseClient();
  const { data: category } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!category) return null;

  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .eq("category_id", category.id)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  return { category: category as Category, posts: (posts ?? []) as Post[] };
}

export async function searchPosts(query: string): Promise<Post[]> {
  const supabase = createServerSupabaseClient();
  const { data } = await supabase
    .from("posts")
    .select("id,title,slug,excerpt,featured_image,published_at,reading_time,author_name")
    .eq("status", "published")
    .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,content.ilike.%${query}%`)
    .order("published_at", { ascending: false })
    .limit(20);

  return (data ?? []) as Post[];
}

// ─── Admin data fetchers ──────────────────────────────────────────────────────

export async function getAllPostsAdmin(): Promise<Post[]> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("posts")
    .select("*, category:categories(id,name,slug)")
    .order("created_at", { ascending: false });
  return (data ?? []) as Post[];
}

export async function getPostByIdAdmin(id: string): Promise<Post | null> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("posts")
    .select("*, category:categories(id,name,slug), post_tags(tag_id)")
    .eq("id", id)
    .single();

  if (!data) return null;
  const post = data as any;
  post.tag_ids = post.post_tags?.map((pt: any) => pt.tag_id) ?? [];
  delete post.post_tags;
  return post as Post;
}

export async function getTags(): Promise<Tag[]> {
  const supabase = createAdminClient();
  const { data } = await supabase.from("tags").select("*").order("name");
  return (data ?? []) as Tag[];
}
