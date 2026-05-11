import { notFound } from "next/navigation";
import { getPostByIdAdmin, getCategories, getTags } from "@/lib/supabase-server";
import { PostForm } from "@/components/admin/PostForm";

export const dynamic = "force-dynamic";

interface Props { params: { id: string } }

export default async function EditPostPage({ params }: Props) {
  const [post, categories, tags] = await Promise.all([
    getPostByIdAdmin(params.id),
    getCategories(),
    getTags(),
  ]);

  if (!post) notFound();

  return (
    <PostForm
      categories={categories}
      tags={tags}
      mode="edit"
      initialData={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        content: post.content ?? "",
        excerpt: post.excerpt ?? "",
        featured_image: post.featured_image ?? "",
        category_id: post.category_id ?? "",
        tag_ids: (post as any).tag_ids ?? [],
        status: post.status,
        reading_time: post.reading_time,
        seo_title: post.seo_title ?? "",
        seo_description: post.seo_description ?? "",
      }}
    />
  );
}
