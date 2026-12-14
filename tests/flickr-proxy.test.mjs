import assert from "node:assert/strict";
import test from "node:test";
import worker from "../workers/flickr-proxy/src/index.mjs";

const origin = "https://didiervuillet.github.io";
const env = { ALLOWED_ORIGIN: origin, FLICKR_API_KEY: "test-only-secret" };

test("returns only public photo fields and never returns the API key", async () => {
    const originalFetch = globalThis.fetch;
    let requestedUrl;
    globalThis.fetch = async (input) => {
        requestedUrl = new URL(input);
        return Response.json({
            stat: "ok",
            photos: {
                photo: [{
                    id: "123",
                    title: "Test work",
                    description: { _content: "Test artist" },
                    url_c: "https://example.test/medium.jpg",
                    url_h: "https://example.test/large.jpg",
                    url_o: "https://example.test/original.jpg",
                    api_key: "unexpected-upstream-value"
                }]
            }
        });
    };

    try {
        const response = await worker.fetch(new Request("https://worker.test/photos", {
            headers: { Origin: origin }
        }), env);
        const body = await response.json();

        assert.equal(response.status, 200);
        assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
        assert.equal(requestedUrl.searchParams.get("api_key"), env.FLICKR_API_KEY);
        assert.deepEqual(body.photos.photo[0], {
            id: "123",
            title: "Test work",
            description: { _content: "Test artist" },
            url_c: "https://example.test/medium.jpg",
            url_h: "https://example.test/large.jpg",
            url_o: "https://example.test/original.jpg"
        });
        assert.equal(JSON.stringify(body).includes(env.FLICKR_API_KEY), false);
    } finally {
        globalThis.fetch = originalFetch;
    }
});

test("rejects requests from origins other than the configured site", async () => {
    const originalFetch = globalThis.fetch;
    let upstreamCalled = false;
    globalThis.fetch = async () => {
        upstreamCalled = true;
        return Response.json({ stat: "ok", photos: { photo: [] } });
    };

    try {
        const response = await worker.fetch(new Request("https://worker.test/photos", {
            headers: { Origin: "https://attacker.test" }
        }), env);

        assert.equal(response.status, 403);
        assert.equal(upstreamCalled, false);
    } finally {
        globalThis.fetch = originalFetch;
    }
});

test("does not call Flickr when the API secret is missing", async () => {
    const originalFetch = globalThis.fetch;
    let upstreamCalled = false;
    globalThis.fetch = async () => {
        upstreamCalled = true;
        return Response.json({ stat: "ok", photos: { photo: [] } });
    };

    try {
        const response = await worker.fetch(new Request("https://worker.test/photos", {
            headers: { Origin: origin }
        }), { ALLOWED_ORIGIN: origin });

        assert.equal(response.status, 500);
        assert.equal(upstreamCalled, false);
    } finally {
        globalThis.fetch = originalFetch;
    }
});
