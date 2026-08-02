import DownloadCard from "@/components/DownloadCard";
import VersionHistory from "@/components/VersionHistory";
import { getAllReleases } from "@/lib/api";

const FEATURES = [
  { icon: "🖥️", title: "Remote control", text: "Lock, sleep, restart, or shut down your PC from your phone." },
  { icon: "📁", title: "File & photo transfer", text: "Send photos and files between your phone and PC over the relay." },
  { icon: "📡", title: "Live status", text: "See whether your PC is online and reachable at a glance." },
];

export default async function Home() {
  const [androidReleases, windowsReleases] = await Promise.all([
    getAllReleases("android"),
    getAllReleases("windows"),
  ]);

  const [androidLatest, ...androidOlder] = androidReleases;
  const [windowsLatest, ...windowsOlder] = windowsReleases;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <section className="flex flex-col items-center gap-6 px-6 pt-24 pb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">MyPCLink</h1>
        <p className="max-w-xl text-lg text-slate-400">
          Control your PC from anywhere. Send commands, move files and photos, and check in on your machine
          from your phone or another computer.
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
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <DownloadCard label="Android" icon="🤖" release={androidLatest} />
            <VersionHistory releases={androidOlder} />
          </div>
          <div>
            <DownloadCard label="Windows" icon="🪟" release={windowsLatest} note="Desktop app coming soon" />
            <VersionHistory releases={windowsOlder} />
          </div>
        </div>
      </section>
    </div>
  );
}
