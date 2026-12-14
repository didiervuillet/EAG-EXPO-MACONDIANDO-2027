const FLICKR_API_ENDPOINT = "https://api.flickr.com/services/rest/";

function jsonResponse(body, status, corsHeaders = {}) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            ...corsHeaders
        }
    });
}

export default {
    async fetch(request, env) {
        const requestUrl = new URL(request.url);
        if (requestUrl.pathname !== "/photos") {
            return new Response("Not found", { status: 404 });
        }

        const origin = request.headers.get("Origin");
        if (!env.ALLOWED_ORIGIN || origin !== env.ALLOWED_ORIGIN) {
            return new Response("Forbidden", { status: 403 });
        }

        const corsHeaders = {
            "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
            "Access-Control-Allow-Methods": "GET, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Max-Age": "86400",
            "Vary": "Origin"
        };

        if (request.method === "OPTIONS") {
            return new Response(null, { status: 204, headers: corsHeaders });
        }
        if (request.method !== "GET") {
            return new Response("Method not allowed", {
                status: 405,
                headers: { ...corsHeaders, "Allow": "GET, OPTIONS" }
            });
        }
        if (!env.FLICKR_API_KEY) {
            return jsonResponse({ stat: "fail", message: "Flickr proxy is not configured." }, 500, corsHeaders);
        }

        const params = new URLSearchParams({
            method: "flickr.people.getPublicPhotos",
            api_key: env.FLICKR_API_KEY,
            user_id: "201112550@N08",
            extras: "description,url_o,url_c,url_h",
            format: "json",
            nojsoncallback: "1",
            per_page: "250"
        });

        try {
            const response = await fetch(`${FLICKR_API_ENDPOINT}?${params}`);
            if (!response.ok) {
                return jsonResponse({ stat: "fail", message: "Flickr API request failed." }, 502, corsHeaders);
            }

            const data = await response.json();
            if (data.stat === "fail" || !Array.isArray(data.photos?.photo)) {
                return jsonResponse({ stat: "fail", message: "Flickr API request failed." }, 502, corsHeaders);
            }

            const photoList = data.photos.photo.map((photo) => ({
                id: photo.id,
                title: photo.title,
                description: photo.description,
                url_c: photo.url_c,
                url_h: photo.url_h,
                url_o: photo.url_o
            }));

            return jsonResponse({
                stat: "ok",
                photos: { photo: photoList }
            }, 200, {
                ...corsHeaders,
                "Cache-Control": "public, max-age=300"
            });
        } catch (error) {
            console.error("Flickr API request failed.", error);
            return jsonResponse({ stat: "fail", message: "Flickr API request failed." }, 502, corsHeaders);
        }
    }
};
