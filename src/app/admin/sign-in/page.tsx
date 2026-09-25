import { redirect } from "next/navigation";
import { authConfigured, currentActor, organization } from "@/lib/head/auth";
import { SignInPanel } from "@/components/head/SignInPanel";
export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await currentActor()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <main className="head-scope head-admin">
      <div className="head-container">
        <SignInPanel
          configured={authConfigured()}
          organization={organization}
          failed={Boolean(error)}
        />
      </div>
    </main>
  );
}
