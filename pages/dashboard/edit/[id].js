import { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/components/AuthContext";
import { useRouter } from "next/router";

export default function EditProduct() {
    const { user, loading } = useContext(AuthContext);
    const router = useRouter();
    const { id } = router.query;

    const [product, setProduct] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    // LOAD PRODUCT
    useEffect(() => {
        if (!router.isReady || loading) return;

        if (!user) {
            router.push("/");
            return;
        }

        const load = async () => {
            try {
                const res = await fetch("/api/products");
                if (!res.ok) {
                    setError("Failed to fetch products");
                    return;
                }

                const data = await res.json();
                const found = data.find((p) => p.id === id);

                if (!found) {
                    setError("Product not found");
                    return;
                }

                setProduct(found);
                setTitle(found.title || "");
                setDescription(found.description || "");
                setPrice(found.price || "");
                setError(""); // Clear any previous errors
            } catch (err) {
                setError("Failed to load product");
                console.error("Load error:", err);
            }
        };

        load();
    }, [id, user, loading, router]);

    // SAVE CHANGES
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !description) {
            setError("Title and description are required");
            return;
        }

        console.log("Submitting product update:", { id, title, description, price });

        setSaving(true);
        setError(""); // Clear previous errors

        try {
            const response = await fetch("/api/products", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id,
                    title,
                    description,
                    price,
                }),
            });

            const data = await response.json();
            console.log("Update response:", { status: response.status, data });

            if (!response.ok) {
                setError(data.error || `Failed to update (${response.status})`);
                return;
            }

            // Success - redirect to products page
            router.push("/products");
        } catch (err) {
            console.error("Update error:", err);
            setError(`Error: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="card"><p>Loading user…</p></div>;

    // Only show product not found error if we tried to load and it actually doesn't exist
    if (error === "Product not found") {
        return <div className="card"><p style={{color: "#fca5a5"}}>{error}</p></div>;
    }

    if (!product) return <div className="card"><p>Loading product…</p></div>;

    return (
        <div className="edit-product-container">
            <div className="edit-product-card">
                <h1>Edit Product</h1>

                {error && error !== "Product not found" && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="product-form">
                    <div className="form-group">
                        <label htmlFor="title">Product Title</label>
                        <input
                            id="title"
                            type="text"
                            placeholder="Enter product title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            placeholder="Enter product description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={8}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price</label>
                        <input
                            id="price"
                            type="number"
                            step="0.01"
                            placeholder="Enter price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-primary" disabled={saving}>
                            {saving ? "Saving…" : "Update Product"}
                        </button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => router.push("/products")}
                            disabled={saving}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}