function rawId(url) {
    if (!url) return null;

    try {
        const parsedUrl = new URL(url);
        if (!["https:", "http:"].includes(parsedUrl.protocol)) return null;
        const host = parsedUrl.hostname.replace("www.", "");

        if (host === "youtu.be") {
            return parsedUrl.pathname.split("/")[1] || null;
        }

        if (
            host === "youtube.com" ||
            host === "m.youtube.com"
        ) {
            if (parsedUrl.pathname === "/watch") {
                return parsedUrl.searchParams.get("v");
            }

            const parts = parsedUrl.pathname
                .split("/")
                .filter(Boolean);

            if (
                ["live", "embed", "shorts", "v"].includes(parts[0])
            ) {
                return parts[1] || null;
            }
        }
    } catch (error) {
        console.error("YouTube URL error:", error);
    }

    return null;
}

export function getYouTubeVideoId(url) { const id = rawId(url); return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null; }
