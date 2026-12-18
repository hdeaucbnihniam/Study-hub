/* NEXUS app loader: resolves catalog entries and opens official publisher URLs.
   It does not proxy, rewrite, relay, or disguise third-party traffic. */
(function () {
  "use strict";
  const MANIFEST_URL = new URL("./apps.json", document.baseURI).href;

  function safeHttpUrl(value) {
    try {
      const url = new URL(value);
      return (url.protocol === "https:" || url.protocol === "http:") ? url.href : "";
    } catch (_) { return ""; }
  }

  async function readManifest() {
    const response = await fetch(MANIFEST_URL, { cache: "no-cache" });
    if (!response.ok) throw new Error("The NEXUS app catalog could not be loaded.");
    const manifest = await response.json();
    if (!manifest || !Array.isArray(manifest.apps)) throw new Error("The NEXUS app catalog is invalid.");
    return manifest;
  }

  async function resolveLaunch(params) {
    const manifest = await readManifest();
    const appId = params.get("app");
    if (appId) {
      const app = manifest.apps.find(item => item && item.id === appId);
      if (!app) throw new Error("That app is not listed in the NEXUS catalog.");
      const url = safeHttpUrl(app.url);
      if (!url) throw new Error("The app catalog contains an invalid address.");
      return { title: app.name || "NEXUS App", url, source: "catalog" };
    }

    // Backward compatibility for the existing game cards.
    const url = safeHttpUrl(params.get("url") || "");
    if (!url) throw new Error("No valid game address was provided.");
    return { title: params.get("title") || new URL(url).hostname, url, source: "direct" };
  }

  async function registerOfflineShell() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    try {
      await navigator.serviceWorker.register("./service-worker.js", { scope: "./" });
    } catch (error) {
      console.info("NEXUS offline shell is unavailable in this browser.", error);
    }
  }

  window.NexusAppLoader = { resolveLaunch, registerOfflineShell };
  registerOfflineShell();
})();
