import { useRouter } from "next/router";
import { ProductContext } from "@/components/ProductContext.js";
import { useContext } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ProductDetail() {
    const { products } = useContext(ProductContext);
    const router = useRouter();

    if (!router.isReady) {
        return <h2>Loading...</h2>;
    }

    const { id } = router.query;

    if (!products || products.length === 0) {
        return <h2>Products loading...</h2>;
    }

    const product = products.find(p => String(p.id) === String(id));

    // Fix the image URL if it's protocol-relative
    const imageUrl = product?.image ? (
        product.image.startsWith('//') ? `https:${product.image}` : product.image
    ) : null;

    return (
        <section className="card">
            {product ? (
                <div>
                    <h1>{product.title}</h1>
                    {imageUrl && (
                        <Image
                            src={imageUrl}
                            alt={product.title}
                            width={600}
                            height={400}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    )}
                    <p>{product.description}</p>
                    <p>{product.author}</p>
                    <Link href={`/products`}>
                        Back to Products
                    </Link>
                </div>
            ) : (
                <h2>Product Not Found (ID: {id})</h2>
            )}
        </section>
    );
}