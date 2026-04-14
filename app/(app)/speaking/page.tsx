import { getAuthUser } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import SpeakingPractice from "@/components/SpeakingPractice";

export default async function SpeakingPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");

  return <SpeakingPractice />;
}
