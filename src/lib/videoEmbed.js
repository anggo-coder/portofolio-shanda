function getVideoId(path, pattern) {
  const match = path.match(pattern);
  return match?.[1] || null;
}

export function getVideoEmbedUrl(value) {
  if (typeof value !== 'string') return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443')) {
      return null;
    }

    const host = url.hostname.toLowerCase();
    let embedUrl = '';

    if (host === 'youtu.be') {
      const id = getVideoId(url.pathname, /^\/([A-Za-z0-9_-]{11})\/?$/);
      if (id) embedUrl = `https://www.youtube-nocookie.com/embed/${id}`;
    } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(host)) {
      const id = url.pathname === '/watch'
        ? url.searchParams.get('v')
        : getVideoId(url.pathname, /^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})\/?$/);
      if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) {
        embedUrl = `https://www.youtube-nocookie.com/embed/${id}`;
      }
    } else if (['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'].includes(host)) {
      const id = getVideoId(url.pathname, /^\/@[^/]+\/video\/(\d+)\/?$/)
        || getVideoId(url.pathname, /^\/embed\/v2\/(\d+)\/?$/);
      if (id) embedUrl = `https://www.tiktok.com/embed/v2/${id}`;
    } else if (['instagram.com', 'www.instagram.com'].includes(host)) {
      const match = url.pathname.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/);
      if (match) embedUrl = `https://www.instagram.com/${match[1]}/${match[2]}/embed/`;
    }

    return embedUrl || null;
  } catch {
    return null;
  }
}
