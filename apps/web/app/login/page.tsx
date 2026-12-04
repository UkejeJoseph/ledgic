import type { Metadata } from "next";
import { LoginScreen } from "@/components/login/LoginScreen";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth/redirect";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

const ERRORS: Record<string, string> = {
  link: "That sign-in link is invalid or has expired. Request a new one.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[]; error?: string | string[] }>;
}) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <main style={{ maxWidth: 560, margin: "12vh auto", padding: 32 }}>
        <h1>Ledgic</h1>
        <h2>This deployment is being configured</h2>
        <p>Sign-in and invoice processing will be available after the database and processing service are connected.</p>
        <p>No invoices are processed by this unconfigured deployment.</p>
        <a href="https://github.com/UkejeJoseph/ledgic">Source and setup instructions</a>
      </main>
    );
  }
  const sp = await searchParams;
  const next = safeNext(Array.isArray(sp.next) ? sp.next[0] : sp.next);
  const errorKey = Array.isArray(sp.error) ? sp.error[0] : sp.error;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <LoginScreen
      next={next}
      error={errorKey ? (ERRORS[errorKey] ?? null) : null}
      signedInAs={user?.email ?? null}
      repoUrl={process.env.NEXT_PUBLIC_REPO_URL ?? "https://github.com/alihdrndm/ledgic"}
    />
  );
}
