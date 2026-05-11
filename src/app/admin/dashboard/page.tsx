import { getAllPostsAdmin, getCategories } from "@/lib/supabase-server";
import { formatDateShort } from "@/lib/utils";
import Link from "next/link";
import { PlusCircle, FileText, Eye, Edit2, LogOut } from "lucide-react";
import { AdminDeleteButton } from "@/components/admin/AdminDeleteButton";
import { AdminSignOut } from "@/components/admin/AdminSignOut";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [posts, categories] = await Promise.all([getAllPostsAdmin(), getCategories()]);
  const published = posts.filter((p) => p.status === "published").length;
  const drafts = posts.filter((p) => p.status === "draft").length;

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#f0ece4]">
      {/* Sidebar */}
      <div className="fixed top-0 left-0 h-full w-60 border-r border-[rgba(255,255,255,0.06)] bg-[#0f0f0f] flex flex-col z-40">
        <div className="p-6 border-b border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#ecb221] flex items-center justify-center">
              <span className="font-display font-semibold text-[#0c0c0c] text-xs">V</span>
            </div>
            <span className="font-display text-base font-medium">VCF Pro</span>
          </div>
          <p className="text-xs text-[#444] mt-1">Admin</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { label: "Posts", href: "/admin/dashboard", icon: FileText },
            { label: "New Post", href: "/admin/posts/new", icon: PlusCircle },
            { label: "View Site", href: "/", icon: Eye, target: "_blank" },
          ].map(({ label, href, icon: Icon, target }) => (
            <Link
              key={label}
              href={href}
              target={target}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#555] hover:text-[#f0ece4] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200"
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-[rgba(255,255,255,0.06)]">
          <AdminSignOut />
        </div>
      </div>

      {/* Main */}
      <main className="pl-60">
        <div className="p-8 max-w-5xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-2xl font-medium">Posts</h1>
              <p className="text-sm text-[#444] mt-1">
                {published} published · {drafts} draft{drafts !== 1 ? "s" : ""}
              </p>
            </div>
            <Link
              href="/admin/posts/new"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ecb221] text-[#0c0c0c] text-sm font-medium hover:bg-[#f9cf53] transition-colors duration-300"
            >
              <PlusCircle size={15} /> New Post
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "Total", value: posts.length },
              { label: "Published", value: published },
              { label: "Drafts", value: drafts },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]"
              >
                <p className="text-2xl font-display font-medium text-[#f0ece4]">{value}</p>
                <p className="text-xs text-[#444] mt-1">{label}</p>
              </div>
            ))}
          </div>

          {/* Posts table */}
          <div className="rounded-xl border border-[rgba(255,255,255,0.06)] overflow-hidden">
            {posts.length === 0 ? (
              <div className="p-12 text-center text-[#444] text-sm">No posts yet.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
                  <tr>
                    {["Title", "Status", "Date", ""].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs text-[#444] uppercase tracking-wider font-medium">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(255,255,255,0.04)]">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-[#f0ece4] line-clamp-1">{post.title}</p>
                          <p className="text-xs text-[#444] mt-0.5">/{post.slug}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            post.status === "published"
                              ? "bg-green-500/10 text-green-400 border border-green-500/20"
                              : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#444] text-xs whitespace-nowrap">
                        {formatDateShort(post.updated_at)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 justify-end">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-lg text-[#444] hover:text-[#f0ece4] hover:bg-[rgba(255,255,255,0.06)] transition-all"
                            aria-label="View"
                          >
                            <Eye size={13} />
                          </Link>
                          <Link
                            href={`/admin/posts/${post.id}/edit`}
                            className="p-1.5 rounded-lg text-[#444] hover:text-[#f0ece4] hover:bg-[rgba(255,255,255,0.06)] transition-all"
                            aria-label="Edit"
                          >
                            <Edit2 size={13} />
                          </Link>
                          <AdminDeleteButton postId={post.id} postTitle={post.title} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
