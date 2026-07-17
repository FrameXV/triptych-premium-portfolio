import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio collection", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Portfolio \/ Three Premium Digital Worlds<\/title>/i);
  assert.match(html, /href="\/aurelis"/);
  assert.match(html, /href="\/kinetic"/);
  assert.match(html, /href="\/atelier"/);
  assert.match(html, /Three ideas\./);
  assert.match(html, /Three atmospheres\./);
});

test("server-renders all three premium worlds", async () => {
  const worlds = [
    ["/aurelis/", /Aurelis retreat set into the snow-covered Dolomites/],
    ["/kinetic/", /Kinetic® Motion OS/],
    ["/atelier/", /Digital exhibition · 01—04/],
  ];

  for (const [pathname, signature] of worlds) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(await response.text(), signature, pathname);
  }
});
