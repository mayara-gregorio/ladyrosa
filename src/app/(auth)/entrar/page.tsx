import { LoginForm } from "@/components/auth/login-form";
import { getCurrentUser } from "@/lib/supabase/usuario";
import { redirect } from "next/navigation";
export default async function EntrarPage() {
    const usuario = await getCurrentUser();
    if (usuario) {
      redirect("/");
    }
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <LoginForm />
    </main>
  );
}