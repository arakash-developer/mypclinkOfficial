export default function VersionHistory({ releases }) {
  if (!releases || releases.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      {releases.map((r) => (
        <a
          key={r.versionCode}
          href={r.downloadUrl}
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400 transition hover:border-white/20 hover:text-slate-200"
        >
          v{r.versionName}
        </a>
      ))}
    </div>
  );
}
