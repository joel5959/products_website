import Link from "next/link";

export default function ProductCard({ product }) {
    return (
        <div className="card product-card">
            <img
                src={product.image || '/assets/images/placeholder.webp'}
                alt={product.title}
            />
            <h4>{product.title}</h4>
            <p>{product.author}</p>
            <Link href={`/products/${product.id}`} className="card-link">
                View Details
            </Link>
        </div>
    );
}
