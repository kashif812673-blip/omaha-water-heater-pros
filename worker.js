export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    // Short alias: /terms and /terms/ -> /terms-of-service/
    if (url.pathname === "/terms/" || url.pathname === "/terms") {
      return Response.redirect("https://omahawaterheaterpros.com/terms-of-service/", 301);
    }
    // Renamed 2026-12-14 (senior audit): /reviews -> /how-it-works/
    if (url.pathname === "/reviews/" || url.pathname === "/reviews") {
      return Response.redirect("https://omahawaterheaterpros.com/how-it-works/", 301);
    }
    return env.ASSETS.fetch(request);
  },
};
