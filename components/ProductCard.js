import Link from "next/link";

export default function ProductCard({ product }) {
    const imageUrl = product.image?.startsWith('//')
        ? `https:${product.image}`
        : product.image;

    return (
        <div className="product-card">
            <img
                src={imageUrl || '/assets/images/placeholder.webp'}
                alt={product.title}
            />
            <h4>{product.title}</h4>
            <p>{product.author}</p>
            <p>{product.price}</p>
            <Link href={`/products/${product.id}`} className="card-link">
                View Details
            </Link>
        </div>
    );
}