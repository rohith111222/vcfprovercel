import { getCategories, getTags } from "@/lib/supabase-server";
import { PostForm } from "@/components/admin/PostForm";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  const [categories, tags] = await Promise.all([getCategories(), getTags()]);
  return <PostForm categories={categories} tags={tags} mode="create" />;
}
