import { verifyToken } from "@/lib/auth";
import process from "next/dist/build/webpack/loaders/resolve-url-loader/lib/postcss";

export default async function handler(req, res) {
    const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
    const CDA_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;
    const CMA_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN;
    const ENV = "master";
    const LOCALE = "en-US";

    // Middleware: Protected Routes
    function requireAuth(handler) {
        return async (req, res) => {
            const token = req.cookies?.token;
            const payload = verifyToken(token);

            if (!payload) {
                return res.status(401).json({ error: "Authentication required" });
            }

            req.user = payload;
            return handler(req, res);
        };
    }

    // GET — Fetch Posts (Supports Filtering)
    if (req.method === "GET") {
        try {
            const baseUrl = `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries`;

            const query = new URLSearchParams({
                content_type: "post",
                access_token: CDA_TOKEN,
            });

            // Filter by author ?author=email
            if (req.query.author) {
                query.set("fields.author", req.query.author);
            }

            const response = await fetch(`${baseUrl}?${query.toString()}`);
            if (!response.ok) {
                throw new Error(`Failed to fetch: ${response.statusText}`);
            }

            const data = await response.json();

            const posts = data.items.map((item) => ({
                id: item.sys.id,
                title: item.fields.title?.[LOCALE],
                content: item.fields.body?.[LOCALE],
                author: item.fields.author?.[LOCALE],
                category: item.fields.category?.[LOCALE],
                image: item.fields.image?.[LOCALE]?.fields?.file?.url || null,
                version: item.sys.version,
            }));

            return res.status(200).json(posts);
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }

    // POST — Create New Post (Protected)
    if (req.method === "POST") {
        return requireAuth(async (req, res) => {
            const { title, body, author, category } = req.body;

            if (!title || !body || !author || !category) {
                return res.status(400).json({
                    error: "Missing required fields",
                });
            }

            try {
                // Create entry
                const createRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "Content-Type": "application/vnd.contentful.management.v1+json",
                            "X-Contentful-Content-Type": "post",
                        },
                        body: JSON.stringify({
                            fields: {
                                title: { [LOCALE]: title },
                                body: { [LOCALE]: body },
                                author: { [LOCALE]: author },
                                category: { [LOCALE]: category },
                            },
                        }),
                    }
                );

                if (!createRes.ok) {
                    const msg = await createRes.text();
                    throw new Error(msg);
                }

                const created = await createRes.json();

                // Publish entry
                const publishRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${created.sys.id}/published`,
                    {
                        method: "PUT",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "X-Contentful-Version": created.sys.version.toString(),
                        },
                    }
                );

                if (!publishRes.ok) {
                    throw new Error("Failed to publish entry");
                }

                return res.status(201).json({
                    id: created.sys.id,
                    title,
                    body,
                    author,
                    category,
                    published: true,
                });
            } catch (err) {
                return res.status(500).json({ error: err.message });
            }
        })(req, res);
    }

    // PUT — Update Existing Post (Protected + RBAC)
    if (req.method === "PUT") {
        return requireAuth(async (req, res) => {
            const { id, title, body, author, category } = req.body;

            if (!id || !title || !body || !author || !category) {
                return res.status(400).json({ error: "Missing required fields" });
            }

            try {
                // Get existing entry
                const getRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                        },
                    }
                );

                if (!getRes.ok) {
                    return res.status(404).json({ error: "Post not found" });
                }

                const entry = await getRes.json();

                // RBAC check
                const entryAuthor = entry.fields.author?.[LOCALE];
                if (req.user.role !== "admin" && entryAuthor !== req.user.email) {
                    return res.status(403).json({ error: "Forbidden" });
                }

                const updateRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        method: "PUT",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "Content-Type": "application/vnd.contentful.management.v1+json",
                            "X-Contentful-Version": entry.sys.version.toString(),
                        },
                        body: JSON.stringify({
                            fields: {
                                title: { [LOCALE]: title },
                                body: { [LOCALE]: body },
                                author: { [LOCALE]: author },
                                category: { [LOCALE]: category },
                            },
                        }),
                    }
                );

                if (!updateRes.ok) {
                    throw new Error(await updateRes.text());
                }

                const updated = await updateRes.json();

                // Publish updated entry
                const publishRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}/published`,
                    {
                        method: "PUT",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "X-Contentful-Version": updated.sys.version.toString(),
                        },
                    }
                );

                if (!publishRes.ok) {
                    throw new Error("Failed to publish");
                }

                return res.status(200).json({ success: true });
            } catch (err) {
                return res.status(500).json({ error: err.message });
            }
        })(req, res);
    }

    // DELETE — Remove Post (Protected + RBAC)
    if (req.method === "DELETE") {
        return requireAuth(async (req, res) => {
            const { id } = req.query;

            if (!id) {
                return res.status(400).json({ error: "Post ID required" });
            }

            try {
                // Get entry for RBAC
                const getRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        headers: { Authorization: `Bearer ${CMA_TOKEN}` },
                    }
                );

                if (!getRes.ok) {
                    return res.status(404).json({ error: "Post not found" });
                }

                const entry = await getRes.json();
                const entryAuthor = entry.fields.author?.[LOCALE];

                if (req.user.role !== "admin" && entryAuthor !== req.user.email) {
                    return res.status(403).json({ error: "Forbidden" });
                }

                // Unpublish
                await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}/published`,
                    { method: "DELETE", headers: { Authorization: `Bearer ${CMA_TOKEN}` } }
                );

                // Delete
                await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    { method: "DELETE", headers: { Authorization: `Bearer ${CMA_TOKEN}` } }
                );

                return res.status(200).json({ success: true });
            } catch (err) {
                return res.status(500).json({ error: err.message });
            }
        })(req, res);
    }

    // Unsupported Methods
    res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
    return res.status(405).json({ error: "Method not allowed" });
}
