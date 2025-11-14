import { useRouter } from "next/router";
import { ProductContext } from "@/components/ProductContext.js";
import { useContext } from "react";
import Image from "next/image";

export default function ProductDetail() {
    const { products } = useContext(ProductContext);
    const router = useRouter();

    // Don't render until router query is ready
    if (!router.isReady) {
        return <h2>Loading...</h2>;
    }

    const { id } = router.query;

    // Debug: check what you're getting
    console.log("ID:", id);
    console.log("Products:", products);

    // Make sure products exist and id is available
    if (!products || products.length === 0) {
        return <h2>Products loading...</h2>;
    }

    const product = products.find(p => String(p.id) === String(id));

    return (
        <section className="card">
            {product ? (
                <div>
                    <h1>{product.title}</h1>
                    {product.image && (
                        <Image
                            src={product.image}
                            alt={product.title}
                            width={600}
                            height={400}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    )}
                    <p>{product.description}</p>
                    <p>{product.author}</p>
                </div>
            ) : (
                <h2>Product Not Found (ID: {id})</h2>
            )}
        </section>
    );
}