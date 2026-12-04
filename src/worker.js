/**
 * getcheer.app. Most pages are plain files in ../public. Invite links
 * (/invite/<token>) all show the same invite page, and are kept out of
 * search engines, other sites' logs and visit counting, because each link
 * is a secret. /stats/ passes visit counting through to our own Umami.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/invite/")) {
      const page = await env.ASSETS.fetch(new URL("/invite/", url));
      const response = new Response(page.body, page);
      response.headers.set("Referrer-Policy", "no-referrer");
      response.headers.set("X-Robots-Tag", "noindex");
      response.headers.set("Cache-Control", "no-store");
      return response;
    }

    // Visit counting (Umami), served from our own domain so it stays
    // first-party. No cookies, nothing that identifies anyone.
    if (url.pathname.startsWith("/stats/")) {
      const target = new URL(url.pathname.replace("/stats", "") + url.search, "https://irina-umami.vercel.app");
      return fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  },
};
