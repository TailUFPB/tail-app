import { redirect, notFound } from "next/navigation";
import { currentActor } from "@/lib/head/auth";
import { getPost, languageVersions, HeadError } from "@/lib/head/store";
import { Editor } from "@/components/head/Editor";
export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await currentActor())) redirect("/admin/sign-in");
  try {
    const { id } = await params;
    return (
      <Editor
        initialPost={await getPost(id)}
        versions={await languageVersions(id)}
      />
    );
  } catch (error) {
    if (error instanceof HeadError && error.status === 404) notFound();
    throw error;
  }
}
