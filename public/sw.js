
const CACHE_NAME = "mgb-royal-fc-v1";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    self.clients.claim()
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Firebase ও অন্য বাইরের সার্ভারের অনুরোধে হস্তক্ষেপ করবে না।
  if (url.origin !== self.location.origin) return;

  // আপাতত সব অনুরোধ নেটওয়ার্ক থেকে নেওয়া হবে।
  event.respondWith(fetch(event.request));
});
