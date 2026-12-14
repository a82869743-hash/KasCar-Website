// Tells Bing (which also feeds ChatGPT search), Yandex, Seznam and Naver about every page at once.
// Run after a deploy:  node scripts/indexnow.mjs
// The key below is also served at /<key>.txt (public/), which proves the site is ours.
const KEY = "2f1ab3e3ea36fb5ea413b1073d26bb32";
const SITE = (process.env.VITE_SITE_URL || "https://kas-car-website.vercel.app").replace(/\/+$/, "");
const xml = await (await fetch(SITE + "/sitemap.xml")).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log("IndexNow:", res.status, res.statusText, "-", urlList.length, "URLs");
