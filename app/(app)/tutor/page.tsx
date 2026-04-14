import { getAuthUser } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import AITutorChat from "@/components/AITutorChat";

export default async function TutorPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)]">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">AI Tutor</h1>
        <p className="text-sm text-muted-foreground">
          Powered by GPT-4o — ask about grammar, vocabulary, or any lesson topic.
        </p>
      </div>
      <div className="flex-1 min-h-0">
        <AITutorChat />
      </div>
    </div>
  );
}
