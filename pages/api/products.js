import { verifyToken } from "@/lib/auth";

export default async function handler(req, res) {
    const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
    const CDA_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;
    const CMA_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN;
    const ENV = "master";
    const LOCALE = "en-US";

    // middleware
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

    // GET — FETCH PRODUCTS
    if (req.method === "GET") {
        try {
            const response = await fetch(
                `https://cdn.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries?content_type=product&access_token=${CDA_TOKEN}`
            );

            const data = await response.json();

            const products = data.items.map(item => ({
                id: item.sys.id,
                title: item.fields.title?.[LOCALE],
                description: item.fields.description?.[LOCALE],
                price: item.fields.price?.[LOCALE],
                image: item.fields.image?.[LOCALE]?.fields?.file?.url || null,
                version: item.sys.version,
            }));

            return res.status(200).json(products);
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }

    // POST — CREATE PRODUCT
    if (req.method === "POST") {
        return requireAuth(async (req, res) => {
            const { title, description, price } = req.body;

            try {
                // create entry
                const createRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries`,
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "Content-Type": "application/vnd.contentful.management.v1+json",
                            "X-Contentful-Content-Type": "product",
                        },
                        body: JSON.stringify({
                            fields: {
                                title: { [LOCALE]: title },
                                description: { [LOCALE]: description },
                                price: { [LOCALE]: price },
                            },
                        }),
                    }
                );

                const created = await createRes.json();

                if (!createRes.ok) {
                    return res.status(400).json({ error: created.message || "Failed to create product" });
                }

                // publish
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
                    return res.status(400).json({ error: "Failed to publish product" });
                }

                return res.status(201).json(created);
            } catch (err) {
                return res.status(500).json({ error: err.message });
            }
        })(req, res);
    }

    // PUT — UPDATE PRODUCT
    if (req.method === "PUT") {
        return requireAuth(async (req, res) => {
            const { id, title, description, price } = req.body;

            if (!id || !title || !description) {
                return res.status(400).json({ error: "ID, title, and description are required" });
            }

            try {
                console.log("Attempting to update product:", id);

                // get entry
                const getRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        headers: { Authorization: `Bearer ${CMA_TOKEN}` }
                    }
                );

                console.log("Get entry response status:", getRes.status);

                if (!getRes.ok) {
                    const getError = await getRes.json();
                    console.log("Get entry error:", getError);
                    return res.status(404).json({ error: "Product not found in Contentful" });
                }

                const entry = await getRes.json();
                console.log("Entry version:", entry.sys.version);

                // update
                const updateRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}`,
                    {
                        method: "PUT",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "Content-Type": "application/vnd.contentful.management.v1+json",
                            "X-Contentful-Version": entry.sys.version,
                        },
                        body: JSON.stringify({
                            fields: {
                                title: { [LOCALE]: title },
                                description: { [LOCALE]: description },
                                price: { [LOCALE]: price },
                            },
                        }),
                    }
                );

                console.log("Update response status:", updateRes.status);

                if (!updateRes.ok) {
                    const error = await updateRes.json();
                    console.log("Update error:", error);
                    return res.status(400).json({ error: error.message || "Failed to update product" });
                }

                const updated = await updateRes.json();
                console.log("Updated entry version:", updated.sys.version);

                // publish
                const publishRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${id}/published`,
                    {
                        method: "PUT",
                        headers: {
                            Authorization: `Bearer ${CMA_TOKEN}`,
                            "X-Contentful-Version": updated.sys.version,
                        },
                    }
                );

                console.log("Publish response status:", publishRes.status);

                if (!publishRes.ok) {
                    return res.status(400).json({ error: "Failed to publish updated product" });
                }

                console.log("Product updated successfully");
                return res.status(200).json({ success: true, product: updated });
            } catch (err) {
                console.error("PUT error:", err);
                return res.status(500).json({ error: err.message });
            }
        })(req, res);
    }

    // DELETE PRODUCT
    if (req.method === "DELETE") {
        return requireAuth(async (req, res) => {
            const { productId } = req.query;

            if (!productId) {
                return res.status(400).json({ error: "Product ID is required" });
            }

            try {
                // unpublish
                const unpublishRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${productId}/published`,
                    {
                        method: "DELETE",
                        headers: { Authorization: `Bearer ${CMA_TOKEN}` }
                    }
                );

                if (!unpublishRes.ok) {
                    return res.status(400).json({ error: "Failed to unpublish product" });
                }

                // delete
                const deleteRes = await fetch(
                    `https://api.contentful.com/spaces/${SPACE_ID}/environments/${ENV}/entries/${productId}`,
                    {
                        method: "DELETE",
                        headers: { Authorization: `Bearer ${CMA_TOKEN}` }
                    }
                );

                if (!deleteRes.ok) {
                    return res.status(400).json({ error: "Failed to delete product" });
                }

                return res.status(200).json({ success: true, message: "Product deleted successfully" });
            } catch (err) {
                return res.status(500).json({ error: err.message });
            }
        })(req, res);
    }

    return res.status(405).json({ error: "Method not allowed" });
}