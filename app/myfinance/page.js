import DownloadCard from "@/components/DownloadCard";
import VersionHistory from "@/components/VersionHistory";
import { getAllReleases } from "@/lib/api";

const FEATURES = [
  { icon: "💸", title: "Credit & debit entries", text: "Log money in and money out as it happens, with dates and notes." },
  { icon: "💼", title: "Salary tracking", text: "Keep salary records in their own tab, separate from day-to-day spending." },
  { icon: "🔎", title: "Filter and review", text: "Filter by type and date range to see where your money actually went." },
];

export const metadata = {
  title: "myFinance — Track where your money goes",
  description: "A simple Android app for logging credit and debit entries, tracking salary, and reviewing your spending.",
};

export default async function MyFinance() {
  const releases = await getAllReleases("myfinance-android");
  const [latest, ...older] = releases;

  return (
    <div className="flex flex-1 flex-col bg-slate-950 text-slate-100">
      <section className="flex flex-col items-center gap-6 px-6 pt-16 pb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">myFinance</h1>
        <p className="max-w-xl text-lg text-slate-400">
          Track where your money goes. Log credit and debit entries, keep an eye on your salary, and
          review your spending — all from your phone.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-6 px-6 pb-16 sm:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-3xl">{f.icon}</div>
            <h3 className="mt-3 font-semibold text-white">{f.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{f.text}</p>
          </div>
        ))}
      </section>

      <section id="download" className="px-6 pb-24">
        <h2 className="mb-8 text-center text-2xl font-semibold text-white">Download</h2>
        <div className="mx-auto max-w-sm">
          <DownloadCard label="Android" icon="🤖" release={latest} />
          <VersionHistory releases={older} />
        </div>
      </section>
    </div>
  );
}
