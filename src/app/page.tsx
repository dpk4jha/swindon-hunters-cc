import { SiteHeader } from "@/components/SiteHeader";
import { loadConfig } from "@/config/env";

export const dynamic = "force-static";

export default function HomePage() {
  const { siteName } = loadConfig();

  return (
    <>
      <SiteHeader siteName={siteName} />
      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold sm:text-5xl">{siteName}</h1>
        <p className="mt-4 max-w-2xl text-lg">
          Welcome to the home of Swindon Hunters. Fixtures, teams and club news are coming soon.
        </p>
      </main>
    </>
  );
}
