/**
 * getcheer.app. Most pages are plain files in ../public. Invite links
 * (/invite/<token>) all show the same invite page, and are kept out of
 * search engines and other sites' logs, because each link is a secret.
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

    return env.ASSETS.fetch(request);
  },
};
