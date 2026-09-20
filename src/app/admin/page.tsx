import { redirect } from "next/navigation";
import { currentActor } from "@/lib/head/auth";
import { listPosts } from "@/lib/head/store";
import { AdminShell } from "@/components/head/AdminShell";
import { Dashboard } from "@/components/head/Dashboard";
export default async function AdminPage() {
  const actor = await currentActor();
  if (!actor) redirect("/admin/sign-in");
  return (
    <AdminShell actor={actor}>
      <Dashboard posts={await listPosts()} />
    </AdminShell>
  );
}
