"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { LogOut } from "lucide-react";

export function AdminSignOut() {
  const router = useRouter();

  async function signOut() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch (e) {}
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={signOut}
      className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm text-[#444] hover:text-red-400 hover:bg-red-400/5 transition-all duration-200"
    >
      <LogOut size={14} />
      Sign Out
    </button>
  );
}
