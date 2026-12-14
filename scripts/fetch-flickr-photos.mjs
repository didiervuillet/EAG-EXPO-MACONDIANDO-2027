import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const API_ENDPOINT = "https://api.flickr.com/services/rest/";
const USER_ID = "201112550@N08";

export function normalizePhotosResponse(data) {
    if (!data || data.stat === "fail" || !Array.isArray(data.photos?.photo)) {
        throw new Error("Flickr returned an invalid photos response.");
    }

    return {
        stat: "ok",
        photos: {
            photo: data.photos.photo.map((photo) => ({
                id: photo.id,
                title: photo.title,
                description: photo.description,
                url_c: photo.url_c,
                url_h: photo.url_h,
                url_o: photo.url_o
            }))
        }
    };
}

export async function generatePhotosFile(apiKey) {
    if (!apiKey) throw new Error("The FLICKR_API_KEY environment secret is required.");

    const params = new URLSearchParams({
        method: "flickr.people.getPublicPhotos",
        api_key: apiKey,
        user_id: USER_ID,
        extras: "description,url_o,url_c,url_h",
        format: "json",
        nojsoncallback: "1",
        per_page: "250"
    });

    const response = await fetch(`${API_ENDPOINT}?${params}`);
    if (!response.ok) {
        throw new Error(`Flickr request failed with status ${response.status}.`);
    }

    const photos = normalizePhotosResponse(await response.json());
    await writeFile("photos.json", `${JSON.stringify(photos, null, 2)}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    await generatePhotosFile(process.env.FLICKR_API_KEY);
}
