const RELAY_URL = process.env.NEXT_PUBLIC_RELAY_URL || "https://mypclinkss.onrender.com";

export async function getRelease(platform) {
  try {
    const res = await fetch(`${RELAY_URL}/app/version?platform=${platform}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
