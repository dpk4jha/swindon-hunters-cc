import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-slate-900 text-white p-8 md:p-12 shadow-sm">
        <p className="text-sm uppercase tracking-wider text-emerald-400 font-semibold">
          Wiltshire County Cricket League (WCCL)
        </p>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">
          Swindon Hunters Cricket Club
        </h1>
        <p className="text-slate-300 mt-4 max-w-2xl text-base md:text-lg">
          Three Saturday league sides—1st XI, 2nd XI, and 3rd XI—with 40+ active
          members in Swindon. Welcoming experienced players, returners, and new
          recruits.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/join-us"
            className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-5 py-2.5"
          >
            Join Swindon Hunters
          </Link>
          <Link
            href="/availability"
            className="rounded-lg border border-slate-600 hover:border-slate-400 text-white font-medium px-5 py-2.5"
          >
            Mark Match Availability
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          {
            name: "1st XI",
            slug: "1st-xi",
            desc: "Senior WCCL Saturday side, match results, and captain updates.",
          },
          {
            name: "2nd XI",
            slug: "2nd-xi",
            desc: "Competitive league cricket developing squad depth and match winners.",
          },
          {
            name: "3rd XI",
            slug: "3rd-xi",
            desc: "Inclusive pathway and weekend cricket across WCCL fixtures.",
          },
        ].map((team) => (
          <div
            key={team.slug}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-xl font-bold text-slate-900">{team.name}</h2>
              <p className="text-slate-600 mt-2 text-sm">{team.desc}</p>
            </div>
            <Link
              href={`/teams/${team.slug}`}
              className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline"
            >
              View {team.name} Hub →
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}