export default function DownloadCard({ label, icon, release, note }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
      <div className="text-4xl">{icon}</div>
      <h3 className="text-lg font-semibold text-white">{label}</h3>

      {release ? (
        <>
          <p className="text-sm text-slate-400">Version {release.versionName}</p>
          <a
            href={release.downloadUrl}
            className="mt-2 rounded-lg bg-blue-500 px-6 py-2 font-medium text-white transition hover:bg-blue-400"
          >
            Download
          </a>
          {release.notes && <p className="mt-1 text-xs text-slate-500">{release.notes}</p>}
        </>
      ) : (
        <>
          <p className="text-sm text-slate-500">{note || "Coming soon"}</p>
          <span className="mt-2 rounded-lg bg-white/10 px-6 py-2 font-medium text-slate-500">
            Not available yet
          </span>
        </>
      )}
    </div>
  );
}
