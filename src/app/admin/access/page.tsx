import { redirect } from "next/navigation";
import { currentActor, organization } from "@/lib/head/auth";
import { listAdmins } from "@/lib/head/store";
import { AdminShell } from "@/components/head/AdminShell";
import { AccessManager } from "@/components/head/AccessManager";
export default async function AccessPage() {
  const actor = await currentActor();
  if (!actor) redirect("/admin/sign-in");
  if (!actor.owner) redirect("/admin");
  return (
    <AdminShell actor={actor}>
      <AccessManager admins={await listAdmins()} organization={organization} />
    </AdminShell>
  );
}
