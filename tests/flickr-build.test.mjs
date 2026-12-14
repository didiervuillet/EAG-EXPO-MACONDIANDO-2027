import assert from "node:assert/strict";
import test from "node:test";
import { normalizePhotosResponse } from "../scripts/fetch-flickr-photos.mjs";

test("keeps the photo data needed by the site and excludes other fields", () => {
    const result = normalizePhotosResponse({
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

    assert.deepEqual(result.photos.photo[0], {
        id: "123",
        title: "Test work",
        description: { _content: "Test artist" },
        url_c: "https://example.test/medium.jpg",
        url_h: "https://example.test/large.jpg",
        url_o: "https://example.test/original.jpg"
    });
});

test("rejects Flickr error responses", () => {
    assert.throws(() => normalizePhotosResponse({ stat: "fail" }));
});
