import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return format(new Date(dateString), "MMMM d, yyyy");
}

export function formatDateShort(dateString: string): string {
  return format(new Date(dateString), "MMM d, yyyy");
}

export function formatDateRelative(dateString: string): string {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

export function formatDateISO(dateString: string): string {
  return format(new Date(dateString), "yyyy-MM-dd");
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trim() + "…";
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

export function generateExcerpt(content: string, maxLength = 160): string {
  return truncate(stripHtml(content), maxLength);
}

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LINKS = [
  { platform: "Twitter", href: "#", handle: "@PeterJohnson" },
  { platform: "Instagram", href: "#", handle: "@PeterJohnson" },
  { platform: "Facebook", href: "#", handle: "@PeterJohnson" },
] as const;

export const SITE_CONFIG = {
  name: "VCF Pro",
  tagline: "The first blog about VMware",
  description: "Insights, tutorials, and news about VMware Cloud Foundation and modern infrastructure.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vcfpro.in",
  author: {
    name: "Peter Johnson",
    role: "Writer And Journalist",
    instagram: "@PeterJohnson",
  },
  address: {
    street: "36-56, Kingshold Road",
    city: "Chingford Mount E9 7BD",
    region: "Greater London",
    country: "United Kingdom",
  },
} as const;
