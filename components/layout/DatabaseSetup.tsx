import { Container } from "@/components/ui/container";

export function DatabaseSetup() {
  return (
    <Container className="py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        Almost there
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-4xl sm:text-5xl">
        Connect your Supabase Postgres database
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
        The app is built. Paste your connection strings into <code className="rounded bg-foreground/5 px-1.5 py-0.5">.env</code>{" "}
        in the project root, then push the schema and seed the catalogue.
      </p>
      <ol className="mt-8 max-w-2xl list-decimal space-y-4 pl-5 text-sm leading-7">
        <li>
          Open Supabase → <strong>Project Settings → Database</strong>.
        </li>
        <li>
          Copy the <strong>Transaction pooler</strong> URI (port 6543) into{" "}
          <code className="rounded bg-foreground/5 px-1.5 py-0.5">DATABASE_URL</code>. Append{" "}
          <code className="rounded bg-foreground/5 px-1.5 py-0.5">?pgbouncer=true</code>.
        </li>
        <li>
          Copy the <strong>Direct</strong> URI (port 5432) into{" "}
          <code className="rounded bg-foreground/5 px-1.5 py-0.5">DIRECT_URL</code>.
        </li>
        <li>
          Run:
          <pre className="mt-2 overflow-x-auto rounded-2xl bg-foreground px-4 py-3 text-[13px] text-background">
            {`npx prisma db push
npx prisma db seed
npm run dev`}
          </pre>
        </li>
      </ol>
    </Container>
  );
}
